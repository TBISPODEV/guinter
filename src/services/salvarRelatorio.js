// src/services/salvarRelatorio.js
import { db } from './firebaseConfig';
import { doc, setDoc } from 'firebase/firestore';
import { app } from "./firebaseConfig"; // se estiver na mesma pasta


export const salvarRelatorio = async (tipo, dados) => {
  try {
    const id = `${tipo}_${Date.now()}`; // Gera um ID único com base no tipo e tempo
    await setDoc(doc(db, "relatorios", id), {
      id,
      tipo,
      ...dados
    });
    console.log("Relatório salvo com sucesso!");
  } catch (error) {
    console.error("Erro ao salvar relatório:", error);
  }
};
