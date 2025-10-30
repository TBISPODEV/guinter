// src/firebaseConfig.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Configuração do seu projeto Firebase
const firebaseConfig = {
  apiKey: "AIzaSyATHHWLo26zeakABQxvfdI2kJ2IOhnhh6Q",
  authDomain: "guinterapp.firebaseapp.com",
  projectId: "guinterapp",
  storageBucket: "guinterapp.firebasestorage.app",
  messagingSenderId: "23600473395",
  appId: "1:23600473395:web:a23a5b0cf0e861b4130a46"
};

// Inicializa o Firebase
const app = initializeApp(firebaseConfig);

// Exporta o banco de dados
const db = getFirestore(app);

export { db };
