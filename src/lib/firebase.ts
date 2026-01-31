

// src/lib/firebase.ts
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// Your real Firebase configuration
// Fill in apiKey and messagingSenderId from Firebase console
const firebaseConfig = {
  apiKey: "AIzaSyATjBVdHVoHAy2hyKbn4yVzwwaudCvXoXY",  // ← REQUIRED! Get from Firebase
  authDomain: "iub-business-hub.firebaseapp.com",
  projectId: "iub-business-hub",
  storageBucket: "iub-business-hub.appspot.com",        // ← fixed typo (appspot.com, not firebasestorage.app)
  messagingSenderId: "707467716912",                     // ← your real value (already correct)
  appId: "1:707467716912:web:7341ec7ab3551db90780f5",
  measurementId: "G-29CH60CZS0"
};

// Initialize Firebase
const app = initialize/App(firebaseConfig);

// Export only what LoginModal needs
export const auth = getAuth(app);

// Optional: if you want to use analytics later
// import { getAnalytics } from "firebase/analytics";
// export const analytics = getAnalytics(app);