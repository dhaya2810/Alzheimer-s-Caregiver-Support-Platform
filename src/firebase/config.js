import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// TODO: Replace with your project's Firebase credentials
const firebaseConfig = {
  apiKey: "AIzaSyBU0RRo5xf1sdX_2mR1Rt8PCN9zDRpyQyU", // Use your actual API Key
  authDomain: "memorymate-78b78.firebaseapp.com",    // Use your actual Auth Domain
  projectId: "memorymate-78b78",                   // Use your actual Project ID
  storageBucket: "memorymate-78b78.firebasestorage.app", // Use your actual Storage Bucket
  messagingSenderId: "281513132619",                 // Use your actual Sender ID
  appId: "1:281513132619:web:58f791f8f29a7f64d303ce",      // Use your actual App ID
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize and export the services we will use
export const auth = getAuth(app);       // For handling user authentication
export const db = getFirestore(app);      // For interacting with the Firestore database