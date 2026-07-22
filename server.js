const express=require('express');
const rateLimit=require('express-rate-limit');
const helmet=require('helmet');
const bcrypt=require('bcryptjs');
const jwt=require('jsonwebtoken');
const crypto=require('crypto');
const fs=require('fs');
const path=require('path');
require('dotenv').config();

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

app.disable('x-powered-by');
app.use(helmet({contentSecurityPolicy:{directives:{defaultSrc:["'self'"],imgSrc:["'self'",'data:'],styleSrc:["'self'","'unsafe-inline'"],scriptSrc:["'self'"],connectSrc:["'self'"],frameAncestors:["'none'"],formAction:["'self'"]}}}));
app.use(express.json({limit:'100kb'}));
app.use(express.urlencoded({extended:false,limit:'100kb'}));
app.use(express.static(ROOT,{extensions:['html'],maxAge:process.env.NODE_ENV==='production'?'1h':0}));
const limiter=rateLimit({windowMs:15*60*1000,max:100,standardHeaders:true,legacyHeaders:false});
const authLimiter=rateLimit({windowMs:15*60*1000,max:15,standardHeaders:true,legacyHeaders:false});
const formLimiter=rateLimit({windowMs:60*60*1000,max:20,standardHeaders:true,legacyHeaders:false});
app.use('/api',limiter);

function cookies(req){return Object.fromEntries((req.headers.cookie||'').split(';').filter(Boolean).map(x=>{const i=x.indexOf('=');return[x.slice(0,i).trim(),decodeURIComponent(x.slice(i+1))]}));}
function tokenFor(u){return jwt.sign({id:u.id,name:u.name,email:u.email,role:u.role},SECRET,{expiresIn:'8h'});}
function setCookie(res,t){res.setHeader('Set-Cookie',`yss_token=${encodeURIComponent(t)}; HttpOnly; SameSite=Strict; Path=/; Max-Age=28800${process.env.NODE_ENV==='production'?'; Secure':''}`);}
function auth(req,res,next){try{const t=cookies(req).yss_token;if(!t)throw 0;req.user=jwt.verify(t,SECRET);next()}catch{return res.status(401).json({error:'Oturum açmanız gerekiyor.'})}}
function optionalAuth(req){try{return jwt.verify(cookies(req).yss_token,SECRET)}catch{return null}}
function admin(req,res,next){auth(req,res,()=>req.user.role==='admin'?next():res.status(403).json({error:'Yetkiniz yok.'}))}
function page(role){return(req,res,next)=>{try{const u=jwt.verify(cookies(req).yss_token,SECRET);if(role&&u.role!==role)return res.redirect(u.role==='admin'?'/admin-panel':'/user-panel');next()}catch{return res.redirect(role==='admin'?'/admin-login':'/login')}}}
function sameOrigin(req,res,next){const o=req.get('origin');if(o){try{if(new URL(o).host!==req.get('host'))return res.status(403).json({error:'Geçersiz istek kaynağı.'})}catch{return res.status(403).json({error:'Geçersiz istek kaynağı.'})}}next()}
function clean(v,max=2000){return String(v||'').trim().slice(0,max)}
const emailOk=e=>/^\S+@\S+\.\S+$/.test(e);

const routes=['hizmetler','medya-danismanligi','idari-danismanlik','hukuki-danismanlik','yayinlar','hakkimizda','iletisim','gizlilik-politikasi','cerez-politikasi','kullanim-kosullari','login','register','admin-login'];
routes.forEach(r=>app.get('/'+r,(req,res)=>res.sendFile(path.join(ROOT,r+'.html'))));
app.get('/user-panel',page('user'),(req,res)=>res.sendFile(path.join(ROOT,'user-panel.html')));
app.get('/admin-panel',page('admin'),(req,res)=>res.sendFile(path.join(ROOT,'admin-panel.html')));

