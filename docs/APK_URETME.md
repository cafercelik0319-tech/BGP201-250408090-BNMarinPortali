# APK Üretme (H14 bonus hedefi)

Windows'ta, proje klasöründe:

```bat
cd C:\Projects\BNMarinPortali\android
gradlew.bat assembleRelease
```

APK şu klasörde oluşur:

```
android\app\build\outputs\apk\release\app-release.apk
```

Bu APK'yı telefona kopyalayıp kurabilirsiniz (telefonda "bilinmeyen kaynaklardan kuruluma izin ver" gerekir).

Notlar:
- Şablonun varsayılan ayarıyla release APK, debug anahtarıyla imzalanır. Ders teslimi ve test için yeterlidir.
- Mağaza yayını istenirse ayrı bir imza anahtarı (keystore) üretmek gerekir. Anahtar dosyasını **GitHub'a yüklemeyin**.
- Derleme hatası alırsanız `BN_DUZELT.bat` dosyasını çalıştırıp tekrar deneyin.
