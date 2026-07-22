// firebaseConfig.js

import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyAQBRHWD1Uvup8qsD7IkPNEbmlaqQdkU1E",
  authDomain: "react-app-48f70.firebaseapp.com",
  databaseURL: "https://react-app-48f70-default-rtdb.firebaseio.com",
  projectId: "react-app-48f70",
  storageBucket: "react-app-48f70.firebasestorage.app",
  messagingSenderId: "450712654634",
  appId: "1:450712654634:web:48ac3ae5d3b944becf8453",
  measurementId: "G-MWYF8BSXWM",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Auth + Database
export const auth = getAuth(app);
export const db = getDatabase(app);

export default app;
