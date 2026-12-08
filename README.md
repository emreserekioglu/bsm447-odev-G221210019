# BSM447 · Vikipedi Gündemi

| Ödev bilgisi | Değer |
| --- | --- |
| Öğrenci numarası | G221210019 |
| Konu ve varyant | K34-c · Almanca Vikipedi |
| Ek kural | 6 · 10’ar 10’ar gösterme |
| Planlanan kalıcı veri yöntemi | AsyncStorage |

Almanca Vikipedi’nin günlük en çok okunan maddelerini listeleyen, madde özetini gösteren ve seçilen maddeleri cihazda saklayan bir React Native + Expo uygulaması.

## Proje durumu

Liste ekranı Almanca Vikipedi’den günlük gündemi alır. Başlığa göre arama yapabilir, görüntülenme çubuklarını karşılaştırabilir ve “Daha fazla” ile 10 madde daha görebilirsiniz. [Geliştirme ve sunum planı](PROJE_PLANI.md) API alanlarını, ekran akışını ve günlük hedefleri içerir.

## Yerelde çalıştırma

```sh
npm ci
npm start
```

Metro ekranındaki QR kodu SDK 58 ile uyumlu Expo Go ile açın. TypeScript kontrolü için `npm run typecheck` çalıştırın.

## Teslim bağlantıları

- Liste, Detay ve Kaydedilenler ekran görüntüleri · cihaz testi sonrası eklenecek.
- Android APK bağlantısı · EAS preview build kurulup doğrulandıktan sonra eklenecek.
- Üç ekranı gösteren en fazla 1 dakikalık ekran kaydı · son sürümden eklenecek.
