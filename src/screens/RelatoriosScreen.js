import React, { useEffect, useState } from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";



const RelatoriosScreen = () => {
  const [relatorios, setRelatorios] = useState([]);

  useEffect(() => {
    const buscarRelatorios = async () => {
      const querySnapshot = await getDocs(collection(db, "relatorios"));
      const lista = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setRelatorios(lista);
    };

    buscarRelatorios();
  }, []);

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Text style={styles.titulo}>{item.tipo.toUpperCase()}</Text>
      <Text>Cliente: {item.cliente}</Text>
      <Text>Equipamento: {item.equipamento}</Text>
      <Text>Data: {item.data}</Text>
      <Text>Responsável: {item.mecanico}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>📄 Relatórios Salvos</Text>
      <FlatList
        data={relatorios}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  header: { fontSize: 20, fontWeight: "bold", marginBottom: 10 },
  card: {
    backgroundColor: "#f4f4f4",
    padding: 15,
    marginBottom: 10,
    borderRadius: 8
  },
  titulo: { fontWeight: "bold", marginBottom: 5 }
});

export default RelatoriosScreen;
