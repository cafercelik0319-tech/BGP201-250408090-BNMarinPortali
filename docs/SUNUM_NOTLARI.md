# Sunum ve Kod Soru-Cevap Notları

Hoca 2-3 dosya seçip açıklamanızı isteyecek. Aşağıdaki notları okuyun, **her dosyayı kendi bilgisayarınızda açıp bir kez inceleyin** ve anlamadığınız yeri çalıştırarak deneyin. Önemli olan kodu anlatabilmenizdir.

## Uygulama bir cümlede
bnmarin.com.tr web sitesinin mobil sürümü: tekne kataloğu, yakıt maliyeti hesaplayıcı, deniz durumu ve kullanıcıya özel kayıtlı seferler.

## Büyük resim: veri nereden nereye gider?
1. **Katalog**: `src/data/boats.ts` (yerel veri) -> `services/catalog.ts` (filtre) -> `CatalogScreen` (liste).
2. **Deniz durumu**: `SeaScreen` -> `services/api.ts` (fetch ile Open-Meteo) -> ekranda kartlar.
3. **Yakıt**: `FuelScreen` -> `utils/validation.ts` (doğrulama) -> `utils/fuel.ts` (hesap) -> sonuç. "Kaydet" ile `services/trips.ts` -> Firestore.
4. **Giriş**: `LoginScreen` -> `services/authService.ts` -> Firebase Auth -> `AuthContext` kullanıcıyı tüm uygulamaya dağıtır -> `AppNavigator` giriş yapılmışsa ana ekranları gösterir.

## Dosya dosya

| Dosya | Ne yapar | Sorulursa söyleyin |
|---|---|---|
| `constants/theme.ts` | Renk, boşluk, yazı boyutu sabitleri | Renkleri tek yerden yönetmek için. Yönerge 3.3 kodun içine tek tek yazılmasını yasaklıyor. |
| `types/index.ts` | Tüm veri modelleri (Boat, Trip, ...) | `any` kullanmamak için her veriye tip tanımladım. |
| `data/boats.ts` | 319 tekne modeli | Sitemdeki `yachts.json` dosyasından dönüştürdüm. |
| `services/catalog.ts` | Arama, ülke filtresi, markaya gruplama | `filterBoats` küçük harfe çevirip metin içinde arar. `groupByBrand` Map ile gruplar. |
| `services/api.ts` | Open-Meteo'dan veri çeker | `Promise.all` ile iki isteği aynı anda atar. Hata olursa anlaşılır mesaj fırlatır. |
| `services/firebase.ts` | Firebase başlatma | Oturum `AsyncStorage` ile saklanır, uygulama kapansa da giriş kalır. |
| `services/authService.ts` | Kayıt, giriş, çıkış, hata mesajı çevirisi | Firebase hata kodlarını Türkçeye çevirir. |
| `services/trips.ts` | Firestore CRUD | `addDoc` ekler, `getDocs` listeler, `updateDoc` günceller, `deleteDoc` siler. |
| `context/AuthContext.tsx` | Giriş yapan kullanıcıyı paylaşır | `onAuthStateChanged` ile kullanıcı değişince otomatik güncellenir. |
| `context/FavoritesContext.tsx` | Favori listesi (useState + useContext) | Ekranlar arası paylaşılan state (Hafta 6 konusu). |
| `navigation/AppNavigator.tsx` | Stack navigasyon, giriş kontrolü | `user` varsa Main/BoatDetail/TripEdit, yoksa Login/Register gösterir. |
| `navigation/TabNavigator.tsx` | Alt menü (5 sekme) | Stack + Tab birlikte kullanılıyor. |
| `navigation/types.ts` | Ekran parametre tipleri | Yanlış parametre göndermeyi derleme aşamasında yakalar. |
| `utils/validation.ts` | Form doğrulama | Boş, sayı değil, sıfır/negatif, çok büyük değerleri kontrol eder. Virgül ve noktayı kabul eder. |
| `utils/fuel.ts` | Yakıt hesabı | Süre = mesafe / hız. Saatlik tüketim = HP x katsayı. Toplam = saatlik x süre. Katsayı tahminidir, ekranda da belirtiliyor. |
| `screens/CatalogScreen.tsx` | Liste + arama + filtre | `useMemo` ile gereksiz yeniden hesaplamayı önler. Anahtarla FlatList/SectionList arasında geçer. |
| `screens/FuelScreen.tsx` | Form + sonuç + kaydet | Detay ekranından gelen hızı `route.params` ile alır. |
| `screens/SeaScreen.tsx` | API ekranı | Yükleniyor / hata / başarılı durumları ayrı gösterilir. `requestId` eski isteğin yeni sonucu ezmesini engeller. Aşağı çekince yenilenir. |
| `screens/TripsScreen.tsx` | Firestore listesi | `useFocusEffect` ile ekrana her dönüşte liste yenilenir. Silmeden önce onay sorar. |
| `screens/ProfileScreen.tsx` | Profil, favoriler, galeri | `launchImageLibrary` ile galeriden fotoğraf. İzin reddi ve iptal durumu yönetilir. |
| `components/ErrorBoundary.tsx` | Beklenmedik çökmeyi yakalar | Beyaz ekran yerine hata ekranı gösterir. |

## Hocanın sorabileceği sorular

- **useState ile useContext farkı?** useState bir ekranın kendi verisi, Context birçok ekranın ortak verisi içindir.
- **FlatList neden ScrollView değil?** FlatList yalnızca ekrandaki öğeleri çizer, 319 kayıtta performans için.
- **Neden `keyExtractor`?** Her öğeye benzersiz kimlik verip React'in listeyi doğru güncellemesi için.
- **API anahtarı neden depoda yok?** Güvenlik; `firebaseConfig.ts` `.gitignore` içinde. Firestore kuralları da başkasının verisini engeller.
- **Neden Firestore'da `orderBy` yok?** Hem `where` hem `orderBy` ek indeks gerektirir. Basit tutmak için tek alanla sorgulayıp telefonda sıraladım.
- **async/await nedir?** İnternet gibi bekleyen işlemleri sırayla yazmayı sağlar. Hata `try/catch` ile yakalanır.
- **Stack ve Tab farkı?** Stack üst üste açılan ekranlar (detay, düzenleme), Tab alttaki ana bölümler.

## Haftalık anlatım (derste ne eklediniz?)
- **H9**: Tema, navigasyon, katalog, yakıt formu ve doğrulama.
- **H10**: Open-Meteo API, yükleniyor/hata durumları, aşağı çekip yenileme (bonus).
- **H11**: Aramalı FlatList, ülke filtresi, SectionList ile gruplama (bonus).
- **H12**: Firebase giriş/kayıt, Firestore CRUD, çıkış (bonus).
- **H13**: Favoriler, galeri ve izin yönetimi (bonus), hata ekranı.
- **H14**: README, demo videosu, APK (bonus).
