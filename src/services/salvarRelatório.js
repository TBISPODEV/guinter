// src/services/salvarRelatorio.js
import { db } from '../services/firebaseConfig';
import { doc, setDoc } from 'firebase/firestore';

export const salvarRelatorio = async (tipo, dados) => {
  try {
    const id = `${tipo}_${Date.now()}`; // Gera um ID único com base no tipo e tempo
    await setDoc(doc(db, "relatorios", id), {
      tipo,
      ...dados
    });
    console.log("Relatório salvo com sucesso!");
  } catch (error) {
    console.error("Erro ao salvar relatório:", error);
  }
};
