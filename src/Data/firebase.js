// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDwVeeJWXRGjSna2ersiKBUVmAbv0GdMKs",
  authDomain: "hussien-ibrahim.firebaseapp.com",
  projectId: "hussien-ibrahim",
  storageBucket: "hussien-ibrahim.firebasestorage.app",
  messagingSenderId: "254587478192",
  appId: "1:254587478192:web:b3c09844b765330a4f1b75",
  measurementId: "G-H1BMQMJ9GW",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
export const auth = getAuth(app);

export { db };
