// ── SCHEMES DATA ──────────────────────────────────────────────────
const schemes = [
  // ── EXISTING SCHEMES ──
  {
    id: 1,
    title: 'BC/MBC Students Scholarship (Tamil Nadu)',
    org: 'Tamil Nadu Social Welfare Dept.',
    type: 'govt', tags: ['scholarship', 'bc'],
    desc: 'Financial assistance for BC/MBC students pursuing higher education in Tamil Nadu government or aided colleges.',
    benefit: 'Up to ₹10,000 per year',
    start: '2025-07-01', end: '2025-09-30',
    income: 250000, caste: ['BC', 'MBC'], state: 'Tamil Nadu',
    link: 'https://www.tn.gov.in/scheme/data_view/2493',
    fee: 'Free', cert: null,
    fullDesc: 'Provided by the Tamil Nadu Social Welfare Department to support students from Backward Classes (BC) and Most Backward Classes (MBC) pursuing higher education in government or government-aided colleges in Tamil Nadu. Covers maintenance and tuition support.'
  },
  {
    id: 2,
    title: 'Central Sector Scheme of Scholarships',
    org: 'Ministry of Education, Govt. of India',
    type: 'govt', tags: ['scholarship', 'merit'],
    desc: 'For meritorious students from families with income below ₹8 lakh pursuing regular courses after Class XII.',
    benefit: '₹10,000–₹20,000 per year',
    start: '2025-08-01', end: '2025-11-30',
    income: 800000, caste: ['All'], state: 'All India',
    link: 'https://scholarships.gov.in',
    fee: 'Free', cert: null,
    fullDesc: 'Awarded to students who fall in the top 20th percentile in their respective board examinations. Supports students at undergraduate and postgraduate levels in regular courses. ₹10,000/year for UG and ₹20,000/year for PG.'
  },
  {
    id: 3,
    title: 'Post Matric Scholarship for SC Students',
    org: 'Ministry of Social Justice & Empowerment',
    type: 'govt', tags: ['scholarship', 'sc'],
    desc: 'Central government scheme for SC students studying at post-matriculation level. Covers tuition and maintenance.',
    benefit: 'Full tuition + maintenance allowance',
    start: '2025-07-15', end: '2025-11-30',
    income: 250000, caste: ['SC', 'SCA'], state: 'All India',
    link: 'https://scholarships.gov.in',
    fee: 'Free', cert: null,
    fullDesc: 'Covers tuition fees, maintenance allowance, and additional allowances for SC and SCA students. Available for students studying post-10th standard. Income limit is ₹2.5 lakh per annum for central assistance.'
  },
  {
    id: 4,
    title: 'National Means-cum-Merit Scholarship',
    org: 'Ministry of Education, Govt. of India',
    type: 'govt', tags: ['scholarship', 'merit'],
    desc: 'For economically weaker section students to prevent dropout at Class VIII and support continuation of education.',
    benefit: '₹12,000 per year',
    start: '2025-08-01', end: '2025-12-31',
    income: 150000, caste: ['All'], state: 'All India',
    link: 'https://scholarships.gov.in',
    fee: 'Free', cert: null,
    fullDesc: 'Selected through a state-level examination for Class VIII students. Aims to prevent dropout of meritorious students from economically weaker sections. ₹12,000 per annum for Class IX to XII. Renewable annually on passing.'
  },
  {
    id: 5,
    title: 'Post Matric Scholarship for OBC Students',
    org: 'Ministry of Social Justice & Empowerment',
    type: 'govt', tags: ['scholarship', 'obc'],
    desc: 'Central scheme for OBC students at post-matric level to support higher education and prevent dropout.',
    benefit: 'Up to ₹15,000 per year',
    start: '2025-07-01', end: '2025-10-31',
    income: 100000, caste: ['OBC'], state: 'All India',
    link: 'https://scholarships.gov.in',
    fee: 'Free', cert: null,
    fullDesc: 'Scholarship for OBC students pursuing post-matric studies. Covers maintenance allowance and course fees. Annual family income limit is ₹1 lakh. Available across all states and UTs.'
  },
  {
    id: 6,
    title: 'Minority Community Scholarship (Pre-Matric)',
    org: 'Ministry of Minority Affairs, Govt. of India',
    type: 'govt', tags: ['scholarship', 'minority'],
    desc: 'For students from minority communities (Muslim, Christian, Sikh, Buddhist, Jain, Parsi) in Classes I–X.',
    benefit: '₹1,000–₹10,000 per year',
    start: '2025-07-01', end: '2025-10-15',
    income: 100000, caste: ['All'], state: 'All India',
    link: 'https://scholarships.gov.in',
    fee: 'Free', cert: null,
    fullDesc: 'Aimed at students from notified minority communities. Covers maintenance and tuition support for Classes I through X. At least 30% scholarships reserved for girl students. Family income must be below ₹1 lakh.'
  },
  {
    id: 7,
    title: 'Merit-cum-Means Scholarship for Minorities',
    org: 'Ministry of Minority Affairs, Govt. of India',
    type: 'govt', tags: ['scholarship', 'minority', 'merit'],
    desc: 'For meritorious students from minority communities pursuing technical and professional courses.',
    benefit: '₹20,000 per year + ₹10,000 maintenance',
    start: '2025-07-01', end: '2025-10-31',
    income: 250000, caste: ['All'], state: 'All India',
    link: 'https://scholarships.gov.in',
    fee: 'Free', cert: null,
    fullDesc: 'For students from minority communities (Muslim, Christian, Sikh, Buddhist, Jain, Parsi) who scored at least 50% in Class XII and are pursuing technical or professional degree/diploma courses. Income limit ₹2.5 lakh per annum.'
  },
  {
    id: 8,
    title: 'Tamil Nadu Adi Dravidar Scholarship',
    org: 'Adi Dravidar & Tribal Welfare Dept., TN',
    type: 'govt', tags: ['scholarship', 'sc', 'sca'],
    desc: 'For SC/SCA students in Tamil Nadu pursuing higher education. Covers hostel, clothing, and book allowances.',
    benefit: 'Full scholarship + hostel + allowances',
    start: '2025-06-15', end: '2025-09-15',
    income: 200000, caste: ['SC', 'SCA'], state: 'Tamil Nadu',
    link: 'https://adidravidarwelfare.tn.gov.in',
    fee: 'Free', cert: null,
    fullDesc: 'Provided by the Tamil Nadu Adi Dravidar & Tribal Welfare Department for SC and SCA students in Tamil Nadu government colleges. Covers tuition, hostel, clothing allowance, and book allowance. Students must be enrolled in recognised institutions.'
  },
  {
    id: 9,
    title: 'Ilaignar Urimai Thogai (TN Youth Welfare)',
    org: 'Tamil Nadu Government',
    type: 'govt', tags: ['scholarship', 'bc', 'obc'],
    desc: 'Monthly financial support for young adults in Tamil Nadu between ages 18–25 who are unemployed.',
    benefit: '₹1,000 per month',
    start: '2025-06-01', end: '2025-12-31',
    income: 300000, caste: ['All'], state: 'Tamil Nadu',
    link: 'https://www.tn.gov.in',
    fee: 'Free', cert: null,
    fullDesc: 'Tamil Nadu government scheme providing monthly assistance of ₹1,000 to youth aged 18–25 who are not employed. Aimed at supporting young people during their job search or skill training period. Requires registration at district employment office.'
  },
  {
    id: 10,
    title: 'INSPIRE Scholarship (DST)',
    org: 'Dept. of Science & Technology, Govt. of India',
    type: 'govt', tags: ['scholarship', 'merit'],
    desc: 'For top 1% students in Class XII pursuing basic and natural science courses at graduate level.',
    benefit: '₹80,000 per year',
    start: '2025-07-01', end: '2025-11-30',
    income: 999999, caste: ['All'], state: 'All India',
    link: 'https://online-inspire.gov.in',
    fee: 'Free', cert: null,
    fullDesc: 'Innovation in Science Pursuit for Inspired Research. Scholarship of ₹80,000 per year for top 1% board exam scorers pursuing B.Sc., B.S., Int. M.Sc., or Int. M.S. in natural sciences at any recognised institution. No income limit.'
  },
  {
    id: 11,
    title: 'Pragati Scholarship for Girls (AICTE)',
    org: 'All India Council for Technical Education',
    type: 'govt', tags: ['scholarship', 'merit'],
    desc: 'For girl students pursuing technical education (degree or diploma) at AICTE-approved institutions.',
    benefit: '₹50,000 per year',
    start: '2025-08-01', end: '2025-10-31',
    income: 800000, caste: ['All'], state: 'All India',
    link: 'https://www.aicte-india.org',
    fee: 'Free', cert: null,
    fullDesc: 'AICTE scheme to support girl students in technical education. Family income limit ₹8 lakh per annum. Maximum two girl children per family can benefit. Covers tuition fee up to ₹30,000 and incidental charges of ₹20,000 per year.'
  },
  {
    id: 12,
    title: 'Vidyasiri Scholarship (Karnataka)',
    org: 'Karnataka Backward Classes Dept.',
    type: 'govt', tags: ['scholarship', 'bc', 'obc'],
    desc: 'For OBC/BC students in Karnataka pursuing pre-university, undergraduate, and postgraduate courses.',
    benefit: 'Up to ₹8,500 per year',
    start: '2025-07-01', end: '2025-10-31',
    income: 200000, caste: ['OBC', 'BC'], state: 'Karnataka',
    link: 'https://backwardclasses.kar.nic.in',
    fee: 'Free', cert: null,
    fullDesc: 'Karnataka state scholarship for students from Backward Classes and Other Backward Communities. Covers maintenance allowance and partial fee reimbursement for pre-university, degree, and postgraduate courses in recognised Karnataka institutions.'
  },

  // ── NEW TAMIL NADU SCHEMES ──────────────────────────────────────
  {
    id: 13,
    title: 'TN Chief Minister\'s Special Scholarship for MBC/DNC',
    org: 'Most Backward Classes & Denotified Communities Welfare Dept., TN',
    type: 'govt', tags: ['scholarship', 'bc'],
    desc: 'Financial aid for students belonging to Most Backward Classes and Denotified Communities pursuing UG/PG in TN.',
    benefit: '₹5,000–₹12,000 per year',
    start: '2025-07-01', end: '2025-09-30',
    income: 200000, caste: ['MBC'], state: 'Tamil Nadu',
    link: 'https://www.tn.gov.in/scheme/data_view/2490',
    fee: 'Free', cert: null,
    fullDesc: 'Offered by the Tamil Nadu Most Backward Classes and Denotified Communities Welfare Department. Students from MBC and DNC communities pursuing undergraduate or postgraduate studies in TN government or aided colleges are eligible. Covers maintenance allowance and tuition support.'
  },
  {
    id: 14,
    title: 'Tamil Nadu ST Post Matric Scholarship',
    org: 'Adi Dravidar & Tribal Welfare Dept., TN',
    type: 'govt', tags: ['scholarship', 'st'],
    desc: 'For Scheduled Tribe students in Tamil Nadu pursuing post-matric education with full fee waiver and allowances.',
    benefit: 'Full tuition + ₹1,200/month maintenance',
    start: '2025-06-15', end: '2025-09-30',
    income: 250000, caste: ['ST'], state: 'Tamil Nadu',
    link: 'https://adidravidarwelfare.tn.gov.in',
    fee: 'Free', cert: null,
    fullDesc: 'Scholarship for Scheduled Tribe students in Tamil Nadu pursuing studies beyond Class X. Covers full tuition fee, maintenance allowance of ₹1,200 per month, book allowance, and hostel charges. Students must study in government or aided institutions in TN.'
  },
  {
    id: 15,
    title: 'TN Free Laptop Scheme for Students',
    org: 'Tamil Nadu Government',
    type: 'govt', tags: ['scholarship'],
    desc: 'Free laptop for students in government schools/colleges in TN to promote digital education and bridge the digital divide.',
    benefit: 'Free laptop (approx. ₹25,000 value)',
    start: '2025-07-01', end: '2025-12-31',
    income: 999999, caste: ['All'], state: 'Tamil Nadu',
    link: 'https://www.tn.gov.in',
    fee: 'Free', cert: null,
    fullDesc: 'The Tamil Nadu government provides free laptops to students studying in government schools and colleges. First-year college students enrolled in government arts, science, polytechnic, and engineering colleges are eligible. No income or caste restriction — all eligible students in government institutions qualify.'
  },
  {
    id: 16,
    title: 'Kalaignar Scheme for SC/ST Higher Education',
    org: 'Tamil Nadu Government',
    type: 'govt', tags: ['scholarship', 'sc', 'sca', 'st'],
    desc: 'Full fee reimbursement for SC/SCA/ST students studying professional courses (Medical, Engineering, Law) in TN.',
    benefit: 'Full tuition fee reimbursement',
    start: '2025-06-01', end: '2025-10-31',
    income: 250000, caste: ['SC', 'SCA', 'ST'], state: 'Tamil Nadu',
    link: 'https://adidravidarwelfare.tn.gov.in',
    fee: 'Free', cert: null,
    fullDesc: 'Under this scheme, Tamil Nadu government reimburses 100% of tuition fees for SC, SCA, and ST students enrolled in professional courses like MBBS, BE/BTech, Law, and MBA in government and aided private colleges. Family income limit ₹2.5 lakh.'
  },
  {
    id: 17,
    title: 'Annai Indira Nutrition Allowance for PwD Students (TN)',
    org: 'Tamil Nadu Differently Abled Welfare Dept.',
    type: 'govt', tags: ['scholarship', 'pwd'],
    desc: 'Monthly nutritional support and scholarship for students with disabilities pursuing education in Tamil Nadu.',
    benefit: '₹1,000/month + fee waiver',
    start: '2025-07-01', end: '2025-12-31',
    income: 150000, caste: ['All'], state: 'Tamil Nadu',
    link: 'https://www.tn.gov.in/dept/da',
    fee: 'Free', cert: null,
    fullDesc: 'Tamil Nadu government scheme for students with physical or mental disabilities. Provides monthly nutritional allowance of ₹1,000 along with fee waiver for students studying in government schools and colleges. PwD certificate from district medical officer required.'
  },
  {
    id: 18,
    title: 'Tamil Nadu Muslim Minority Post Matric Scholarship',
    org: 'Tamil Nadu Minorities Welfare Dept.',
    type: 'govt', tags: ['scholarship', 'minority'],
    desc: 'For Muslim minority students in Tamil Nadu pursuing post-matric education in government or aided institutions.',
    benefit: '₹3,000–₹8,000 per year',
    start: '2025-07-01', end: '2025-10-31',
    income: 200000, caste: ['All'], state: 'Tamil Nadu',
    link: 'https://www.tn.gov.in',
    fee: 'Free', cert: null,
    fullDesc: 'Provided by the Tamil Nadu Minorities Welfare Department exclusively for Muslim students. Eligible for students studying in Classes XI onwards including degree, diploma, and PG courses in government and aided colleges in Tamil Nadu. Family income limit ₹2 lakh per annum.'
  }
];

