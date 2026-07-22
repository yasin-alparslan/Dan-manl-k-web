Kurumsal medya, idari süreç ve hukuki danışmanlık hizmetlerinin dijital ortamda sunulması amacıyla geliştirilmiş web platformu.
# YSS Danışmanlık Web Sitesi

YSS Danışmanlık için geliştirilmiş kurumsal web sitesi projesidir.

## Hizmet Alanları

- Medya Danışmanlığı
- İdari Danışmanlık
- Hukuki Danışmanlık

## Özellikler

- Modern ve mobil uyumlu arayüz
- Kullanıcı kayıt ve giriş sistemi
- Başvuru takip sistemi
- Yönetici paneli
- Güncel yayınlar bölümü
- KVKK, Çerez Politikası ve Kullanım Koşulları sayfaları
- SEO uyumlu yapı
- Vercel uyumlu dağıtım

## Teknolojiler

- HTML5
- CSS3
- JavaScript
- Node.js
- Express.js

## Kurulum

```bash
npm install
npm start
```

Yerel geliştirme:

```bash
npm run dev
```

## Ortam Değişkenleri

`.env` dosyası oluşturun:

```env
JWT_SECRET=your_secret_key
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=strong_password
NODE_ENV=production
```

## Proje Yapısı

```text
public/
├── assets/
├── index.html
├── style.css
├── site.js
├── yayinlar.html
├── hizmetler.html
└── ...
server.js
package.json
vercel.json
```

## Canlı Yayın

Proje Vercel üzerinde yayınlanmak üzere yapılandırılmıştır.

## Lisans

Bu proje YSS Danışmanlık için geliştirilmiştir.
