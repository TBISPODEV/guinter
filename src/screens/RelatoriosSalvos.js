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
import * as FileSystem from 'expo-file-system/legacy';




export default function RelatoriosSalvos() {
  const [relatorios, setRelatorios] = useState([]);

  useEffect(() => {
    const buscarRelatorios = async () => {
      const lista = JSON.parse(await AsyncStorage.getItem("relatorios")) || [];
      setRelatorios(lista);
    };

    buscarRelatorios();
  }, []);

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
    setRelatorios(listaAtual);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>📄 Relatórios Salvos</Text>
      <FlatList
        data={relatorios}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item, index}) => (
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
    borderWidth:4,
    borderColor:"#82d2f1ff"
  
  },
  botaoTexto: {
    color: "#fff",
    fontWeight: "bold",
    fontSize:16
  },
});
