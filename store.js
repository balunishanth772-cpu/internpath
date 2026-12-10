const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { normalizeRegNumber } = require('./auth');

const DEFAULT_CATEGORIES = [
  'Java Development',
  'Python Development',
  'Web Development',
  'Full Stack Development',
  'Android Development',
  'Flutter Development',
  'UI/UX Design',
  'Data Analytics',
  'Data Science',
  'Artificial Intelligence',
  'Machine Learning',
  'Cloud Computing',
  'Cybersecurity',
  'Software Testing',
  'Digital Marketing',
  'Other',
];

const REGISTRATION_STATUSES = [
  'Pending',
  'Selected',
  'Completed',
  'Revision Requested',
  'Rejected',
];

function slugify(name) {
  return String(name || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_|_$/g, '');
}

function toDateKey(dateInput) {
  if (typeof dateInput === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(dateInput.trim())) {
    return dateInput.trim();
  }
  const d = dateInput ? new Date(dateInput) : new Date();
  if (Number.isNaN(d.getTime())) return null;
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function addDays(dateKey, delta) {
  const [y, m, d] = dateKey.split('-').map(Number);
  const utc = Date.UTC(y, m - 1, d + delta);
  const dt = new Date(utc);
  const yy = dt.getUTCFullYear();
  const mm = String(dt.getUTCMonth() + 1).padStart(2, '0');
  const dd = String(dt.getUTCDate()).padStart(2, '0');
  return `${yy}-${mm}-${dd}`;
}

function computeStudentStreak(reports, todayOverride) {
  const todayKey = toDateKey(todayOverride || new Date());
  const yesterdayKey = addDays(todayKey, -1);

  const uniqueDates = Array.from(
    new Set((reports || []).map((r) => r.reportDate).filter(Boolean))
  ).sort();

  const dateSet = new Set(uniqueDates);
  const reportedToday = dateSet.has(todayKey);

  // Longest streak across all historical dates
  let longestStreak = 0;
  let run = 0;
  let prev = null;
  for (const d of uniqueDates) {
    if (prev && addDays(prev, 1) === d) {
      run += 1;
    } else {
      run = 1;
    }
    if (run > longestStreak) longestStreak = run;
    prev = d;
  }

  // Current streak: anchored at today if reported today, else yesterday if reported yesterday
  let currentStreak = 0;
  let cursor = dateSet.has(todayKey)
    ? todayKey
    : dateSet.has(yesterdayKey)
      ? yesterdayKey
      : null;

  while (cursor && dateSet.has(cursor)) {
    currentStreak += 1;
    cursor = addDays(cursor, -1);
  }

  return {
    currentStreak,
    longestStreak,
    reportedToday,
    totalReports: (reports || []).length,
    lastReportDate: uniqueDates.length ? uniqueDates[uniqueDates.length - 1] : null,
    activeDates: uniqueDates,
  };
}

function isValidInternshalaUrl(rawUrl) {
  if (!rawUrl || typeof rawUrl !== 'string') return false;
  try {
    const parsed = new URL(rawUrl.trim());
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return false;
    const host = parsed.hostname.toLowerCase();
    return host === 'internshala.com' || host.endsWith('.internshala.com');
  } catch {
    return false;
  }
}

function createInitialData() {
  return {
    secret: process.env.INTERNPATH_SECRET || crypto.randomBytes(32).toString('hex'),
    admin: {
      name: 'Nishanth BL',
      registerNumber: '25UINT033',
      googleEmail: process.env.ADMIN_GOOGLE_EMAIL || '',
      passwordHash: null,
      updatedAt: new Date().toISOString(),
    },
    settings: {
      registrationOpen: true,
      allowStudentRevision: true,
      oneInternshipRuleEnforced: true,
      publicDirectoryEnabled: true,
      googleClientId: process.env.GOOGLE_CLIENT_ID || '',
      platformName: 'InternPath – Learn. Grow. Succeed.',
    },
    categories: DEFAULT_CATEGORIES.map((name, idx) => ({
      id: slugify(name),
      name,
      active: true,
      sortOrder: idx + 1,
    })),
    students: [],
    registrations: [],
    dailyReports: [],
    activityLogs: [],
  };
}

class DataStore {
  constructor(filePath) {
    this.filePath = filePath;
    this.dirPath = path.dirname(filePath);
    if (!fs.existsSync(this.dirPath)) {
      fs.mkdirSync(this.dirPath, { recursive: true });
    }
    if (!fs.existsSync(this.filePath)) {
      this.data = createInitialData();
      this.save();
    } else {
      try {
        const raw = fs.readFileSync(this.filePath, 'utf8');
        this.data = JSON.parse(raw);
        if (!this.data.secret) {
          this.data.secret = crypto.randomBytes(32).toString('hex');
          this.save();
        }
      } catch {
        this.data = createInitialData();
        this.save();
      }
    }
  }

  save() {
    const tmpPath = `${this.filePath}.${process.pid}.tmp`;
    fs.writeFileSync(tmpPath, JSON.stringify(this.data, null, 2), 'utf8');
    fs.renameSync(tmpPath, this.filePath);
  }

  logActivity(actor, action, target, details = '') {
    this.data.activityLogs.unshift({
      id: crypto.randomUUID(),
      actor,
      action,
      target,
      details,
      timestamp: new Date().toISOString(),
    });
    if (this.data.activityLogs.length > 250) {
      this.data.activityLogs = this.data.activityLogs.slice(0, 250);
    }
  }

  findStudentByReg(regNumber) {
    const key = normalizeRegNumber(regNumber);
    return this.data.students.find((s) => s.regKey === key) || null;
  }

  findStudentByEmail(email) {
    const clean = String(email || '').trim().toLowerCase();
    return this.data.students.find((s) => s.email === clean) || null;
  }

  findStudentById(id) {
    return this.data.students.find((s) => s.id === id) || null;
  }

  getRegistrationForStudent(studentId) {
    return this.data.registrations.find((r) => r.studentId === studentId) || null;
  }

  getReportsForStudent(studentId) {
    return this.data.dailyReports
      .filter((r) => r.studentId === studentId)
      .sort((a, b) => (a.reportDate < b.reportDate ? 1 : a.reportDate > b.reportDate ? -1 : 0));
  }

  sanitizeStudent(student) {
    if (!student) return null;
    const { passwordHash, ...safe } = student;
    return safe;
  }
}

module.exports = {
  DEFAULT_CATEGORIES,
  REGISTRATION_STATUSES,
  DataStore,
  computeStudentStreak,
  isValidInternshalaUrl,
  toDateKey,
  slugify,
};
