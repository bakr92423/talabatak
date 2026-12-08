const adminModule = require("firebase-admin");
const admin = adminModule.default || adminModule;

let isInitialized = false;

try {
  // هتحط الـ Service Account بتاعك في الـ .env
  // في Vercel: Settings > Environment Variables > FIREBASE_SERVICE_ACCOUNT
  if (process.env.FIREBASE_SERVICE_ACCOUNT) {
    const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT);
    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount)
    });
    isInitialized = true;
    console.log("✅ Firebase Admin initialized");
  } else {
    console.log("⚠️ FIREBASE_SERVICE_ACCOUNT مش موجود - الإشعارات مش هتتبعت");
  }
} catch (err) {
  console.log("Firebase Admin Error:", err.message);
}

module.exports = { admin, isInitialized };
