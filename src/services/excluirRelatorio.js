import { db } from "../services/firebaseConfig";
import { doc, deleteDoc } from "firebase/firestore";
import { app } from "./firebaseConfig"; // se estiver na mesma pasta


export const excluirRelatorioFirebase = async (id) => {
  try {
    await deleteDoc(doc(db, "relatorios", id));
    console.log("Relatório excluído do Firebase:", id);
  } catch (error) {
    console.error("Erro ao excluir do Firebase:", error);
  }
};
