(() => {
  const DEPARTMENTS = [
    'Information Technology',
    'Computer Science and Engineering',
    'Artificial Intelligence and Data Science',
    'Electronics and Communication Engineering',
    'Electrical and Electronics Engineering',
    'Mechanical Engineering',
    'Civil Engineering',
    'Other',
  ];
  const DEGREES = ['B.Tech', 'B.E.', 'B.Sc', 'BCA', 'M.Tech', 'M.Sc', 'MCA', 'Other'];
  const YEARS = ['I Year', 'II Year', 'III Year', 'IV Year'];
  const SEMESTERS = [
    'Semester 1', 'Semester 2', 'Semester 3', 'Semester 4',
    'Semester 5', 'Semester 6', 'Semester 7', 'Semester 8',
  ];
  const MODES = ['Remote', 'Onsite', 'Hybrid'];
  const PAID_STATUSES = ['Paid', 'Unpaid'];
  const DEFAULT_CATEGORIES = [
    'Java Development', 'Python Development', 'Web Development', 'Full Stack Development',
    'Android Development', 'Flutter Development', 'UI/UX Design', 'Data Analytics',
    'Data Science', 'Artificial Intelligence', 'Machine Learning', 'Cloud Computing',
    'Cybersecurity', 'Software Testing', 'Digital Marketing', 'Other',
  ];
  const FALLBACK_CATALOG_RAW = [
    { title: 'Web Development Intern', category: 'Web Development', slug: 'web-development' },
    { title: 'Frontend Development Intern', category: 'Web Development', slug: 'front-end-development' },
    { title: 'React.js Development Intern', category: 'Web Development', slug: 'react-js-development' },
    { title: 'Next.js Development Intern', category: 'Web Development', slug: 'web-development' },
    { title: 'Angular Development Intern', category: 'Web Development', slug: 'angular-js-development' },
    { title: 'Vue.js Development Intern', category: 'Web Development', slug: 'web-development' },
    { title: 'WordPress Development Intern', category: 'Web Development', slug: 'wordpress-development' },
    { title: 'Shopify Development Intern', category: 'Web Development', slug: 'web-development' },
    { title: 'Backend Development Intern', category: 'Web Development', slug: 'backend-development' },
    { title: 'Node.js Development Intern', category: 'Web Development', slug: 'node-js-development' },
    { title: 'PHP Development Intern', category: 'Web Development', slug: 'php-development' },
    { title: 'Laravel Development Intern', category: 'Web Development', slug: 'web-development' },
    { title: 'Full Stack Development Intern', category: 'Full Stack Development', slug: 'full-stack-development' },
    { title: 'MERN Stack Development Intern', category: 'Full Stack Development', slug: 'full-stack-development' },
    { title: 'MEAN Stack Development Intern', category: 'Full Stack Development', slug: 'full-stack-development' },
    { title: 'Django Full Stack Intern', category: 'Full Stack Development', slug: 'full-stack-development' },
    { title: 'Python Development Intern', category: 'Python Development', slug: 'python-development' },
    { title: 'Django Development Intern', category: 'Python Development', slug: 'python-development' },
    { title: 'Flask / FastAPI Development Intern', category: 'Python Development', slug: 'python-development' },
    { title: 'Python Automation Intern', category: 'Python Development', slug: 'python-development' },
    { title: 'Java Development Intern', category: 'Java Development', slug: 'java-development' },
    { title: 'Spring Boot Development Intern', category: 'Java Development', slug: 'java-development' },
    { title: 'Software Development Engineering (SDE) Intern', category: 'Java Development', slug: 'software-development' },
    { title: 'C++ / DSA Software Intern', category: 'Java Development', slug: 'software-development' },
    { title: '.NET / C# Development Intern', category: 'Java Development', slug: 'asp-net-development' },
    { title: 'Android App Development Intern', category: 'Android Development', slug: 'android-app-development' },
    { title: 'Kotlin Android Intern', category: 'Android Development', slug: 'android-app-development' },
    { title: 'Flutter App Development Intern', category: 'Flutter Development', slug: 'flutter-development' },
    { title: 'React Native Development Intern', category: 'Android Development', slug: 'mobile-app-development' },
    { title: 'iOS App Development Intern', category: 'Android Development', slug: 'ios-app-development' },
    { title: 'Data Science Intern', category: 'Data Science', slug: 'data-science' },
    { title: 'Data Analytics Intern', category: 'Data Analytics', slug: 'data-analytics' },
    { title: 'Business Analytics Intern', category: 'Data Analytics', slug: 'business-analytics' },
    { title: 'Power BI / Tableau Analytics Intern', category: 'Data Analytics', slug: 'data-analytics' },
    { title: 'SQL & Database Analytics Intern', category: 'Data Analytics', slug: 'data-analytics' },
    { title: 'Machine Learning Intern', category: 'Machine Learning', slug: 'machine-learning' },
    { title: 'Deep Learning Intern', category: 'Machine Learning', slug: 'machine-learning' },
    { title: 'Artificial Intelligence (AI) Intern', category: 'Artificial Intelligence', slug: 'artificial-intelligence' },
    { title: 'Generative AI & LLM Intern', category: 'Artificial Intelligence', slug: 'artificial-intelligence' },
    { title: 'Prompt Engineering Intern', category: 'Artificial Intelligence', slug: 'artificial-intelligence' },
    { title: 'Computer Vision Intern', category: 'Artificial Intelligence', slug: 'artificial-intelligence' },
    { title: 'Natural Language Processing (NLP) Intern', category: 'Artificial Intelligence', slug: 'artificial-intelligence' },
    { title: 'Cloud Computing Intern', category: 'Cloud Computing', slug: 'cloud-computing' },
    { title: 'AWS Cloud Engineering Intern', category: 'Cloud Computing', slug: 'cloud-computing' },
    { title: 'DevOps Engineering Intern', category: 'Cloud Computing', slug: 'devops' },
    { title: 'Docker & Kubernetes Intern', category: 'Cloud Computing', slug: 'devops' },
    { title: 'Cybersecurity Intern', category: 'Cybersecurity', slug: 'cyber-security' },
    { title: 'Ethical Hacking & VAPT Intern', category: 'Cybersecurity', slug: 'cyber-security' },
    { title: 'Network & Security Operations Intern', category: 'Cybersecurity', slug: 'cyber-security' },
    { title: 'Software Testing (QA) Intern', category: 'Software Testing', slug: 'software-testing' },
    { title: 'Manual & Automation Testing (Selenium) Intern', category: 'Software Testing', slug: 'software-testing' },
    { title: 'API Testing Intern', category: 'Software Testing', slug: 'software-testing' },
    { title: 'UI/UX Design Intern', category: 'UI/UX Design', slug: 'ui-ux-design' },
    { title: 'Product Design Intern', category: 'UI/UX Design', slug: 'ui-ux-design' },
    { title: 'Figma Prototyping Intern', category: 'UI/UX Design', slug: 'ui-ux-design' },
    { title: 'Graphic Design Intern', category: 'UI/UX Design', slug: 'graphic-design' },
    { title: 'Motion Graphics & Video Editing Intern', category: 'UI/UX Design', slug: 'video-making-editing' },
    { title: 'Digital Marketing Intern', category: 'Digital Marketing', slug: 'digital-marketing' },
    { title: 'Social Media Marketing Intern', category: 'Digital Marketing', slug: 'social-media-marketing' },
    { title: 'SEO & Performance Marketing Intern', category: 'Digital Marketing', slug: 'digital-marketing' },
    { title: 'Content Writing Intern', category: 'Digital Marketing', slug: 'content-writing' },
    { title: 'Copywriting & Brand Strategy Intern', category: 'Digital Marketing', slug: 'copywriting' },
    { title: 'Product Management Intern', category: 'Other', slug: 'product-management' },
    { title: 'Business Development (Sales) Intern', category: 'Other', slug: 'business-development' },
    { title: 'Operations Management Intern', category: 'Other', slug: 'operations' },
    { title: 'Human Resources (HR) Intern', category: 'Other', slug: 'human-resources-hr' },
    { title: 'Finance & Accounting Intern', category: 'Other', slug: 'finance' },
    { title: 'Market Research Intern', category: 'Other', slug: 'market-research' },
    { title: 'Embedded Systems & IoT Intern', category: 'Other', slug: 'embedded-systems' },
    { title: 'Robotics & Arduino Intern', category: 'Other', slug: 'robotics' },
    { title: 'AutoCAD / SolidWorks Mechanical Intern', category: 'Other', slug: 'cad-design' },
    { title: 'VLSI & PCB Design Intern', category: 'Other', slug: 'electronics' },
    { title: 'Blockchain & Web3 Development Intern', category: 'Other', slug: 'blockchain-development' },
    { title: 'Game Development (Unity/Unreal) Intern', category: 'Other', slug: 'game-development' },
  ];

  const state = {
    theme: localStorage.getItem('internpath_theme') || 'light',
    token: localStorage.getItem('internpath_token') || null,
    offlineMode: window.location.protocol === 'file:',
    config: null,
    role: null, // 'student' | 'admin'
    user: null,
    admin: null,
    registration: null,
    reports: [],
    streak: null,
    authTab: 'student-login', // 'student-login' | 'student-signup' | 'admin-login'
    publicTab: 'auth', // 'auth' | 'public-directory' | 'internshala-catalog'
    googleOnboarding: null, // { onboardingToken, googleProfile }
    publicData: null,
    publicFilters: {
      search: '',
      category: 'All',
      department: 'All',
      status: 'All',
    },
    catalogSearch: '',
    catalogCategory: 'All',
    activeView: 'overview',
    adminData: null,
    adminFilters: {
      search: '',
      department: 'All',
      category: 'All',
      status: 'All',
      paidStatus: 'All',
    },
    loading: true,
    busy: false,
  };

  document.documentElement.setAttribute('data-theme', state.theme);

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function todayIso() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function showToast(message, type = 'info') {
    const root = document.getElementById('toast-root');
    const icon = type === 'success' ? '✅' : type === 'error' ? '⚠️' : '✨';
    const el = document.createElement('div');
    el.className = `toast ${type}`;
    el.innerHTML = `<span>${icon}</span><span>${escapeHtml(message)}</span>`;
    root.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(-6px)';
      el.style.transition = 'all 0.25s ease';
      setTimeout(() => el.remove(), 260);
    }, 3600);
  }

  function buildOfflineConfig() {
    return {
      platformName: 'InternPath – Academic Internship & Training Portal',
      internshalaBaseUrl: 'https://internshala.com/internships/',
      adminDisplay: { name: 'Nishanth BL', registerNumber: '25UINT033' },
      adminPasswordConfigured: true,
      googleClientId: '',
      googleOAuthEnabled: false,
      settings: { registrationOpen: true, allowStudentRevision: true, publicDirectoryEnabled: true },
      categories: DEFAULT_CATEGORIES.map((name) => ({ id: name.toLowerCase().replace(/[^a-z0-9]+/g, '_'), name, active: true })),
      statuses: ['Pending', 'Selected', 'Completed', 'Revision Requested', 'Rejected'],
      internshalaCatalog: FALLBACK_CATALOG_RAW.map((item) => ({
        ...item,
        internshalaUrl: `https://internshala.com/internships/${item.slug}-internship/?keywords=${encodeURIComponent(
          item.title.replace(/\s+Intern$/i, '')
        )}`,
      })),
    };
  }

  function loadOfflineDb() {
    try {
      const raw = localStorage.getItem('internpath_offline_db_v1');
      if (raw) return JSON.parse(raw);
    } catch {}
    return { students: [], registrations: [], dailyReports: [] };
  }

  function saveOfflineDb(db) {
    localStorage.setItem('internpath_offline_db_v1', JSON.stringify(db));
  }

  function computeLocalStreak(reports) {
    const today = todayIso();
    const ydt = new Date(Date.now() - 86400000);
    const yesterday = `${ydt.getFullYear()}-${String(ydt.getMonth() + 1).padStart(2, '0')}-${String(ydt.getDate()).padStart(2, '0')}`;
    const dates = Array.from(new Set((reports || []).map((r) => r.reportDate).filter(Boolean))).sort();
    const set = new Set(dates);
    const addDay = (k, d) => {
      const [yy, mm, dd] = k.split('-').map(Number);
      const dt = new Date(Date.UTC(yy, mm - 1, dd + d));
      return `${dt.getUTCFullYear()}-${String(dt.getUTCMonth() + 1).padStart(2, '0')}-${String(dt.getUTCDate()).padStart(2, '0')}`;
    };
    let longest = 0;
    let run = 0;
    let prev = null;
    for (const d of dates) {
      run = prev && addDay(prev, 1) === d ? run + 1 : 1;
      if (run > longest) longest = run;
      prev = d;
    }
    let current = 0;
    let cur = set.has(today) ? today : set.has(yesterday) ? yesterday : null;
    while (cur && set.has(cur)) {
      current += 1;
      cur = addDay(cur, -1);
    }
    return {
      currentStreak: current,
      longestStreak: longest,
      reportedToday: set.has(today),
      totalReports: (reports || []).length,
      lastReportDate: dates.length ? dates[dates.length - 1] : null,
      activeDates: dates,
    };
  }

  async function offlineApi(reqPath, options = {}) {
    const urlObj = new URL(reqPath, 'http://offline.local');
    const pathname = urlObj.pathname;
    const method = (options.method || 'GET').toUpperCase();
    const body =
      options.body && typeof options.body === 'string'
        ? JSON.parse(options.body)
        : options.body || {};
    const db = loadOfflineDb();

    if (method === 'GET' && pathname === '/api/config') {
      return buildOfflineConfig();
    }

    if (method === 'GET' && pathname === '/api/public/directory') {
      const search = (urlObj.searchParams.get('search') || '').trim().toLowerCase();
      const dept = urlObj.searchParams.get('department') || 'All';
      const cat = urlObj.searchParams.get('category') || 'All';
      const st = urlObj.searchParams.get('status') || 'All';
      const all = db.students.map((s) => {
        const reg = db.registrations.find((r) => r.studentId === s.id);
        const reps = db.dailyReports.filter((r) => r.studentId === s.id);
        const streak = computeLocalStreak(reps);
        return {
          id: s.id,
          fullName: s.fullName,
          registerNumber: s.registerNumber,
          department: s.department,
          degree: s.degree,
          academicYear: s.academicYear,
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
      });
      const records = all.filter((r) => {
        if (search) {
          const hay = [r.fullName, r.registerNumber, r.internshipTitle, r.companyName, r.category, r.department]
            .filter(Boolean).join(' ').toLowerCase();
          if (!hay.includes(search)) return false;
        }
        if (dept !== 'All' && r.department !== dept) return false;
        if (cat !== 'All' && r.category !== cat) return false;
        if (st !== 'All' && r.applicationStatus !== st) return false;
        return true;
      });
      return {
        total: records.length,
        records,
        stats: { totalStudents: all.length, totalInternships: all.filter((r) => Boolean(r.internshipTitle)).length },
      };
    }

    if (method === 'POST' && pathname === '/api/auth/student/signup') {
      const fullName = String(body.fullName || '').trim();
      const registerNumber = String(body.registerNumber || '').trim().toUpperCase();
      const regKey = registerNumber.replace(/\s+/g, '');
      const email = String(body.email || '').trim().toLowerCase();
      const password = String(body.password || '');
      if (fullName.length < 2) throw new Error('Full name must be at least 2 characters.');
      if (regKey.length < 4) throw new Error('Please enter a valid Register Number.');
      if (!email.includes('@')) throw new Error('Please enter a valid email address.');
      if (password.length < 6) throw new Error('Password must be at least 6 characters.');
      if (db.students.some((s) => s.regKey === regKey)) throw new Error('Register Number is already registered.');
      if (db.students.some((s) => s.email === email)) throw new Error('Email is already registered.');
      const student = {
        id: 'stu_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7),
        fullName,
        registerNumber,
        regKey,
        email,
        password,
        department: body.department || 'Information Technology',
        degree: body.degree || 'B.Tech',
        academicYear: body.academicYear || 'II Year',
        semester: body.semester || 'Semester 3',
        collegeName: body.collegeName || '',
        mobileNumber: body.mobileNumber || '',
      };
      db.students.push(student);
      saveOfflineDb(db);
      const { password: _p, ...safe } = student;
      return { token: 'offline_' + student.id, role: 'student', user: safe, registration: null, reports: [], streak: computeLocalStreak([]) };
    }

    if (method === 'POST' && pathname === '/api/auth/student/login') {
      const iden = String(body.identifier || '').trim();
      const pwd = String(body.password || '');
      const student = iden.includes('@')
        ? db.students.find((s) => s.email === iden.toLowerCase())
        : db.students.find((s) => s.regKey === iden.replace(/\s+/g, '').toUpperCase());
      if (!student || student.password !== pwd) throw new Error('Invalid Register Number / Email or password.');
      const { password: _p, ...safe } = student;
      const reg = db.registrations.find((r) => r.studentId === student.id) || null;
      const reps = db.dailyReports.filter((r) => r.studentId === student.id).sort((a, b) => (a.reportDate < b.reportDate ? 1 : -1));
      return { token: 'offline_' + student.id, role: 'student', user: safe, registration: reg, reports: reps, streak: computeLocalStreak(reps) };
    }

    if (method === 'POST' && pathname === '/api/auth/google') {
      const email = String(body.email || '').trim().toLowerCase();
      const fullName = String(body.fullName || '').trim();
      const existing = db.students.find((s) => s.email === email);
      if (existing) {
        const { password: _p, ...safe } = existing;
        const reg = db.registrations.find((r) => r.studentId === existing.id) || null;
        const reps = db.dailyReports.filter((r) => r.studentId === existing.id).sort((a, b) => (a.reportDate < b.reportDate ? 1 : -1));
        return { token: 'offline_' + existing.id, role: 'student', user: safe, registration: reg, reports: reps, streak: computeLocalStreak(reps) };
      }
      return { needsOnboarding: true, onboardingToken: JSON.stringify({ email, fullName }), googleProfile: { email, fullName } };
    }

    if (method === 'POST' && pathname === '/api/auth/google/complete') {
      const gp = JSON.parse(body.onboardingToken || '{}');
      const registerNumber = String(body.registerNumber || '').trim().toUpperCase();
      const regKey = registerNumber.replace(/\s+/g, '');
      if (regKey.length < 4) throw new Error('Please enter a valid Register Number.');
      if (db.students.some((s) => s.regKey === regKey)) throw new Error('Register Number is already registered.');
      const student = {
        id: 'stu_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7),
        fullName: body.fullName || gp.fullName || 'Student',
        registerNumber,
        regKey,
        email: gp.email,
        password: null,
        department: body.department || 'Information Technology',
        degree: body.degree || 'B.Tech',
        academicYear: body.academicYear || 'II Year',
        semester: body.semester || 'Semester 3',
        collegeName: body.collegeName || '',
        mobileNumber: body.mobileNumber || '',
      };
      db.students.push(student);
      saveOfflineDb(db);
      return { token: 'offline_' + student.id, role: 'student', user: student, registration: null, reports: [], streak: computeLocalStreak([]) };
    }

    if (pathname.startsWith('/api/auth/admin')) {
      throw new Error('Coordinator Portal requires the local Node server. Double-click start-internpath.bat or run "node server.js".');
    }

    const stuId = (state.token || '').replace(/^offline_/, '');
    const student = db.students.find((s) => s.id === stuId);
    if (!student) throw new Error('Not authenticated.');

    if (method === 'GET' && pathname === '/api/auth/me') {
      const { password: _p, ...safe } = student;
      const reg = db.registrations.find((r) => r.studentId === student.id) || null;
      const reps = db.dailyReports.filter((r) => r.studentId === student.id).sort((a, b) => (a.reportDate < b.reportDate ? 1 : -1));
      return { role: 'student', user: safe, registration: reg, reports: reps, streak: computeLocalStreak(reps) };
    }

    if (method === 'PUT' && pathname === '/api/student/profile') {
      Object.assign(student, {
        fullName: body.fullName || student.fullName,
        department: body.department || student.department,
        degree: body.degree || student.degree,
        academicYear: body.academicYear || student.academicYear,
        semester: body.semester || student.semester,
        collegeName: body.collegeName ?? student.collegeName,
        mobileNumber: body.mobileNumber ?? student.mobileNumber,
      });
      saveOfflineDb(db);
      const { password: _p, ...safe } = student;
      return { user: safe };
    }

    if (method === 'POST' && pathname === '/api/student/registration') {
      if (db.registrations.some((r) => r.studentId === student.id)) {
        throw new Error('One Student = One Internship Only. You have already registered an internship.');
      }
      const reg = {
        id: 'reg_' + Date.now(),
        studentId: student.id,
        internshipTitle: String(body.internshipTitle || '').trim(),
        companyName: String(body.companyName || '').trim(),
        category: String(body.category || 'Web Development').trim(),
        mode: body.mode || 'Remote',
        paidStatus: body.paidStatus || 'Paid',
        stipend: body.paidStatus === 'Unpaid' ? 'Unpaid' : body.stipend || 'As per Internshala',
        duration: String(body.duration || '').trim(),
        startDate: body.startDate || '',
        endDate: body.endDate || '',
        internshalaUrl: body.internshalaUrl || 'https://internshala.com/internships/',
        description: body.description || '',
        applicationStatus: 'Pending',
        adminRemarks: '',
      };
      db.registrations.push(reg);
      saveOfflineDb(db);
      return { registration: reg };
    }

    if (method === 'POST' && pathname === '/api/student/daily-reports') {
      const reportDate = body.reportDate || todayIso();
      const idx = db.dailyReports.findIndex((r) => r.studentId === student.id && r.reportDate === reportDate);
      const entry = {
        id: idx >= 0 ? db.dailyReports[idx].id : 'rep_' + Date.now(),
        studentId: student.id,
        reportDate,
        tasksCompleted: String(body.tasksCompleted || '').trim(),
        hoursSpent: Number(body.hoursSpent) || 1,
        learnings: String(body.learnings || '').trim(),
        blockers: String(body.blockers || '').trim(),
        progressPercent: Number(body.progressPercent) || 0,
      };
      if (idx >= 0) db.dailyReports[idx] = entry;
      else db.dailyReports.push(entry);
      saveOfflineDb(db);
      const reps = db.dailyReports.filter((r) => r.studentId === student.id).sort((a, b) => (a.reportDate < b.reportDate ? 1 : -1));
      return { report: entry, reports: reps, streak: computeLocalStreak(reps) };
    }

    if (method === 'DELETE' && pathname.startsWith('/api/student/daily-reports/')) {
      const repId = pathname.split('/').pop();
      db.dailyReports = db.dailyReports.filter((r) => !(r.id === repId && r.studentId === student.id));
      saveOfflineDb(db);
      const reps = db.dailyReports.filter((r) => r.studentId === student.id).sort((a, b) => (a.reportDate < b.reportDate ? 1 : -1));
      return { reports: reps, streak: computeLocalStreak(reps) };
    }

    throw new Error('Action unavailable in offline browser mode.');
  }

  async function api(path, options = {}) {
    if (state.offlineMode) {
      return offlineApi(path, options);
    }
    const headers = { ...(options.headers || {}) };
    if (state.token) {
      headers.Authorization = `Bearer ${state.token}`;
    }
    if (options.body && typeof options.body === 'object' && !(options.body instanceof FormData)) {
      headers['Content-Type'] = 'application/json';
      options.body = JSON.stringify(options.body);
    }
    const res = await fetch(path, { ...options, headers });
    if (options.binary) {
      if (!res.ok) {
        const errData = await res.json().catch(() => ({ error: 'Download failed' }));
        throw new Error(errData.error || 'Download failed');
      }
      return res;
    }
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(data.error || `Request failed (${res.status})`);
    }
    return data;
  }

  function toggleTheme() {
    state.theme = state.theme === 'light' ? 'dark' : 'light';
    localStorage.setItem('internpath_theme', state.theme);
    document.documentElement.setAttribute('data-theme', state.theme);
    render();
  }

  function logout() {
    state.token = null;
    state.role = null;
    state.user = null;
    state.admin = null;
    state.registration = null;
    state.reports = [];
    state.streak = null;
    state.adminData = null;
    state.activeView = 'overview';
    localStorage.removeItem('internpath_token');
    showToast('Signed out cleanly.', 'info');
    render();
  }

  function statusBadge(status) {
    const s = status || 'Not Submitted';
    const map = {
      Pending: 'badge-pending',
      Selected: 'badge-selected',
      Completed: 'badge-completed',
      'Revision Requested': 'badge-revision',
      Rejected: 'badge-rejected',
      'Not Submitted': 'badge-none',
    };
    const cls = map[s] || 'badge-none';
    const dot =
      s === 'Completed' ? '🟢' :
      s === 'Selected' ? '🔵' :
      s === 'Pending' ? '🟡' :
      s === 'Revision Requested' ? '🟣' :
      s === 'Rejected' ? '🔴' : '⚪';
    return `<span class="badge ${cls}">${dot} ${escapeHtml(s)}</span>`;
  }

  function buildInternshalaUrl({ category = '', keyword = '', mode = '' } = {}) {
    const cleanCat = (category && category !== 'All')
      ? category.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
      : '';
    let base = cleanCat
      ? `https://internshala.com/internships/${cleanCat}-internship/`
      : 'https://internshala.com/internships/';
    const params = [];
    if (keyword) params.push(`keywords=${encodeURIComponent(keyword)}`);
    if (mode === 'Remote') params.push('work_from_home=true');
    if (params.length) base += `?${params.join('&')}`;
    return base;
  }

  function renderHeatmap(activeDates = []) {
    const activeSet = new Set(activeDates);
    const today = todayIso();
    const cells = [];
    const now = new Date();
    for (let i = 41; i >= 0; i--) {
      const d = new Date(now.getTime() - i * 86400000);
      const y = d.getFullYear();
      const m = String(d.getMonth() + 1).padStart(2, '0');
      const day = String(d.getDate()).padStart(2, '0');
      const key = `${y}-${m}-${day}`;
      const isActive = activeSet.has(key);
      const isToday = key === today;
      cells.push(
        `<div class="heat-cell ${isActive ? 'active' : ''} ${isToday ? 'today' : ''}" title="${key}${isActive ? ' • Report Logged 🔥' : ''}"></div>`
      );
    }
    return `<div class="heatmap-grid">${cells.join('')}</div>`;
  }

  function renderOptions(list, selected) {
    return list
      .map((item) => {
        const val = typeof item === 'string' ? item : item.name;
        return `<option value="${escapeHtml(val)}" ${val === selected ? 'selected' : ''}>${escapeHtml(val)}</option>`;
      })
      .join('');
  }

  function renderGoogleSvg() {
    return `<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#EA4335" d="M12 10.2v3.9h5.4c-.2 1.3-1.5 3.9-5.4 3.9-3.3 0-6-2.7-6-6s2.7-6 6-6c1.9 0 3.1.8 3.8 1.5l2.6-2.5C16.7 3.4 14.6 2.5 12 2.5 6.8 2.5 2.5 6.8 2.5 12s4.3 9.5 9.5 9.5c5.5 0 9.1-3.9 9.1-9.3 0-.6-.1-1.1-.2-1.6H12z"/>
      <path fill="#4285F4" d="M21.1 12.2c0-.6-.1-1.1-.2-1.6H12v3.9h5.4c-.3 1.4-1.1 2.5-2.3 3.3l3.6 2.8c2.1-1.9 2.4-4.8 2.4-8.4z"/>
      <path fill="#FBBC05" d="M6 14.1c-.2-.7-.4-1.4-.4-2.1s.1-1.4.4-2.1L2.4 7.1C1.7 8.6 1.3 10.2 1.3 12s.4 3.4 1.1 4.9L6 14.1z"/>
      <path fill="#34A853" d="M12 21.5c2.6 0 4.8-.9 6.4-2.3l-3.6-2.8c-.9.6-2.1 1-3.4 1-2.6 0-4.9-1.8-5.7-4.2l-3.6 2.8C4 19.3 7.7 21.5 12 21.5z"/>
    </svg>`;
  }

  function renderGoogleSignInBlock(roleTarget = 'student') {
    const oauthOn = Boolean(state.config?.googleOAuthEnabled);
    if (roleTarget === 'admin' && !oauthOn) {
      return '';
    }
    if (oauthOn) {
      return `
        <div class="or-divider"><span>OR</span></div>
        <div id="gis-btn-${roleTarget}" style="display:flex; justify-content:center;"></div>
      `;
    }
    return `
      <div class="or-divider"><span>OR</span></div>
      <button type="button" class="btn btn-google" id="btn-google-signin">
        ${renderGoogleSvg()}
        <span>Continue with Google Account</span>
      </button>
    `;
  }

  function renderPublicDirectorySection() {
    const pd = state.publicData || { records: [], total: 0, stats: { totalStudents: 0, totalInternships: 0 } };
    const f = state.publicFilters;
    const catNames = (state.config?.categories || []).map((c) => c.name);
    const statuses = state.config?.statuses || ['Pending', 'Selected', 'Completed', 'Revision Requested', 'Rejected'];

    return `
      <div class="glass-card hover-lift section-card animate-in">
        <div class="section-header">
          <div>
            <h2>🌐 Public Student Internship Directory (${pd.records.length})</h2>
            <p style="font-size:13.5px; color:var(--text-muted); margin-top:4px;">
              Publicly visible showcase of registered students, internship titles, domains, companies, and daily streaks.
            </p>
          </div>
          <div class="feature-chips">
            <span class="chip">🎓 ${pd.stats.totalStudents} Students</span>
            <span class="chip">💼 ${pd.stats.totalInternships} Internships</span>
          </div>
        </div>

        <div class="filter-bar" style="grid-template-columns: 1.5fr repeat(3, 1fr);">
          <div class="field">
            <label>Search Student, Register No, Internship Title, Organization</label>
            <input id="public-filter-search" type="text" value="${escapeHtml(f.search)}" placeholder="Search academic registry..." />
          </div>
          <div class="field">
            <label>Department</label>
            <select id="public-filter-dept">
              <option value="All">All Departments</option>
              ${renderOptions(DEPARTMENTS, f.department)}
            </select>
          </div>
          <div class="field">
            <label>Domain</label>
            <select id="public-filter-cat">
              <option value="All">All Domains</option>
              ${renderOptions(catNames, f.category)}
            </select>
          </div>
          <div class="field">
            <label>Status</label>
            <select id="public-filter-status">
              <option value="All">All Statuses</option>
              ${renderOptions([...statuses, 'Not Submitted'], f.status)}
            </select>
          </div>
        </div>

        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Reg No</th>
                <th>Student Name</th>
                <th>Department</th>
                <th>Internship Title</th>
                <th>Company</th>
                <th>Domain</th>
                <th>Streak</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              ${
                pd.records.length === 0
                  ? `<tr><td colspan="8" style="text-align:center; padding:26px; color:var(--text-muted);">No public internship records match your search.</td></tr>`
                  : pd.records
                      .map(
                        (r) => `
                      <tr>
                        <td><strong>${escapeHtml(r.registerNumber)}</strong></td>
                        <td><strong>${escapeHtml(r.fullName)}</strong></td>
                        <td>${escapeHtml(r.department)}</td>
                        <td>
                          <div style="font-weight:700; color:var(--accent-1);">${escapeHtml(r.internshipTitle || 'Not Submitted')}</div>
                          ${
                            r.internshalaUrl
                              ? `<a href="${escapeHtml(r.internshalaUrl)}" target="_blank" rel="noopener noreferrer" style="font-size:11.5px;">Internshala ↗</a>`
                              : ''
                          }
                        </td>
                        <td>${escapeHtml(r.companyName || '-')}</td>
                        <td>${escapeHtml(r.category || '-')}</td>
                        <td><span class="badge badge-pending">🔥 ${r.currentStreak}d</span></td>
                        <td>${statusBadge(r.applicationStatus)}</td>
                      </tr>
                    `
                      )
                      .join('')
              }
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  function renderInternshalaCatalogSection() {
    const catalog = state.config?.internshalaCatalog || [];
    const categories = ['All', ...Array.from(new Set(catalog.map((i) => i.category)))];
    const q = state.catalogSearch.trim().toLowerCase();
    const filtered = catalog.filter((item) => {
      if (state.catalogCategory !== 'All' && item.category !== state.catalogCategory) return false;
      if (q && !item.title.toLowerCase().includes(q) && !item.category.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });

    return `
      <div class="glass-card hover-lift section-card animate-in">
        <div class="section-header">
          <div>
            <h2>💼 All Internshala Internship Titles (${filtered.length})</h2>
            <p style="font-size:13.5px; color:var(--text-muted); margin-top:4px;">
              Public catalog of Internshala internship titles across all domains. Click any role to view live openings on Internshala.
            </p>
          </div>
          <a href="https://internshala.com/internships/" target="_blank" rel="noopener noreferrer" class="btn btn-flow btn-sm">
            🚀 Open Internshala.com ↗
          </a>
        </div>

        <div class="form-grid-2" style="margin-bottom:16px;">
          <div class="field">
            <label>Search Internship Title</label>
            <input id="catalog-search-input" type="text" value="${escapeHtml(state.catalogSearch)}" placeholder="Filter by role or technical domain..." />
          </div>
          <div class="field">
            <label>Filter by Domain</label>
            <select id="catalog-cat-select">
              ${categories.map((c) => `<option value="${escapeHtml(c)}" ${c === state.catalogCategory ? 'selected' : ''}>${escapeHtml(c)}</option>`).join('')}
            </select>
          </div>
        </div>

        <div class="catalog-pill-grid">
          ${filtered
            .map(
              (item) => `
            <div class="glass-card hover-lift domain-card" style="padding:14px;">
              <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px;">
                <strong style="font-size:14px;">${escapeHtml(item.title)}</strong>
              </div>
              <span class="title-option-cat" style="align-self:flex-start;">${escapeHtml(item.category)}</span>
              <a href="${escapeHtml(item.internshalaUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline-accent btn-sm" style="margin-top:auto;">
                Explore on Internshala ↗
              </a>
            </div>
          `
            )
            .join('')}
        </div>
      </div>
    `;
  }

  // --- AUTH VIEW ---
  function renderAuthPage() {
    const cfg = state.config || {};
    const adminConfigured = cfg.adminPasswordConfigured;
    const internshalaUrl = cfg.internshalaBaseUrl || 'https://internshala.com/internships/';

    let formHtml = '';
    if (state.googleOnboarding) {
      const gp = state.googleOnboarding.googleProfile;
      formHtml = `
        <form id="form-google-complete" class="form-stack">
          <div class="admin-lock-banner">
            <span style="font-size:20px;">✅</span>
            <div>
              <strong>Google Account Connected</strong><br/>
              <span style="font-size:12.5px; color:var(--text-secondary);">${escapeHtml(gp.email)}</span>
            </div>
          </div>
          <p style="font-size:13px; color:var(--text-secondary);">
            Complete your student profile once to finish signing in with Google:
          </p>
          <div class="form-grid-2">
            <div class="field">
              <label>Full Name</label>
              <input name="fullName" type="text" value="${escapeHtml(gp.fullName)}" required />
            </div>
            <div class="field">
              <label>Register Number *</label>
              <input name="registerNumber" type="text" placeholder="Enter university register number" required />
            </div>
          </div>
          <div class="form-grid-2">
            <div class="field">
              <label>Department</label>
              <select name="department">${renderOptions(DEPARTMENTS, 'Information Technology')}</select>
            </div>
            <div class="field">
              <label>Degree</label>
              <select name="degree">${renderOptions(DEGREES, 'B.Tech')}</select>
            </div>
          </div>
          <div class="form-grid-2">
            <div class="field">
              <label>Academic Year</label>
              <select name="academicYear">${renderOptions(YEARS, 'II Year')}</select>
            </div>
            <div class="field">
              <label>Semester</label>
              <select name="semester">${renderOptions(SEMESTERS, 'Semester 3')}</select>
            </div>
          </div>
          <div class="form-grid-2">
            <div class="field">
              <label>Institution / College Name</label>
              <input name="collegeName" type="text" placeholder="Enter college or university name" />
            </div>
            <div class="field">
              <label>Contact Number</label>
              <input name="mobileNumber" type="tel" placeholder="Enter 10-digit mobile number" />
            </div>
          </div>
          <button type="submit" class="btn btn-flow">✨ Complete Academic Registration</button>
          <button type="button" class="btn btn-secondary btn-sm" id="btn-cancel-google-onboarding">← Back to Sign In</button>
        </form>
      `;
    } else if (state.authTab === 'student-login') {
      formHtml = `
        <form id="form-student-login" class="form-stack">
          <div class="field">
            <label>Register Number or Institutional Email</label>
            <input name="identifier" type="text" placeholder="Enter register number or email" required />
          </div>
          <div class="field">
            <label>Password</label>
            <input name="password" type="password" placeholder="Enter your password" required />
          </div>
          <button type="submit" class="btn btn-flow">🏛️ Sign In to Academic Dashboard</button>
          ${renderGoogleSignInBlock('student')}
          <p style="font-size:12.5px; color:var(--text-muted); text-align:center;">
            New student? Select <strong>Student Registration</strong> above or sign in with your Google Account.
          </p>
        </form>
      `;
    } else if (state.authTab === 'student-signup') {
      formHtml = `
        <form id="form-student-signup" class="form-stack">
          ${renderGoogleSignInBlock('student')}
          <div class="form-grid-2">
            <div class="field">
              <label>Student Full Name *</label>
              <input name="fullName" type="text" placeholder="Enter student full name" required />
            </div>
            <div class="field">
              <label>University Register Number *</label>
              <input name="registerNumber" type="text" placeholder="Enter university register number" required />
            </div>
          </div>
          <div class="form-grid-2">
            <div class="field">
              <label>Academic / Personal Email *</label>
              <input name="email" type="email" placeholder="Enter email address" required />
            </div>
            <div class="field">
              <label>Password (min 6 characters) *</label>
              <input name="password" type="password" minlength="6" placeholder="Create account password" required />
            </div>
          </div>
          <div class="form-grid-2">
            <div class="field">
              <label>Department</label>
              <select name="department">${renderOptions(DEPARTMENTS, 'Information Technology')}</select>
            </div>
            <div class="field">
              <label>Degree Programme</label>
              <select name="degree">${renderOptions(DEGREES, 'B.Tech')}</select>
            </div>
          </div>
          <div class="form-grid-2">
            <div class="field">
              <label>Academic Year</label>
              <select name="academicYear">${renderOptions(YEARS, 'II Year')}</select>
            </div>
            <div class="field">
              <label>Current Semester</label>
              <select name="semester">${renderOptions(SEMESTERS, 'Semester 3')}</select>
            </div>
          </div>
          <div class="form-grid-2">
            <div class="field">
              <label>Institution / College Name</label>
              <input name="collegeName" type="text" placeholder="Enter college or university name" />
            </div>
            <div class="field">
              <label>Contact Number</label>
              <input name="mobileNumber" type="tel" placeholder="Enter 10-digit mobile number" />
            </div>
          </div>
          <button type="submit" class="btn btn-flow">🎓 Register Student Account</button>
        </form>
      `;
    } else {
      formHtml = `
        <div class="admin-lock-banner" style="margin-bottom:16px;">
          <span style="font-size:20px;">🛡️</span>
          <div>
            <strong>Academic Coordinator / Admin Portal</strong><br/>
            <span style="color:var(--text-secondary); font-size:12.5px;">
              Authorized Access Only: <strong>Nishanth BL</strong> • Register No: <strong>25UINT033</strong>
            </span>
          </div>
        </div>
        <form id="form-admin-login" class="form-stack">
          <div class="field">
            <label>Authorized Name</label>
            <input name="name" type="text" placeholder="Enter authorized coordinator name" required />
          </div>
          <div class="field">
            <label>Authorized Register Number</label>
            <input name="registerNumber" type="text" placeholder="Enter authorized register number" required />
          </div>
          <button type="submit" class="btn btn-flow">🔐 Access Coordinator Dashboard</button>
          ${renderGoogleSignInBlock('admin')}
        </form>
      `;
    }

    let mainBody = '';
    if (state.publicTab === 'public-directory') {
      mainBody = renderPublicDirectorySection();
    } else if (state.publicTab === 'internshala-catalog') {
      mainBody = renderInternshalaCatalogSection();
    } else {
      mainBody = `
        <div class="auth-grid">
          <section class="glass-card hover-lift hero-panel animate-in">
            <div style="display:flex; gap:8px; flex-wrap:wrap;">
              <div class="hero-pill">🏛️ Academic Internship & Training Portal</div>
              <div class="academic-badge-gold">📜 Official Curriculum Record</div>
            </div>
            <h1 class="hero-heading">
              Academic Internship Registry & <span class="gradient-text">Daily Progress Portal</span>
            </h1>
            <p class="hero-desc">
              InternPath is an academic web platform for documenting student industrial training, selected Internshala internship titles, daily learning logs, and attendance streaks — with public registry visibility and official coordinator oversight by <strong>Nishanth BL (25UINT033)</strong>.
            </p>

            <div class="flow-pipeline">
              <div class="flow-step">
                <div class="flow-badge">1</div>
                <div><strong>Student & Google Authentication</strong><div style="font-size:12px;color:var(--text-muted)">Enroll with University Register Number or Google Account</div></div>
              </div>
              <div class="flow-connector"></div>
              <div class="flow-step">
                <div class="flow-badge">2</div>
                <div><strong>Academic Internship Filing</strong><div style="font-size:12px;color:var(--text-muted)">Select from Internshala internship titles (1 internship per student)</div></div>
              </div>
              <div class="flow-connector"></div>
              <div class="flow-step">
                <div class="flow-badge">3</div>
                <div><strong>Daily Academic Journal & Streak 🔥</strong><div style="font-size:12px;color:var(--text-muted)">Maintain daily attendance streaks & log training hours</div></div>
              </div>
              <div class="flow-connector"></div>
              <div class="flow-step">
                <div class="flow-badge">4</div>
                <div><strong>Coordinator Review & Official Exports</strong><div style="font-size:12px;color:var(--text-muted)">Excel & PDF academic reports for Nishanth BL (25UINT033)</div></div>
              </div>
            </div>

            <div class="feature-chips">
              <span class="chip">🎓 Academic Record Storage</span>
              <span class="chip">🔐 Google Sign-In</span>
              <span class="chip">🔥 Daily Streak Tracking</span>
              <span class="chip">🌐 Public Registry</span>
            </div>
          </section>

          <section class="glass-card hover-lift auth-card animate-in" style="animation-delay:0.08s">
            <div class="seg-tabs">
              <button type="button" class="seg-tab ${state.authTab === 'student-login' ? 'active' : ''}" data-auth-tab="student-login">
                Student Login
              </button>
              <button type="button" class="seg-tab ${state.authTab === 'student-signup' ? 'active' : ''}" data-auth-tab="student-signup">
                Registration
              </button>
              <button type="button" class="seg-tab ${state.authTab === 'admin-login' ? 'active' : ''}" data-auth-tab="admin-login">
                🛡️ Coordinator
              </button>
            </div>
            ${formHtml}
          </section>
        </div>
      `;
    }

    return `
      <div class="auth-page">
        <div class="academic-ribbon animate-in">
          <span>🏛️ <strong>InternPath Academic Portal</strong> • Student Industrial Training & Internship Documentation System</span>
          <span>${state.offlineMode ? '💾 Local Chrome Mode (Run <code>start-internpath.bat</code> for Server & Coordinator)' : 'Coordinator: <strong>Nishanth BL (25UINT033)</strong>'}</span>
        </div>

        <header class="top-utility-bar animate-in" style="flex-wrap:wrap;">
          <div class="brand-lockup">
            <div class="brand-logo">🎓</div>
            <div>
              <div class="brand-title">InternPath</div>
              <div class="brand-subtitle">Academic Internship & Training Portal</div>
            </div>
          </div>

          <div class="public-nav-tabs">
            <button type="button" class="public-tab-btn ${state.publicTab === 'auth' ? 'active' : ''}" data-public-tab="auth">
              🏛️ Academic Portal
            </button>
            <button type="button" class="public-tab-btn ${state.publicTab === 'public-directory' ? 'active' : ''}" data-public-tab="public-directory">
              🌐 Public Registry
            </button>
            <button type="button" class="public-tab-btn ${state.publicTab === 'internshala-catalog' ? 'active' : ''}" data-public-tab="internshala-catalog">
              💼 Internshala Titles
            </button>
          </div>

          <div style="display:flex; gap:10px; align-items:center;">
            <a href="${escapeHtml(internshalaUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">
              🔗 Internshala ↗
            </a>
            <button type="button" class="btn btn-secondary btn-sm" id="btn-theme-toggle">
              ${state.theme === 'dark' ? '☀️ Light Mode' : '🌙 Dark Mode'}
            </button>
          </div>
        </header>

        ${mainBody}
      </div>
    `;
  }

  // --- STUDENT SHELL & VIEWS ---
  function renderStudentShell() {
    const user = state.user;
    const reg = state.registration;
    const streak = state.streak || { currentStreak: 0, longestStreak: 0, reportedToday: false, totalReports: 0, activeDates: [] };
    const categories = (state.config?.categories || []).map((c) => c.name);

    const navItems = [
      { id: 'overview', icon: '🏠', label: 'Dashboard' },
      { id: 'internship', icon: '💼', label: 'Internship Form' },
      { id: 'streak', icon: '🔥', label: 'Streak & Daily Report' },
      { id: 'internshala', icon: '🔗', label: 'Internshala Hub' },
      { id: 'public-board', icon: '🌐', label: 'Public Board' },
      { id: 'profile', icon: '👤', label: 'My Profile' },
    ];

    let contentHtml = '';
    if (state.activeView === 'overview') {
      contentHtml = `
        <div class="glass-card hover-lift section-card animate-in" style="background:linear-gradient(125deg, rgba(79,70,229,0.14), rgba(6,182,212,0.10));">
          <div class="section-header" style="margin-bottom:8px;">
            <div>
              <h2 style="font-size:24px;">Welcome back, ${escapeHtml(user.fullName)}! 👋</h2>
              <p style="color:var(--text-secondary); margin-top:4px;">
                Register No: <strong>${escapeHtml(user.registerNumber)}</strong> • ${escapeHtml(user.department)} (${escapeHtml(user.academicYear)})
              </p>
            </div>
            <div style="display:flex; gap:10px; flex-wrap:wrap;">
              <button type="button" class="btn btn-flow btn-sm" data-nav="streak">
                ${streak.reportedToday ? '✅ Today Logged' : '🔥 Log Daily Report'}
              </button>
              <a href="https://internshala.com/internships/" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">
                🔗 Internshala ↗
              </a>
            </div>
          </div>
        </div>

        <div class="kpi-grid">
          <div class="glass-card hover-lift kpi-card animate-in">
            <div class="kpi-top">
              <span class="kpi-label">Internship Status</span>
              <span class="kpi-icon">📋</span>
            </div>
            <div style="margin-top:4px;">${statusBadge(reg ? reg.applicationStatus : 'Not Submitted')}</div>
            <div style="font-size:12px; color:var(--text-muted);">
              ${reg ? escapeHtml(reg.internshipTitle) : 'Submit your 1 internship'}
            </div>
          </div>

          <div class="glass-card hover-lift kpi-card animate-in" style="animation-delay:0.05s">
            <div class="kpi-top">
              <span class="kpi-label">Current Streak</span>
              <span class="kpi-icon"><span class="flame-pulse">🔥</span></span>
            </div>
            <div class="kpi-value">${streak.currentStreak} Day${streak.currentStreak === 1 ? '' : 's'}</div>
            <div style="font-size:12px; color:var(--text-muted);">
              ${streak.reportedToday ? 'Secured for today!' : 'Log today’s report to extend'}
            </div>
          </div>

          <div class="glass-card hover-lift kpi-card animate-in" style="animation-delay:0.1s">
            <div class="kpi-top">
              <span class="kpi-label">Longest Streak</span>
              <span class="kpi-icon">🏆</span>
            </div>
            <div class="kpi-value">${streak.longestStreak} Day${streak.longestStreak === 1 ? '' : 's'}</div>
            <div style="font-size:12px; color:var(--text-muted);">Personal record</div>
          </div>

          <div class="glass-card hover-lift kpi-card animate-in" style="animation-delay:0.15s">
            <div class="kpi-top">
              <span class="kpi-label">Daily Reports</span>
              <span class="kpi-icon">📝</span>
            </div>
            <div class="kpi-value">${streak.totalReports}</div>
            <div style="font-size:12px; color:var(--text-muted);">Total logs submitted</div>
          </div>
        </div>

        <div class="split-grid">
          <div class="glass-card hover-lift section-card animate-in">
            <div class="section-header">
              <h3>💼 Registered Internship</h3>
              ${
                reg
                  ? `<a href="${escapeHtml(reg.internshalaUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline-accent btn-sm">Open Listing ↗</a>`
                  : `<button type="button" class="btn btn-flow btn-sm" data-nav="internship">+ Register Internship</button>`
              }
            </div>
            ${
              reg
                ? `
                <div style="display:flex; flex-direction:column; gap:12px;">
                  <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:12px; flex-wrap:wrap;">
                    <div>
                      <h4 style="font-size:19px;">${escapeHtml(reg.internshipTitle)}</h4>
                      <p style="color:var(--text-secondary); margin-top:2px;">${escapeHtml(reg.companyName)} • ${escapeHtml(reg.category)}</p>
                    </div>
                    ${statusBadge(reg.applicationStatus)}
                  </div>
                  <div class="feature-chips">
                    <span class="chip">📍 ${escapeHtml(reg.mode)}</span>
                    <span class="chip">💰 ${escapeHtml(reg.paidStatus)} (${escapeHtml(reg.stipend)})</span>
                    <span class="chip">⏱️ ${escapeHtml(reg.duration)}</span>
                  </div>
                  ${
                    reg.adminRemarks
                      ? `<div class="admin-lock-banner"><span>💬</span><div><strong>Admin Remarks:</strong> ${escapeHtml(reg.adminRemarks)}</div></div>`
                      : ''
                  }
                  ${
                    reg.applicationStatus === 'Revision Requested'
                      ? `<button type="button" class="btn btn-flow btn-sm" data-nav="internship">✏️ Revise Internship Submission</button>`
                      : ''
                  }
                </div>
              `
                : `
                <div style="padding:20px; border-radius:14px; background:var(--bg-subtle); border:1px dashed var(--border-strong); text-align:center;">
                  <p style="font-size:15px; font-weight:600; margin-bottom:6px;">No internship registered yet</p>
                  <p style="font-size:13px; color:var(--text-muted); margin-bottom:14px;">
                    Find an opportunity on Internshala and submit your internship title so Admin (Nishanth BL) can track and approve it.
                  </p>
                  <button type="button" class="btn btn-flow btn-sm" data-nav="internship">Fill Internship Form</button>
                </div>
              `
            }
          </div>

          <div class="glass-card hover-lift section-card streak-banner animate-in">
            <div class="section-header" style="margin-bottom:8px;">
              <h3><span class="flame-pulse">🔥</span> 42-Day Streak Activity</h3>
              <span class="badge ${streak.reportedToday ? 'badge-completed' : 'badge-pending'}">
                ${streak.reportedToday ? 'Active Today' : 'Pending Today'}
              </span>
            </div>
            <p style="font-size:13px; color:var(--text-secondary);">
              Submit a daily report each day to keep your flame burning!
            </p>
            ${renderHeatmap(streak.activeDates)}
            <div style="margin-top:14px; display:flex; justify-content:space-between; align-items:center;">
              <span style="font-size:12.5px; color:var(--text-muted);">Last logged: ${escapeHtml(streak.lastReportDate || 'None yet')}</span>
              <button type="button" class="btn btn-outline-accent btn-sm" data-nav="streak">Open Daily Log →</button>
            </div>
          </div>
        </div>
      `;
    } else if (state.activeView === 'internship') {
      const canRevise = reg && reg.applicationStatus === 'Revision Requested';
      const locked = Boolean(reg) && !canRevise;

      contentHtml = `
        <div class="glass-card hover-lift section-card animate-in">
          <div class="section-header">
            <div>
              <h2>💼 ${canRevise ? 'Revise Internship Details' : 'Internship Registration Form'}</h2>
              <p style="font-size:13.5px; color:var(--text-muted); margin-top:4px;">
                One Student = One Internship Only. Your internship title & details are visible to Admin (Nishanth BL • 25UINT033).
              </p>
            </div>
            <a href="https://internshala.com/internships/" target="_blank" rel="noopener noreferrer" class="btn btn-outline-accent btn-sm">
              🔗 Browse Internshala ↗
            </a>
          </div>

          ${
            locked
              ? `
              <div class="admin-lock-banner" style="margin-bottom:18px;">
                <span>🔒</span>
                <div>
                  <strong>Registration Locked (One Internship Rule)</strong><br/>
                  <span style="font-size:12.5px; color:var(--text-secondary);">
                    You have already submitted <strong>${escapeHtml(reg.internshipTitle)}</strong> at <strong>${escapeHtml(reg.companyName)}</strong>. Status: ${escapeHtml(reg.applicationStatus)}.
                  </span>
                </div>
              </div>
              `
              : ''
          }

          <form id="form-internship" class="form-stack">
            <div class="form-grid-2">
              <div class="field title-picker-wrap">
                <label>Internship Title * (Search all Internshala titles or type custom)</label>
                <input
                  id="input-internship-title"
                  name="internshipTitle"
                  type="text"
                  autocomplete="off"
                  value="${escapeHtml(reg?.internshipTitle || '')}"
                  placeholder="Search Internshala internship titles or enter role"
                  ${locked ? 'disabled' : 'required'}
                />
                <div id="title-dropdown" class="title-dropdown hidden"></div>
              </div>
              <div class="field">
                <label>Host Organization / Company Name *</label>
                <input name="companyName" type="text" value="${escapeHtml(reg?.companyName || '')}" placeholder="Enter host organization or company name" ${locked ? 'disabled' : 'required'} />
              </div>
            </div>

            <div class="form-grid-2">
              <div class="field">
                <label>Domain / Category *</label>
                <select id="select-internship-category" name="category" ${locked ? 'disabled' : ''}>
                  ${renderOptions(categories, reg?.category || categories[0])}
                </select>
              </div>
              <div class="field">
                <label>Work Mode</label>
                <select name="mode" ${locked ? 'disabled' : ''}>
                  ${renderOptions(MODES, reg?.mode || 'Remote')}
                </select>
              </div>
            </div>

            <div class="form-grid-2">
              <div class="field">
                <label>Compensation Type</label>
                <select name="paidStatus" ${locked ? 'disabled' : ''}>
                  ${renderOptions(PAID_STATUSES, reg?.paidStatus || 'Paid')}
                </select>
              </div>
              <div class="field">
                <label>Stipend (Monthly / Total)</label>
                <input name="stipend" type="text" value="${escapeHtml(reg?.stipend || '')}" placeholder="Enter stipend amount or Unpaid" ${locked ? 'disabled' : ''} />
              </div>
            </div>

            <div class="form-grid-2">
              <div class="field">
                <label>Training Duration *</label>
                <input name="duration" type="text" value="${escapeHtml(reg?.duration || '')}" placeholder="Enter training duration (e.g. 8 Weeks)" ${locked ? 'disabled' : 'required'} />
              </div>
              <div class="field">
                <label>Internshala Listing URL</label>
                <input name="internshalaUrl" type="url" value="${escapeHtml(reg?.internshalaUrl || '')}" placeholder="https://internshala.com/internship/detail/..." ${locked ? 'disabled' : ''} />
              </div>
            </div>

            <div class="form-grid-2">
              <div class="field">
                <label>Start Date</label>
                <input name="startDate" type="date" value="${escapeHtml(reg?.startDate || '')}" ${locked ? 'disabled' : ''} />
              </div>
              <div class="field">
                <label>End Date</label>
                <input name="endDate" type="date" value="${escapeHtml(reg?.endDate || '')}" ${locked ? 'disabled' : ''} />
              </div>
            </div>

            <div class="field">
              <label>Internship Role Summary / Notes</label>
              <textarea name="description" rows="3" placeholder="Briefly describe your internship responsibilities or tech stack..." ${locked ? 'disabled' : ''}>${escapeHtml(reg?.description || '')}</textarea>
            </div>

            ${
              !locked
                ? `
                <label style="display:flex; align-items:center; gap:10px; font-size:13.5px; cursor:pointer;">
                  <input type="checkbox" name="oneInternshipConfirmed" checked required style="width:auto;" />
                  <span>I confirm this is my <strong>only internship</strong> registration on InternPath.</span>
                </label>
                <button type="submit" class="btn btn-flow">
                  ${canRevise ? '🔄 Resubmit Revised Internship' : '🚀 Submit Internship Registration'}
                </button>
              `
                : ''
            }
          </form>
        </div>
      `;
    } else if (state.activeView === 'streak') {
      contentHtml = `
        <div class="split-grid">
          <div class="glass-card hover-lift section-card animate-in">
            <div class="section-header">
              <div>
                <h2>📝 Submit Daily Internship Report</h2>
                <p style="font-size:13px; color:var(--text-muted); margin-top:4px;">
                  Logging your daily work automatically maintains and grows your streak!
                </p>
              </div>
            </div>

            <form id="form-daily-report" class="form-stack">
              <div class="form-grid-2">
                <div class="field">
                  <label>Report Date *</label>
                  <input name="reportDate" type="date" value="${todayIso()}" max="${todayIso()}" required />
                </div>
                <div class="field">
                  <label>Hours Worked *</label>
                  <input name="hoursSpent" type="number" min="0.5" max="24" step="0.5" value="4" required />
                </div>
              </div>

              <div class="field">
                <label>Tasks Completed Today *</label>
                <textarea name="tasksCompleted" rows="3" placeholder="What modules, code, designs, or tasks did you finish today?" required></textarea>
              </div>

              <div class="field">
                <label>Key Technical Learnings</label>
                <input name="learnings" type="text" placeholder="Summarize concepts, frameworks, or skills learned today" />
              </div>

              <div class="form-grid-2">
                <div class="field">
                  <label>Blockers / Questions (optional)</label>
                  <input name="blockers" type="text" placeholder="Any challenges faced?" />
                </div>
                <div class="field">
                  <label>Overall Internship Progress (%)</label>
                  <input name="progressPercent" type="number" min="0" max="100" value="35" />
                </div>
              </div>

              <button type="submit" class="btn btn-flow">🔥 Submit Daily Report & Maintain Streak</button>
            </form>
          </div>

          <div class="glass-card hover-lift section-card streak-banner animate-in" style="animation-delay:0.06s">
            <div class="section-header" style="margin-bottom:10px;">
              <h3><span class="flame-pulse">🔥</span> Streak Tracker</h3>
              <span class="kpi-value" style="font-size:22px;">${streak.currentStreak}d</span>
            </div>
            <p style="font-size:13px; color:var(--text-secondary);">
              Current Streak: <strong>${streak.currentStreak} day${streak.currentStreak === 1 ? '' : 's'}</strong> • Best: <strong>${streak.longestStreak} day${streak.longestStreak === 1 ? '' : 's'}</strong>
            </p>
            ${renderHeatmap(streak.activeDates)}
            <div style="margin-top:16px;">
              <div style="display:flex; justify-content:space-between; font-size:12.5px; margin-bottom:6px;">
                <span>30-Day Consistency Goal</span>
                <strong>${Math.min(100, Math.round((streak.currentStreak / 30) * 100))}%</strong>
              </div>
              <div class="progress-track">
                <div class="progress-fill" style="width:${Math.min(100, Math.round((streak.currentStreak / 30) * 100))}%"></div>
              </div>
            </div>
          </div>
        </div>

        <div class="glass-card hover-lift section-card animate-in">
          <div class="section-header">
            <h3>📚 Daily Report History (${state.reports.length})</h3>
          </div>
          ${
            state.reports.length === 0
              ? `<p style="color:var(--text-muted);">No daily reports submitted yet. Log your first report above to start your streak!</p>`
              : `
              <div style="display:flex; flex-direction:column; gap:12px;">
                ${state.reports
                  .map(
                    (r) => `
                  <div class="report-item">
                    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
                      <div style="display:flex; align-items:center; gap:10px;">
                        <span class="badge badge-selected">📅 ${escapeHtml(r.reportDate)}</span>
                        <span class="badge badge-completed">⏱️ ${escapeHtml(r.hoursSpent)} hrs</span>
                        <span class="badge badge-pending">📈 ${escapeHtml(r.progressPercent)}%</span>
                      </div>
                      <button type="button" class="btn btn-danger btn-sm" data-delete-report="${escapeHtml(r.id)}">Delete</button>
                    </div>
                    <p style="font-size:14px; line-height:1.5;"><strong>Tasks:</strong> ${escapeHtml(r.tasksCompleted)}</p>
                    ${r.learnings ? `<p style="font-size:13px; color:var(--text-secondary);"><strong>Learnings:</strong> ${escapeHtml(r.learnings)}</p>` : ''}
                    ${r.blockers ? `<p style="font-size:13px; color:var(--text-muted);"><strong>Blockers:</strong> ${escapeHtml(r.blockers)}</p>` : ''}
                  </div>
                `
                  )
                  .join('')}
              </div>
            `
          }
        </div>
      `;
    } else if (state.activeView === 'internshala') {
      contentHtml = renderInternshalaCatalogSection();
    } else if (state.activeView === 'public-board') {
      contentHtml = renderPublicDirectorySection();
    } else if (state.activeView === 'profile') {
      contentHtml = `
        <div class="glass-card hover-lift section-card animate-in">
          <div class="section-header">
            <h2>👤 Student Profile</h2>
            <span class="badge badge-selected">${escapeHtml(user.registerNumber)}</span>
          </div>
          <form id="form-student-profile" class="form-stack">
            <div class="form-grid-2">
              <div class="field">
                <label>Full Name</label>
                <input name="fullName" type="text" value="${escapeHtml(user.fullName)}" required />
              </div>
              <div class="field">
                <label>Register Number (Locked)</label>
                <input type="text" value="${escapeHtml(user.registerNumber)}" disabled />
              </div>
            </div>
            <div class="form-grid-2">
              <div class="field">
                <label>Department</label>
                <select name="department">${renderOptions(DEPARTMENTS, user.department)}</select>
              </div>
              <div class="field">
                <label>Degree</label>
                <select name="degree">${renderOptions(DEGREES, user.degree)}</select>
              </div>
            </div>
            <div class="form-grid-2">
              <div class="field">
                <label>Academic Year</label>
                <select name="academicYear">${renderOptions(YEARS, user.academicYear)}</select>
              </div>
              <div class="field">
                <label>Semester</label>
                <select name="semester">${renderOptions(SEMESTERS, user.semester)}</select>
              </div>
            </div>
            <div class="form-grid-2">
              <div class="field">
                <label>College Name</label>
                <input name="collegeName" type="text" value="${escapeHtml(user.collegeName || '')}" />
              </div>
              <div class="field">
                <label>Mobile Number</label>
                <input name="mobileNumber" type="tel" value="${escapeHtml(user.mobileNumber || '')}" />
              </div>
            </div>
            <button type="submit" class="btn btn-flow">💾 Save Profile Changes</button>
          </form>
        </div>
      `;
    }

    return `
      <div class="shell-layout">
        <aside class="sidebar">
          <div class="brand-lockup">
            <div class="brand-logo">🎓</div>
            <div>
              <div class="brand-title" style="font-size:18px;">InternPath</div>
              <div class="brand-subtitle">Student Portal</div>
            </div>
          </div>

          <nav class="nav-list">
            ${navItems
              .map(
                (item) => `
              <button type="button" class="nav-item ${state.activeView === item.id ? 'active' : ''}" data-nav="${item.id}">
                <span>${item.icon}</span>
                <span>${item.label}</span>
              </button>
            `
              )
              .join('')}
          </nav>

          <div style="display:flex; flex-direction:column; gap:8px;">
            <button type="button" class="btn btn-secondary btn-sm" id="btn-theme-toggle">
              ${state.theme === 'dark' ? '☀️ Light Mode' : '🌙 Dark Mode'}
            </button>
            <button type="button" class="btn btn-danger btn-sm" id="btn-logout">🚪 Sign Out</button>
          </div>
        </aside>

        <main class="main-area">
          <header class="glass-card topbar">
            <div>
              <strong>${escapeHtml(user.fullName)}</strong>
              <span style="color:var(--text-muted); font-size:13px;"> • ${escapeHtml(user.registerNumber)}</span>
            </div>
            <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
              <span class="badge badge-pending">🔥 Streak: ${streak.currentStreak}d</span>
              ${statusBadge(reg ? reg.applicationStatus : 'Not Submitted')}
            </div>
          </header>
          ${contentHtml}
        </main>
      </div>
    `;
  }

  // --- ADMIN CHARTS (SVG) ---
  function renderStatusDonut(statusCounts = {}) {
    const entries = [
      { label: 'Pending', color: '#f59e0b', count: statusCounts.Pending || 0 },
      { label: 'Selected', color: '#3b82f6', count: statusCounts.Selected || 0 },
      { label: 'Completed', color: '#10b981', count: statusCounts.Completed || 0 },
      { label: 'Revision Requested', color: '#a855f7', count: statusCounts['Revision Requested'] || 0 },
      { label: 'Rejected', color: '#ef4444', count: statusCounts.Rejected || 0 },
      { label: 'Not Submitted', color: '#94a3b8', count: statusCounts['Not Submitted'] || 0 },
    ];
    const total = entries.reduce((acc, e) => acc + e.count, 0);
    const radius = 54;
    const circumference = 2 * Math.PI * radius;
    let offset = 0;

    const arcs = total === 0
      ? `<circle cx="70" cy="70" r="${radius}" fill="none" stroke="var(--border-color)" stroke-width="18"></circle>`
      : entries
          .filter((e) => e.count > 0)
          .map((e) => {
            const len = (e.count / total) * circumference;
            const seg = `<circle cx="70" cy="70" r="${radius}" fill="none" stroke="${e.color}" stroke-width="18" stroke-dasharray="${len} ${circumference}" stroke-dashoffset="${-offset}" transform="rotate(-90 70 70)"></circle>`;
            offset += len;
            return seg;
          })
          .join('');

    const legend = entries
      .map(
        (e) => `
      <div style="display:flex; align-items:center; justify-content:space-between; font-size:12.5px;">
        <span style="display:flex; align-items:center; gap:6px;">
          <span style="width:10px; height:10px; border-radius:50%; background:${e.color}; display:inline-block;"></span>
          ${escapeHtml(e.label)}
        </span>
        <strong>${e.count}</strong>
      </div>
    `
      )
      .join('');

    return `
      <div style="display:flex; align-items:center; gap:24px; flex-wrap:wrap;">
        <svg width="140" height="140" viewBox="0 0 140 140">
          ${arcs}
          <text x="70" y="68" text-anchor="middle" fill="var(--text-primary)" font-size="22" font-weight="700">${total}</text>
          <text x="70" y="85" text-anchor="middle" fill="var(--text-muted)" font-size="10">Students</text>
        </svg>
        <div style="flex:1; min-width:170px; display:flex; flex-direction:column; gap:7px;">
          ${legend}
        </div>
      </div>
    `;
  }

  function renderCategoryBars(categoryCounts = {}) {
    const sorted = Object.entries(categoryCounts).sort((a, b) => b[1] - a[1]).slice(0, 6);
    if (!sorted.length) {
      return `<p style="color:var(--text-muted); font-size:13px;">No internship submissions yet.</p>`;
    }
    const maxVal = sorted[0][1] || 1;
    return `
      <div style="display:flex; flex-direction:column; gap:12px;">
        ${sorted
          .map(([cat, count]) => {
            const pct = Math.round((count / maxVal) * 100);
            return `
            <div>
              <div style="display:flex; justify-content:space-between; font-size:13px; margin-bottom:5px;">
                <span>${escapeHtml(cat)}</span>
                <strong>${count}</strong>
              </div>
              <div class="progress-track">
                <div class="progress-fill" style="width:${pct}%"></div>
              </div>
            </div>
          `;
          })
          .join('')}
      </div>
    `;
  }

  // --- ADMIN SHELL & VIEWS ---
  function renderAdminShell() {
    const data = state.adminData || {
      stats: {
        totalStudents: 0,
        totalRegistrations: 0,
        activeStreaksToday: 0,
        totalDailyReports: 0,
        paidCount: 0,
        unpaidCount: 0,
        statusCounts: {},
        categoryCounts: {},
      },
      topStreaks: [],
      records: [],
      activityLogs: [],
      settings: { registrationOpen: true, allowStudentRevision: true },
      categories: [],
    };

    const navItems = [
      { id: 'admin-overview', icon: '📊', label: 'Analytics Overview' },
      { id: 'admin-students', icon: '📋', label: 'Student & Internships' },
      { id: 'admin-settings', icon: '⚙️', label: 'Categories & Logs' },
    ];

    let contentHtml = '';
    if (state.activeView === 'admin-overview') {
      const s = data.stats;
      contentHtml = `
        <div class="glass-card hover-lift section-card animate-in" style="background:linear-gradient(125deg, rgba(79,70,229,0.16), rgba(168,85,247,0.12));">
          <div class="section-header" style="margin-bottom:4px;">
            <div>
              <h2 style="font-size:24px;">Private Admin Control Center 🛡️</h2>
              <p style="color:var(--text-secondary); margin-top:4px;">
                Authorized Owner: <strong>Nishanth BL</strong> • Register No: <strong>25UINT033</strong>
              </p>
            </div>
            <div style="display:flex; gap:10px; flex-wrap:wrap;">
              <button type="button" class="btn btn-flow btn-sm" data-export="excel">📥 Download Excel (.xlsx)</button>
              <button type="button" class="btn btn-secondary btn-sm" data-export="pdf">📄 Download PDF (.pdf)</button>
              <button type="button" class="btn btn-outline-accent btn-sm" id="btn-preview-source">👁️ Preview Source</button>
              <button type="button" class="btn btn-outline-accent btn-sm" data-export="source-zip">📦 Source Code (.zip)</button>
            </div>
          </div>
        </div>

        <div class="kpi-grid">
          <div class="glass-card hover-lift kpi-card animate-in">
            <div class="kpi-top"><span class="kpi-label">Registered Students</span><span class="kpi-icon">🎓</span></div>
            <div class="kpi-value">${s.totalStudents}</div>
            <div style="font-size:12px; color:var(--text-muted);">Total student accounts</div>
          </div>
          <div class="glass-card hover-lift kpi-card animate-in" style="animation-delay:0.05s">
            <div class="kpi-top"><span class="kpi-label">Internships Stored</span><span class="kpi-icon">💼</span></div>
            <div class="kpi-value">${s.totalRegistrations}</div>
            <div style="font-size:12px; color:var(--text-muted);">${s.paidCount} Paid • ${s.unpaidCount} Unpaid</div>
          </div>
          <div class="glass-card hover-lift kpi-card animate-in" style="animation-delay:0.1s">
            <div class="kpi-top"><span class="kpi-label">Active Streaks Today</span><span class="kpi-icon"><span class="flame-pulse">🔥</span></span></div>
            <div class="kpi-value">${s.activeStreaksToday}</div>
            <div style="font-size:12px; color:var(--text-muted);">Reported today</div>
          </div>
          <div class="glass-card hover-lift kpi-card animate-in" style="animation-delay:0.15s">
            <div class="kpi-top"><span class="kpi-label">Daily Reports</span><span class="kpi-icon">📝</span></div>
            <div class="kpi-value">${s.totalDailyReports}</div>
            <div style="font-size:12px; color:var(--text-muted);">All student logs</div>
          </div>
        </div>

        <div class="split-grid">
          <div class="glass-card hover-lift section-card animate-in">
            <div class="section-header"><h3>📊 Application Status Breakdown</h3></div>
            ${renderStatusDonut(s.statusCounts)}
          </div>
          <div class="glass-card hover-lift section-card animate-in" style="animation-delay:0.06s">
            <div class="section-header"><h3>🚀 Top Internship Domains</h3></div>
            ${renderCategoryBars(s.categoryCounts)}
          </div>
        </div>

        <div class="glass-card hover-lift section-card animate-in">
          <div class="section-header">
            <h3>🔥 Student Streak Leaderboard</h3>
            <button type="button" class="btn btn-outline-accent btn-sm" data-nav="admin-students">View Full Directory →</button>
          </div>
          ${
            data.topStreaks.length === 0
              ? `<p style="color:var(--text-muted);">No student streak records yet.</p>`
              : `
              <div class="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Student</th>
                      <th>Register No</th>
                      <th>Internship Title</th>
                      <th>Current Streak</th>
                      <th>Daily Reports</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${data.topStreaks
                      .map(
                        (st) => `
                      <tr>
                        <td><strong>${escapeHtml(st.fullName)}</strong></td>
                        <td>${escapeHtml(st.registerNumber)}</td>
                        <td>${escapeHtml(st.internshipTitle || 'Not Submitted')}</td>
                        <td><span class="badge badge-pending">🔥 ${st.currentStreak}d</span></td>
                        <td>${st.totalReports}</td>
                      </tr>
                    `
                      )
                      .join('')}
                  </tbody>
                </table>
              </div>
            `
          }
        </div>
      `;
    } else if (state.activeView === 'admin-students') {
      const f = state.adminFilters;
      const catNames = (data.categories || []).map((c) => c.name);
      const statuses = state.config?.statuses || ['Pending', 'Selected', 'Completed', 'Revision Requested', 'Rejected'];

      contentHtml = `
        <div class="glass-card hover-lift section-card animate-in">
          <div class="section-header">
            <div>
              <h2>📋 Student Internship Directory (${data.records.length})</h2>
              <p style="font-size:13px; color:var(--text-muted); margin-top:4px;">
                Inspect every student's internship title, Internshala link, daily reports, streak, and approval status.
              </p>
            </div>
            <div style="display:flex; gap:10px; flex-wrap:wrap;">
              <button type="button" class="btn btn-flow btn-sm" data-export="excel">📥 Excel (.xlsx)</button>
              <button type="button" class="btn btn-secondary btn-sm" data-export="pdf">📄 PDF (.pdf)</button>
            </div>
          </div>

          <div class="filter-bar">
            <div class="field">
              <label>Search Student, Register No, Title, Organization</label>
              <input id="admin-filter-search" type="text" value="${escapeHtml(f.search)}" placeholder="Search academic records..." />
            </div>
            <div class="field">
              <label>Department</label>
              <select id="admin-filter-dept">
                <option value="All">All Departments</option>
                ${renderOptions(DEPARTMENTS, f.department)}
              </select>
            </div>
            <div class="field">
              <label>Domain / Category</label>
              <select id="admin-filter-cat">
                <option value="All">All Domains</option>
                ${renderOptions(catNames, f.category)}
              </select>
            </div>
            <div class="field">
              <label>Status</label>
              <select id="admin-filter-status">
                <option value="All">All Statuses</option>
                ${renderOptions([...statuses, 'Not Submitted'], f.status)}
              </select>
            </div>
            <div class="field">
              <label>Paid / Unpaid</label>
              <select id="admin-filter-paid">
                <option value="All">All</option>
                ${renderOptions(PAID_STATUSES, f.paidStatus)}
              </select>
            </div>
          </div>

          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Reg No</th>
                  <th>Student Name</th>
                  <th>Internship Title</th>
                  <th>Company</th>
                  <th>Domain</th>
                  <th>Streak</th>
                  <th>Reports</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                ${
                  data.records.length === 0
                    ? `<tr><td colspan="9" style="text-align:center; padding:26px; color:var(--text-muted);">No matching student records found.</td></tr>`
                    : data.records
                        .map(
                          (r) => `
                        <tr>
                          <td><strong>${escapeHtml(r.registerNumber)}</strong></td>
                          <td>
                            <div><strong>${escapeHtml(r.fullName)}</strong></div>
                            <div style="font-size:11.5px; color:var(--text-muted);">${escapeHtml(r.department)}</div>
                          </td>
                          <td>
                            <div style="font-weight:700; color:var(--accent-1);">${escapeHtml(r.internshipTitle || 'Not Submitted')}</div>
                            ${
                              r.internshalaUrl
                                ? `<a href="${escapeHtml(r.internshalaUrl)}" target="_blank" rel="noopener noreferrer" style="font-size:11.5px;">Internshala Listing ↗</a>`
                                : ''
                            }
                          </td>
                          <td>${escapeHtml(r.companyName || '-')}</td>
                          <td>${escapeHtml(r.category || '-')}</td>
                          <td><span class="badge badge-pending">🔥 ${r.currentStreak}d</span></td>
                          <td><strong>${r.totalReports}</strong></td>
                          <td>${statusBadge(r.applicationStatus)}</td>
                          <td>
                            <button type="button" class="btn btn-outline-accent btn-sm" data-inspect-student="${escapeHtml(r.id)}">
                              Inspect & Review
                            </button>
                          </td>
                        </tr>
                      `
                        )
                        .join('')
                }
              </tbody>
            </table>
          </div>
        </div>
      `;
    } else if (state.activeView === 'admin-settings') {
      contentHtml = `
        <div class="split-grid">
          <div class="glass-card hover-lift section-card animate-in">
            <div class="section-header">
              <h3>⚙️ Portal Settings & Categories</h3>
            </div>
            <div style="display:flex; flex-direction:column; gap:12px; margin-bottom:20px;">
              <label style="display:flex; align-items:center; justify-content:space-between; padding:12px; border-radius:12px; background:var(--bg-subtle); cursor:pointer;">
                <span><strong>Accept Student Internship Registrations</strong></span>
                <input type="checkbox" id="toggle-reg-open" ${data.settings.registrationOpen ? 'checked' : ''} style="width:18px; height:18px;" />
              </label>
              <label style="display:flex; align-items:center; justify-content:space-between; padding:12px; border-radius:12px; background:var(--bg-subtle); cursor:pointer;">
                <span><strong>Public Directory Visible to Everyone</strong></span>
                <input type="checkbox" id="toggle-public-dir" ${data.settings.publicDirectoryEnabled !== false ? 'checked' : ''} style="width:18px; height:18px;" />
              </label>
            </div>

            <h4 style="margin-bottom:10px;">🔐 Google OAuth Integration (Optional Live Popup)</h4>
            <form id="form-google-settings" class="form-stack" style="margin-bottom:20px;">
              <div class="field">
                <label>Google OAuth Web Client ID</label>
                <input name="googleClientId" type="text" value="${escapeHtml(data.settings.googleClientId || '')}" placeholder="Enter Google OAuth Web Client ID" />
              </div>
              <div class="field">
                <label>Authorized Coordinator Google Email (Nishanth BL)</label>
                <input name="adminGoogleEmail" type="email" value="${escapeHtml(data.adminGoogleEmail || '')}" placeholder="Enter authorized coordinator Google email" />
              </div>
              <button type="submit" class="btn btn-secondary btn-sm">Save Google OAuth Config</button>
            </form>

            <h4 style="margin-bottom:10px;">Add Internship Category</h4>
            <form id="form-add-category" style="display:flex; gap:10px; margin-bottom:16px;">
              <input name="name" type="text" placeholder="Enter new internship domain name" required style="flex:1; padding:10px 12px; border-radius:10px; border:1px solid var(--border-color); background:var(--bg-surface-solid); color:var(--text-primary);" />
              <button type="submit" class="btn btn-flow btn-sm">+ Add</button>
            </form>

            <div class="feature-chips">
              ${data.categories
                .map(
                  (c) => `
                <span class="chip">
                  ${escapeHtml(c.name)}
                  <button type="button" data-delete-cat="${escapeHtml(c.id)}" style="border:none; background:none; color:var(--danger); cursor:pointer; font-weight:700;">×</button>
                </span>
              `
                )
                .join('')}
            </div>
          </div>

          <div class="glass-card hover-lift section-card animate-in" style="animation-delay:0.06s">
            <div class="section-header">
              <h3>📜 Live Activity Audit Log</h3>
            </div>
            <div style="display:flex; flex-direction:column; gap:10px; max-height:520px; overflow-y:auto;">
              ${
                data.activityLogs.length === 0
                  ? `<p style="color:var(--text-muted);">No activity recorded yet.</p>`
                  : data.activityLogs
                      .map(
                        (log) => `
                    <div class="report-item" style="padding:12px;">
                      <div style="display:flex; justify-content:space-between; font-size:12px; color:var(--text-muted);">
                        <strong>${escapeHtml(log.action)}</strong>
                        <span>${new Date(log.timestamp).toLocaleString()}</span>
                      </div>
                      <div style="font-size:13px;"><strong>${escapeHtml(log.actor)}</strong> → ${escapeHtml(log.target)}</div>
                      ${log.details ? `<div style="font-size:12px; color:var(--text-secondary);">${escapeHtml(log.details)}</div>` : ''}
                    </div>
                  `
                      )
                      .join('')
              }
            </div>
          </div>
        </div>
      `;
    }

    return `
      <div class="shell-layout">
        <aside class="sidebar">
          <div class="brand-lockup">
            <div class="brand-logo">🛡️</div>
            <div>
              <div class="brand-title" style="font-size:18px;">InternPath</div>
              <div class="brand-subtitle">Admin • 25UINT033</div>
            </div>
          </div>

          <nav class="nav-list">
            ${navItems
              .map(
                (item) => `
              <button type="button" class="nav-item ${state.activeView === item.id ? 'active' : ''}" data-nav="${item.id}">
                <span>${item.icon}</span>
                <span>${item.label}</span>
              </button>
            `
              )
              .join('')}
          </nav>

          <div style="display:flex; flex-direction:column; gap:8px;">
            <button type="button" class="btn btn-secondary btn-sm" id="btn-theme-toggle">
              ${state.theme === 'dark' ? '☀️ Light Mode' : '🌙 Dark Mode'}
            </button>
            <button type="button" class="btn btn-danger btn-sm" id="btn-logout">🚪 Sign Out</button>
          </div>
        </aside>

        <main class="main-area">
          <header class="glass-card topbar">
            <div>
              <strong>Nishanth BL</strong>
              <span style="color:var(--text-muted); font-size:13px;"> • Register No: 25UINT033 (Private Admin)</span>
            </div>
            <div style="display:flex; gap:10px; align-items:center;">
              <button type="button" class="btn btn-outline-accent btn-sm" id="btn-admin-refresh">🔄 Refresh</button>
            </div>
          </header>
          ${contentHtml}
        </main>
      </div>
    `;
  }

  // --- ADMIN INSPECT STUDENT MODAL ---
  async function openStudentInspector(studentId) {
    try {
      const detail = await api(`/api/admin/students/${studentId}`);
      const modalRoot = document.getElementById('modal-root');
      const st = detail.student;
      const reg = detail.registration;
      const streak = detail.streak;
      const statuses = state.config?.statuses || ['Pending', 'Selected', 'Completed', 'Revision Requested', 'Rejected'];

      modalRoot.innerHTML = `
        <div class="glass-card modal-panel animate-in">
          <div class="section-header">
            <div>
              <h3>🎓 ${escapeHtml(st.fullName)} (${escapeHtml(st.registerNumber)})</h3>
              <p style="font-size:13px; color:var(--text-muted);">
                ${escapeHtml(st.email)} • ${escapeHtml(st.department)} • ${escapeHtml(st.degree)} ${escapeHtml(st.academicYear)}
              </p>
            </div>
            <button type="button" class="btn btn-secondary btn-sm" id="btn-close-modal">✕ Close</button>
          </div>

          <div style="display:grid; grid-template-columns:1fr 1fr; gap:16px; margin-bottom:20px;">
            <div class="report-item">
              <strong>💼 Internship Details</strong>
              ${
                reg
                  ? `
                  <div><strong>Title:</strong> ${escapeHtml(reg.internshipTitle)}</div>
                  <div><strong>Company:</strong> ${escapeHtml(reg.companyName)}</div>
                  <div><strong>Domain:</strong> ${escapeHtml(reg.category)} (${escapeHtml(reg.mode)})</div>
                  <div><strong>Stipend:</strong> ${escapeHtml(reg.paidStatus)} • ${escapeHtml(reg.stipend)}</div>
                  <div><strong>Duration:</strong> ${escapeHtml(reg.duration)}</div>
                  <a href="${escapeHtml(reg.internshalaUrl)}" target="_blank" rel="noopener noreferrer">🔗 Open Internshala Link ↗</a>
                `
                  : `<p style="color:var(--text-muted);">Student has not registered an internship yet.</p>`
              }
            </div>

            <div class="report-item">
              <strong>🔥 Streak & Attendance</strong>
              <div>Current Streak: <strong>${streak.currentStreak} days</strong></div>
              <div>Longest Streak: <strong>${streak.longestStreak} days</strong></div>
              <div>Total Daily Reports: <strong>${streak.totalReports}</strong></div>
              ${renderHeatmap(streak.activeDates)}
            </div>
          </div>

          ${
            reg
              ? `
              <form id="form-admin-review" data-student-id="${escapeHtml(st.id)}" class="form-stack" style="margin-bottom:22px; padding:16px; border-radius:14px; background:var(--bg-subtle);">
                <strong>🛡️ Update Internship Status & Remarks</strong>
                <div class="form-grid-2">
                  <div class="field">
                    <label>Application Status</label>
                    <select name="applicationStatus">
                      ${renderOptions(statuses, reg.applicationStatus)}
                    </select>
                  </div>
                  <div class="field">
                    <label>Admin Remarks</label>
                    <input name="adminRemarks" type="text" value="${escapeHtml(reg.adminRemarks || '')}" placeholder="Optional feedback for student..." />
                  </div>
                </div>
                <button type="submit" class="btn btn-flow btn-sm">💾 Save Review Decision</button>
              </form>
            `
              : ''
          }

          <h4 style="margin-bottom:10px;">📝 Submitted Daily Reports (${detail.reports.length})</h4>
          <div style="display:flex; flex-direction:column; gap:10px;">
            ${
              detail.reports.length === 0
                ? `<p style="color:var(--text-muted);">No daily reports logged by this student yet.</p>`
                : detail.reports
                    .map(
                      (r) => `
                  <div class="report-item">
                    <div style="display:flex; gap:8px; flex-wrap:wrap;">
                      <span class="badge badge-selected">📅 ${escapeHtml(r.reportDate)}</span>
                      <span class="badge badge-completed">⏱️ ${escapeHtml(r.hoursSpent)}h</span>
                      <span class="badge badge-pending">📈 ${escapeHtml(r.progressPercent)}%</span>
                    </div>
                    <p style="font-size:13.5px;"><strong>Tasks:</strong> ${escapeHtml(r.tasksCompleted)}</p>
                    ${r.learnings ? `<p style="font-size:12.5px; color:var(--text-secondary);"><strong>Learnings:</strong> ${escapeHtml(r.learnings)}</p>` : ''}
                  </div>
                `
                    )
                    .join('')
            }
          </div>
        </div>
      `;
      modalRoot.classList.remove('hidden');

      document.getElementById('btn-close-modal').onclick = () => {
        modalRoot.classList.add('hidden');
        modalRoot.innerHTML = '';
      };

      const reviewForm = document.getElementById('form-admin-review');
      if (reviewForm) {
        reviewForm.onsubmit = async (e) => {
          e.preventDefault();
          const fd = new FormData(reviewForm);
          try {
            await api(`/api/admin/registrations/${st.id}/status`, {
              method: 'PATCH',
              body: {
                applicationStatus: fd.get('applicationStatus'),
                adminRemarks: fd.get('adminRemarks'),
              },
            });
            showToast('Student status updated!', 'success');
            modalRoot.classList.add('hidden');
            modalRoot.innerHTML = '';
            await loadAdminDashboard();
            render();
          } catch (err) {
            showToast(err.message, 'error');
          }
        };
      }
    } catch (err) {
      showToast(err.message, 'error');
    }
  }

  async function loadPublicDirectory() {
    const f = state.publicFilters;
    const qs = new URLSearchParams({
      search: f.search,
      department: f.department,
      category: f.category,
      status: f.status,
    });
    try {
      state.publicData = await api(`/api/public/directory?${qs.toString()}`);
    } catch (err) {
      state.publicData = { records: [], total: 0, stats: { totalStudents: 0, totalInternships: 0 } };
      showToast(err.message, 'error');
    }
  }

  function applyStudentSession(data) {
    state.token = data.token;
    state.role = 'student';
    state.user = data.user;
    state.registration = data.registration || null;
    state.reports = data.reports || [];
    state.streak = data.streak;
    state.googleOnboarding = null;
    state.activeView = 'overview';
    localStorage.setItem('internpath_token', data.token);
  }

  function openGoogleSignInModal() {
    const modalRoot = document.getElementById('modal-root');
    modalRoot.innerHTML = `
      <div class="glass-card modal-panel animate-in" style="max-width:460px;">
        <div class="section-header" style="margin-bottom:14px;">
          <div style="display:flex; align-items:center; gap:10px;">
            ${renderGoogleSvg()}
            <h3>Sign in with Google</h3>
          </div>
          <button type="button" class="btn btn-secondary btn-sm" id="btn-close-google-modal">✕</button>
        </div>
        <p style="font-size:13px; color:var(--text-secondary); margin-bottom:14px; line-height:1.5;">
          Connect your Google Account to sign in or register on InternPath.
        </p>
        <form id="form-google-account-modal" class="form-stack">
          <div class="field">
            <label>Google Account Email *</label>
            <input name="email" type="email" placeholder="Enter Google account email" required />
          </div>
          <div class="field">
            <label>Student Full Name *</label>
            <input name="fullName" type="text" placeholder="Enter student full name" required />
          </div>
          <button type="submit" class="btn btn-flow">Continue with Google Account →</button>
        </form>
      </div>
    `;
    modalRoot.classList.remove('hidden');

    document.getElementById('btn-close-google-modal').onclick = () => {
      modalRoot.classList.add('hidden');
      modalRoot.innerHTML = '';
    };

    document.getElementById('form-google-account-modal').onsubmit = async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      try {
        const data = await api('/api/auth/google', {
          method: 'POST',
          body: {
            mode: 'google-account',
            email: fd.get('email'),
            fullName: fd.get('fullName'),
          },
        });
        modalRoot.classList.add('hidden');
        modalRoot.innerHTML = '';
        if (data.needsOnboarding) {
          state.googleOnboarding = data;
          showToast('Google account verified! Enter your Register Number to finish.', 'info');
          render();
          return;
        }
        applyStudentSession(data);
        showToast(`Signed in with Google as ${data.user.fullName}!`, 'success');
        render();
      } catch (err) {
        showToast(err.message, 'error');
      }
    };
  }

  function mountGoogleIdentityButton(roleTarget) {
    if (!state.config?.googleOAuthEnabled || !window.google?.accounts?.id) return;
    const container = document.getElementById(`gis-btn-${roleTarget}`);
    if (!container) return;

    window.google.accounts.id.initialize({
      client_id: state.config.googleClientId,
      callback: async (response) => {
        try {
          if (roleTarget === 'admin') {
            const data = await api('/api/auth/google/admin', {
              method: 'POST',
              body: { credential: response.credential },
            });
            state.token = data.token;
            state.role = 'admin';
            state.admin = data.admin;
            state.activeView = 'admin-overview';
            localStorage.setItem('internpath_token', data.token);
            await loadAdminDashboard();
            showToast('Signed in via Google as Admin Nishanth BL!', 'success');
            render();
          } else {
            const data = await api('/api/auth/google', {
              method: 'POST',
              body: { credential: response.credential },
            });
            if (data.needsOnboarding) {
              state.googleOnboarding = data;
              render();
              return;
            }
            applyStudentSession(data);
            showToast(`Signed in with Google as ${data.user.fullName}!`, 'success');
            render();
          }
        } catch (err) {
          showToast(err.message, 'error');
        }
      },
    });
    window.google.accounts.id.renderButton(container, {
      theme: state.theme === 'dark' ? 'filled_black' : 'outline',
      size: 'large',
      width: 340,
      text: 'continue_with',
    });
  }

  async function loadAdminDashboard() {
    const f = state.adminFilters;
    const qs = new URLSearchParams({
      search: f.search,
      department: f.department,
      category: f.category,
      status: f.status,
      paidStatus: f.paidStatus,
    });
    state.adminData = await api(`/api/admin/dashboard?${qs.toString()}`);
  }

  async function openSourcePreviewModal() {
    try {
      const data = await api('/api/admin/source-preview');
      const modalRoot = document.getElementById('modal-root');
      let selectedIdx = 0;

      function renderSourceModal() {
        const current = data.files[selectedIdx] || data.files[0];
        modalRoot.innerHTML = `
          <div class="glass-card modal-panel animate-in" style="max-width:940px;">
            <div class="section-header">
              <div>
                <h3>📦 Source Code Preview • <code>internpath-single/</code></h3>
                <p style="font-size:12.5px; color:var(--text-muted); margin-top:4px;">
                  ${data.files.length} files in single folder • Select any file to inspect or copy before downloading ZIP
                </p>
              </div>
              <div style="display:flex; gap:8px; flex-wrap:wrap;">
                <button type="button" class="btn btn-flow btn-sm" id="btn-modal-download-zip">📥 Download ZIP</button>
                <button type="button" class="btn btn-secondary btn-sm" id="btn-close-source-modal">✕ Close</button>
              </div>
            </div>

            <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:14px;">
              ${data.files
                .map(
                  (f, idx) => `
                <button type="button" class="public-tab-btn ${idx === selectedIdx ? 'active' : ''}" data-src-idx="${idx}" style="padding:6px 12px; font-size:12px;">
                  ${escapeHtml(f.name)} (${f.lines}L)
                </button>
              `
                )
                .join('')}
            </div>

            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
              <strong style="font-size:13px;">${escapeHtml(current.name)} • ${(current.size / 1024).toFixed(1)} KB</strong>
              <button type="button" class="btn btn-outline-accent btn-sm" id="btn-copy-source-file">📋 Copy File</button>
            </div>

            <pre style="margin:0; padding:14px; border-radius:12px; background:var(--bg-subtle); border:1px solid var(--border-color); max-height:420px; overflow:auto; font-size:12px; line-height:1.5;"><code>${escapeHtml(current.content)}</code></pre>
          </div>
        `;

        document.getElementById('btn-close-source-modal').onclick = () => {
          modalRoot.classList.add('hidden');
          modalRoot.innerHTML = '';
        };
        document.getElementById('btn-modal-download-zip').onclick = () => downloadAdminExport('source-zip');
        document.getElementById('btn-copy-source-file').onclick = async () => {
          try {
            await navigator.clipboard.writeText(current.content);
            showToast(`Copied ${current.name}!`, 'success');
          } catch {
            showToast('Copy failed; select text directly.', 'error');
          }
        };
        modalRoot.querySelectorAll('[data-src-idx]').forEach((btn) => {
          btn.onclick = () => {
            selectedIdx = Number(btn.getAttribute('data-src-idx'));
            renderSourceModal();
          };
        });
      }

      modalRoot.classList.remove('hidden');
      renderSourceModal();
    } catch (err) {
      showToast(err.message, 'error');
    }
  }

  async function downloadAdminExport(type) {
    try {
      const f = state.adminFilters;
      const qs = new URLSearchParams({
        search: f.search,
        department: f.department,
        category: f.category,
        status: f.status,
        paidStatus: f.paidStatus,
      });
      const endpoint =
        type === 'excel'
          ? '/api/admin/export/excel'
          : type === 'source-zip'
            ? '/api/admin/export/source-zip'
            : '/api/admin/export/pdf';
      const res = await api(`${endpoint}?${qs.toString()}`, { binary: true });
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download =
        type === 'source-zip'
          ? 'internpath-single.zip'
          : `internpath_students_${todayIso()}.${type === 'excel' ? 'xlsx' : 'pdf'}`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      showToast(`${type.toUpperCase()} downloaded!`, 'success');
    } catch (err) {
      showToast(err.message, 'error');
    }
  }

  // --- EVENT BINDINGS ---
  function bindEvents() {
    const themeBtn = document.getElementById('btn-theme-toggle');
    if (themeBtn) themeBtn.onclick = toggleTheme;

    const logoutBtn = document.getElementById('btn-logout');
    if (logoutBtn) logoutBtn.onclick = logout;

    document.querySelectorAll('[data-auth-tab]').forEach((btn) => {
      btn.onclick = () => {
        state.authTab = btn.getAttribute('data-auth-tab');
        state.googleOnboarding = null;
        render();
      };
    });

    document.querySelectorAll('[data-public-tab]').forEach((btn) => {
      btn.onclick = async () => {
        state.publicTab = btn.getAttribute('data-public-tab');
        if (state.publicTab === 'public-directory') {
          await loadPublicDirectory();
        }
        render();
      };
    });

    document.querySelectorAll('[data-nav]').forEach((btn) => {
      btn.onclick = async () => {
        state.activeView = btn.getAttribute('data-nav');
        if (state.role === 'admin' && !state.adminData) {
          await loadAdminDashboard();
        }
        if (state.activeView === 'public-board') {
          await loadPublicDirectory();
        }
        render();
      };
    });

    // Google Sign-In Triggers
    const googleBtn = document.getElementById('btn-google-signin');
    if (googleBtn) {
      googleBtn.onclick = openGoogleSignInModal;
    }
    if (state.config?.googleOAuthEnabled) {
      mountGoogleIdentityButton(state.authTab === 'admin-login' ? 'admin' : 'student');
    }

    const cancelGoogleBtn = document.getElementById('btn-cancel-google-onboarding');
    if (cancelGoogleBtn) {
      cancelGoogleBtn.onclick = () => {
        state.googleOnboarding = null;
        render();
      };
    }

    const googleCompleteForm = document.getElementById('form-google-complete');
    if (googleCompleteForm) {
      googleCompleteForm.onsubmit = async (e) => {
        e.preventDefault();
        const fd = new FormData(googleCompleteForm);
        try {
          const data = await api('/api/auth/google/complete', {
            method: 'POST',
            body: {
              onboardingToken: state.googleOnboarding.onboardingToken,
              ...Object.fromEntries(fd.entries()),
            },
          });
          applyStudentSession(data);
          showToast(`Welcome to InternPath, ${data.user.fullName}!`, 'success');
          render();
        } catch (err) {
          showToast(err.message, 'error');
        }
      };
    }

    // Public Directory Filters
    const pubFilterIds = [
      ['public-filter-search', 'search'],
      ['public-filter-dept', 'department'],
      ['public-filter-cat', 'category'],
      ['public-filter-status', 'status'],
    ];
    let pubTimer = null;
    pubFilterIds.forEach(([elId, key]) => {
      const el = document.getElementById(elId);
      if (!el) return;
      const evt = el.tagName === 'INPUT' ? 'input' : 'change';
      el.addEventListener(evt, () => {
        state.publicFilters[key] = el.value;
        clearTimeout(pubTimer);
        pubTimer = setTimeout(async () => {
          await loadPublicDirectory();
          render();
        }, el.tagName === 'INPUT' ? 220 : 0);
      });
    });

    // Public Internshala Catalog Filters
    const catSearchEl = document.getElementById('catalog-search-input');
    if (catSearchEl) {
      catSearchEl.oninput = () => {
        state.catalogSearch = catSearchEl.value;
        render();
      };
    }
    const catSelectEl = document.getElementById('catalog-cat-select');
    if (catSelectEl) {
      catSelectEl.onchange = () => {
        state.catalogCategory = catSelectEl.value;
        render();
      };
    }

    // Searchable Internshala Title Picker inside Internship Form
    const titleInput = document.getElementById('input-internship-title');
    const titleDropdown = document.getElementById('title-dropdown');
    const catSelect = document.getElementById('select-internship-category');
    if (titleInput && titleDropdown && !titleInput.disabled) {
      const catalog = state.config?.internshalaCatalog || [];
      const renderDropdown = () => {
        const q = titleInput.value.trim().toLowerCase();
        const matches = catalog
          .filter(
            (item) =>
              !q ||
              item.title.toLowerCase().includes(q) ||
              item.category.toLowerCase().includes(q)
          )
          .slice(0, 30);
        if (!matches.length) {
          titleDropdown.classList.add('hidden');
          return;
        }
        titleDropdown.innerHTML = matches
          .map(
            (item) => `
          <button type="button" class="title-option" data-pick-title="${escapeHtml(item.title)}" data-pick-cat="${escapeHtml(item.category)}">
            <span>${escapeHtml(item.title)}</span>
            <span class="title-option-cat">${escapeHtml(item.category)}</span>
          </button>
        `
          )
          .join('');
        titleDropdown.classList.remove('hidden');

        titleDropdown.querySelectorAll('[data-pick-title]').forEach((opt) => {
          opt.onmousedown = (ev) => {
            ev.preventDefault();
            titleInput.value = opt.getAttribute('data-pick-title');
            const pickedCat = opt.getAttribute('data-pick-cat');
            if (catSelect && pickedCat) {
              catSelect.value = pickedCat;
            }
            titleDropdown.classList.add('hidden');
          };
        });
      };

      titleInput.addEventListener('focus', renderDropdown);
      titleInput.addEventListener('input', renderDropdown);
      titleInput.addEventListener('blur', () => {
        setTimeout(() => titleDropdown.classList.add('hidden'), 150);
      });
    }

    // Student Login
    const stuLogin = document.getElementById('form-student-login');
    if (stuLogin) {
      stuLogin.onsubmit = async (e) => {
        e.preventDefault();
        const fd = new FormData(stuLogin);
        try {
          const data = await api('/api/auth/student/login', {
            method: 'POST',
            body: {
              identifier: fd.get('identifier'),
              password: fd.get('password'),
            },
          });
          state.token = data.token;
          state.role = 'student';
          state.user = data.user;
          state.registration = data.registration;
          state.reports = data.reports || [];
          state.streak = data.streak;
          state.activeView = 'overview';
          localStorage.setItem('internpath_token', data.token);
          showToast(`Welcome back, ${data.user.fullName}!`, 'success');
          render();
        } catch (err) {
          showToast(err.message, 'error');
        }
      };
    }

    // Student Signup
    const stuSignup = document.getElementById('form-student-signup');
    if (stuSignup) {
      stuSignup.onsubmit = async (e) => {
        e.preventDefault();
        const fd = new FormData(stuSignup);
        try {
          const data = await api('/api/auth/student/signup', {
            method: 'POST',
            body: Object.fromEntries(fd.entries()),
          });
          state.token = data.token;
          state.role = 'student';
          state.user = data.user;
          state.registration = null;
          state.reports = [];
          state.streak = data.streak;
          state.activeView = 'overview';
          localStorage.setItem('internpath_token', data.token);
          showToast('Student account created! Register your internship next.', 'success');
          render();
        } catch (err) {
          showToast(err.message, 'error');
        }
      };
    }

    // Admin Login (Name + Register Number only)
    const admLogin = document.getElementById('form-admin-login');
    if (admLogin) {
      admLogin.onsubmit = async (e) => {
        e.preventDefault();
        const fd = new FormData(admLogin);
        try {
          const data = await api('/api/auth/admin/login', {
            method: 'POST',
            body: {
              name: fd.get('name'),
              registerNumber: fd.get('registerNumber'),
            },
          });
          state.token = data.token;
          state.role = 'admin';
          state.admin = data.admin;
          state.activeView = 'admin-overview';
          localStorage.setItem('internpath_token', data.token);
          await loadAdminDashboard();
          showToast('Welcome, Admin Nishanth BL!', 'success');
          render();
        } catch (err) {
          showToast(err.message, 'error');
        }
      };
    }

    // Student Internship Form
    const internForm = document.getElementById('form-internship');
    if (internForm) {
      internForm.onsubmit = async (e) => {
        e.preventDefault();
        const fd = new FormData(internForm);
        const isRevision = state.registration && state.registration.applicationStatus === 'Revision Requested';
        const payload = {
          ...Object.fromEntries(fd.entries()),
          oneInternshipConfirmed: fd.get('oneInternshipConfirmed') === 'on',
        };
        try {
          const data = await api('/api/student/registration', {
            method: isRevision ? 'PUT' : 'POST',
            body: payload,
          });
          state.registration = data.registration;
          showToast(
            isRevision ? 'Internship revised and resubmitted!' : 'Internship registered successfully!',
            'success'
          );
          state.activeView = 'overview';
          render();
        } catch (err) {
          showToast(err.message, 'error');
        }
      };
    }

    // Student Daily Report Form
    const reportForm = document.getElementById('form-daily-report');
    if (reportForm) {
      reportForm.onsubmit = async (e) => {
        e.preventDefault();
        const fd = new FormData(reportForm);
        try {
          const data = await api('/api/student/daily-reports', {
            method: 'POST',
            body: Object.fromEntries(fd.entries()),
          });
          state.reports = data.reports;
          state.streak = data.streak;
          showToast(`Daily report logged! Streak: ${data.streak.currentStreak} day(s) 🔥`, 'success');
          render();
        } catch (err) {
          showToast(err.message, 'error');
        }
      };
    }

    // Delete Daily Report
    document.querySelectorAll('[data-delete-report]').forEach((btn) => {
      btn.onclick = async () => {
        const id = btn.getAttribute('data-delete-report');
        try {
          const data = await api(`/api/student/daily-reports/${id}`, { method: 'DELETE' });
          state.reports = data.reports;
          state.streak = data.streak;
          showToast('Report removed.', 'info');
          render();
        } catch (err) {
          showToast(err.message, 'error');
        }
      };
    });

    // Internshala Custom Search Launcher
    const isSearchForm = document.getElementById('form-internshala-search');
    if (isSearchForm) {
      isSearchForm.onsubmit = (e) => {
        e.preventDefault();
        const fd = new FormData(isSearchForm);
        const url = buildInternshalaUrl({
          keyword: fd.get('keyword'),
          category: fd.get('category'),
          mode: fd.get('mode'),
        });
        window.open(url, '_blank', 'noopener,noreferrer');
      };
    }

    // Student Profile Update
    const profileForm = document.getElementById('form-student-profile');
    if (profileForm) {
      profileForm.onsubmit = async (e) => {
        e.preventDefault();
        const fd = new FormData(profileForm);
        try {
          const data = await api('/api/student/profile', {
            method: 'PUT',
            body: Object.fromEntries(fd.entries()),
          });
          state.user = data.user;
          showToast('Profile updated!', 'success');
          render();
        } catch (err) {
          showToast(err.message, 'error');
        }
      };
    }

    // Admin Controls
    const refreshBtn = document.getElementById('btn-admin-refresh');
    if (refreshBtn) {
      refreshBtn.onclick = async () => {
        await loadAdminDashboard();
        showToast('Dashboard refreshed.', 'info');
        render();
      };
    }

    document.querySelectorAll('[data-export]').forEach((btn) => {
      btn.onclick = () => downloadAdminExport(btn.getAttribute('data-export'));
    });

    const previewSourceBtn = document.getElementById('btn-preview-source');
    if (previewSourceBtn) {
      previewSourceBtn.onclick = openSourcePreviewModal;
    }

    document.querySelectorAll('[data-inspect-student]').forEach((btn) => {
      btn.onclick = () => openStudentInspector(btn.getAttribute('data-inspect-student'));
    });

    const filterIds = [
      ['admin-filter-search', 'search'],
      ['admin-filter-dept', 'department'],
      ['admin-filter-cat', 'category'],
      ['admin-filter-status', 'status'],
      ['admin-filter-paid', 'paidStatus'],
    ];
    let searchTimer = null;
    filterIds.forEach(([elId, key]) => {
      const el = document.getElementById(elId);
      if (!el) return;
      const evt = el.tagName === 'INPUT' ? 'input' : 'change';
      el.addEventListener(evt, () => {
        state.adminFilters[key] = el.value;
        clearTimeout(searchTimer);
        searchTimer = setTimeout(async () => {
          await loadAdminDashboard();
          render();
        }, el.tagName === 'INPUT' ? 220 : 0);
      });
    });

    const regToggle = document.getElementById('toggle-reg-open');
    if (regToggle) {
      regToggle.onchange = async () => {
        try {
          await api('/api/admin/settings', {
            method: 'PATCH',
            body: { registrationOpen: regToggle.checked },
          });
          await loadAdminDashboard();
          showToast('Registration setting updated.', 'success');
          render();
        } catch (err) {
          showToast(err.message, 'error');
        }
      };
    }

    const pubToggle = document.getElementById('toggle-public-dir');
    if (pubToggle) {
      pubToggle.onchange = async () => {
        try {
          await api('/api/admin/settings', {
            method: 'PATCH',
            body: { publicDirectoryEnabled: pubToggle.checked },
          });
          await loadAdminDashboard();
          showToast('Public directory visibility updated.', 'success');
          render();
        } catch (err) {
          showToast(err.message, 'error');
        }
      };
    }

    const googleSettingsForm = document.getElementById('form-google-settings');
    if (googleSettingsForm) {
      googleSettingsForm.onsubmit = async (e) => {
        e.preventDefault();
        const fd = new FormData(googleSettingsForm);
        try {
          await api('/api/admin/settings', {
            method: 'PATCH',
            body: {
              googleClientId: fd.get('googleClientId'),
              adminGoogleEmail: fd.get('adminGoogleEmail'),
            },
          });
          state.config = await api('/api/config');
          await loadAdminDashboard();
          showToast('Google OAuth configuration saved!', 'success');
          render();
        } catch (err) {
          showToast(err.message, 'error');
        }
      };
    }

    const addCatForm = document.getElementById('form-add-category');
    if (addCatForm) {
      addCatForm.onsubmit = async (e) => {
        e.preventDefault();
        const fd = new FormData(addCatForm);
        try {
          await api('/api/admin/categories', {
            method: 'POST',
            body: { operation: 'upsert', name: fd.get('name') },
          });
          state.config = await api('/api/config');
          await loadAdminDashboard();
          showToast('Category added!', 'success');
          render();
        } catch (err) {
          showToast(err.message, 'error');
        }
      };
    }

    document.querySelectorAll('[data-delete-cat]').forEach((btn) => {
      btn.onclick = async () => {
        try {
          await api('/api/admin/categories', {
            method: 'POST',
            body: { operation: 'delete', id: btn.getAttribute('data-delete-cat') },
          });
          state.config = await api('/api/config');
          await loadAdminDashboard();
          showToast('Category removed.', 'info');
          render();
        } catch (err) {
          showToast(err.message, 'error');
        }
      };
    });
  }

  // Cursor spotlight hover effect on glass cards
  document.addEventListener('mousemove', (e) => {
    const card = e.target.closest('.hover-lift');
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  });

  function render() {
    const root = document.getElementById('app');
    if (state.loading) return;
    const prevActive = document.activeElement;
    const prevId = prevActive && prevActive.id ? prevActive.id : null;
    const prevStart = prevActive && typeof prevActive.selectionStart === 'number' ? prevActive.selectionStart : null;

    if (!state.token || !state.role) {
      root.innerHTML = renderAuthPage();
    } else if (state.role === 'student') {
      root.innerHTML = renderStudentShell();
    } else if (state.role === 'admin') {
      root.innerHTML = renderAdminShell();
    }
    bindEvents();

    if (prevId) {
      const nextEl = document.getElementById(prevId);
      if (nextEl) {
        nextEl.focus();
        if (prevStart !== null && typeof nextEl.setSelectionRange === 'function') {
          nextEl.setSelectionRange(prevStart, prevStart);
        }
      }
    }
  }

  async function init() {
    try {
      try {
        state.config = await api('/api/config');
      } catch {
        state.offlineMode = true;
        state.config = buildOfflineConfig();
      }
      if (state.token) {
        try {
          const me = await api('/api/auth/me');
          state.role = me.role;
          if (me.role === 'student') {
            state.user = me.user;
            state.registration = me.registration;
            state.reports = me.reports || [];
            state.streak = me.streak;
            state.activeView = 'overview';
          } else if (me.role === 'admin') {
            state.admin = me.admin;
            state.activeView = 'admin-overview';
            await loadAdminDashboard();
          }
        } catch {
          localStorage.removeItem('internpath_token');
          state.token = null;
        }
      }
    } catch (err) {
      showToast('Failed to initialize InternPath.', 'error');
    } finally {
      state.loading = false;
      render();
    }
  }

  init();
})();
