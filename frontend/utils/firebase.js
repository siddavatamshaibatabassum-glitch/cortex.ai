// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider} from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain:  "cortexai-81135.firebaseapp.com",
  projectId:  "cortexai-81135",
  storageBucket: "cortexai-81135.firebasestorage.app",
  messagingSenderId:  "602532301025",
  appId: "1:602532301025:web:eedc4273a7b4bdf414cfa0"

};

// Initialize Firebase
const app = initializeApp(firebaseConfig)
export const auth=getAuth(app)
export const googleProvider=new GoogleAuthProvider()