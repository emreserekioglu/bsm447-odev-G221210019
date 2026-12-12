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
| 6–8 Aralık | Yapıldı: atama ve ekran akışı, Expo TypeScript başlangıcı, canlı Almanca API, tarih ve boş gün geri dönüşü, FlatList, arama, 10’ar 10’ar gösterme, görüntülenme çubukları, Detay ve Kaydedilenler (özellikler 8 Aralık’ta bitti) |
| 9 Aralık | EAS yapılandırması (`eas.json`, `android.package`) ve Expo Doctor raporu |
| 10 Aralık | Uygulama simgesi ve adı |
| 11 Aralık | Ekran görüntüleri: Liste, Detay, Kaydedilenler |
| 12 Aralık | Nihai EAS preview APK üretimi ve README bağlantısı (kod dondurma günü) |
| 13 Aralık | Ekran kaydı ve README bağlantısı |
| 14 Aralık | Temiz kurulum ve Expo Doctor sonuçları |
| 15 Aralık | Teslim durumu ve ZIP. Son commit ve OBİS yüklemesi 23.59’dan önce |

Her gün yapılan gerçek değişiklik kısa ve açıklayıcı bir commit mesajıyla GitHub’a gönderilir. 6–15 Aralık arasında 10 farklı gün var. Android APK üretimi erkene alınır ve son kod değişirse yeni APK hazırlanır.

## Teslim ve kontrol

- 15 Aralık 2026 saat 23.59’a kadar OBİS’e `G221210019_BSM447.zip` yüklenir. ZIP içinde proje bulunur. `node_modules` ve `.expo` dışarıda kalır.
- Kontrol 17 Aralık 2026. Randevu saati OBİS’ten takip edilir. Uygulama cihazda hazır olur. Proje VS Code’da açık ve Expo çalışır durumda tutulur.
- Beş dakikada Liste → Detay → Kaydedilenler akışı gösterilir. Uygulama kapatılıp açılarak kaydın kaldığı kanıtlanır ve seçilen bir commit ilgili kod üzerinden açıklanır.
- Kalan 2,5 dakikada Ek 3’ten çekilen değişiklik yardım almadan uygulanır ve cihazda gösterilir. Prova sırasında görünüm, state, liste, API, navigasyon ve kalıcı veri görevleri denenir.

## Claude Code ile çalışma

Her günün değişikliği için ilgili dosya, değişiklik gerekçesi, veri akışı ve cihazda nasıl doğrulandığı bu plana kısa not olarak eklenir. Ben, committen önce farkı okurum ve değişikliği kendi cümlemle açıklayarak sunuma hazırlanırım.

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

## 9 Aralık 2026 · EAS yapılandırması

- `eas.json` içinde `build.preview` profilini tanımladım. Dağıtımı `internal`, Android çıktısını `apk` olarak ayarladım. Böylece EAS mağazaya değil doğrudan kurulabilir bir APK üretir.
- `app.json` içindeki `android.package` (`com.emreserekioglu.vikipedigundemi`) Android uygulama kimliğini sabitler. Telefonda kurulan APK bu kimlikle tanınır.
- `extra.eas.projectId` bu commit’te yok. `eas init` ayrı bir commit’te eklenecek.
- `npx expo config --type public` ve `npm run typecheck` geçti. Expo Doctor bu günde tamamlanamadı: 20 kontrolden ilki bitmeden 5 dakika sınırını aştı ve durduruldu. Sonuç raporu yok.
- Telefonda doğrulanacak şey, EAS’in ürettiği deneme APK’nın kurulup Liste, Detay ve Kaydedilenler akışını açabilmesi.

## 10 Aralık 2026 · Uygulama simgesi

- Simgeyi kendim tasarladım: koyu lacivert (#102840) zemin üzerinde üç yatay çubuk. Çubuklar liste ekranındaki görüntülenme çubuklarından esinleniyor. Ödev simgenin bana ait olmasını istediği için varsayılan Expo simgesini kullanmadım.
- Adaptive icon üç katmandan oluşuyor: ön plan (`android-icon-foreground.png`), arka plan (`android-icon-background.png`) ve tek renkli katman (`android-icon-monochrome.png`). Ana `icon.png` de aynı tasarımla güncellendi.
- `app.json` içinde yalnızca `android.adaptiveIcon.backgroundColor` değerini `#E6F4FE`’ten `#102840`’a çevirdim. Ad, paket kimliği, simge yolları ve `extra` alanına dokunmadım.
- `npx expo config --type public` ve `npm run typecheck` geçti.
- Telefonda doğrulanacak şey: yeni APK veya Expo Go kurulumundan sonra ana ekranda yeni simgenin ve lacivert zeminin göründüğü.

## 11 Aralık 2026 · Ekran görüntüleri

Liste, Detay ve Kaydedilenler ekranlarının görüntülerini telefonda Expo Go ile aldım. Üç PNG dosyasını `docs/` klasörüne koydum ve README’de “Teslim bağlantıları” bölümünün üstündeki “Ekran görüntüleri” başlığı altında üç sütunlu bir tabloda gösterdim. Üç dosya da 500 KB altında olduğu için küçültme yapmadım. Bu commit yalnızca görüntüleri, README’yi ve bu planı içeriyor; uygulama koduna dokunulmadı.

- Sunumda nasıl anlatırım: “README’nin başında, uygulamanın gerçek telefon görüntülerini Liste, Detay ve Kaydedilenler sırasıyla görüyorsunuz.”

## 12 Aralık 2026 · APK'da gündem isteği hatası

APK'yı Android telefona kurunca Liste ekranı "Gündem yüklenemedi" dedi. Aynı kod Expo Go'da çalışıyor ve API adresi tarayıcıda açılıyor, bu yüzden nedeni kesin bilmiyorum. Olası neden olarak, Wikimedia'nın genel User-Agent'li istekleri reddetmesini düşünüyorum, ama bu yalnızca bir varsayım. `agenda.ts` içindeki isteğe User-Agent ve Accept başlıkları ekledim, HTTP hatasında durum kodunu da mesaja kattım. Liste ekranı artık hatanın nedenini "Gündem yüklenemedi." metninin altında gösteriyor. Düzeltmenin işe yarayıp yaramadığını yeni APK'da doğrulayacağım.

- Sunumda nasıl anlatırım: "APK'da istek başarısız olunca nedenini görebilmek için hata mesajını ekrana ekledim ve isteğe uygulamayı tanıtan bir User-Agent başlığı koydum. Bunun gerçek neden olup olmadığını yeni APK'da test edeceğim."

## 12 Aralık 2026 · Nihai APK ve kod dondurma

İlk APK'da gündem isteği hata verdiği için User-Agent düzeltmesinden sonra APK'yı yeniden aldım. Yeni APK'yı Android telefona kurup Liste, Detay, Kaydedilenler, kalıcılık ve Vikipedi bağlantısı akışını denedim. Akış sorunsuz çalıştı ve bağlantı gizli pencerede giriş istemeden açıldı. Bundan sonra kodu dondurdum. Kod değişirse APK'nın yeniden alınması gerekir. Bozuk çıkan `node_modules` klasörünü silip `npm ci` ile yeniden kurdum, `package-lock.json` değişmedi.

- Sunumda nasıl anlatırım: "Hatayı düzelttikten sonra yeni APK'yı telefonda baştan sona denedim ve README'ye bu APK'nın bağlantısını koydum. Bu noktadan sonra kodu dondurdum."
