<<<<<<< HEAD
YSS Danışmanlık Web Sitesi

YSS Danışmanlık için hazırlanmış; medya, idari ve hukuki danışmanlık hizmetlerini tanıtan kurumsal web sitesi projesidir.

Özellikler

Medya, idari ve hukuki danışmanlık sayfaları

Güncel yayınlar bölümü

İletişim ve başvuru formu

Kullanıcı kayıt ve giriş sistemi

Başvuru takip paneli

Admin yönetim paneli

Mobil uyumlu tasarım

KVKK, çerez ve kullanım koşulları sayfaları

Kullanılan Teknolojiler

HTML

CSS

JavaScript

Node.js

Express

Kurulum

npm install
npm run dev

Site:

http://localhost:3000

Yapılandırma

.env.example dosyasını .env olarak kopyalayın ve gerekli yönetici bilgilerini doldurun.

Kurumsal ve avukat bilgileri site-config.js dosyasından düzenlenebilir.
=======
# YSS Danışmanlık

Medya, idari ve hukuki danışmanlık hizmetleri için hazırlanmış kurumsal web sitesi.

## Yerel kurulum

```bash
npm install
npm run dev
```

Site: `http://localhost:3000`

## Vercel ayarları

Vercel → Project Settings → Environment Variables bölümüne şunları ekleyin:

- `JWT_SECRET`: en az 24 karakter
- `ADMIN_EMAIL`: yönetici e-posta adresi
- `ADMIN_PASSWORD`: en az 12 karakterli güçlü şifre
- `NODE_ENV`: `production`

Statik dosyalar `public/` klasöründedir. Vercel bu klasörü CDN üzerinden sunar.

> Not: Vercel üzerindeki kullanıcı ve başvuru kayıtları geçici `/tmp` alanında tutulur. Kalıcı canlı kullanım için MongoDB veya PostgreSQL bağlanmalıdır.
>>>>>>> 1bfdaa1 (Vercel uyumlu proje yapısı eklendi)
