import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyAbxRkk87g6Wm6zi02nXrGZqDnrgxHdDDA",
  authDomain: "client-portal1-76495.firebaseapp.com",
  projectId: "client-portal1-76495",
  storageBucket: "client-portal1-76495.firebasestorage.app",
  messagingSenderId: "906499443463",
  appId: "1:906499443463:web:a11bed075de243b3af53a2",
  measurementId: "G-8W9SYLTZLM"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);