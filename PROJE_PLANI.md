# Geliştirme ve sunum planı

## Veri akışı

- Uygulama açıldığında Liste, `useEffect` içinde `fetch` ile `https://de.wikipedia.org/api/rest_v1/feed/featured/{YYYY}/{AA}/{GG}` adresinden dünün verisini alır. Dünün `mostread.articles` listesi boşsa bir önceki gün bir kez denenir. Ay ve yıl geçişleri test edilir.
- Liste, `FlatList` ve anahtar olarak `String(pageid)` kullanır. Satırda `rank`, `titles.normalized`, `views` ve varsa `thumbnail.source` görünür. Görüntülenme çubuğu gündemin tamamındaki en yüksek değere oranlanır ve sayı `12,4 B` biçiminde kısaltılır.
- `TextInput` büyük/küçük harften bağımsız arar. Arama sonuçlarının ilk 10’u görünür. “Daha fazla” her basışta 10 sonuç ekler. Yeni sorgu görünür sınırı 10’a döndürür.
- React Navigation kök Stack, alt sekmeleri ve Detay ekranını barındırır. Liste ve Kaydedilenler sekmelerinden seçilen madde Detay’a `route.params` ile gider.
- Detay, `description` ve `extract` alanlarını gösterir. “Vikipedi’de aç” geçerli `content_urls.mobile.page` bağlantısını açar. İlk canlı API kontrolünde bu alanların gündem yanıtındaki konumu ve kullanılabilirliği doğrulanır.
- Kaydet ve çıkar işlemleri her iki sekmeye yansıyan kayıt durumunu günceller. Uygulama yeniden açıldığında kaydedilen maddeler AsyncStorage’dan geri yüklenir.

## Günlük commit hedefleri

| Tarih | Gün sonunda doğrulanacak iş |
| --- | --- |
| 6 Aralık | Atama, ekran akışı ve teslim planı |
| 7 Aralık | Expo TypeScript başlangıcı ve cihazda açılış. Almanca API yanıt şeklinin doğrulanması |
| 8 Aralık | Canlı API, tarih ve boş gün geri dönüşü. FlatList satırları |
| 9 Aralık | Arama, 10’ar 10’ar gösterme ve görüntülenme çubukları |
| 10 Aralık | Bottom Tab + Stack, Detay alanları ve dış bağlantı |
| 11 Aralık | AsyncStorage ile kaydetme, çıkarma ve yeniden başlatma testi |
| 12 Aralık | Uygulama adı ve simgesi, EAS preview APK üretimi ve kurulum |
| 13 Aralık | Cihazda uçtan uca doğrulama, üç ekran görüntüsü ve kısa demo |
| 14 Aralık | README’de APK ve demo bağlantılarının taze kurulumdan kontrolü, Expo Doctor ve sunum provası |
| 15 Aralık | Son paketleme kontrolü ve teslim belgelerinin doğrulanması. Son günün commit’i ve OBİS yüklemesi 23.59’dan önce |

Her gün yapılan gerçek değişiklik kısa ve açıklayıcı bir commit mesajıyla GitHub’a gönderilir. 6–15 Aralık arasında 10 farklı gün var. Android APK üretimi erkene alınır ve son kod değişirse yeni APK hazırlanır.

## Teslim ve kontrol

- 15 Aralık 2026 saat 23.59’a kadar OBİS’e `G221210019_BSM447.zip` yüklenir. ZIP içinde proje bulunur. `node_modules` ve `.expo` dışarıda kalır.
- Kontrol 17 Aralık 2026. Randevu saati OBİS’ten takip edilir. Uygulama cihazda hazır olur. Proje VS Code’da açık ve Expo çalışır durumda tutulur.
- Beş dakikada Liste → Detay → Kaydedilenler akışı gösterilir. Uygulama kapatılıp açılarak kaydın kaldığı kanıtlanır ve seçilen bir commit ilgili kod üzerinden açıklanır.
- Kalan 2,5 dakikada Ek 3’ten çekilen değişiklik yardım almadan uygulanır ve cihazda gösterilir. Prova sırasında görünüm, state, liste, API, navigasyon ve kalıcı veri görevleri denenir.

## Codex ile çalışma

Her günün değişikliği için ilgili dosya, değişiklik gerekçesi, veri akışı ve cihazda nasıl doğrulandığı bu plana kısa not olarak eklenir. Salim, committen önce farkı okur ve değişikliği kendi cümlesiyle açıklayarak sunuma hazırlanır.
