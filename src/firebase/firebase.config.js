// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC0zDfBlxhGgWkmeE-NJHP6jd0B0KPC2Dk",
  authDomain: "indoor-gardern-auth.firebaseapp.com",
  projectId: "indoor-gardern-auth",
  storageBucket: "indoor-gardern-auth.firebasestorage.app",
  messagingSenderId: "1031000076603",
  appId: "1:1031000076603:web:b82828ebcd388c3d13871e"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);