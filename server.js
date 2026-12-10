const http = require('http');
const fs = require('fs');
const path = require('path');
const os = require('os');
const crypto = require('crypto');
const { URL } = require('url');

const {
  normalizeRegNumber,
  isAuthorizedAdminIdentity,
  hashPassword,
  verifyPassword,
  signToken,
  verifyToken,
} = require('./auth');
const {
  REGISTRATION_STATUSES,
  DataStore,
  computeStudentStreak,
  isValidInternshalaUrl,
  toDateKey,
  slugify,
} = require('./store');
const { getInternshalaCatalog } = require('./catalog');
const { buildZip, generateExcelBuffer, generatePdfBuffer } = require('./export');

const PUBLIC_DIR = __dirname;
const PUBLIC_ASSETS = new Set(['/index.html', '/styles.css', '/app.js']);

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
};

function sendJson(res, status, data) {
  const payload = JSON.stringify(data);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
  });
  res.end(payload);
}

function sendBinary(res, status, contentType, filename, buffer) {
  res.writeHead(status, {
    'Content-Type': contentType,
    'Content-Disposition': `attachment; filename="${filename}"`,
    'Content-Length': buffer.length,
    'Cache-Control': 'no-store',
  });
  res.end(buffer);
}

function parseJsonBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    let size = 0;
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > 1024 * 1024) {
        reject(new Error('Request body too large.'));
        req.destroy();
        return;
      }
      raw += chunk;
    });
    req.on('end', () => {
      if (!raw.trim()) {
        resolve({});
        return;
      }
      try {
        resolve(JSON.parse(raw));
      } catch {
        reject(new Error('Invalid JSON payload.'));
      }
    });
    req.on('error', reject);
  });
}

function buildStudentRecordView(store, student) {
  const reg = store.getRegistrationForStudent(student.id);
  const reports = store.getReportsForStudent(student.id);
  const streak = computeStudentStreak(reports);
  return {
    ...store.sanitizeStudent(student),
    registrationId: reg ? reg.id : null,
    internshipTitle: reg ? reg.internshipTitle : null,
    companyName: reg ? reg.companyName : null,
    category: reg ? reg.category : null,
    mode: reg ? reg.mode : null,
    paidStatus: reg ? reg.paidStatus : null,
    stipend: reg ? reg.stipend : null,
    duration: reg ? reg.duration : null,
    startDate: reg ? reg.startDate : null,
    endDate: reg ? reg.endDate : null,
    internshalaUrl: reg ? reg.internshalaUrl : null,
    description: reg ? reg.description : null,
    applicationStatus: reg ? reg.applicationStatus : 'Not Submitted',
    adminRemarks: reg ? reg.adminRemarks : '',
    registrationUpdatedAt: reg ? reg.updatedAt : null,
    currentStreak: streak.currentStreak,
    longestStreak: streak.longestStreak,
    reportedToday: streak.reportedToday,
    totalReports: streak.totalReports,
    lastReportDate: streak.lastReportDate,
  };
}

function buildPublicRecordView(store, student) {
  const reg = store.getRegistrationForStudent(student.id);
  const reports = store.getReportsForStudent(student.id);
  const streak = computeStudentStreak(reports);
  return {
    id: student.id,
    fullName: student.fullName,
    registerNumber: student.registerNumber,
    department: student.department,
    degree: student.degree,
    academicYear: student.academicYear,
    internshipTitle: reg ? reg.internshipTitle : null,
    companyName: reg ? reg.companyName : null,
    category: reg ? reg.category : null,
    mode: reg ? reg.mode : null,
    duration: reg ? reg.duration : null,
    internshalaUrl: reg ? reg.internshalaUrl : null,
    applicationStatus: reg ? reg.applicationStatus : 'Not Submitted',
    currentStreak: streak.currentStreak,
    totalReports: streak.totalReports,
  };
}

async function verifyGoogleIdToken(idToken, expectedClientId) {
  if (!idToken || typeof idToken !== 'string') {
    throw new Error('Missing Google credential token.');
  }
  const url = `https://oauth2.googleapis.com/tokeninfo?id_token=${encodeURIComponent(idToken)}`;
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error('Invalid or expired Google Sign-In token.');
  }
  const info = await res.json();
  if (expectedClientId && info.aud !== expectedClientId) {
    throw new Error('Google token audience does not match configured Client ID.');
  }
  if (info.email_verified !== 'true' && info.email_verified !== true) {
    throw new Error('Google account email is not verified.');
  }
  return {
    email: String(info.email || '').trim().toLowerCase(),
    fullName: String(info.name || info.email || 'Google User').trim(),
    googleSub: String(info.sub || ''),
    picture: String(info.picture || ''),
  };
}

function getLanUrls(port) {
  const urls = [];
  const ifaces = os.networkInterfaces();
  for (const name of Object.keys(ifaces)) {
    for (const net of ifaces[name] || []) {
      if (net.family === 'IPv4' && !net.internal) {
        urls.push(`http://${net.address}:${port}`);
      }
    }
  }
  return urls;
}