app.post('/api/register',authLimiter,sameOrigin,async(req,res)=>{
 const name=clean(req.body.name,100),email=clean(req.body.email,180).toLowerCase(),password=String(req.body.password||'');
 if(name.length<2||!emailOk(email)||password.length<10)return res.status(400).json({error:'Geçerli ad, e-posta ve en az 10 karakterli şifre girin.'});
 const users=read(USERS);if(users.some(u=>u.email===email))return res.status(409).json({error:'Bu e-posta zaten kayıtlı.'});
 const user={id:crypto.randomUUID(),name,email,password:await bcrypt.hash(password,12),role:'user',createdAt:new Date().toISOString(),emailVerified:false};users.push(user);write(USERS,users);setCookie(res,tokenFor(user));res.json({redirect:'/user-panel'});
});
app.post('/api/login',authLimiter,sameOrigin,async(req,res)=>{const email=clean(req.body.email,180).toLowerCase(),password=String(req.body.password||'');const u=read(USERS).find(x=>x.email===email&&x.role==='user');if(!u||!await bcrypt.compare(password,u.password))return res.status(401).json({error:'E-posta veya şifre hatalı.'});setCookie(res,tokenFor(u));res.json({redirect:'/user-panel'});});
app.post('/api/admin/login',authLimiter,sameOrigin,async(req,res)=>{
 const configuredEmail=clean(process.env.ADMIN_EMAIL,180).toLowerCase(),configuredPassword=String(process.env.ADMIN_PASSWORD||'');
 if(!configuredEmail||configuredPassword.length<12)return res.status(503).json({error:'Admin hesabı henüz yapılandırılmamış. .env dosyasını doldurun.'});
 let users=read(USERS),u=users.find(x=>x.role==='admin'&&x.email===configuredEmail);
 if(!u){u={id:crypto.randomUUID(),name:'Site Yöneticisi',email:configuredEmail,password:await bcrypt.hash(configuredPassword,12),role:'admin',createdAt:new Date().toISOString()};users.push(u);write(USERS,users)}
 const email=clean(req.body.email,180).toLowerCase(),password=String(req.body.password||'');if(email!==u.email||!await bcrypt.compare(password,u.password))return res.status(401).json({error:'Yönetici bilgileri hatalı.'});setCookie(res,tokenFor(u));res.json({redirect:'/admin-panel'});
});
app.post('/api/logout',sameOrigin,(req,res)=>{res.setHeader('Set-Cookie','yss_token=; HttpOnly; SameSite=Strict; Path=/; Max-Age=0');res.json({ok:true})});
app.get('/api/me',auth,(req,res)=>res.json({user:req.user}));

app.post('/api/applications',formLimiter,sameOrigin,(req,res)=>{
 if(req.body.website)return res.status(400).json({error:'Geçersiz form.'});
 const name=clean(req.body.name,100),email=clean(req.body.email,180).toLowerCase(),service=clean(req.body.service,80),summary=clean(req.body.summary,2000);
 if(name.length<2||!emailOk(email)||!service||summary.length<10||req.body.privacyConfirmed!=='yes')return res.status(400).json({error:'Zorunlu alanları doğru doldurun ve aydınlatma metnine erişimi teyit edin.'});
 const all=read(APPS),u=optionalAuth(req);const code='YSS-'+new Date().getFullYear()+'-'+String(all.length+1).padStart(5,'0');
 const item={id:crypto.randomUUID(),trackingCode:code,userId:u?.role==='user'?u.id:null,name,email,organization:clean(req.body.organization,150),phone:clean(req.body.phone,30),service,meeting:clean(req.body.meeting,50),summary,status:'Yeni',adminNote:'',createdAt:new Date().toISOString(),updatedAt:new Date().toISOString()};all.unshift(item);write(APPS,all);res.status(201).json({trackingCode:code});
});
app.get('/api/applications/my',auth,(req,res)=>{const list=read(APPS).filter(a=>a.userId===req.user.id||a.email===req.user.email).map(({summary,phone,...a})=>a);res.json({applications:list})});
app.get('/api/admin/applications',admin,(req,res)=>res.json({applications:read(APPS)}));
app.patch('/api/admin/applications/:id',admin,sameOrigin,(req,res)=>{const all=read(APPS),i=all.findIndex(a=>a.id===req.params.id);if(i<0)return res.status(404).json({error:'Başvuru bulunamadı.'});const allowed=['Yeni','İnceleniyor','Yanıtlandı','Kapandı'];if(allowed.includes(req.body.status))all[i].status=req.body.status;all[i].adminNote=clean(req.body.adminNote,500);all[i].updatedAt=new Date().toISOString();write(APPS,all);res.json({ok:true})});
app.get('/api/admin/users',admin,(req,res)=>res.json({users:read(USERS).filter(u=>u.role==='user').map(({password,...u})=>u)}));
app.delete('/api/admin/users/:id',admin,sameOrigin,(req,res)=>{const users=read(USERS),next=users.filter(u=>!(u.id===req.params.id&&u.role==='user'));if(next.length===users.length)return res.status(404).json({error:'Kullanıcı bulunamadı.'});write(USERS,next);res.json({ok:true})});
app.post('/api/password-reset-request',authLimiter,sameOrigin,(req,res)=>res.json({message:'Hesap mevcutsa şifre sıfırlama talimatı gönderilecektir. E-posta sağlayıcısı bağlandığında bu akış etkinleştirilmelidir.'}));

app.use((req,res)=>res.status(404).sendFile(path.join(ROOT,'404.html')));
app.use((err,req,res,next)=>{console.error(err);res.status(500).json({error:'Beklenmeyen bir sunucu hatası oluştu.'})});
app.listen(PORT,()=>console.log(`YSS sitesi http://localhost:${PORT} adresinde çalışıyor.`));
