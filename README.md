YSS Danışmanlık Web Sitesi

Medya danışmanlığı, idari danışmanlık ve hukuki danışmanlık hizmetlerini tek bir kurumsal yapı altında sunmak amacıyla geliştirilmiş, Türkçe ve mobil uyumlu danışmanlık web sitesi.

Proje; hizmet tanıtımı, güncel yayınlar, danışmanlık başvurusu, kullanıcı kaydı, başvuru takibi ve yönetici paneli özelliklerini içerir.

Öne Çıkan Özellikler

Medya, idari ve hukuki danışmanlık için ayrı hizmet sayfaları

Güncel yayınlar ve resmî kaynak yönlendirmeleri

Kurumsal ve mobil uyumlu premium tasarım

Kullanıcı kayıt ve giriş sistemi

Başvuru oluşturma ve takip kodu üretme

Kullanıcı panelinden başvuru durumu görüntüleme

Yönetici panelinden kullanıcı ve başvuru yönetimi

Başvuru durumunu güncelleme ve yönetici notu ekleme

JWT tabanlı oturum yönetimi

Şifrelerin bcrypt ile güvenli biçimde saklanması

Rate limit, güvenlik başlıkları ve aynı kaynak kontrolü

KVKK, çerez politikası ve kullanım koşulları sayfaları

robots.txt, sitemap.xml ve özel 404 sayfası

Kullanılan Teknolojiler

HTML5

CSS3

JavaScript

Node.js

Express.js

JSON Web Token

bcrypt.js

Helmet

Express Rate Limit

dotenv

Kurulum

Projeyi bilgisayarına klonla:

git clone https://github.com/yasin-alparslan/Danismanlik-web-1.git
cd Danismanlik-web-1

Bağımlılıkları yükle:

npm install

.env.example dosyasını .env adıyla kopyala.

Windows PowerShell:

Copy-Item .env.example .env

macOS veya Linux:

cp .env.example .env

.env dosyasındaki alanları düzenle:

PORT=3000
NODE_ENV=development
JWT_SECRET=BURAYA_UZUN_RASTGELE_BIR_DEGER_YAZIN
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=GUCLU_BIR_SIFRE_BELIRLEYIN

Geliştirme sunucusunu başlat:

npm run dev

Tarayıcıdan aç:

http://localhost:3000

Normal çalışma için:

npm start

Site Bilgilerini Düzenleme

Kurumsal bilgiler site-config.js dosyasından yönetilir.

Bu dosyada aşağıdaki alanlar daha sonra gerçek bilgilerle doldurulabilir:

Marka adı

Avukatın adı ve soyadı

Bağlı olduğu baro

Baro sicil numarası

Telefon

E-posta

Ofis adresi

Hizmet kapsamı

Sayfalar

index.html — Ana sayfa

hizmetler.html — Tüm hizmetler

medya-danismanligi.html — Medya danışmanlığı

idari-danismanlik.html — İdari danışmanlık

hukuki-danismanlik.html — Hukuki danışmanlık

yayinlar.html — Güncel yayınlar

hakkimizda.html — Hakkımızda

iletisim.html — Danışmanlık başvuru formu

login.html — Kullanıcı girişi

register.html — Kullanıcı kaydı

user-panel.html — Başvuru takip paneli

admin-login.html — Yönetici girişi

admin-panel.html — Yönetim paneli

gizlilik-politikasi.html — KVKK ve gizlilik

cerez-politikasi.html — Çerez politikası

kullanim-kosullari.html — Kullanım koşulları

404.html — Sayfa bulunamadı

Proje Yapısı

Danismanlik-web-1/
├── assets/
├── data/                    # Çalışma sırasında oluşturulur
├── index.html
├── hizmetler.html
├── medya-danismanligi.html
├── idari-danismanlik.html
├── hukuki-danismanlik.html
├── yayinlar.html
├── hakkimizda.html
├── iletisim.html
├── login.html
├── register.html
├── user-panel.html
├── admin-login.html
├── admin-panel.html
├── style.css
├── site.js
├── site-config.js
├── auth.js
├── panel.js
├── server.js
├── package.json
├── .env.example
├── robots.txt
└── sitemap.xml

Başvuru Sistemi

Ziyaretçi iletişim formunu gönderdiğinde sistem otomatik bir takip kodu üretir.

Örnek:

YSS-2026-00001

Kayıtlı kullanıcılar kendi panellerinden başvurularını görüntüleyebilir. Yönetici panelinden başvurular şu durumlarla güncellenebilir:

Yeni

İnceleniyor

Yanıtlandı

Kapandı

Veri Saklama

Bu sürümde kullanıcılar ve başvurular yerel JSON dosyalarında saklanır:

data/users.json
data/applications.json

Bu yapı geliştirme, demo ve küçük ölçekli kullanım için uygundur. Canlı ve çok kullanıcılı bir ortamda PostgreSQL veya MongoDB gibi bir veritabanına geçilmesi önerilir.

Güvenlik Notları

.env dosyasını GitHub'a yükleme.

Güçlü ve benzersiz bir JWT_SECRET kullan.

Yönetici şifresini en az 12 karakter belirle.

Canlı ortamda HTTPS kullan.

data/ ve node_modules/ klasörlerini Git takibine alma.

Gizlilik ve hukuki metinleri yayına almadan önce gerçek faaliyetlere göre kontrol ettir.

Önerilen .gitignore içeriği:

node_modules/
.env
data/
npm-debug.log*
.DS_Store

Yayına Alma

Proje Node.js sunucusu gerektirdiği için aşağıdaki platformlarda yayınlanabilir:

Render

Railway

Fly.io

VPS veya kendi Node.js sunucun

Statik GitHub Pages, sunucu taraflı giriş ve başvuru özelliklerini çalıştırmaz.

Geliştirme Planı

İlerleyen sürümlerde eklenebilecek özellikler:

MongoDB veya PostgreSQL entegrasyonu

E-posta doğrulama

Şifre sıfırlama

Başvuru geldiğinde e-posta bildirimi

Belge yükleme sistemi

Yönetim panelinden yayın ekleme ve düzenleme

Google Calendar görüşme planlama

Çoklu dil desteği

Lisans

Bu proje depo içindeki LICENSE dosyasında belirtilen lisans koşullarına tabidir.

Geliştirici

Yasin Alparslan

GitHub: yasin-alparslan
