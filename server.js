const express = require('express');
const rateLimit = require('express-rate-limit');
const helmet = require('helmet');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

<<<<<<< HEAD
const app=express();
const ROOT = __dirname;
const DATA = process.env.VERCEL
  ? path.join('/tmp', 'yss-data')
  : path.join(ROOT, 'data');
const USERS=path.join(DATA,'users.json'), APPS=path.join(DATA,'applications.json');
const PORT=Number(process.env.PORT||3000);
const JWT_SECRET=process.env.JWT_SECRET;
if(!JWT_SECRET||JWT_SECRET.length<24){console.warn('UYARI: .env içinde en az 24 karakterli JWT_SECRET tanımlayın. Geliştirme anahtarı kullanılıyor.');}
const SECRET=JWT_SECRET||'development-only-change-this-secret-now';
fs.mkdirSync(DATA,{recursive:true});
for(const f of [USERS,APPS])if(!fs.existsSync(f))fs.writeFileSync(f,'[]');
const read=f=>{try{return JSON.parse(fs.readFileSync(f,'utf8'))}catch{return []}};
const write=(f,d)=>fs.writeFileSync(f,JSON.stringify(d,null,2));
=======
const app = express();
const PROJECT_ROOT = __dirname;
const PUBLIC_ROOT = path.join(PROJECT_ROOT, 'public');
const DATA_ROOT = process.env.VERCEL
  ? path.join('/tmp', 'yss-data')
  : path.join(PROJECT_ROOT, 'data');

const USERS_FILE = path.join(DATA_ROOT, 'users.json');
const APPLICATIONS_FILE = path.join(DATA_ROOT, 'applications.json');
const PORT = Number(process.env.PORT || 3000);
const JWT_SECRET = process.env.JWT_SECRET;

if (!JWT_SECRET || JWT_SECRET.length < 24) {
  console.warn('UYARI: JWT_SECRET en az 24 karakter olmalıdır. Geliştirme anahtarı kullanılıyor.');
}

const SECRET = JWT_SECRET || 'development-only-change-this-secret-now';

fs.mkdirSync(DATA_ROOT, { recursive: true });
for (const file of [USERS_FILE, APPLICATIONS_FILE]) {
  if (!fs.existsSync(file)) fs.writeFileSync(file, '[]', 'utf8');
}

function readJson(file) {
  try {
    return JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch {
    return [];
  }
}

function writeJson(file, data) {
  fs.writeFileSync(file, JSON.stringify(data, null, 2), 'utf8');
}
>>>>>>> 1bfdaa1 (Vercel uyumlu proje yapısı eklendi)

app.disable('x-powered-by');
app.set('trust proxy', 1);
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      imgSrc: ["'self'", 'data:'],
      styleSrc: ["'self'", "'unsafe-inline'"],
      scriptSrc: ["'self'"],
      connectSrc: ["'self'"],
      frameAncestors: ["'none'"],
      formAction: ["'self'"]
    }
  }
}));
app.use(express.json({ limit: '100kb' }));
app.use(express.urlencoded({ extended: false, limit: '100kb' }));

// Yerel geliştirmede statik dosyaları Express sunar.
// Vercel, public klasörünü CDN üzerinden otomatik sunar.
if (!process.env.VERCEL) {
  app.use(express.static(PUBLIC_ROOT, { extensions: ['html'], maxAge: 0 }));
}

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false
});
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 15,
  standardHeaders: true,
  legacyHeaders: false
});
const formLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false
});
app.use('/api', apiLimiter);

function parseCookies(req) {
  return Object.fromEntries(
    (req.headers.cookie || '')
      .split(';')
      .filter(Boolean)
      .map((item) => {
        const index = item.indexOf('=');
        return [item.slice(0, index).trim(), decodeURIComponent(item.slice(index + 1))];
      })
  );
}

function tokenFor(user) {
  return jwt.sign(
    { id: user.id, name: user.name, email: user.email, role: user.role },
    SECRET,
    { expiresIn: '8h' }
  );
}

function setAuthCookie(res, token) {
  const secure = process.env.NODE_ENV === 'production' || process.env.VERCEL ? '; Secure' : '';
  res.setHeader(
    'Set-Cookie',
    `yss_token=${encodeURIComponent(token)}; HttpOnly; SameSite=Strict; Path=/; Max-Age=28800${secure}`
  );
}

function auth(req, res, next) {
  try {
    const token = parseCookies(req).yss_token;
    if (!token) throw new Error('Oturum yok');
    req.user = jwt.verify(token, SECRET);
    next();
  } catch {
    return res.status(401).json({ error: 'Oturum açmanız gerekiyor.' });
  }
}

