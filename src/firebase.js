// Firebase configuration (auth removed - using demo verification)
import { initializeApp } from 'firebase/app';
import { getAnalytics } from "firebase/analytics";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyB7n6OfUtF_gMrViAFImqxUy_V-jRkNDto",
  authDomain: "colour-83261.firebaseapp.com",
  projectId: "colour-83261",
  storageBucket: "colour-83261.firebasestorage.app",
  messagingSenderId: "762861746889",
  appId: "1:762861746889:web:e5d407b8e6389a13c36b18",
  measurementId: "G-VPTR765HG2"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Analytics
export const analytics = getAnalytics(app);

export default app;
