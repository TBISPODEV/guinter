import { getStorage, ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { getFirestore, collection, addDoc } from "firebase/firestore";
import { app } from "./firebaseConfig";

const storage = getStorage(app);
const firestore = getFirestore(app);

export const enviarPDFparaFirebase = async (uri, nomeArquivo, dadosRelatorio) => {
  try {

    console.log("URI recebida:", uri);
    const response = await fetch(uri);
    const blob = await response.blob();

    const storageRef = ref(storage, `pdfs/${nomeArquivo}`);
    await uploadBytes(storageRef, blob);

    const url = await getDownloadURL(storageRef);
      // Salva no Firestore
    await addDoc(collection(firestore, "relatorios"), {
      ...dadosRelatorio,
      pdfUrl: url,
      nomeArquivo,
      criadoEm: new Date(),
    });
    return url;
  } catch (error) {
    console.error("Erro ao enviar PDF:", error);
    return null;
  }
};