function optionalAuth(req) {
  try {
    return jwt.verify(parseCookies(req).yss_token, SECRET);
  } catch {
    return null;
  }
}

function admin(req, res, next) {
  auth(req, res, () => {
    if (req.user.role === 'admin') return next();
    return res.status(403).json({ error: 'Yetkiniz yok.' });
  });
}

function protectPage(role) {
  return (req, res, next) => {
    try {
      const user = jwt.verify(parseCookies(req).yss_token, SECRET);
      if (role && user.role !== role) {
        return res.redirect(user.role === 'admin' ? '/admin-panel' : '/user-panel');
      }
      return next();
    } catch {
      return res.redirect(role === 'admin' ? '/admin-login' : '/login');
    }
  };
}

function sameOrigin(req, res, next) {
  const origin = req.get('origin');
  if (!origin) return next();
  try {
    if (new URL(origin).host !== req.get('host')) {
      return res.status(403).json({ error: 'Geçersiz istek kaynağı.' });
    }
  } catch {
    return res.status(403).json({ error: 'Geçersiz istek kaynağı.' });
  }
  return next();
}

function clean(value, max = 2000) {
  return String(value || '').trim().slice(0, max);
}

const emailOk = (email) => /^\S+@\S+\.\S+$/.test(email);

function sendPage(res, fileName) {
  return res.sendFile(path.join(PUBLIC_ROOT, fileName));
}

// Yerelde temiz URL'ler. Vercel'de cleanUrls aynı işi statik olarak yapar.
app.get('/', (req, res) => sendPage(res, 'index.html'));
const publicPages = [
  'hizmetler',
  'medya-danismanligi',
  'idari-danismanlik',
  'hukuki-danismanlik',
  'yayinlar',
  'hakkimizda',
  'iletisim',
  'gizlilik-politikasi',
  'cerez-politikasi',
  'kullanim-kosullari',
  'login',
  'register',
  'admin-login'
];
for (const route of publicPages) {
  app.get(`/${route}`, (req, res) => sendPage(res, `${route}.html`));
}
app.get('/user-panel', protectPage('user'), (req, res) => sendPage(res, 'user-panel.html'));
app.get('/admin-panel', protectPage('admin'), (req, res) => sendPage(res, 'admin-panel.html'));

app.post('/api/register', authLimiter, sameOrigin, async (req, res) => {
  const name = clean(req.body.name, 100);
  const email = clean(req.body.email, 180).toLowerCase();
  const password = String(req.body.password || '');
  if (name.length < 2 || !emailOk(email) || password.length < 10) {
    return res.status(400).json({ error: 'Geçerli ad, e-posta ve en az 10 karakterli şifre girin.' });
  }
  const users = readJson(USERS_FILE);
  if (users.some((user) => user.email === email)) {
    return res.status(409).json({ error: 'Bu e-posta zaten kayıtlı.' });
  }
  const user = {
    id: crypto.randomUUID(),
    name,
    email,
    password: await bcrypt.hash(password, 12),
    role: 'user',
    createdAt: new Date().toISOString(),
    emailVerified: false
  };
  users.push(user);
  writeJson(USERS_FILE, users);
  setAuthCookie(res, tokenFor(user));
  return res.json({ redirect: '/user-panel' });
});

app.post('/api/login', authLimiter, sameOrigin, async (req, res) => {
  const email = clean(req.body.email, 180).toLowerCase();
  const password = String(req.body.password || '');
  const user = readJson(USERS_FILE).find((item) => item.email === email && item.role === 'user');
  if (!user || !(await bcrypt.compare(password, user.password))) {
    return res.status(401).json({ error: 'E-posta veya şifre hatalı.' });
  }
  setAuthCookie(res, tokenFor(user));
  return res.json({ redirect: '/user-panel' });
});

app.post('/api/admin/login', authLimiter, sameOrigin, async (req, res) => {
  const configuredEmail = clean(process.env.ADMIN_EMAIL, 180).toLowerCase();
  const configuredPassword = String(process.env.ADMIN_PASSWORD || '');
  if (!configuredEmail || configuredPassword.length < 12) {
    return res.status(503).json({ error: 'Admin hesabı Vercel ortam değişkenlerinde yapılandırılmamış.' });
  }

  let users = readJson(USERS_FILE);
  let user = users.find((item) => item.role === 'admin' && item.email === configuredEmail);
  if (!user) {
    user = {
      id: crypto.randomUUID(),
      name: 'Site Yöneticisi',
      email: configuredEmail,
      password: await bcrypt.hash(configuredPassword, 12),
      role: 'admin',
      createdAt: new Date().toISOString()
    };
    users.push(user);
    writeJson(USERS_FILE, users);
  }

  const email = clean(req.body.email, 180).toLowerCase();
  const password = String(req.body.password || '');
  if (email !== user.email || !(await bcrypt.compare(password, user.password))) {
    return res.status(401).json({ error: 'Yönetici bilgileri hatalı.' });
  }
  setAuthCookie(res, tokenFor(user));
  return res.json({ redirect: '/admin-panel' });
});

