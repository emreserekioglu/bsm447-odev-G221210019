# Geliştirme ve sunum planı

## Veri akışı

- Uygulama açılınca UTC’ye göre dünün tarihini hesaplayıp Almanca Vikipedi’nin günlük gündemini istiyorum. `mostread.articles` boşsa bir gün daha geri gidip son kez deniyorum. İstek başarısız olursa ekrandan tekrar deneyebiliyorum.
- Gelen listeyi bellekte tutuyorum. Yazdığım metni ve tüm başlıkları küçük harfe çevirip eşleşmeleri buluyorum. Arama kutusu boşsa bütün maddeler eşleşiyor.
- Önce filtreliyorum, sonra eşleşmelerin ilk 10’unu gösteriyorum. “Daha fazla” sınırı 10 artırıyor. Aramayı değiştirince sınır tekrar 10 oluyor. Bu iki işlem için API’ye yeniden gitmiyorum.
- Her çubuğun yüzdesini `100 × maddenin görüntülenmesi / tüm gündemdeki en yüksek görüntülenme` ile hesaplıyorum. En yüksek değer sıfırsa yüzdeyi sıfır alıyorum. Arama ve sayfalama paydayı değiştirmiyor.
- `FlatList` her satırı `pageid` ile tanıyor. Sırayı API’nin verdiği `rank` ile, sayıyı da örneğin `12,4 B` şeklinde gösteriyorum. Küçük görsel eksikse madde yine listede kalıyor.

### Liste → Detay

- Satıra dokunduğumda `Pressable` içindeki `onPress` çalışıyor. `navigation.navigate('Detay', { article: item })` ile seçtiğim maddeyi Detay ekranına gönderiyorum.
- Detay’da `route.params.article` bana gündemden gelen aynı maddeyi veriyor. Başlığını, varsa açıklamasını ve özetini gösteriyorum. Geçerli mobil bağlantıyı “Vikipedi’de aç” ile açıyorum. Bunun için gündemi yeniden indirmiyorum.
- Detay açıldığında Liste, gezinme yığınında kalıyor. Geri dönünce aynı Liste ekranındaki `query` ve `limit` değerleri korunuyor. Böylece aramam ve açtığım ek sonuçlar yerinde duruyor.

### Kaydedilenler ve kalıcı veri

- `App.tsx` içinde kök stack, alt sekmeleri ve ortak Detay ekranını tutuyor. Liste ve Kaydedilenler satırları aynı Detay’a maddeyi `route.params` ile gönderiyor.
- `saved.tsx` içindeki `SavedProvider` iki sekmenin ve Detay’ın ortak kayıt durumunu tutuyor. Kaydet dersem maddeyi `pageid` ile ekliyor, çıkar dersem aynı kimliği siliyor. Aynı kimlik iki kez tutulmuyor.
- Uygulama açılınca önce AsyncStorage kaydını okuyorum. Bu bitmeden düğmeyi açmıyorum ve boş liste yazmıyorum. Okunamayan veya bozuk veri için hata ve tekrar deneme gösteriyorum.
- Her değişikliği hemen ortak duruma yansıtıp yazma kuyruğuna ekliyorum. Önceki yazma bitmeden sonraki başlamadığı için hızlı işlemlerde en son durum en son saklanıyor. Yazma başarısız olursa tekrar deneme bellekteki güncel listeyi yazıyor.
- Yeniden açılışta kaydedilen başlık, açıklama, özet ve bağlantı cihazdaki veriden geliyor. Sekme ve Detay geçişleri gündem isteği başlatmıyor. Liste ekranda tutulduğu için arama ve görünür sınır korunuyor.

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

## 7 Aralık · Expo başlangıcı ve API denemesi

- `index.ts`, Expo’nun `registerRootComponent` işlevi ile `App.tsx` bileşenini uygulamanın giriş noktası olarak kaydeder. `App.tsx` şu anda açılış başlığını gösterir. `app.json` uygulamanın adını ve Expo yapılandırmasını, `package-lock.json` ise bağımlılıkların çözümlenen sürümlerini tutar.
- [6 Aralık Almanca gündem yanıtında](https://de.wikipedia.org/api/rest_v1/feed/featured/2026/12/06) `mostread.articles` altında 48 madde geldi. Her maddede `rank`, `titles.normalized`, `views`, `pageid`, `extract` ve mobil sayfa bağlantısı vardı. Sekiz maddede küçük görsel, bir maddede kısa açıklama eksikti. Liste ve Detay bu alanları isteğe bağlı ele alacak.
- İlk maddenin API sırası 2 idi. Ekranda sıra göstermek için dizinin indeksini kullanmak yerine API’den gelen `rank` korunacak. Özet ve bağlantı gündem yanıtında bulunduğu için örnek yanıt ayrı bir detay isteği gerektirmedi.
- Sunumda böyle anlatabilirim. “Expo önce App bileşenimi kaydediyor. Almanca gündem isteğinin yanıtında liste ve detay verileri birlikte geliyor. `pageid` kayıt kimliği, `rank` ise Vikipedi’nin yayımladığı sıra.”
- TypeScript kontrolü ve Expo’nun Android/iOS JavaScript paketleme kontrolü geçti. Fiziksel telefonda Expo Go ile açılış testi bekliyor.

## 8 Aralık 2026 · Fiziksel telefon doğrulaması

Kullanıcının fiziksel telefonda Expo Go ile yaptığı testte altı kontrolün tamamı geçti.

- Liste açıldı, arama ve “Daha fazla” çalıştı.
- Detay ekranından madde kaydedildi.
- Kaydedilenler sekmesinden aynı Detay ekranı açıldı.
- Expo Go tamamen kapatılıp yeniden açılınca kayıt korundu.
- Kayıt çıkarılıp yeniden başlatılınca silinmiş kaldı.
- Vikipedi bağlantısı tarayıcıda açıldı.

Geliştirme ortamında çalıştırılan Expo Doctor, 20/20 kontrolden geçti. Telefon sonuçları kullanıcı gözlemlerine dayanıyor.