function filterRecords(records, queryParams) {
  const search = (queryParams.get('search') || '').trim().toLowerCase();
  const department = (queryParams.get('department') || '').trim();
  const category = (queryParams.get('category') || '').trim();
  const status = (queryParams.get('status') || '').trim();
  const paidStatus = (queryParams.get('paidStatus') || '').trim();

  return records.filter((r) => {
    if (search) {
      const hay = [
        r.fullName,
        r.registerNumber,
        r.email,
        r.internshipTitle,
        r.companyName,
        r.category,
        r.department,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      if (!hay.includes(search)) return false;
    }
    if (department && department !== 'All' && r.department !== department) return false;
    if (category && category !== 'All' && r.category !== category) return false;
    if (status && status !== 'All' && r.applicationStatus !== status) return false;
    if (paidStatus && paidStatus !== 'All' && r.paidStatus !== paidStatus) return false;
    return true;
  });
}

function createAppServer(dataFilePath = path.join(__dirname, 'store.json')) {
  const store = new DataStore(dataFilePath);

  function authenticate(req) {
    const authHeader = req.headers.authorization || '';
    const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : null;
    if (!token) return null;
    return verifyToken(token, store.data.secret);
  }

  function requireStudent(req, res) {
    const claims = authenticate(req);
    if (!claims || claims.role !== 'student' || !claims.sub) {
      sendJson(res, 401, { error: 'Student authentication required.' });
      return null;
    }
    const student = store.findStudentById(claims.sub);
    if (!student) {
      sendJson(res, 401, { error: 'Student session is no longer valid.' });
      return null;
    }
    return student;
  }

  function requireAdmin(req, res) {
    const claims = authenticate(req);
    if (!claims) {
      sendJson(res, 401, { error: 'Admin authentication required.' });
      return null;
    }
    if (
      claims.role !== 'admin' ||
      !isAuthorizedAdminIdentity(claims.name, claims.registerNumber)
    ) {
      sendJson(res, 403, { error: 'Forbidden: Admin access restricted to Nishanth BL (25UINT033).' });
      return null;
    }
    return claims;
  }

  const server = http.createServer(async (req, res) => {
    const parsedUrl = new URL(req.url, 'http://localhost');
    const pathname = parsedUrl.pathname;
    const method = req.method.toUpperCase();

    try {
      // --- PUBLIC CONFIG ---
      if (method === 'GET' && pathname === '/api/config') {
        const googleClientId = (
          process.env.GOOGLE_CLIENT_ID ||
          store.data.settings.googleClientId ||
          ''
        ).trim();
        return sendJson(res, 200, {
          platformName: store.data.settings.platformName,
          internshalaBaseUrl: 'https://internshala.com/internships/',
          adminDisplay: {
            name: store.data.admin.name,
            registerNumber: store.data.admin.registerNumber,
          },
          adminPasswordConfigured: Boolean(store.data.admin.passwordHash),
          googleClientId,
          googleOAuthEnabled: Boolean(googleClientId),
          settings: {
            ...store.data.settings,
            googleClientId,
          },
          categories: store.data.categories.filter((c) => c.active),
          allCategories: store.data.categories,
          statuses: REGISTRATION_STATUSES,
          internshalaCatalog: getInternshalaCatalog(),
        });
      }

      // --- PUBLIC: ALL INTERNSHALA TITLES CATALOG ---
      if (method === 'GET' && pathname === '/api/public/catalog') {
        const catalog = getInternshalaCatalog();
        const search = (parsedUrl.searchParams.get('search') || '').trim().toLowerCase();
        const category = (parsedUrl.searchParams.get('category') || '').trim();
        const filtered = catalog.filter((item) => {
          if (category && category !== 'All' && item.category !== category) return false;
          if (
            search &&
            !item.title.toLowerCase().includes(search) &&
            !item.category.toLowerCase().includes(search)
          ) {
            return false;
          }
          return true;
        });
        return sendJson(res, 200, {
          total: filtered.length,
          catalog: filtered,
        });
      }

      // --- PUBLIC: INTERNSHIP DIRECTORY FOR EVERYONE ---
      if (method === 'GET' && pathname === '/api/public/directory') {
        if (store.data.settings.publicDirectoryEnabled === false) {
          return sendJson(res, 403, { error: 'Public directory is currently disabled by Admin.' });
        }
        const allPublic = store.data.students.map((s) => buildPublicRecordView(store, s));
        const filtered = filterRecords(allPublic, parsedUrl.searchParams);
        return sendJson(res, 200, {
          total: filtered.length,
          records: filtered,
          stats: {
            totalStudents: allPublic.length,
            totalInternships: allPublic.filter((r) => Boolean(r.internshipTitle)).length,
          },
        });
      }

      // --- STUDENT SIGNUP ---
      if (method === 'POST' && pathname === '/api/auth/student/signup') {
        const body = await parseJsonBody(req);
        const fullName = String(body.fullName || '').trim();
        const registerNumber = String(body.registerNumber || '').trim().toUpperCase();
        const regKey = normalizeRegNumber(registerNumber);
        const email = String(body.email || '').trim().toLowerCase();
        const password = String(body.password || '');

        if (fullName.length < 2) {
          return sendJson(res, 400, { error: 'Full name must be at least 2 characters.' });
        }
        if (regKey.length < 4) {
          return sendJson(res, 400, { error: 'Please enter a valid Register Number.' });
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          return sendJson(res, 400, { error: 'Please enter a valid email address.' });
        }
        if (password.length < 6) {
          return sendJson(res, 400, { error: 'Password must be at least 6 characters.' });
        }
        if (store.findStudentByReg(regKey)) {
          return sendJson(res, 409, { error: 'Register Number is already registered.' });
        }
        if (store.findStudentByEmail(email)) {
          return sendJson(res, 409, { error: 'Email is already registered.' });
        }

        const now = new Date().toISOString();
        const student = {
          id: crypto.randomUUID(),
          fullName,
          registerNumber,
          regKey,
          email,
          passwordHash: hashPassword(password),
          department: String(body.department || 'Information Technology').trim(),
          degree: String(body.degree || 'B.Tech').trim(),
          academicYear: String(body.academicYear || 'II Year').trim(),
          semester: String(body.semester || 'Semester 3').trim(),
          collegeName: String(body.collegeName || '').trim(),
          mobileNumber: String(body.mobileNumber || '').trim(),
          createdAt: now,
          updatedAt: now,
        };

        store.data.students.push(student);
        store.logActivity(
          `${fullName} (${registerNumber})`,
          'STUDENT_SIGNUP',
          registerNumber,
          'Student account created'
        );
        store.save();

        const token = signToken(
          { sub: student.id, role: 'student', registerNumber: student.registerNumber },
          store.data.secret
        );

        return sendJson(res, 201, {
          token,
          role: 'student',
          user: store.sanitizeStudent(student),
          registration: null,
          reports: [],
          streak: computeStudentStreak([]),
        });
      }

      // --- STUDENT LOGIN ---
      if (method === 'POST' && pathname === '/api/auth/student/login') {
        const body = await parseJsonBody(req);
        const identifier = String(body.identifier || '').trim();
        const password = String(body.password || '');

        if (!identifier || !password) {
          return sendJson(res, 400, { error: 'Register Number / Email and password are required.' });
        }

        const student = identifier.includes('@')
          ? store.findStudentByEmail(identifier)
          : store.findStudentByReg(identifier);

        if (!student) {
          return sendJson(res, 401, { error: 'Invalid Register Number / Email or password.' });
        }
        if (!student.passwordHash && student.authProvider === 'google') {
          return sendJson(res, 401, {
            error: 'This account uses Google Sign-In. Please click "Continue with Google".',
          });
        }
        if (!verifyPassword(password, student.passwordHash)) {
          return sendJson(res, 401, { error: 'Invalid Register Number / Email or password.' });
        }

        const token = signToken(
          { sub: student.id, role: 'student', registerNumber: student.registerNumber },
          store.data.secret
        );
        const registration = store.getRegistrationForStudent(student.id);
        const reports = store.getReportsForStudent(student.id);

        return sendJson(res, 200, {
          token,
          role: 'student',
          user: store.sanitizeStudent(student),
          registration,
          reports,
          streak: computeStudentStreak(reports),
        });
      }

      // --- GOOGLE SIGN-IN (STUDENT) ---
      if (method === 'POST' && pathname === '/api/auth/google') {
        const body = await parseJsonBody(req);
        const configuredClientId = (
          process.env.GOOGLE_CLIENT_ID ||
          store.data.settings.googleClientId ||
          ''
        ).trim();

        let googleProfile;
        if (body.credential) {
          googleProfile = await verifyGoogleIdToken(body.credential, configuredClientId);
        } else if (body.mode === 'google-account' && !configuredClientId) {
          const email = String(body.email || '').trim().toLowerCase();
          const fullName = String(body.fullName || '').trim();
          if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            return sendJson(res, 400, { error: 'Please enter a valid Google email address.' });
          }
          if (fullName.length < 2) {
            return sendJson(res, 400, { error: 'Please enter your Google account display name.' });
          }
          googleProfile = {
            email,
            fullName,
            googleSub: `local_google_${crypto.createHash('sha256').update(email).digest('hex').slice(0, 16)}`,
            picture: '',
          };
        } else {
          return sendJson(res, 400, { error: 'Google credential is required.' });
        }

        const existingStudent = store.findStudentByEmail(googleProfile.email);
        if (existingStudent) {
          existingStudent.googleSub = existingStudent.googleSub || googleProfile.googleSub;
          existingStudent.picture = googleProfile.picture || existingStudent.picture || '';
          existingStudent.authProvider = existingStudent.authProvider || 'google';
          existingStudent.updatedAt = new Date().toISOString();
          store.save();

          const token = signToken(
            {
              sub: existingStudent.id,
              role: 'student',
              registerNumber: existingStudent.registerNumber,
            },
            store.data.secret
          );
          const registration = store.getRegistrationForStudent(existingStudent.id);
          const reports = store.getReportsForStudent(existingStudent.id);

          return sendJson(res, 200, {
            token,
            role: 'student',
            user: store.sanitizeStudent(existingStudent),
            registration,
            reports,
            streak: computeStudentStreak(reports),
          });
        }

        const onboardingToken = signToken(
          {
            purpose: 'google-onboarding',
            ...googleProfile,
          },
          store.data.secret,
          15 * 60 * 1000
        );

        return sendJson(res, 200, {
          needsOnboarding: true,
          onboardingToken,
          googleProfile,
        });
      }

      // --- GOOGLE SIGN-IN: COMPLETE FIRST-TIME STUDENT REGISTRATION ---
      if (method === 'POST' && pathname === '/api/auth/google/complete') {
        const body = await parseJsonBody(req);
        const claims = verifyToken(body.onboardingToken, store.data.secret);
        if (!claims || claims.purpose !== 'google-onboarding' || !claims.email) {
          return sendJson(res, 401, { error: 'Google onboarding session expired. Please sign in with Google again.' });
        }

        const fullName = String(body.fullName || claims.fullName || '').trim();
        const registerNumber = String(body.registerNumber || '').trim().toUpperCase();
        const regKey = normalizeRegNumber(registerNumber);
        const email = String(claims.email).trim().toLowerCase();

        if (fullName.length < 2) {
          return sendJson(res, 400, { error: 'Full name must be at least 2 characters.' });
        }
        if (regKey.length < 4) {
          return sendJson(res, 400, { error: 'Please enter a valid Register Number.' });
        }
        if (store.findStudentByReg(regKey)) {
          return sendJson(res, 409, { error: 'Register Number is already registered.' });
        }
        if (store.findStudentByEmail(email)) {
          return sendJson(res, 409, { error: 'Google email is already registered.' });
        }

        const now = new Date().toISOString();
        const student = {
          id: crypto.randomUUID(),
          fullName,
          registerNumber,
          regKey,
          email,
          passwordHash: null,
          authProvider: 'google',
          googleSub: claims.googleSub || '',
          picture: claims.picture || '',
          department: String(body.department || 'Information Technology').trim(),
          degree: String(body.degree || 'B.Tech').trim(),
          academicYear: String(body.academicYear || 'II Year').trim(),
          semester: String(body.semester || 'Semester 3').trim(),
          collegeName: String(body.collegeName || '').trim(),
          mobileNumber: String(body.mobileNumber || '').trim(),
          createdAt: now,
          updatedAt: now,
        };

        store.data.students.push(student);
        store.logActivity(
          `${fullName} (${registerNumber})`,
          'GOOGLE_SIGNUP',
          registerNumber,
          `Google account linked (${email})`
        );
        store.save();

        const token = signToken(
          { sub: student.id, role: 'student', registerNumber: student.registerNumber },
          store.data.secret
        );

        return sendJson(res, 201, {
          token,
          role: 'student',
          user: store.sanitizeStudent(student),
          registration: null,
          reports: [],
          streak: computeStudentStreak([]),
        });
      }

      // --- GOOGLE SIGN-IN (ADMIN — REQUIRES VERIFIED GOOGLE OAUTH TOKEN & MATCHING ADMIN GOOGLE EMAIL) ---
      if (method === 'POST' && pathname === '/api/auth/google/admin') {
        const body = await parseJsonBody(req);
        const configuredClientId = (
          process.env.GOOGLE_CLIENT_ID ||
          store.data.settings.googleClientId ||
          ''
        ).trim();
        const adminGoogleEmail = (
          process.env.ADMIN_GOOGLE_EMAIL ||
          store.data.admin.googleEmail ||
          ''
        ).trim().toLowerCase();

        if (!configuredClientId || !adminGoogleEmail) {
          return sendJson(res, 412, {
            error: 'Admin Google Sign-In requires Google Client ID & Admin Google Email configured in Admin Settings.',
          });
        }

        const googleProfile = await verifyGoogleIdToken(body.credential, configuredClientId);
        if (googleProfile.email !== adminGoogleEmail) {
          return sendJson(res, 403, {
            error: 'Forbidden: This Google account is not authorized as Admin (Nishanth BL • 25UINT033).',
          });
        }

        const token = signToken(
          {
            sub: 'admin_nishanth',
            role: 'admin',
            name: store.data.admin.name,
            registerNumber: store.data.admin.registerNumber,
          },
          store.data.secret
        );
        store.logActivity(
          'Nishanth BL (25UINT033)',
          'ADMIN_GOOGLE_LOGIN',
          'admin_portal',
          `Signed in via Google (${googleProfile.email})`
        );
        store.save();

        return sendJson(res, 200, {
          token,
          role: 'admin',
          admin: {
            name: store.data.admin.name,
            registerNumber: store.data.admin.registerNumber,
          },
        });
      }

      // --- ADMIN FIRST-TIME SETUP ---
      if (method === 'POST' && pathname === '/api/auth/admin/setup') {
        if (store.data.admin.passwordHash) {
          return sendJson(res, 409, {
            error: 'Admin password is already configured. Please sign in with your password.',
          });
        }
        const body = await parseJsonBody(req);
        const name = String(body.name || '');
        const registerNumber = String(body.registerNumber || '');
        const password = String(body.password || '');

        if (!isAuthorizedAdminIdentity(name, registerNumber)) {
          return sendJson(res, 403, {
            error: 'Unauthorized identity. Admin portal is strictly locked to Nishanth BL (25UINT033).',
          });
        }
        if (password.length < 6) {
          return sendJson(res, 400, { error: 'Admin password must be at least 6 characters.' });
        }

        store.data.admin.passwordHash = hashPassword(password);
        store.data.admin.updatedAt = new Date().toISOString();
        store.logActivity(
          'Nishanth BL (25UINT033)',
          'ADMIN_SETUP',
          'admin_portal',
          'Configured private admin credentials'
        );
        store.save();

        const token = signToken(
          {
            sub: 'admin_nishanth',
            role: 'admin',
            name: store.data.admin.name,
            registerNumber: store.data.admin.registerNumber,
          },
          store.data.secret
        );

        return sendJson(res, 200, {
          token,
          role: 'admin',
          admin: {
            name: store.data.admin.name,
            registerNumber: store.data.admin.registerNumber,
          },
        });
      }

      // --- ADMIN LOGIN (NAME + REGISTER NUMBER ONLY) ---
      if (method === 'POST' && pathname === '/api/auth/admin/login') {
        const body = await parseJsonBody(req);
        const name = String(body.name || '');
        const registerNumber = String(body.registerNumber || '');

        if (!isAuthorizedAdminIdentity(name, registerNumber)) {
          return sendJson(res, 403, {
            error: 'Access Denied. Admin dashboard is exclusively for Nishanth BL (25UINT033).',
          });
        }

        const token = signToken(
          {
            sub: 'admin_nishanth',
            role: 'admin',
            name: store.data.admin.name,
            registerNumber: store.data.admin.registerNumber,
          },
          store.data.secret
        );

        store.logActivity('Nishanth BL (25UINT033)', 'ADMIN_LOGIN', 'admin_portal', 'Signed in');
        store.save();

        return sendJson(res, 200, {
          token,
          role: 'admin',
          admin: {
            name: store.data.admin.name,
            registerNumber: store.data.admin.registerNumber,
          },
        });
      }

      // --- SESSION RESTORE ---
      if (method === 'GET' && pathname === '/api/auth/me') {
        const claims = authenticate(req);
        if (!claims) {
          return sendJson(res, 401, { error: 'Not authenticated.' });
        }
        if (claims.role === 'admin') {
          if (!isAuthorizedAdminIdentity(claims.name, claims.registerNumber)) {
            return sendJson(res, 403, { error: 'Forbidden.' });
          }
          return sendJson(res, 200, {
            role: 'admin',
            admin: {
              name: store.data.admin.name,
              registerNumber: store.data.admin.registerNumber,
            },
          });
        }
        const student = store.findStudentById(claims.sub);
        if (!student) {
          return sendJson(res, 401, { error: 'Session expired.' });
        }
        const registration = store.getRegistrationForStudent(student.id);
        const reports = store.getReportsForStudent(student.id);
        return sendJson(res, 200, {
          role: 'student',
          user: store.sanitizeStudent(student),
          registration,
          reports,
          streak: computeStudentStreak(reports),
        });
      }

      // --- STUDENT: UPDATE PROFILE ---
      if (method === 'PUT' && pathname === '/api/student/profile') {
        const student = requireStudent(req, res);
        if (!student) return;
        const body = await parseJsonBody(req);

        if (body.fullName && String(body.fullName).trim().length >= 2) {
          student.fullName = String(body.fullName).trim();
        }
        if (body.department) student.department = String(body.department).trim();
        if (body.degree) student.degree = String(body.degree).trim();
        if (body.academicYear) student.academicYear = String(body.academicYear).trim();
        if (body.semester) student.semester = String(body.semester).trim();
        if (body.collegeName !== undefined) student.collegeName = String(body.collegeName).trim();
        if (body.mobileNumber !== undefined) student.mobileNumber = String(body.mobileNumber).trim();
        student.updatedAt = new Date().toISOString();

        store.save();
        return sendJson(res, 200, { user: store.sanitizeStudent(student) });
      }

      // --- STUDENT: SUBMIT INTERNSHIP REGISTRATION (ONE INTERNSHIP ONLY) ---
      if (method === 'POST' && pathname === '/api/student/registration') {
        const student = requireStudent(req, res);
        if (!student) return;

        if (!store.data.settings.registrationOpen) {
          return sendJson(res, 403, { error: 'Internship registrations are currently closed by admin.' });
        }

        const existing = store.getRegistrationForStudent(student.id);
        if (existing) {
          return sendJson(res, 409, {
            error:
              'One Student = One Internship Only. You have already registered an internship.',
          });
        }

        const body = await parseJsonBody(req);
        const internshipTitle = String(body.internshipTitle || '').trim();
        const companyName = String(body.companyName || '').trim();
        const category = String(body.category || '').trim();
        const mode = String(body.mode || 'Remote').trim();
        const paidStatus = String(body.paidStatus || 'Paid').trim();
        const stipend = String(body.stipend || '').trim();
        const duration = String(body.duration || '').trim();
        const startDate = String(body.startDate || '').trim();
        const endDate = String(body.endDate || '').trim();
        const internshalaUrl = String(body.internshalaUrl || '').trim();
        const description = String(body.description || '').trim();
        const oneInternshipConfirmed = Boolean(body.oneInternshipConfirmed);

        if (internshipTitle.length < 3) {
          return sendJson(res, 400, { error: 'Internship title must be at least 3 characters.' });
        }
        if (companyName.length < 2) {
          return sendJson(res, 400, { error: 'Company name is required.' });
        }
        if (!category) {
          return sendJson(res, 400, { error: 'Please select an internship domain/category.' });
        }
        if (!duration) {
          return sendJson(res, 400, { error: 'Internship duration is required.' });
        }
        if (internshalaUrl && !isValidInternshalaUrl(internshalaUrl)) {
          return sendJson(res, 400, {
            error: 'Internshala URL must be a valid https://internshala.com/... link.',
          });
        }
        if (!oneInternshipConfirmed) {
          return sendJson(res, 400, {
            error: 'You must confirm the One Internship Per Student policy.',
          });
        }

        const now = new Date().toISOString();
        const reg = {
          id: crypto.randomUUID(),
          studentId: student.id,
          internshipTitle,
          companyName,
          category,
          mode,
          paidStatus,
          stipend: paidStatus === 'Unpaid' ? 'Unpaid' : stipend || 'As per Internshala',
          duration,
          startDate,
          endDate,
          internshalaUrl: internshalaUrl || 'https://internshala.com/internships/',
          description,
          applicationStatus: 'Pending',
          adminRemarks: '',
          oneInternshipConfirmed: true,
          createdAt: now,
          updatedAt: now,
        };

        store.data.registrations.push(reg);
        store.logActivity(
          `${student.fullName} (${student.registerNumber})`,
          'INTERNSHIP_SUBMITTED',
          internshipTitle,
          `${companyName} • ${category}`
        );
        store.save();

        return sendJson(res, 201, { registration: reg });
      }

      // --- STUDENT: REVISE INTERNSHIP (ONLY WHEN REVISION REQUESTED) ---
      if (method === 'PUT' && pathname === '/api/student/registration') {
        const student = requireStudent(req, res);
        if (!student) return;

        const existing = store.getRegistrationForStudent(student.id);
        if (!existing) {
          return sendJson(res, 404, { error: 'No internship registration found to revise.' });
        }
        if (existing.applicationStatus !== 'Revision Requested') {
          return sendJson(res, 403, {
            error: 'Internship details can only be revised when Admin sets status to Revision Requested.',
          });
        }

        const body = await parseJsonBody(req);
        const internshipTitle = String(body.internshipTitle || existing.internshipTitle).trim();
        const companyName = String(body.companyName || existing.companyName).trim();
        const category = String(body.category || existing.category).trim();
        const mode = String(body.mode || existing.mode).trim();
        const paidStatus = String(body.paidStatus || existing.paidStatus).trim();
        const stipend = String(body.stipend || existing.stipend).trim();
        const duration = String(body.duration || existing.duration).trim();
        const startDate = String(body.startDate ?? existing.startDate).trim();
        const endDate = String(body.endDate ?? existing.endDate).trim();
        const internshalaUrl = String(body.internshalaUrl || existing.internshalaUrl).trim();
        const description = String(body.description ?? existing.description).trim();

        if (internshalaUrl && !isValidInternshalaUrl(internshalaUrl)) {
          return sendJson(res, 400, {
            error: 'Internshala URL must be a valid https://internshala.com/... link.',
          });
        }

        Object.assign(existing, {
          internshipTitle,
          companyName,
          category,
          mode,
          paidStatus,
          stipend: paidStatus === 'Unpaid' ? 'Unpaid' : stipend,
          duration,
          startDate,
          endDate,
          internshalaUrl,
          description,
          applicationStatus: 'Pending',
          updatedAt: new Date().toISOString(),
        });

        store.logActivity(
          `${student.fullName} (${student.registerNumber})`,
          'INTERNSHIP_REVISED',
          internshipTitle,
          'Resubmitted after revision request'
        );
        store.save();
        return sendJson(res, 200, { registration: existing });
      }

      // --- STUDENT: SUBMIT DAILY REPORT (MAINTAINS STREAK) ---
      if (method === 'POST' && pathname === '/api/student/daily-reports') {
        const student = requireStudent(req, res);
        if (!student) return;

        const body = await parseJsonBody(req);
        const reportDate = toDateKey(body.reportDate || new Date());
        const tasksCompleted = String(body.tasksCompleted || '').trim();
        const hoursSpent = Number(body.hoursSpent);
        const learnings = String(body.learnings || '').trim();
        const blockers = String(body.blockers || '').trim();
        const progressPercent = Math.min(
          100,
          Math.max(0, Number.isFinite(Number(body.progressPercent)) ? Number(body.progressPercent) : 0)
        );

        if (!reportDate) {
          return sendJson(res, 400, { error: 'Invalid report date (expected YYYY-MM-DD).' });
        }
        const maxFuture = toDateKey(new Date(Date.now() + 24 * 60 * 60 * 1000));
        if (reportDate > maxFuture) {
          return sendJson(res, 400, { error: 'Cannot log a daily report for a future date.' });
        }
        if (tasksCompleted.length < 5) {
          return sendJson(res, 400, { error: 'Please describe the tasks completed (at least 5 characters).' });
        }
        if (!Number.isFinite(hoursSpent) || hoursSpent <= 0 || hoursSpent > 24) {
          return sendJson(res, 400, { error: 'Hours spent must be between 0.5 and 24.' });
        }

        const now = new Date().toISOString();
        const existingIdx = store.data.dailyReports.findIndex(
          (r) => r.studentId === student.id && r.reportDate === reportDate
        );

        let savedReport;
        if (existingIdx >= 0) {
          savedReport = {
            ...store.data.dailyReports[existingIdx],
            tasksCompleted,
            hoursSpent,
            learnings,
            blockers,
            progressPercent,
            updatedAt: now,
          };
          store.data.dailyReports[existingIdx] = savedReport;
        } else {
          savedReport = {
            id: crypto.randomUUID(),
            studentId: student.id,
            reportDate,
            tasksCompleted,
            hoursSpent,
            learnings,
            blockers,
            progressPercent,
            createdAt: now,
            updatedAt: now,
          };
          store.data.dailyReports.push(savedReport);
        }

        const reports = store.getReportsForStudent(student.id);
        const streak = computeStudentStreak(reports);

        store.logActivity(
          `${student.fullName} (${student.registerNumber})`,
          'DAILY_REPORT_LOGGED',
          reportDate,
          `Streak: ${streak.currentStreak}d • ${hoursSpent}h`
        );
        store.save();

        return sendJson(res, 201, {
          report: savedReport,
          reports,
          streak,
        });
      }

      // --- STUDENT: DELETE DAILY REPORT ---
      if (method === 'DELETE' && pathname.startsWith('/api/student/daily-reports/')) {
        const student = requireStudent(req, res);
        if (!student) return;

        const reportId = pathname.split('/').pop();
        const idx = store.data.dailyReports.findIndex(
          (r) => r.id === reportId && r.studentId === student.id
        );
        if (idx < 0) {
          return sendJson(res, 404, { error: 'Daily report not found.' });
        }
        store.data.dailyReports.splice(idx, 1);
        store.save();

        const reports = store.getReportsForStudent(student.id);
        return sendJson(res, 200, {
          reports,
          streak: computeStudentStreak(reports),
        });
      }

      // --- ADMIN: DASHBOARD & STUDENT RECORDS ---
      if (method === 'GET' && pathname === '/api/admin/dashboard') {
        const admin = requireAdmin(req, res);
        if (!admin) return;

        const allRecords = store.data.students.map((s) => buildStudentRecordView(store, s));
        const filtered = filterRecords(allRecords, parsedUrl.searchParams);

        const statusCounts = {};
        REGISTRATION_STATUSES.forEach((st) => (statusCounts[st] = 0));
        statusCounts['Not Submitted'] = 0;

        const categoryCounts = {};
        let paidCount = 0;
        let unpaidCount = 0;
        let activeStreaksToday = 0;

        for (const r of allRecords) {
          statusCounts[r.applicationStatus] = (statusCounts[r.applicationStatus] || 0) + 1;
          if (r.category) {
            categoryCounts[r.category] = (categoryCounts[r.category] || 0) + 1;
          }
          if (r.paidStatus === 'Paid') paidCount += 1;
          if (r.paidStatus === 'Unpaid') unpaidCount += 1;
          if (r.reportedToday) activeStreaksToday += 1;
        }

        const topStreaks = [...allRecords]
          .sort((a, b) => b.currentStreak - a.currentStreak || b.totalReports - a.totalReports)
          .slice(0, 5)
          .map((r) => ({
            id: r.id,
            fullName: r.fullName,
            registerNumber: r.registerNumber,
            internshipTitle: r.internshipTitle,
            currentStreak: r.currentStreak,
            totalReports: r.totalReports,
          }));

        return sendJson(res, 200, {
          stats: {
            totalStudents: store.data.students.length,
            totalRegistrations: store.data.registrations.length,
            activeStreaksToday,
            totalDailyReports: store.data.dailyReports.length,
            paidCount,
            unpaidCount,
            statusCounts,
            categoryCounts,
          },
          topStreaks,
          records: filtered,
          activityLogs: store.data.activityLogs.slice(0, 40),
          settings: store.data.settings,
          adminGoogleEmail: store.data.admin.googleEmail || '',
          categories: store.data.categories,
        });
      }

      // --- ADMIN: STUDENT DETAIL + DAILY REPORTS ---
      if (method === 'GET' && pathname.startsWith('/api/admin/students/')) {
        const admin = requireAdmin(req, res);
        if (!admin) return;

        const studentId = pathname.split('/').pop();
        const student = store.findStudentById(studentId);
        if (!student) {
          return sendJson(res, 404, { error: 'Student not found.' });
        }
        const registration = store.getRegistrationForStudent(student.id);
        const reports = store.getReportsForStudent(student.id);
        return sendJson(res, 200, {
          student: store.sanitizeStudent(student),
          registration,
          reports,
          streak: computeStudentStreak(reports),
        });
      }

      // --- ADMIN: UPDATE INTERNSHIP STATUS ---
      if (
        method === 'PATCH' &&
        pathname.startsWith('/api/admin/registrations/') &&
        pathname.endsWith('/status')
      ) {
        const admin = requireAdmin(req, res);
        if (!admin) return;

        const parts = pathname.split('/');
        const studentId = parts[parts.length - 2];
        const reg = store.getRegistrationForStudent(studentId);
        const student = store.findStudentById(studentId);

        if (!reg || !student) {
          return sendJson(res, 404, { error: 'Student internship registration not found.' });
        }

        const body = await parseJsonBody(req);
        const status = String(body.applicationStatus || '').trim();
        const adminRemarks = String(body.adminRemarks || '').trim();

        if (!REGISTRATION_STATUSES.includes(status)) {
          return sendJson(res, 400, { error: 'Invalid application status.' });
        }

        reg.applicationStatus = status;
        reg.adminRemarks = adminRemarks;
        reg.updatedAt = new Date().toISOString();

        store.logActivity(
          `${admin.name} (${admin.registerNumber})`,
          'STATUS_UPDATED',
          `${student.registerNumber} • ${reg.internshipTitle}`,
          `Status -> ${status}`
        );
        store.save();

        return sendJson(res, 200, { registration: reg });
      }

      // --- ADMIN: MANAGE CATEGORIES ---
      if (method === 'POST' && pathname === '/api/admin/categories') {
        const admin = requireAdmin(req, res);
        if (!admin) return;

        const body = await parseJsonBody(req);
        const operation = String(body.operation || 'upsert');

        if (operation === 'delete') {
          const id = String(body.id || '');
          store.data.categories = store.data.categories.filter((c) => c.id !== id);
          store.logActivity(`${admin.name} (${admin.registerNumber})`, 'CATEGORY_DELETED', id);
          store.save();
          return sendJson(res, 200, { categories: store.data.categories });
        }

        const name = String(body.name || '').trim();
        if (name.length < 2) {
          return sendJson(res, 400, { error: 'Category name must be at least 2 characters.' });
        }
        const id = String(body.id || slugify(name));
        const active = body.active !== undefined ? Boolean(body.active) : true;

        const idx = store.data.categories.findIndex((c) => c.id === id);
        if (idx >= 0) {
          store.data.categories[idx].name = name;
          store.data.categories[idx].active = active;
        } else {
          store.data.categories.push({
            id,
            name,
            active,
            sortOrder: store.data.categories.length + 1,
          });
        }
        store.logActivity(`${admin.name} (${admin.registerNumber})`, 'CATEGORY_UPDATED', name);
        store.save();
        return sendJson(res, 200, { categories: store.data.categories });
      }

      // --- ADMIN: SETTINGS ---
      if (method === 'PATCH' && pathname === '/api/admin/settings') {
        const admin = requireAdmin(req, res);
        if (!admin) return;

        const body = await parseJsonBody(req);
        if (body.registrationOpen !== undefined) {
          store.data.settings.registrationOpen = Boolean(body.registrationOpen);
        }
        if (body.allowStudentRevision !== undefined) {
          store.data.settings.allowStudentRevision = Boolean(body.allowStudentRevision);
        }
        if (body.publicDirectoryEnabled !== undefined) {
          store.data.settings.publicDirectoryEnabled = Boolean(body.publicDirectoryEnabled);
        }
        if (body.googleClientId !== undefined) {
          store.data.settings.googleClientId = String(body.googleClientId).trim();
        }
        if (body.adminGoogleEmail !== undefined) {
          store.data.admin.googleEmail = String(body.adminGoogleEmail).trim().toLowerCase();
        }
        store.logActivity(
          `${admin.name} (${admin.registerNumber})`,
          'SETTINGS_UPDATED',
          'global',
          `Registration Open: ${store.data.settings.registrationOpen}`
        );
        store.save();
        return sendJson(res, 200, {
          settings: store.data.settings,
          adminGoogleEmail: store.data.admin.googleEmail || '',
        });
      }

      // --- ADMIN: CHANGE PASSWORD ---
      if (method === 'POST' && pathname === '/api/admin/change-password') {
        const admin = requireAdmin(req, res);
        if (!admin) return;

        const body = await parseJsonBody(req);
        const currentPassword = String(body.currentPassword || '');
        const newPassword = String(body.newPassword || '');
        if (!verifyPassword(currentPassword, store.data.admin.passwordHash)) {
          return sendJson(res, 401, { error: 'Current password is incorrect.' });
        }
        if (newPassword.length < 6) {
          return sendJson(res, 400, { error: 'New password must be at least 6 characters.' });
        }
        store.data.admin.passwordHash = hashPassword(newPassword);
        store.data.admin.updatedAt = new Date().toISOString();
        store.save();
        return sendJson(res, 200, { success: true });
      }

      // --- ADMIN: EXPORT EXCEL (.xlsx) ---
      if (method === 'GET' && pathname === '/api/admin/export/excel') {
        const admin = requireAdmin(req, res);
        if (!admin) return;

        const allRecords = store.data.students.map((s) => buildStudentRecordView(store, s));
        const filtered = filterRecords(allRecords, parsedUrl.searchParams);
        const buffer = generateExcelBuffer(filtered);

        store.logActivity(
          `${admin.name} (${admin.registerNumber})`,
          'EXPORT_EXCEL',
          `${filtered.length} records`
        );
        store.save();

        const stamp = toDateKey(new Date());
        return sendBinary(
          res,
          200,
          'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
          `internpath_students_${stamp}.xlsx`,
          buffer
        );
      }

      // --- ADMIN: EXPORT PDF (.pdf) ---
      if (method === 'GET' && pathname === '/api/admin/export/pdf') {
        const admin = requireAdmin(req, res);
        if (!admin) return;

        const allRecords = store.data.students.map((s) => buildStudentRecordView(store, s));
        const filtered = filterRecords(allRecords, parsedUrl.searchParams);
        const buffer = generatePdfBuffer(filtered);

        store.logActivity(
          `${admin.name} (${admin.registerNumber})`,
          'EXPORT_PDF',
          `${filtered.length} records`
        );
        store.save();

        const stamp = toDateKey(new Date());
        return sendBinary(
          res,
          200,
          'application/pdf',
          `internpath_students_${stamp}.pdf`,
          buffer
        );
      }

      // --- ADMIN: PREVIEW SINGLE-FOLDER SOURCE FILES ---
      if (method === 'GET' && pathname === '/api/admin/source-preview') {
        const admin = requireAdmin(req, res);
        if (!admin) return;

        const sourceFiles = [
          'README.md',
          '.gitignore',
          'package.json',
          'start-internpath.bat',
          'server.js',
          'auth.js',
          'store.js',
          'catalog.js',
          'export.js',
          'index.html',
          'styles.css',
          'app.js',
          'server.test.js',
        ];
        const files = sourceFiles
          .filter((name) => fs.existsSync(path.join(__dirname, name)))
          .map((name) => {
            const content = fs.readFileSync(path.join(__dirname, name), 'utf8');
            return {
              name,
              size: Buffer.byteLength(content, 'utf8'),
              lines: content.split(/\r?\n/).length,
              content,
            };
          });
        return sendJson(res, 200, { folder: 'internpath-single', files });
      }

      // --- ADMIN: EXPORT SINGLE-FOLDER SOURCE CODE (.zip) ---
      if (method === 'GET' && pathname === '/api/admin/export/source-zip') {
        const admin = requireAdmin(req, res);
        if (!admin) return;

        const sourceFiles = [
          'README.md',
          '.gitignore',
          'package.json',
          'start-internpath.bat',
          'server.js',
          'auth.js',
          'store.js',
          'catalog.js',
          'export.js',
          'index.html',
          'styles.css',
          'app.js',
          'server.test.js',
        ];
        const entries = sourceFiles
          .filter((name) => fs.existsSync(path.join(__dirname, name)))
          .map((name) => ({
            name: `internpath-single/${name}`,
            data: fs.readFileSync(path.join(__dirname, name)),
          }));
        const buffer = buildZip(entries);

        store.logActivity(
          `${admin.name} (${admin.registerNumber})`,
          'EXPORT_SOURCE_ZIP',
          `${entries.length} source files`
        );
        store.save();

        return sendBinary(
          res,
          200,
          'application/zip',
          'internpath-single.zip',
          buffer
        );
      }

      // --- STATIC ASSETS & SPA FALLBACK (STRICT WHITELIST) ---
      if (method === 'GET' && pathname === '/favicon.ico') {
        res.writeHead(204);
        return res.end();
      }
      if (method === 'GET' && !pathname.startsWith('/api/')) {
        const requested = pathname === '/' ? '/index.html' : pathname;
        const targetFile = PUBLIC_ASSETS.has(requested) ? requested.slice(1) : 'index.html';
        const targetPath = path.join(PUBLIC_DIR, targetFile);
        const ext = path.extname(targetPath).toLowerCase();
        const contentType = MIME_TYPES[ext] || 'application/octet-stream';
        const content = fs.readFileSync(targetPath);
        res.writeHead(200, { 'Content-Type': contentType });
        return res.end(content);
      }

      return sendJson(res, 404, { error: 'Endpoint not found.' });
    } catch (err) {
      return sendJson(res, 500, { error: err.message || 'Internal server error.' });
    }
  });

  return { server, store };
}

if (require.main === module) {
  const port = Number(process.env.PORT) || 3000;
  const host = process.env.HOST || '0.0.0.0';
  const { server } = createAppServer();
  server.listen(port, host, () => {
    const lanUrls = getLanUrls(port);
    console.log(`InternPath Web running publicly on port ${port}:`);
    console.log(`  Local:   http://localhost:${port}`);
    lanUrls.forEach((u) => console.log(`  Network: ${u}`));
  });
}

module.exports = { createAppServer };