let postedSchemes = [];
let currentUser = null;
// Per-user application tracker: { [email]: [{schemeId, title, date, status}] }
const userApplications = {};

// ── REGISTERED USERS STORE (persisted in localStorage) ─────────────
const SEVAI_USERS_KEY = 'sevai_users';

function loadRegisteredUsers() {
  try {
    const raw = localStorage.getItem(SEVAI_USERS_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch (e) {
    console.warn('Could not read saved accounts, starting fresh.', e);
    return {};
  }
}

function saveRegisteredUsers(users) {
  try {
    localStorage.setItem(SEVAI_USERS_KEY, JSON.stringify(users));
  } catch (e) {
    console.warn('Could not save account — it will be lost on refresh.', e);
  }
}

function showAuthError(formId, message) {
  const el = document.getElementById(formId);
  if (!el) return;
  el.textContent = message;
  el.style.display = 'block';
}

function clearAuthError(formId) {
  const el = document.getElementById(formId);
  if (!el) return;
  el.style.display = 'none';
  el.textContent = '';
}

// ── AUTH ──────────────────────────────────────────────────────────
function switchAuth(tab) {
  document.querySelectorAll('.auth-tab').forEach((t, i) =>
    t.classList.toggle('active', (i === 0 && tab === 'login') || (i === 1 && tab === 'register'))
  );
  document.getElementById('auth-login').classList.toggle('active', tab === 'login');
  document.getElementById('auth-register').classList.toggle('active', tab === 'register');
  clearAuthError('login-error');
  clearAuthError('register-error');
}

function showAuthOverlay(tab) {
  document.getElementById('auth-overlay').classList.add('show');
  switchAuth(tab || 'login');
}

function hideAuthOverlay() {
  document.getElementById('auth-overlay').classList.remove('show');
  const banner = document.getElementById('auth-apply-banner');
  if (banner) banner.style.display = 'none';
}

function doLogin() {
  clearAuthError('login-error');
  const email = document.getElementById('login-email').value.trim().toLowerCase();
  const pass = document.getElementById('login-pass').value.trim();
  if (!email || !pass) { showAuthError('login-error', 'Please enter email and password.'); return; }

  const users = loadRegisteredUsers();
  const record = users[email];
  if (!record) {
    showAuthError('login-error', 'No account found for this email. Please create one first.');
    return;
  }
  if (record.password !== pass) {
    showAuthError('login-error', 'Incorrect password. Please try again.');
    return;
  }

  currentUser = {
    name: record.name, email, initials: record.initials,
    state: record.state || '', phone: record.phone || ''
  };
  finishLogin();
}

function doRegister() {
  clearAuthError('register-error');
  const first = document.getElementById('reg-first').value.trim();
  const last = document.getElementById('reg-last').value.trim();
  const email = document.getElementById('reg-email').value.trim().toLowerCase();
  const phone = document.getElementById('reg-phone').value.trim();
  const state = document.getElementById('reg-state').value;
  const pass = document.getElementById('reg-pass').value.trim();
  if (!first || !email || !pass) { showAuthError('register-error', 'Please fill in required fields.'); return; }
  if (pass.length < 6) { showAuthError('register-error', 'Password must be at least 6 characters.'); return; }
  if (phone && !/^\d{10}$/.test(phone)) { showAuthError('register-error', 'Please enter a valid 10-digit phone number.'); return; }

  const users = loadRegisteredUsers();
  if (users[email]) {
    showAuthError('register-error', 'An account with this email already exists. Please sign in instead.');
    return;
  }

  const fullName = (first + ' ' + last).trim();
  const initials = (first[0] + (last ? last[0] : '')).toUpperCase();

  users[email] = { name: fullName, password: pass, initials, state, phone };
  saveRegisteredUsers(users);

  currentUser = { name: fullName, email, initials, state, phone, isNew: true };
  finishLogin();
}

function finishLogin() {
  hideAuthOverlay();

  document.getElementById('nav-avatar').textContent = currentUser.initials;
  document.getElementById('nav-username').textContent = currentUser.name.split(' ')[0];
  // Initialize empty application list for new users
  if (!userApplications[currentUser.email]) {
    userApplications[currentUser.email] = [];
  }
  // If user came from Apply Now, continue applying
  if (window._pendingApplyId) {
    const pid = window._pendingApplyId;
    window._pendingApplyId = null;
    _doApply(pid);
  }
  // If user came from Post Scholarship, continue posting
  if (window._pendingPostSubmit) {
    window._pendingPostSubmit = false;
    _doSubmitScholarship();
    return;
  }
  // If user just wanted to view profile, take them there; otherwise stay put
  if (window._pendingProfileView) {
    window._pendingProfileView = false;
    showPage('profile');
  }
}

function doLogout() {
  currentUser = null;
  document.getElementById('nav-avatar').textContent = '?';
  document.getElementById('nav-username').textContent = 'My Account';
  showPage('home');
}

// ── PROFILE DASHBOARD ─────────────────────────────────────────────
function renderProfilePage() {
  if (!currentUser) return;
  const apps = userApplications[currentUser.email] || [];
  const approvedCount = apps.filter(a => a.status === 'Approved').length;
  const totalBenefit = approvedCount > 0 ? '₹' + (approvedCount * 10) + 'K+' : '₹0';

  const appsHtml = apps.length === 0
    ? `<div class="empty-state">
        <div class="empty-icon">📋</div>
        <h3>No applications yet</h3>
        <p>Browse schemes and click "Apply Now" to start tracking your applications here.</p>
        <button class="btn-primary" onclick="showPage('browse')">Browse Schemes →</button>
      </div>`
    : apps.map(a => `
      <div class="app-row">
        <div class="app-name">${a.title}</div>
        <div class="app-date">${a.date}</div>
        <span class="app-status status-${a.status.toLowerCase().replace(' ', '-')}">${a.status}</span>
      </div>
    `).join('');

  document.getElementById('profile-content').innerHTML = `
    <div class="profile-header">
      <div class="profile-avatar">${currentUser.initials}</div>
      <div class="profile-info">
        <h2>${currentUser.name}</h2>
        <p>${currentUser.email}</p>
        ${currentUser.state ? `<p style="margin-top:6px;font-size:13px;color:var(--green);">📍 ${currentUser.state}</p>` : ''}
      </div>
      <div style="margin-left:auto;">
        <button class="btn-secondary" style="font-size:13px;padding:8px 16px;" onclick="doLogout()">Sign Out</button>
      </div>
    </div>
    <div class="profile-stats">
      <div class="p-stat"><div class="p-stat-num">${apps.length}</div><div class="p-stat-label">Applications submitted</div></div>
      <div class="p-stat"><div class="p-stat-num">${approvedCount}</div><div class="p-stat-label">Approved</div></div>
      <div class="p-stat"><div class="p-stat-num">${apps.length}</div><div class="p-stat-label">Schemes tracked</div></div>
      <div class="p-stat"><div class="p-stat-num">${totalBenefit}</div><div class="p-stat-label">Est. benefit</div></div>
    </div>
    <div class="apps-list">
      <div class="apps-list-header">My Applications</div>
      ${appsHtml}
    </div>
  `;
}

// ── NAVIGATION ────────────────────────────────────────────────────
function showPage(page) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
  document.getElementById('page-' + page).classList.add('active');
  const nav = document.getElementById('nav-' + page);
  if (nav) nav.classList.add('active');
  if (page === 'browse') renderSchemes('all');
  if (page === 'profile') {
    if (!currentUser) {
      showPage('home');
      window._pendingProfileView = true;
      showAuthOverlay('login');
      return;
    }
    renderProfilePage();
  }
  window.scrollTo(0, 0);
}

// ── BROWSE & SCHEMES ──────────────────────────────────────────────
function renderSchemes(filter = 'all') {
  const all = [...schemes, ...postedSchemes];
  const list = filter === 'all' ? all : all.filter(s => s.tags.includes(filter) || s.type === filter);
  document.getElementById('schemes-grid').innerHTML = list.length
    ? list.map(s => `
      <div class="scheme-card">
        <div class="scheme-tags">
          ${s.tags.map(t => `<span class="tag tag-${t}">${t.toUpperCase()}</span>`).join('')}
          <span class="tag ${s.type === 'govt' ? 'tag-govt' : 'tag-ngo'}">${s.type === 'govt' ? 'Govt' : 'NGO'}</span>
        </div>
        <h3>${s.title}</h3>
        <p>${s.desc}</p>
        <div class="scheme-benefit">🎓 ${s.benefit}</div>
        <div class="scheme-dates">📅 ${s.start} → ${s.end}</div>
        <div class="scheme-card-btns">
          <button class="btn-apply" onclick="applyNow(${s.id})">Apply Now</button>
          <button class="btn-details" onclick="showDetails(${s.id})">More Details</button>
        </div>
      </div>
    `).join('')
    : '<p style="color:var(--muted);grid-column:1/-1;padding:24px 0;font-size:14px;">No schemes in this category yet.</p>';

  document.getElementById('scheme-count').textContent = schemes.length + postedSchemes.length + '+';
}

function filterSchemes(f, btn) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderSchemes(f);
}

