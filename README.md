# BSM447 · Vikipedi Gündemi

| Ödev bilgisi | Değer |
| --- | --- |
| Öğrenci numarası | G221210019 |
| Konu ve varyant | K34-c · Almanca Vikipedi |
| Ek kural | 6 · 10’ar 10’ar gösterme |
| Kalıcı veri yöntemi | AsyncStorage |

Almanca Vikipedi’nin günlük en çok okunan maddelerini listeleyen, madde özetini gösteren ve seçilen maddeleri cihazda saklayan bir React Native + Expo uygulaması.

## Proje durumu

Liste ekranı Almanca Vikipedi’den günlük gündemi alır. Başlığa göre arama yapabilir, görüntülenme çubuklarını karşılaştırabilir ve “Daha fazla” ile 10 madde daha görebilirsiniz. Bir maddeye dokunarak özetini okuyabilir ve mobil bağlantısı varsa Vikipedi sayfasını açabilirsiniz. [Geliştirme ve sunum planı](PROJE_PLANI.md) API alanlarını, ekran akışını ve günlük hedefleri içerir.

## Yerelde çalıştırma

```sh
npm ci
npm start
```

Metro ekranındaki QR kodu SDK 58 ile uyumlu Expo Go ile açın. TypeScript kontrolü için `npm run typecheck` çalıştırın.

## Ekran görüntüleri

| Liste | Detay | Kaydedilenler |
| --- | --- | --- |
| ![Liste ekranı](docs/liste.png) | ![Detay ekranı](docs/detay.png) | ![Kaydedilenler ekranı](docs/kaydedilenler.png) |
| Günlük gündemde arama yapılan ve görüntülenme çubuklarıyla sıralanan liste. | Seçilen maddenin başlığını, özetini ve Vikipedi bağlantısını gösteren ekran. | Cihazda AsyncStorage ile saklanan maddelerin listesi. |

## Teslim bağlantıları

- Android APK · https://expo.dev/accounts/emreserekioglu/projects/vikipedi-gundemi/builds/8825377d-8082-4341-ba6e-0c46e1cfde5d (EAS preview build, sürüm 1.0.0)
- Üç ekranı gösteren en fazla 1 dakikalık ekran kaydı · son sürümden eklenecek.


## Dosyalar ve kayıtlar

- `App.tsx` kök native stack, Liste ve Kaydedilenler alt sekmeleri ile ortak Detay ekranını içerir.
- `agenda.ts` API isteğini, madde tipini ve sayı biçimlendirmesini tutar.
- `saved.tsx` ortak kayıt durumunu Context üzerinden paylaşır. Maddeleri `pageid` ile ayırt edip AsyncStorage içinde JSON olarak saklar.
- İlk okuma bitene kadar Kaydet düğmesi bekler. Yazmalar sırayla tamamlanır. Depolama hataları ekranda “Tekrar dene” ile gösterilir.
