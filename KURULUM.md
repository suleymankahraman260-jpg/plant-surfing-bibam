# Plant Surfing BİBAM: internete koyma ve Google ile giriş

Bu klasördeki dosyalar:

| Dosya | Ne işe yarar |
|---|---|
| `index.html` | Oyunun kendisi |
| `firebase-config.js` | Google ile giriş ve bulut kaydı ayarı (boşsa oyun yine çalışır) |
| `firestore.rules` | Bulut veritabanının güvenlik kuralları |
| `render.yaml` | Render'a "bu bir statik site" diyen ayar |

Hesapları sizin açmanız gerekiyor; ben sizin adınıza hesap açamam, şifre giremem.

## 1. Oyunu internete koy (Render, ücretsiz)

Render dosyaları bir GitHub deposundan alır.

1. github.com'da ücretsiz hesap açın. Sağ üstteki **+** > **New repository** ile `plant-surfing-bibam` adında bir depo oluşturun.
2. Depo sayfasında **uploading an existing file** bağlantısına tıklayın. Bu klasördeki 4 dosyayı (`index.html`, `firebase-config.js`, `firestore.rules`, `render.yaml`) sürükleyip bırakın, **Commit changes** deyin.
3. render.com'da GitHub hesabınızla giriş yapın.
4. **New +** > **Static Site** seçin, `plant-surfing-bibam` deposunu bağlayın.
   - Build Command: `echo hazir`
   - Publish Directory: `.`
5. **Create Static Site** deyin. Bir iki dakika sonra şuna benzer bir adres verir: `https://plant-surfing-bibam.onrender.com`

Bu adresi WhatsApp'tan gönderin; telefonda tıklayınca oyun açılır.

Neden böyle:
- Statik site ücretsiz planda **uyumaz** (ücretsiz "web service" 15 dakika sonra uyur, statik site uyumaz).
- Oyun telefonun kendisinde çalışır; sunucuya sürekli bağlanmaz, bu yüzden sunucu kaynaklı takılma olmaz.
- Dosyayı değiştirince GitHub'a yeniden yükleyin; Render kendiliğinden günceller.

## 2. Google ile giriş ve oyuncu ID (Firebase, ücretsiz Spark planı)

1. console.firebase.google.com'da **Proje ekle** deyin (ör. `plant-surfing-bibam`). Google Analytics gerekmez.
2. **Build > Authentication > Get started > Sign-in method > Google** sayfasında Google'ı **Enable** yapın, destek e-postasını seçip kaydedin.
3. Aynı yerde **Settings > Authorized domains** bölümüne Render adresinizi ekleyin: `plant-surfing-bibam.onrender.com`
4. **Build > Firestore Database > Create database** seçin. Konum olarak `eur3 (europe-west)` uygundur; **production mode** ile başlatın.
5. Firestore'da **Rules** sekmesini açın. İçini silip `firestore.rules` dosyasının tamamını yapıştırın, **Publish** deyin.
6. **Proje ayarları (dişli) > Genel > Uygulamalarınız** bölümünde **</>** (Web) simgesine tıklayın, bir ad verin, **Register app** deyin.
7. Gösterilen `firebaseConfig = { ... }` nesnesini kopyalayın. `firebase-config.js` dosyasında `window.FIREBASE_CONFIG = null;` satırını şöyle değiştirin:

```js
window.FIREBASE_CONFIG = {
  apiKey: "...",
  authDomain: "...",
  projectId: "...",
  storageBucket: "...",
  messagingSenderId: "...",
  appId: "..."
};
```

8. Değişen `firebase-config.js` dosyasını GitHub'a yeniden yükleyin.

Sonra menüde **Google ile giriş** düğmesi çıkar:
- Her oyuncu ilk girişte `PS-000001`, `PS-000002` gibi bir ID alır.
- ID'ler sırayla, tek seferde verilir; iki kişi aynı ID'yi alamaz.
- Cüzdan, güçlendirmeler, kıyafetler, görevler ve en iyi puan buluta kaydedilir.
- Başka cihazda aynı Google hesabıyla girince kaldığı yerden devam eder.
- İnternet kısa süre giderse kayıt telefonda bekler, bağlantı gelince gönderilir.

## WhatsApp'tan açarken

- WhatsApp bağlantıyı kendi içindeki tarayıcıda açar. Oyun orada çalışır.
- Google, uygulama içi tarayıcılarda girişe bazen izin vermez. Giriş olmazsa sağ üstteki **⋮** menüsünden **Chrome'da aç** (iPhone'da **Safari'de aç**) seçin.
- `localhost` adresi yalnızca sizin bilgisayarınızda çalışır, başkasına gönderilmez.
- `index.html` dosyasını WhatsApp'tan ek olarak göndermek de çoğu telefonda açılmaz; Render adresini gönderin.