function getAllSchemes() { return [...schemes, ...postedSchemes]; }

// ── APPLY NOW — Login required ─────────────────────────────────────
function applyNow(id) {
  // If not logged in, show full-screen beautiful login overlay with apply banner
  if (!currentUser) {
    const banner = document.getElementById('auth-apply-banner');
    if (banner) banner.style.display = 'flex';
    showAuthOverlay('login');
    // Store pending scheme id to apply after login
    window._pendingApplyId = id;
    return;
  }
  _doApply(id);
}

function _doApply(id) {
  const s = getAllSchemes().find(x => x.id === id);
  if (!s) return;

  // Track application for this user
  const apps = userApplications[currentUser.email];
  const alreadyApplied = apps.some(a => a.schemeId === id);
  if (!alreadyApplied) {
    const today = new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
    const statuses = ['Pending', 'Under Review', 'Pending'];
    const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];
    apps.push({ schemeId: id, title: s.title, date: today, status: randomStatus });
  }

  // Open official portal
  if (s.link && s.link !== '#') {
    window.open(s.link, '_blank');
  } else {
    alert('Application portal link not available for this scheme yet.');
  }
}

function closeLoginModal() {
  // legacy — no-op since we use auth-overlay now
}

function showDetails(id) {
  const s = getAllSchemes().find(x => x.id === id);
  if (!s) return;
  document.getElementById('modal-content').innerHTML = `
    <div class="scheme-tags" style="margin-bottom:12px;">
      ${s.tags.map(t => `<span class="tag tag-${t}">${t.toUpperCase()}</span>`).join('')}
    </div>
    <h2>${s.title}</h2>
    <p style="color:var(--muted);font-size:13px;margin-top:4px;">${s.org}</p>
    ${s.type === 'govt'
      ? '<span class="trust-govt">🏛 Official Government Scheme</span>'
      : s.cert
        ? '<span class="trust-ngo">📄 Certificate submitted — NGO</span>'
        : '<span class="trust-ngo">🤝 NGO / Private Organisation</span>'
    }
    ${s.cert ? `<div class="cert-box" style="margin-top:12px;">📄 Registration certificate uploaded for verification.</div>` : ''}
    <div class="modal-section"><h4>About this scholarship</h4><p>${s.fullDesc}</p></div>
    <div class="modal-section">
      <div class="detail-grid">
        <div class="detail-item"><label>Benefit</label><span>${s.benefit}</span></div>
        <div class="detail-item"><label>Application fee</label><span>${s.fee || 'Free'}</span></div>
        <div class="detail-item"><label>Start date</label><span>${s.start}</span></div>
        <div class="detail-item"><label>End date</label><span>${s.end}</span></div>
        <div class="detail-item"><label>Eligible categories</label><span>${Array.isArray(s.caste) ? s.caste.join(', ') : s.caste}</span></div>
        <div class="detail-item"><label>State</label><span>${Array.isArray(s.state) ? s.state.join(', ') : s.state}</span></div>
      </div>
    </div>
    <div style="margin-top:24px;display:flex;gap:10px;">
      <button class="btn-primary" style="flex:1;" onclick="closeModal();applyNow(${s.id})">Apply Now →</button>
      <button class="btn-secondary" onclick="closeModal()">Close</button>
    </div>
  `;
  document.getElementById('scheme-modal').classList.add('open');
}

