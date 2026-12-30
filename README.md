# BN Marin Portalı

**BGP 201 Mobil Programlama dönem projesi**

| | |
|---|---|
| Öğrenci | Cafer Çelik |
| Öğrenci No | 250408090 |
| Proje türü | Bireysel |
| Teknoloji | React Native CLI (Bare) + TypeScript |
| Kategori | Kendi web siteme ait özgün proje: [bnmarin.com.tr](https://bnmarin.com.tr) |

## Uygulamanın amacı
BN MARİN, tekne, tersane ve deniz motoru bilgilerini bir araya getiren bir web sitesidir. Bu uygulama, sitenin mobil sürümüdür: tekne kataloğunu incelemeyi, yakıt maliyetini hesaplamayı, deniz durumuna bakmayı ve hesaplanan seferleri hesabınıza kaydetmeyi sağlar.

## Özellikler
- Kayıt ol / giriş yap / çıkış yap (Firebase Authentication)
- 40 marka, 319 modellik tekne kataloğu: arama, ülke filtresi, markaya göre gruplama
- Tekne detayı, favorilere ekleme
- Yakıt ve seyir maliyeti hesaplayıcı (form doğrulamalı, hazır rotalar)
- Canlı deniz durumu: dalga, rüzgâr, sıcaklık (aşağı çekip yenileme)
- Kayıtlı seferler: ekle, listele, güncelle, sil (Cloud Firestore)
- Profil: favoriler, galeriden fotoğraf seçme, ön kamerayla fotoğraf çekme ve izin yönetimi
- Yükleniyor, hata ve boş liste durumları; ortak tema dosyası

## Kullanılan kütüphaneler ve API'ler
- `react-native`, `typescript`
- `@react-navigation/native`, `native-stack`, `bottom-tabs`, `react-native-screens`, `react-native-safe-area-context`
- `firebase` (Authentication + Firestore), `@react-native-async-storage/async-storage`
- `react-native-image-picker`
- **Open-Meteo Marine & Forecast API** (ücretsiz, anahtarsız): https://open-meteo.com
- Katalog verisi: bnmarin.com.tr `yachts.json` (üretici kataloglarından derlenmiş, bir kısmı tahmini)

## Kurulum ve çalıştırma
1. Gereksinimler: Node.js, JDK 17, Android Studio (SDK), Android emülatörü.
2. Depoyu indirin ve bağımlılıkları kurun:
   ```bat
   git clone https://github.com/cafercelik0319-tech/BGP201-250408090-BNMarinPortali.git
   cd BGP201-250408090-BNMarinPortali
   npm install
   ```
3. Firebase anahtarları: `src/config/firebaseConfig.example.ts` dosyasını `firebaseConfig.ts` olarak kopyalayıp kendi Firebase bilgilerinizi yazın. Ayrıntı: [docs/FIREBASE_REHBERI.md](docs/FIREBASE_REHBERI.md)
4. Metro'yu ve uygulamayı başlatın:
   ```bat
   npx react-native start
   npx react-native run-android
   ```
5. TypeScript kontrolü: `npx tsc --noEmit`

## Klasör yapısı
```
App.tsx
src/
  screens/      ekranlar
  components/   tekrar kullanılan bileşenler
  navigation/   AppNavigator, TabNavigator, types
  context/      AuthContext, FavoritesContext
  services/     firebase, authService, trips, api, catalog
  hooks/        useAuth
  types/        veri modelleri
  utils/        validation, fuel, format, sea
  constants/    theme, routes, texts
  data/         boats.ts (katalog)
docs/           Firebase rehberi, sunum notları, demo senaryosu, ekran görüntüleri
```

## Ekran görüntüleri

| Giriş | Katalog | Tekne detayı | Yakıt |
|---|---|---|---|
| ![Giriş](docs/screenshots/giris.png) | ![Katalog](docs/screenshots/katalog.png) | ![Detay](docs/screenshots/detay.png) | ![Yakıt](docs/screenshots/yakit.png) |

| Deniz durumu | Seferlerim | Profil |
|---|---|---|
| ![Deniz](docs/screenshots/deniz.png) | ![Seferler](docs/screenshots/seferler.png) | ![Profil](docs/screenshots/profil.png) |

## Demo videosu

[BN MARİN Portalı – Uygulama Tanıtım Videosu](docs/demo.mp4)

## H11 notu
H11 (listeler, arama, SectionList ile gruplama) ve H12 çalışmaları aynı commit'te yüklenmiştir: `3f397e1`, 18 Aralık 2026. Commit mesajında yalnızca H12 yazılmıştır.

## Yapay zekâ kullanım beyanı
Bu projenin geliştirilmesinde yapay zekâ aracı olarak **Claude (Anthropic)** kullanılmıştır. Claude; proje iskeletinin, ekranların ve servis dosyalarının yazılmasında, Firebase kurulum rehberinin ve sunum notlarının hazırlanmasında yardımcı olmuştur. Proje fikri, kendi web sitemin veri ve içeriği bana aittir. Kodu inceledim, çalıştırdım ve sunumda dosyaları açıklamaya çalışacağım.

## Lisans ve veri notu
Katalogdaki tahmini (≈) değerler üretici teknik föyü yerine geçmez. Yakıt hesabı tahminidir.
