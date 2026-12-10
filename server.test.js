const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const { createAppServer } = require('./server');
const { computeStudentStreak } = require('./store');

function makeTempDbPath() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'internpath-test-'));
  return { dir, file: path.join(dir, 'store.json') };
}

async function reqJson(baseUrl, pathname, options = {}) {
  const headers = { ...(options.headers || {}) };
  if (options.token) headers.Authorization = `Bearer ${options.token}`;
  let body;
  if (options.body !== undefined) {
    headers['Content-Type'] = 'application/json';
    body = JSON.stringify(options.body);
  }
  const res = await fetch(`${baseUrl}${pathname}`, {
    method: options.method || 'GET',
    headers,
    body,
  });
  const data = await res.json().catch(() => ({}));
  return { status: res.status, data };
}

test('computeStudentStreak accurately calculates current and longest streaks', () => {
  const streak = computeStudentStreak(
    [
      { reportDate: '2026-12-01' },
      { reportDate: '2026-12-02' },
      { reportDate: '2026-12-05' },
      { reportDate: '2026-12-06' },
      { reportDate: '2026-12-07' },
    ],
    '2026-12-07'
  );
  assert.equal(streak.currentStreak, 3);
  assert.equal(streak.longestStreak, 3);
  assert.equal(streak.reportedToday, true);

  const staleStreak = computeStudentStreak(
    [{ reportDate: '2026-12-01' }, { reportDate: '2026-12-02' }],
    '2026-12-07'
  );
  assert.equal(staleStreak.currentStreak, 0);
  assert.equal(staleStreak.longestStreak, 2);
  assert.equal(staleStreak.reportedToday, false);
});

