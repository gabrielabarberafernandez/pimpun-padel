import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDY3138pRFvm4EkTmuSGCG9ES6hUj3T3wA",
  authDomain: "pimpun-padel.firebaseapp.com",
  projectId: "pimpun-padel",
  storageBucket: "pimpun-padel.firebasestorage.app",
  messagingSenderId: "546070172304",
  appId: "1:546070172304:web:111e7d2e52e6182699be15"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);