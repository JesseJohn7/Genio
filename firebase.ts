
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyChOZDRMEaGujIC4O6lK8C6_qvxa_W5Ef4",
  authDomain: "genio-69ca8.firebaseapp.com",
  projectId: "genio-69ca8",
  storageBucket: "genio-69ca8.firebasestorage.app",
  messagingSenderId: "923914349961",
  appId: "1:923914349961:web:220ccc4174fa2c64ea8558"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
