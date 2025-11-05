import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { buscarRelatoriosFirebase } from "../services/buscarRelatorios";
import { excluirRelatorioFirebase } from "../services/excluirRelatorio";
import { Linking, Alert } from "react-native";

export default function RelatoriosFirebase() {
  const [relatorios, setRelatorios] = useState([]);

  const abrirPDF = async (url) => {
  try {
    if (!url || typeof url !== "string") {
      Alert.alert("Erro", "Este relatório não possui um PDF válido.");
      return;
    }

    const supported = await Linking.canOpenURL(url);
    if (supported) {
      await Linking.openURL(url);
    } else {
      Alert.alert("Erro", "Não foi possível abrir o PDF.");
    }
  } catch (error) {
    console.error("Erro ao abrir PDF:", error);
    Alert.alert("Erro", "Ocorreu um problema ao tentar abrir o PDF.");
  }
};

  useEffect(() => {
    const carregar = async () => {
      const dados = await buscarRelatoriosFirebase();
      setRelatorios(dados);
    };
    carregar();
  }, []);

  const excluir = async (id) => {
    await excluirRelatorioFirebase(id);
    const atualizados = await buscarRelatoriosFirebase();
    setRelatorios(atualizados);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>☁️ Relatórios do Banco de dados</Text>
      <FlatList
        data={relatorios}
        keyExtractor={(item, index) => `firebase-${index}`}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text>Cliente: {item.cliente || "Sem cliente"}</Text>
            <Text>Data: {item.data || "Sem data"}</Text>
            <Text>OS B: {item.osB || "Sem OS B"}</Text>
            <Text>OS M: {item.osM || "Sem OS M"}</Text>

            <TouchableOpacity
              onPress={() => excluir(item.id)}
              style={[styles.botao, { backgroundColor: "#cf312bff" }]}
            >
              <Text style={styles.botaoTexto}>Excluir</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => abrirPDF(item.pdfUrl || item.urlPDF)}
              style={[styles.botao, { backgroundColor: "#2b8acf" }]}
            >
              <Text style={styles.botaoTexto}>Abrir PDF</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  titulo: { fontSize: 20, fontWeight: "bold", marginBottom: 12 },
  card: {
    backgroundColor: "#eee",
    padding: 12,
    marginBottom: 10,
    borderRadius: 8,
  },
  botao: {
    marginTop: 10,
    backgroundColor: "#323296ff",
    padding: 10,
    borderRadius: 50,
    alignItems: "center",
    borderWidth: 4,
    borderColor: "#82d2f1ff",
  },
  botaoTexto: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
});