function closeModal() { document.getElementById('scheme-modal').classList.remove('open'); }

// ── ELIGIBILITY FORM ──────────────────────────────────────────────
let currentStep = 1;

function toggleStudentFields() {
  const isStudent = document.getElementById('s-yes').checked;
  document.getElementById('student-fields').style.display = isStudent ? 'block' : 'none';
  document.getElementById('non-student-fields').style.display = isStudent ? 'none' : 'block';
}

function showOther(wrapId, radioId) {
  const checked = document.getElementById(radioId).checked;
  document.getElementById(wrapId).classList.toggle('show', checked);
}

function toggleCasteOther() {
  document.getElementById('caste-other').classList.toggle('show', document.getElementById('caste').value === 'Other');
}
function toggleReligionOther() {
  document.getElementById('religion-other').classList.toggle('show', document.getElementById('religion').value === 'Other');
}

function goStep(n) {
  if (currentStep === 1 && n === 2) {
    const phone = document.getElementById('phone').value;
    if (phone && !/^\d{10}$/.test(phone)) {
      document.getElementById('phone').classList.add('error');
      document.getElementById('phone-err').style.display = 'block';
      return;
    }
    document.getElementById('phone').classList.remove('error');
    document.getElementById('phone-err').style.display = 'none';
  }
  document.querySelectorAll('.form-section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.form-step-tab').forEach((t, i) => {
    t.classList.remove('active', 'done');
    if (i + 1 < n) t.classList.add('done');
    if (i + 1 === n) t.classList.add('active');
  });
  document.getElementById(n === 'result' ? 'step-result' : 'step' + n).classList.add('active');
  currentStep = n;
}

