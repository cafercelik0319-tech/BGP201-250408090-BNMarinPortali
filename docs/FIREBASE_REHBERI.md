# Firebase Kurulum Rehberi (yaklaşık 10 dakika)

Firebase anahtarları kişiye özel olduğu için bu adımları kendi Google hesabınızla yapmanız gerekir.

## 1. Proje oluşturun
1. https://console.firebase.google.com adresine gidin, Google hesabınızla girin.
2. **Proje ekle** (Add project) düğmesine basın. Ad: `bn-marin-portali`.
3. Google Analytics sorusunda **kapatabilirsiniz**. **Proje oluştur** deyin.

## 2. Giriş (Authentication) açın
1. Sol menüde **Build > Authentication** seçin, **Get started** deyin.
2. **Sign-in method** sekmesinde **Email/Password** seçin, ilk anahtarı açıp **Save** deyin.

## 3. Firestore veritabanı oluşturun
1. Sol menüde **Build > Firestore Database > Create database** deyin.
2. Konum olarak **eur3 (Europe)** seçin. **Production mode** ile başlatın.
3. **Rules** sekmesini açın, içindekileri silip `docs/firestore.rules` dosyasının içeriğini yapıştırın, **Publish** deyin.
   (Bu kurallar herkesin verisini değil, yalnızca kendi verisini görmesini sağlar. Yönerge 3.8: kurallar açık bırakılmaz.)

## 4. Uygulama anahtarlarını alın
1. Sol üstte **dişli simgesi > Project settings** seçin.
2. Aşağıda **Your apps** bölümünde **Web (</>)** simgesine basın. Takma ad: `bn-marin-app`. **Register app** deyin.
3. Ekranda çıkan `firebaseConfig = { apiKey: ..., authDomain: ..., ... }` değerlerini kopyalayın.

## 5. Değerleri projeye yazın
1. `src/config/firebaseConfig.ts` dosyasını açın. (Yoksa `firebaseConfig.example.ts` dosyasını kopyalayıp adını `firebaseConfig.ts` yapın.)
2. Kopyaladığınız değerleri ilgili alanlara yapıştırın.
3. Bu dosya `.gitignore` içindedir, GitHub'a **yüklenmez**. Bu yönergenin istediği güvenlik kuralıdır.

## Sık sorunlar
- **"auth/invalid-api-key"**: `firebaseConfig.ts` içindeki apiKey yanlış yapıştırılmıştır.
- **"Missing or insufficient permissions"**: Firestore kuralları yayınlanmamıştır (3. adım).
- **"auth/operation-not-allowed"**: Email/Password girişi açılmamıştır (2. adım).
