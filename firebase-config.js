// Plant Surfing BİBAM: Firebase ayarı
// Boş (null) kalırsa oyun normal çalışır, ilerlemeyi yalnızca o cihaza kaydeder.
// Google ile giriş ve bulut kaydı için Firebase konsolunda:
//   Proje ayarları > Genel > Uygulamalarınız > Web uygulaması > "SDK setup and configuration" > Config
// bölümündeki nesneyi kopyalayıp aşağıdaki null yerine yapıştırın. Örnek biçim:
//
// window.FIREBASE_CONFIG = {
//   apiKey: "AIza...",
//   authDomain: "projeniz.firebaseapp.com",
//   projectId: "projeniz",
//   storageBucket: "projeniz.appspot.com",
//   messagingSenderId: "1234567890",
//   appId: "1:1234567890:web:abc123"
// };
//
// Bu değerler gizli şifre değildir; web uygulamalarında herkese açık durur. Verileri firestore.rules korur.

window.FIREBASE_CONFIG = null;