function checkEligibility() {
  const income = parseInt(document.getElementById('income').value) || 999999;
  const caste = document.getElementById('caste').value;
  const state = document.getElementById('state').value;
  const matched = [], partial = [];
  getAllSchemes().forEach(s => {
    const incomeOk = income <= s.income;
    const casteOk = s.caste.includes('All') || s.caste.includes(caste);
    const stateOk = s.state === 'All India' || s.state === state;
    const score = [incomeOk, casteOk, stateOk].filter(Boolean).length;
    if (score === 3) matched.push(s);
    else if (score >= 2) partial.push(s);
  });
  document.getElementById('result-title').textContent =
    matched.length + partial.length > 0 ? 'Your Eligibility Report' : 'No exact matches found';
  document.getElementById('result-list').innerHTML = [
    ...matched.map(s => `
      <div class="result-card result-match">
        <span class="match-badge match-full">✅ Full match</span>
        <h3 style="font-size:15px;font-weight:600;margin-bottom:6px;">${s.title}</h3>
        <p style="font-size:13px;color:var(--muted);">${s.desc}</p>
        <div style="color:var(--green);font-size:13px;font-weight:500;margin-top:6px;margin-bottom:12px;">🎓 ${s.benefit}</div>
        <div style="display:flex;gap:8px;">
          <button class="btn-apply" style="max-width:140px;" onclick="applyNow(${s.id})">Apply Now</button>
          <button class="btn-details" onclick="showDetails(${s.id})">More Details</button>
        </div>
      </div>`),
    ...partial.map(s => `
      <div class="result-card result-partial">
        <span class="match-badge match-partial">⚠ Partial match</span>
        <h3 style="font-size:15px;font-weight:600;margin-bottom:6px;">${s.title}</h3>
        <p style="font-size:13px;color:var(--muted);">${s.desc}</p>
        <button class="btn-details" style="margin-top:10px;" onclick="showDetails(${s.id})">More Details</button>
      </div>`),
    matched.length === 0 && partial.length === 0
      ? '<p style="color:var(--muted);font-size:14px;">No schemes matched your exact profile. <button style="border:none;background:none;color:var(--green);cursor:pointer;font-size:14px;padding:0;" onclick="showPage(\'browse\')">Browse all schemes →</button></p>'
      : ''
  ].join('');
  goStep('result');
}

