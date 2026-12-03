import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyA6i4iHXEca53ZbIpMF_w6ima_7DC9hswo",
  authDomain: "linguaviva-oficial.firebaseapp.com",
  projectId: "linguaviva-oficial",
  storageBucket: "linguaviva-oficial.firebasestorage.app",
  messagingSenderId: "1047681439318",
  appId: "1:1047681439318:web:92816d08b8b643d2f9cdf7",
  measurementId: "G-C3WJRN3RVK"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app); // a sessão fica salva no navegador por padrão
export const db = getFirestore(app);