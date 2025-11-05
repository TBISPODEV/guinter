// src/screens/RelatoriosSalvos.js
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Sharing from "expo-sharing";
import { useNavigation } from "@react-navigation/native";
import * as FileSystem from "expo-file-system/legacy";
import { buscarRelatoriosFirebase } from "../services/buscarRelatorios";
import { excluirRelatorioFirebase } from "../services/excluirRelatorio";

export default function RelatoriosSalvos() {
  const [relatoriosLocais, setRelatoriosLocais] = useState([]);
  const [relatoriosFirebase, setRelatoriosFirebase] = useState([]);

  useEffect(() => {
    const buscarTodosRelatorios = async () => {
      const locais = JSON.parse(await AsyncStorage.getItem("relatorios")) || [];
      const nuvem = await buscarRelatoriosFirebase();
      setRelatoriosLocais(locais);
      setRelatoriosFirebase(nuvem);
    };

    buscarTodosRelatorios();
  }, []);

  //função para excluir relatórios do firebase
  const excluirFirebase = async (id) => {
    await excluirRelatorioFirebase(id);
    const atualizados = await buscarRelatoriosFirebase();
    setRelatoriosFirebase(atualizados);
  };

  const compartilharPDF = async (caminho) => {
    try {
      await Sharing.shareAsync(caminho);
    } catch (error) {
      console.error("Erro ao compartilhar:", error);
    }
  };

  const navigation = useNavigation();

  const excluirRelatorio = async (index) => {
    const listaAtual =
      JSON.parse(await AsyncStorage.getItem("relatorios")) || [];
    listaAtual.splice(index, 1);
    await AsyncStorage.setItem("relatorios", JSON.stringify(listaAtual));
    setRelatoriosLocais(listaAtual);
  };
  return (
    <View style={styles.container}>
      {/* ✅ Título para relatórios locais */}
      <Text style={styles.titulo}>📱 Relatórios Locais</Text>

      {/* ✅ Lista de relatórios locais */}
      <FlatList
        data={relatoriosLocais}
        keyExtractor={(item, index) => `local-${index}`}
        renderItem={({ item, index }) => (
          <View style={styles.card}>
            <Text>Cliente: {item.dados?.cliente || "Sem cliente"}</Text>
            <Text>Data: {item.dados?.data || "Sem data"}</Text>
            <Text>OS B: {item.dados?.osB || "Sem OS B"}</Text>
            <Text>OS M: {item.dados?.osM || "Sem OS M"}</Text>

            <TouchableOpacity
              onPress={() => {
                if (item.tipo === "colhedeira") {
                  navigation.navigate("GerarRelatorio", { dados: item.dados });
                } else if (item.tipo === "pulverizador") {
                  navigation.navigate("RelatorioPulverizador", {
                    dados: item.dados,
                  });
                }
              }}
              style={styles.botao}
            >
              <Text style={styles.botaoTexto}>Editar</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => excluirRelatorio(index)}
              style={[styles.botao, { backgroundColor: "#cf312bff" }]}
            >
              <Text style={styles.botaoTexto}>Excluir</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => compartilharPDF(item.caminho)}
              style={styles.botao}
            >
              <Text style={styles.botaoTexto}>Compartilhar PDF</Text>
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