function resetForm() {
  document.querySelectorAll('.form-section input, .form-section select').forEach(el => el.value = '');
  document.getElementById('student-fields').style.display = 'block';
  document.getElementById('non-student-fields').style.display = 'none';
  currentStep = 1;
}

// ── POST SCHOLARSHIP ──────────────────────────────────────────────
let trustType = 'govt';
function setTrust(t) {
  trustType = t;
  document.getElementById('trust-govt-btn').classList.toggle('active', t === 'govt');
  document.getElementById('trust-ngo-btn').classList.toggle('active', t === 'ngo');
}
function showCertName(input) {
  if (input.files[0]) document.getElementById('cert-label').textContent = '✅ ' + input.files[0].name;
}
function setFree() { document.getElementById('sch-fee').value = 'Free'; }
function countWords(el) {
  const words = el.value.trim().split(/\s+/).filter(w => w).length;
  const counter = document.getElementById('desc-count');
  counter.textContent = words + ' / 80 words';
  counter.className = 'desc-count' + (words > 80 ? ' word-warn' : '');
  if (words > 80) {
    const arr = el.value.trim().split(/\s+/);
    el.value = arr.slice(0, 80).join(' ');
    counter.textContent = '80 / 80 words';
  }
}
function submitScholarship() {
  // Validate fields first so guests don't get logged-in-then-error
  const name = document.getElementById('sch-name').value.trim();
  const org = document.getElementById('sch-org').value.trim();
  const desc = document.getElementById('sch-desc').value.trim();
  const benefit = document.getElementById('sch-benefit').value.trim();
  const start = document.getElementById('sch-start').value;
  const end = document.getElementById('sch-end').value;
  if (!name || !org || !desc || !benefit || !start || !end) {
    alert('Please fill all required fields.'); return;
  }
  if (!currentUser) {
    window._pendingPostSubmit = true;
    showAuthOverlay('login');
    return;
  }
  _doSubmitScholarship();
}

