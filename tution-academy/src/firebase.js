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
  apiKey: "AIzaSyBc6SC8xr9SFRaMCC2CxsSKLraLNCJ8Skw",
  authDomain: "test-c1a50.firebaseapp.com",
  projectId: "test-c1a50",
  storageBucket: "test-c1a50.firebasestorage.app",
  messagingSenderId: "906897260332",
  appId: "1:906897260332:web:40efd77de144822bb6f689",
  measurementId: "G-EW7YE6148Y"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth(app);
export const db = getFirestore(app);