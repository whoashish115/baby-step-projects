import "dotenv/config";

export default {
  name: "warranty-app",
  slug: "warranty-app",
  version: "1.0.0",
  orientation: "portrait",
  icon: "./public/icon.png",
  scheme: "myapp", 
   "deepLinking": true,
  userInterfaceStyle: "automatic",
  newArchEnabled: true,

  splash: {
    image: "./public/splash-icon.png",
    resizeMode: "contain",
    backgroundColor: "#ffffff",
  },

  ios: {
    supportsTablet: true,
    googleServicesFile: "./GoogleService-Info.plist",
  },

  android: {
    adaptiveIcon: {
      foregroundImage: "./public/adaptive-icon.png",
      backgroundColor: "#ffffff",
    },
    edgeToEdgeEnabled: true,
    googleServicesFile: "./google-services.json",
  },

  web: {
    favicon: "./public/favicon.png",
    bundler: "metro",
  },

  extra: {
    FIREBASE_API_KEY: process.env.FIREBASE_API_KEY,
    FIREBASE_AUTH_DOMAIN: process.env.FIREBASE_AUTH_DOMAIN,
    FIREBASE_PROJECT_ID: process.env.FIREBASE_PROJECT_ID,
    FIREBASE_STORAGE_BUCKET: process.env.FIREBASE_STORAGE_BUCKET,
    FIREBASE_MESSAGING_SENDER_ID: process.env.FIREBASE_MESSAGING_SENDER_ID,
    FIREBASE_APP_ID: process.env.FIREBASE_APP_ID,
  },

  plugins: [
    "expo-router"
  ],
};