function _doSubmitScholarship() {
  const name = document.getElementById('sch-name').value.trim();
  const org = document.getElementById('sch-org').value.trim();
  const desc = document.getElementById('sch-desc').value.trim();
  const benefit = document.getElementById('sch-benefit').value.trim();
  const start = document.getElementById('sch-start').value;
  const end = document.getElementById('sch-end').value;
  const fee = document.getElementById('sch-fee').value.trim() || 'Free';
  if (!name || !org || !desc || !benefit || !start || !end) {
    alert('Please fill all required fields.'); return;
  }
  const newId = 200 + postedSchemes.length;
  postedSchemes.push({
    id: newId, title: name, org, type: trustType,
    tags: ['scholarship'], desc, benefit, start, end,
    income: 999999, caste: ['All'], state: 'All India',
    link: document.getElementById('sch-link').value.trim() || '#',
    fee, cert: document.getElementById('cert-file').files[0]?.name || null,
    fullDesc: desc
  });
  document.getElementById('post-success').classList.add('show');
  setTimeout(() => document.getElementById('post-success').classList.remove('show'), 4000);
  document.querySelectorAll('.post-form input, .post-form textarea, .post-form select').forEach(el => {
    if (el.id !== 'cert-file') el.value = '';
  });
  document.getElementById('cert-label').textContent = 'Click to upload certificate';
}

