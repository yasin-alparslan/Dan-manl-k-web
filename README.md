# YSS Danışmanlık – 14 Başlıklı Tam Sürüm

Bu sürüm medya, idari ve hukuki danışmanlık üzerine kuruludur. Kişisel ve kurumsal bilgiler yer tutucu olarak bırakılmıştır.

## Kurulum
1. `.env.example` dosyasını `.env` adıyla kopyalayın.
2. `JWT_SECRET`, `ADMIN_EMAIL` ve `ADMIN_PASSWORD` alanlarını doldurun.
3. `npm install`
4. `npm run dev`
5. `http://localhost:3000`

## Kişisel bilgileri nereden değiştireceğim?
`site-config.js` içindeki avukat adı, baro, sicil, e-posta, telefon, adres ve gerçek hizmet kapsamını değiştirin. Kurumsal metinlerdeki köşeli parantezli alanları da gerçek bilgilerle doldurun.

## Uygulanan 14 alan
1. Avukat ve hizmet yetkisi için açık kimlik alanları
2. Gerçekten kayıt oluşturan iletişim/başvuru formu
3. Başvuru takipli kullanıcı paneli
4. Güçlendirilmiş admin, oturum, oran sınırlama ve güvenlik başlıkları
5. Tüm sayfalarda tek tasarım sistemi
6. Net ana sayfa mesajı ve hedef kitle
7. Üç hizmetin kapsam ve sınırlarının ayrılması
8. Resmî kaynaklı yayın ve güncelleme politikası
9. KVKK aydınlatma şablonu
10. Çerez politikası ve tercih paneli
11. Güvenli ve açıklamalı iletişim formu
12. Kategorik, kaynaklı yayın alanı
13. Kurumsal güven bilgileri için yer tutucular
14. 404, robots, sitemap, meta etiketleri, erişilebilirlik ve güvenlik iyileştirmeleri

## Canlı kullanım notları
- JSON dosyaları demo/tek sunucu kullanımı içindir. Canlı ve ölçekli kullanımda PostgreSQL veya MongoDB kullanılmalıdır.
- E-posta doğrulama ve şifre sıfırlama için gerçek e-posta sağlayıcısı bağlanmalıdır.
- HTTPS zorunlu tutulmalıdır.
- Gizlilik, çerez ve kullanım metinleri gerçek veri işleme faaliyetlerine göre avukat tarafından son kez kontrol edilmelidir.

## Birleştirilmiş tasarım güncellemesi
Bu sürümde Yayınlar sayfasındaki uyumsuz alanlar kaldırılmış ve ana sayfa ile aynı beyaz üst menü, lacivert-altın başlık alanı, kart sistemi, butonlar ve footer bütün siteye uygulanmıştır.