test('End-to-end Student Registration, One-Internship Rule, Daily Reports, Admin Security & Exports', async (t) => {
  const { dir, file } = makeTempDbPath();
  const { server } = createAppServer(file);

  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();
  const baseUrl = `http://127.0.0.1:${port}`;

  t.after(() => {
    server.close();
    fs.rmSync(dir, { recursive: true, force: true });
  });

  // 1. Public config
  const cfgRes = await reqJson(baseUrl, '/api/config');
  assert.equal(cfgRes.status, 200);
  assert.equal(cfgRes.data.adminPasswordConfigured, false);

  // 2. Student Signup
  const stuSignup = await reqJson(baseUrl, '/api/auth/student/signup', {
    method: 'POST',
    body: {
      fullName: 'Kiran Kumar',
      registerNumber: '25UINT042',
      email: 'kiran@college.edu',
      password: 'password123',
      department: 'Information Technology',
      degree: 'B.Tech',
      academicYear: 'II Year',
      semester: 'Semester 3',
    },
  });
  assert.equal(stuSignup.status, 201);
  assert.ok(stuSignup.data.token);
  const stuToken = stuSignup.data.token;
  const studentId = stuSignup.data.user.id;

  // Duplicate register number rejected
  const dupSignup = await reqJson(baseUrl, '/api/auth/student/signup', {
    method: 'POST',
    body: {
      fullName: 'Other Student',
      registerNumber: '25UINT042',
      email: 'other@college.edu',
      password: 'password123',
    },
  });
  assert.equal(dupSignup.status, 409);

  // 3. Student submits 1 internship (invalid Internshala URL rejected)
  const badUrlReg = await reqJson(baseUrl, '/api/student/registration', {
    method: 'POST',
    token: stuToken,
    body: {
      internshipTitle: 'Backend Node Intern',
      companyName: 'CloudCraft',
      category: 'Web Development',
      mode: 'Remote',
      paidStatus: 'Paid',
      stipend: '₹10,000/month',
      duration: '8 Weeks',
      internshalaUrl: 'https://evil-site.example.com/job',
      oneInternshipConfirmed: true,
    },
  });
  assert.equal(badUrlReg.status, 400);

  const validReg = await reqJson(baseUrl, '/api/student/registration', {
    method: 'POST',
    token: stuToken,
    body: {
      internshipTitle: 'Backend Node Intern',
      companyName: 'CloudCraft',
      category: 'Web Development',
      mode: 'Remote',
      paidStatus: 'Paid',
      stipend: '₹10,000/month',
      duration: '8 Weeks',
      internshalaUrl: 'https://internshala.com/internship/detail/backend-node-intern',
      oneInternshipConfirmed: true,
    },
  });
  assert.equal(validReg.status, 201);
  assert.equal(validReg.data.registration.applicationStatus, 'Pending');

  // Second internship rejected (One Student = One Internship Only)
  const secondReg = await reqJson(baseUrl, '/api/student/registration', {
    method: 'POST',
    token: stuToken,
    body: {
      internshipTitle: 'Second Intern',
      companyName: 'OtherCo',
      category: 'Python Development',
      duration: '4 Weeks',
      oneInternshipConfirmed: true,
    },
  });
  assert.equal(secondReg.status, 409);

  // 4. Student submits daily reports and grows streak
  const today = new Date();
  const yesterday = new Date(today.getTime() - 86400000);
  const fmt = (d) =>
    `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

  const r1 = await reqJson(baseUrl, '/api/student/daily-reports', {
    method: 'POST',
    token: stuToken,
    body: {
      reportDate: fmt(yesterday),
      tasksCompleted: 'Set up Express API scaffolding and database schema',
      hoursSpent: 4,
      learnings: 'REST routing',
      progressPercent: 20,
    },
  });
  assert.equal(r1.status, 201);
  assert.equal(r1.data.streak.currentStreak, 1);

  const r2 = await reqJson(baseUrl, '/api/student/daily-reports', {
    method: 'POST',
    token: stuToken,
    body: {
      reportDate: fmt(today),
      tasksCompleted: 'Implemented auth middleware and unit tests',
      hoursSpent: 5,
      learnings: 'HMAC token verification',
      progressPercent: 40,
    },
  });
  assert.equal(r2.status, 201);
  assert.equal(r2.data.streak.currentStreak, 2);
  assert.equal(r2.data.streak.reportedToday, true);

  // 5. Student token CANNOT access admin routes
  const stuTryAdmin = await reqJson(baseUrl, '/api/admin/dashboard', { token: stuToken });
  assert.equal(stuTryAdmin.status, 403);

  // Unauthorized person CANNOT access admin
  const wrongAdminLogin = await reqJson(baseUrl, '/api/auth/admin/login', {
    method: 'POST',
    body: {
      name: 'Random Person',
      registerNumber: '25UINT999',
    },
  });
  assert.equal(wrongAdminLogin.status, 403);

  // 6. Authorized Admin Login (Name + Register Number only: Nishanth BL + 25UINT033)
  const adminLogin = await reqJson(baseUrl, '/api/auth/admin/login', {
    method: 'POST',
    body: {
      name: 'NISAHNTH BL',
      registerNumber: '25UINT033',
    },
  });
  assert.equal(adminLogin.status, 200);
  const adminToken = adminLogin.data.token;

  // Admin can view student list & internship title
  const adminDash = await reqJson(baseUrl, '/api/admin/dashboard', { token: adminToken });
  assert.equal(adminDash.status, 200);
  assert.equal(adminDash.data.records.length, 1);
  assert.equal(adminDash.data.records[0].internshipTitle, 'Backend Node Intern');
  assert.equal(adminDash.data.records[0].currentStreak, 2);
  assert.equal(adminDash.data.records[0].totalReports, 2);

  // Admin inspects student daily reports & updates status to Revision Requested -> student revises
  const detail = await reqJson(baseUrl, `/api/admin/students/${studentId}`, { token: adminToken });
  assert.equal(detail.status, 200);
  assert.equal(detail.data.reports.length, 2);

  const patchStatus = await reqJson(baseUrl, `/api/admin/registrations/${studentId}/status`, {
    method: 'PATCH',
    token: adminToken,
    body: { applicationStatus: 'Revision Requested', adminRemarks: 'Clarify duration' },
  });
  assert.equal(patchStatus.status, 200);
  assert.equal(patchStatus.data.registration.applicationStatus, 'Revision Requested');

  const reviseRes = await reqJson(baseUrl, '/api/student/registration', {
    method: 'PUT',
    token: stuToken,
    body: { duration: '12 Weeks' },
  });
  assert.equal(reviseRes.status, 200);
  assert.equal(reviseRes.data.registration.applicationStatus, 'Pending');
  assert.equal(reviseRes.data.registration.duration, '12 Weeks');

  // 7. Admin Excel (.xlsx) & PDF (.pdf) Exports
  const xlsxRes = await fetch(`${baseUrl}/api/admin/export/excel`, {
    headers: { Authorization: `Bearer ${adminToken}` },
  });
  assert.equal(xlsxRes.status, 200);
  const xlsxBuf = Buffer.from(await xlsxRes.arrayBuffer());
  assert.equal(xlsxBuf.slice(0, 2).toString('utf8'), 'PK'); // Valid ZIP/XLSX magic header

  const pdfRes = await fetch(`${baseUrl}/api/admin/export/pdf`, {
    headers: { Authorization: `Bearer ${adminToken}` },
  });
  assert.equal(pdfRes.status, 200);
  const pdfBuf = Buffer.from(await pdfRes.arrayBuffer());
  assert.equal(pdfBuf.slice(0, 8).toString('utf8'), '%PDF-1.4');

  const zipStuRes = await fetch(`${baseUrl}/api/admin/export/source-zip`, {
    headers: { Authorization: `Bearer ${stuToken}` },
  });
  assert.equal(zipStuRes.status, 403);

  const zipAdminRes = await fetch(`${baseUrl}/api/admin/export/source-zip`, {
    headers: { Authorization: `Bearer ${adminToken}` },
  });
  assert.equal(zipAdminRes.status, 200);
  const zipBuf = Buffer.from(await zipAdminRes.arrayBuffer());
  assert.equal(zipBuf.slice(0, 2).toString('utf8'), 'PK');

  // 8. Public Internshala Titles Catalog & Public Directory (no auth required, no private emails exposed)
  const pubCat = await reqJson(baseUrl, '/api/public/catalog');
  assert.equal(pubCat.status, 200);
  assert.ok(pubCat.data.catalog.length >= 60);

  const pubDir = await reqJson(baseUrl, '/api/public/directory');
  assert.equal(pubDir.status, 200);
  assert.equal(pubDir.data.records.length, 1);
  assert.equal(pubDir.data.records[0].internshipTitle, 'Backend Node Intern');
  assert.equal(pubDir.data.records[0].email, undefined);
  assert.equal(pubDir.data.records[0].mobileNumber, undefined);

  // 9. Google Sign-In onboarding & returning Google Sign-In
  const gInit = await reqJson(baseUrl, '/api/auth/google', {
    method: 'POST',
    body: {
      mode: 'google-account',
      email: 'priya.google@gmail.com',
      fullName: 'Priya Sharma',
    },
  });
  assert.equal(gInit.status, 200);
  assert.equal(gInit.data.needsOnboarding, true);
  assert.ok(gInit.data.onboardingToken);

  const gComplete = await reqJson(baseUrl, '/api/auth/google/complete', {
    method: 'POST',
    body: {
      onboardingToken: gInit.data.onboardingToken,
      fullName: 'Priya Sharma',
      registerNumber: '25UINT077',
      department: 'Computer Science and Engineering',
      degree: 'B.Tech',
      academicYear: 'II Year',
      semester: 'Semester 3',
    },
  });
  assert.equal(gComplete.status, 201);
  assert.ok(gComplete.data.token);
  assert.equal(gComplete.data.user.email, 'priya.google@gmail.com');

  const gReturn = await reqJson(baseUrl, '/api/auth/google', {
    method: 'POST',
    body: {
      mode: 'google-account',
      email: 'priya.google@gmail.com',
      fullName: 'Priya Sharma',
    },
  });
  assert.equal(gReturn.status, 200);
  assert.ok(gReturn.data.token);
  assert.equal(gReturn.data.user.registerNumber, '25UINT077');
});
