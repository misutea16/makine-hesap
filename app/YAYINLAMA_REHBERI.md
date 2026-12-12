# Makine Hesap: Yayınlama Rehberi

Bu klasördeki `site/` dizini, internete koymaya hazır sitenin kendisidir. Sunucu, veritabanı ya da ücretli barındırma gerekmez. GitHub Pages üzerinde ücretsiz yayınlanır.

## 1. Alan adı (isteğe bağlı, yıllık yaklaşık 550 TL)

- Önce alan adı almadan da başlayabilirsin. Site `kullaniciadin.github.io/makine-hesap` adresinde ücretsiz çalışır.
- AdSense onayı ve Google'da üst sıralar için kendi alan adın olması çok daha iyi.
- Örnek isimler: `makinehesap.com`. Satın almadan önce boş olup olmadığını kayıt firmasının sitesinde kontrol et.
- İlk yıl kampanya fiyatına değil, **yenileme fiyatına** bak.

## 2. GitHub'a yükle (10 dakika)

1. github.com'da yeni bir **public** depo aç: `makine-hesap`.
2. "Add file → Upload files" ile `site/` klasörünün **içindekileri** sürükle bırak (klasörün kendisini değil, içini).
3. "Commit changes" de.
4. Depoda **Settings → Pages** bölümüne gir. "Source: Deploy from a branch", branch: `main`, klasör: `/ (root)` seç ve kaydet.
5. 1-2 dakika sonra site, sayfanın üstünde yazan adreste açılır.

## 3. Alan adını bağla

1. **Settings → Pages → Custom domain** alanına alan adını yaz ve kaydet. (Önce GitHub'a ekle, sonra DNS'i ayarla.)
2. Alan adını aldığın firmanın DNS panelinde 4 tane **A kaydı** ekle:
   `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
3. `www` için bir **CNAME kaydı** ekle: `kullaniciadin.github.io`
4. DNS yayılınca (birkaç saat sürebilir) **Enforce HTTPS** kutusunu işaretle.

> Site makinehesap.com adresine göre hazırlandı (CNAME dosyası dahil). İletişim e-postası henüz yer tutucu; adresini yazınca güncellerim.

## 4. Google'a tanıt

1. search.google.com/search-console adresinde siteyi ekle ve doğrula.
2. "Site haritaları" bölümüne `sitemap.xml` yaz ve gönder.
3. Google'ın sayfaları dizine eklemesi birkaç gün ile birkaç hafta sürer.

## 5. Reklam (AdSense)

- AdSense için **18 yaşını doldurmuş olmak**, özgün içerik ve gizlilik politikası şart. Gizlilik ve Hakkında sayfaları sitede hazır.
- Site biraz trafik aldıktan sonra başvur. Onaylanınca Google'ın verdiği `ads.txt` dosyasını sitenin köküne ekleriz ve reklam kodunu yerleştiririz. Reklam yerini ben ayarlarım.
- Gerçekçi beklenti: Türkiye trafiğinde 1.000 sayfa görüntülemesi yaklaşık 19-72 TL.

## 6. Tanıtım (asıl iş)

- YTÜ ve diğer üniversitelerin makine bölümü WhatsApp/Telegram grupları
- Yıldız Roket / Rover ekip arkadaşları
- LinkedIn'de kısa bir paylaşım ("Türkçe, adım adım çözümlü mühendislik hesap sitesi yaptım"). Bu hem trafik getirir hem de CV'ye görünürlük katar.
- Sınav haftalarından önce paylaşmak en etkili zaman.

## Güncelleme

Yeni araç eklemek ya da bir şeyi düzeltmek için bana yaz. Yeni `site/` klasörünü üretirim, sen GitHub'da dosyaları yenileriyle değiştirirsin.