app.post('/api/logout', sameOrigin, (req, res) => {
  const secure = process.env.NODE_ENV === 'production' || process.env.VERCEL ? '; Secure' : '';
  res.setHeader('Set-Cookie', `yss_token=; HttpOnly; SameSite=Strict; Path=/; Max-Age=0${secure}`);
  return res.json({ ok: true });
});

app.get('/api/me', auth, (req, res) => res.json({ user: req.user }));

app.post('/api/applications', formLimiter, sameOrigin, (req, res) => {
  if (req.body.website) return res.status(400).json({ error: 'Geçersiz form.' });
  const name = clean(req.body.name, 100);
  const email = clean(req.body.email, 180).toLowerCase();
  const service = clean(req.body.service, 80);
  const summary = clean(req.body.summary, 2000);
  if (
    name.length < 2 ||
    !emailOk(email) ||
    !service ||
    summary.length < 10 ||
    req.body.privacyConfirmed !== 'yes'
  ) {
    return res.status(400).json({ error: 'Zorunlu alanları doğru doldurun ve aydınlatma metnine erişimi teyit edin.' });
  }

  const applications = readJson(APPLICATIONS_FILE);
  const user = optionalAuth(req);
  const code = `YSS-${new Date().getFullYear()}-${String(applications.length + 1).padStart(5, '0')}`;
  const item = {
    id: crypto.randomUUID(),
    trackingCode: code,
    userId: user?.role === 'user' ? user.id : null,
    name,
    email,
    organization: clean(req.body.organization, 150),
    phone: clean(req.body.phone, 30),
    service,
    meeting: clean(req.body.meeting, 50),
    summary,
    status: 'Yeni',
    adminNote: '',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  applications.unshift(item);
  writeJson(APPLICATIONS_FILE, applications);
  return res.status(201).json({ trackingCode: code });
});

app.get('/api/applications/my', auth, (req, res) => {
  const applications = readJson(APPLICATIONS_FILE)
    .filter((item) => item.userId === req.user.id || item.email === req.user.email)
    .map(({ summary, phone, ...item }) => item);
  return res.json({ applications });
});

app.get('/api/admin/applications', admin, (req, res) => {
  return res.json({ applications: readJson(APPLICATIONS_FILE) });
});

app.patch('/api/admin/applications/:id', admin, sameOrigin, (req, res) => {
  const applications = readJson(APPLICATIONS_FILE);
  const index = applications.findIndex((item) => item.id === req.params.id);
  if (index < 0) return res.status(404).json({ error: 'Başvuru bulunamadı.' });

  const allowed = ['Yeni', 'İnceleniyor', 'Yanıtlandı', 'Kapandı'];
  if (allowed.includes(req.body.status)) applications[index].status = req.body.status;
  applications[index].adminNote = clean(req.body.adminNote, 500);
  applications[index].updatedAt = new Date().toISOString();
  writeJson(APPLICATIONS_FILE, applications);
  return res.json({ ok: true });
});

app.get('/api/admin/users', admin, (req, res) => {
  const users = readJson(USERS_FILE)
    .filter((user) => user.role === 'user')
    .map(({ password, ...user }) => user);
  return res.json({ users });
});

app.delete('/api/admin/users/:id', admin, sameOrigin, (req, res) => {
  const users = readJson(USERS_FILE);
  const nextUsers = users.filter((user) => !(user.id === req.params.id && user.role === 'user'));
  if (nextUsers.length === users.length) {
    return res.status(404).json({ error: 'Kullanıcı bulunamadı.' });
  }
  writeJson(USERS_FILE, nextUsers);
  return res.json({ ok: true });
});

app.post('/api/password-reset-request', authLimiter, sameOrigin, (req, res) => {
  return res.json({
    message: 'Hesap mevcutsa şifre sıfırlama talimatı gönderilecektir. E-posta hizmeti bağlandığında bu akış etkinleştirilmelidir.'
  });
});

app.use('/api', (req, res) => res.status(404).json({ error: 'API adresi bulunamadı.' }));
app.use((err, req, res, next) => {
  console.error(err);
  if (res.headersSent) return next(err);
  return res.status(500).json({ error: 'Beklenmeyen bir sunucu hatası oluştu.' });
});

// Yerelde node server.js ile dinle; Vercel app nesnesini Function olarak kullanır.
if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`YSS sitesi http://localhost:${PORT} adresinde çalışıyor.`);
  });
}

module.exports = app;
