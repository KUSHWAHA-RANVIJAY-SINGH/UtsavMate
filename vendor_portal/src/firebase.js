import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
         apiKey: "AIzaSyCfYcpfmGfchIgNqk9QnVBuJ6gp75uTAEI",
         authDomain: "functionwala-6a31a.firebaseapp.com",
         projectId: "functionwala-6a31a",
         storageBucket: "functionwala-6a31a.firebasestorage.app",
         messagingSenderId: "561949372839",
         appId: "1:561949372839:web:3684f2ac0ad03a7732c682",
         measurementId: "G-JWJ1J4L0GB"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Auth & Provider (IMPORTANT)
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

// Analytics (optional)
// export const analytics = getAnalytics(app); // Optional, might cause errors if Analytics is not fully set up or running in unsupported environments.
