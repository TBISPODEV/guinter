// src/services/buscarRelatorios.js
import { db } from './firebaseConfig';
import { collection, getDocs } from 'firebase/firestore';
import { app } from "./firebaseConfig"; // se estiver na mesma pasta


export const buscarRelatoriosFirebase = async () => {
  try {
    const snapshot = await getDocs(collection(db, "relatorios"));
    const lista = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    return lista;
  } catch (error) {
    console.error("Erro ao buscar relatórios do Firebase:", error);
    return [];
  }
};
