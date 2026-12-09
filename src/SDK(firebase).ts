// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAXC0BIh6PSJ-FFW-oGBXl1xfKrQ-nOw9s",
  authDomain: "leafledger-9693b.firebaseapp.com",
  projectId: "leafledger-9693b",
  storageBucket: "leafledger-9693b.firebasestorage.app",
  messagingSenderId: "707486567910",
  appId: "1:707486567910:web:79e012a245cf371d389a27",
  measurementId: "G-6ZVMMV8TDL",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);

export const auth = getAuth(app);
