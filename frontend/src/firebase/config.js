// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDtLa_wcVmB-eMmAlJaySRJ-O0Hetx3IwQ",
  authDomain: "slicespot-cb7d4.firebaseapp.com",
  projectId: "slicespot-cb7d4",
  storageBucket: "slicespot-cb7d4.firebasestorage.app",
  messagingSenderId: "583244299127",
  appId: "1:583244299127:web:8f2f2adb825af43d90bf72",
  measurementId: "G-SV55DYH7YB"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const analytics = getAnalytics(app);

export { auth, db };