// Import the functions you need from the Firebase SDKs
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDtYO9j8ZpIl_x5GLjurOV1nFVY0OnJSoE",
  authDomain: "banksite-2cae5.firebaseapp.com",
  projectId: "banksite-2cae5",
  storageBucket: "banksite-2cae5.firebasestorage.app",
  messagingSenderId: "752379199884",
  appId: "1:752379199884:web:821e2b5c2bf5503d6c56a9",
  measurementId: "G-JQ104QYYNF"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);

export { app, analytics, auth };