// ── CHAT ──────────────────────────────────────────────────────────
function toggleChat() { document.getElementById('chat-box').classList.toggle('open'); }
function sendQuick(msg) { document.getElementById('chat-input').value = msg; sendChat(); }
function sendChat() {
  const input = document.getElementById('chat-input');
  const msg = input.value.trim();
  if (!msg) return;
  const msgs = document.getElementById('chat-msgs');
  msgs.innerHTML += `<div class="chat-msg user">${msg}</div>`;
  input.value = '';
  setTimeout(() => {
    const l = msg.toLowerCase();
    let reply = 'Try using the Eligibility Checker for personalised results!';
    if (l.includes('bc') || l.includes('mbc'))
      reply = 'BC/MBC Scholarship (TN) gives up to ₹10,000/year. Apply at tn.gov.in before Sep 30.';
    else if (l.includes('sc') || l.includes('sca'))
      reply = 'Post Matric SC Scholarship covers full tuition + maintenance. Income < ₹2.5L. Apply at scholarships.gov.in.';
    else if (l.includes('obc'))
      reply = 'OBC Post Matric Scholarship gives up to ₹15,000/year for income < ₹1L. Check scholarships.gov.in.';
    else if (l.includes('merit') || l.includes('inspire'))
      reply = 'INSPIRE gives ₹80,000/year for top 1% XII scorers in science. No income limit! Apply at online-inspire.gov.in.';
    else if (l.includes('girl') || l.includes('pragati'))
      reply = 'Pragati Scholarship (AICTE) gives ₹50,000/year for girl students in technical courses. Income < ₹8L.';
    else if (l.includes('minority'))
      reply = 'Merit-cum-Means Minority Scholarship gives ₹30,000/year for technical/professional courses. Income < ₹2.5L.';
    else if (l.includes('laptop'))
      reply = 'TN Free Laptop Scheme gives free laptops to all first-year government college students. No income/caste bar!';
    else if (l.includes('st') || l.includes('tribal'))
      reply = 'TN ST Scholarship covers full tuition + ₹1,200/month maintenance for tribal students. Apply at adidravidarwelfare.tn.gov.in.';
    else if (l.includes('pwd') || l.includes('disability') || l.includes('disabled'))
      reply = 'Annai Indira scheme gives ₹1,000/month + fee waiver for students with disabilities in TN. Income < ₹1.5L.';
    else if (l.includes('apply'))
      reply = 'Click "Apply Now" on any scheme card. You need to sign in first — your applications will be tracked in your profile!';
    msgs.innerHTML += `<div class="chat-msg bot">${reply}</div>`;
    msgs.scrollTop = msgs.scrollHeight;
  }, 600);
  msgs.scrollTop = msgs.scrollHeight;
}

// ── INIT ──────────────────────────────────────────────────────────
renderSchemes('all');

document.getElementById('occupation') && document.getElementById('occupation').addEventListener('change', function () {
  document.getElementById('occ-other').classList.toggle('show', this.value === 'Other');
});
