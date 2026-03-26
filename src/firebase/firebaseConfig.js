import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDaev-WVndV1ms2AewBsWci4TNmimn-RvA",
  authDomain: "freshcart-b902f.firebaseapp.com",
  projectId: "freshcart-b902f",
  storageBucket: "freshcart-b902f.firebasestorage.app",
  messagingSenderId: "150457265535",
  appId: "1:150457265535:web:65f5a7aa8a330c1ea87e4a"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
