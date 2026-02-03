import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCeRe_I6CN1HnxqOK4CoTl53B5h_zMwKGo",
  authDomain: "resort-billing-app.firebaseapp.com",
  projectId: "resort-billing-app",
  storageBucket: "resort-billing-app.appspot.com",
  messagingSenderId: "280465611161",
  appId: "1:280465611161:web:3ba44ce9bd52623d415b08",
  measurementId: "G-2VRYYQ39GM"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);