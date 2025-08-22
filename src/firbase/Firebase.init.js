// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCXtrl0ya0ZYnshR4DGOLGHSVj8-BvZ82M",
  authDomain: "fir-cls-50.firebaseapp.com",
  projectId: "fir-cls-50",
  storageBucket: "fir-cls-50.firebasestorage.app",
  messagingSenderId: "669665809467",
  appId: "1:669665809467:web:f9e09381d753f804fdb81e"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);