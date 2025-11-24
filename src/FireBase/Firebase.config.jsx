// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAZH8gGSG2r15dAGPP8pYxr8EWgaJO3Nzo",
  authDomain: "smart-deals-f74b4.firebaseapp.com",
  projectId: "smart-deals-f74b4",
  storageBucket: "smart-deals-f74b4.firebasestorage.app",
  messagingSenderId: "280909732585",
  appId: "1:280909732585:web:ed372c01abbfe9ca58ee78"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);