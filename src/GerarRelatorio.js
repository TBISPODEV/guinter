import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import * as Print from "expo-print";
import * as Sharing from "expo-sharing";
import { Picker } from "@react-native-picker/picker";

const GerarRelatorioScreen = () => {
  const formatarData = (text) => {
    const cleaned = text.replace(/\D/g, "");
    let formatted = cleaned;
    if (cleaned.length > 2) {
      formatted = cleaned.slice(0, 2) + "/" + cleaned.slice(2);
    }
    if (cleaned.length > 4) {
      formatted = formatted.slice(0, 5) + "/" + cleaned.slice(4, 8);
    }
    return formatted;
  };

  // Estados
  const [data, setData] = useState("");
  const [osB, setOsB] = useState("");
  const [osM, setOsM] = useState("");
  const [cliente, setCliente] = useState("");
  const [cnpj, setCnpj] = useState("");
  const [endereco, setEndereco] = useState("");
  const [telefone, setTelefone] = useState("");
  const [email, setEmail] = useState("");
  const [fabricante, setFabricante] = useState("");
  const [modelo, setModelo] = useState("");
  const [ano, setAno] = useState("");
  const [frota, setFrota] = useState("");
  const [horimetro, setHorimetro] = useState("");
  const [p1DianteiroDireito, setP1DianteiroDireito] = useState("");
  const [p1TraseiroEsquerdo, setP1TraseiroEsquerdo] = useState("");
  const [p1CargaNeutro, setP1CargaNeutro] = useState("");
  const [p1Preditiva, setP1Preditiva] = useState("");
  const [p1Eficiencia, setP1Eficiencia] = useState("");
  const [p2DianteiroEsquerdo, setP2DianteiroEsquerdo] = useState("");
  const [p2TraseiroDireito, setP2TraseiroDireito] = useState("");
  const [p2CargaNeutro, setP2CargaNeutro] = useState("");
  const [p2Preditiva, setP2Preditiva] = useState("");
  const [p2Eficiencia, setP2Eficiencia] = useState("");
  const [eficienciaPreditiva, setEficienciaPreditiva] = useState("");
  const [observacoes, setObservacoes] = useState("");
  const [conclusoes, setConclusoes] = useState("");
  const [mecanico, setMecanico] = useState("");
  const [responsavelTecnico, setResponsavelTecnico] = useState("");
  const [LINHA_A, setLinhaA] =useState("");
  const [LINHA_B, setLinhaB] =useState("");
  const [carga, setCarga]=useState("");
  const [neutro, setNeutro]=useState("");

  const gerarPDF = async () => {
    const logoUrl = "../assets/logo.png";

    const htmlContent = `
      <html>
        <head>
          <style>
            @page {
              margin: 120px 40px 60px 40px;
            }
            body {
              font-family: Arial, sans-serif;
              font-size: 12px;
              margin: 0;
              padding: 0;
            }
            header {
              position: fixed;
              top: -100px;
              left: 0;
              right: 0;
              height: 100px;
              text-align: center;
              border-bottom: 1px solid #000;
              padding-bottom: 5px;
            }
            header img {
              height: 60px;
              margin-bottom: 5px;
            }
            header h1 {
              margin: 0;
              font-size: 16px;
            }
            header p {
              margin: 2px 0;
              font-size: 12px;
            }
            h2 {
              margin-top: 30px;
              font-size: 14px;
              color: #191970;
            }
            table {
              width: 100%;
              border-collapse: collapse;
              margin-bottom: 20px;
            }
            th, td {
              border: 1px solid #ccc;
              padding: 6px;
              text-align: left;
            }
            th {
              background-color: #f0f0f0;
            }
          </style>
        </head>
        <body>
          <header>
            <img src="${logoUrl}" alt="Logo da Empresa" />
            <h1>EMPRESA DE MANUTENÇÃO TÉCNICA</h1>
            <p>Rua Exemplo, 123 - Bairro Industrial - Cidade/UF</p>
            <p>CNPJ: 00.000.000/0001-00 | Tel: (00) 0000-0000 | Email: contato@empresa.com</p>
          </header>

          <h2>Informações Gerais</h2>
          <table>
            <tr><th>Data</th><td>${data}</td></tr>
            <tr><th>O.S. B</th><td>${osB}</td></tr>
            <tr><th>O.S. M</th><td>${osM}</td></tr>
          </table>

          <h2>Dados do Cliente</h2>
          <table>
            <tr><th>Nome</th><td>${cliente}</td></tr>
            <tr><th>CNPJ/CPF</th><td>${cnpj}</td></tr>
            <tr><th>Endereço</th><td>${endereco}</td></tr>
            <tr><th>Telefone</th><td>${telefone}</td></tr>
            <tr><th>E-mail</th><td>${email}</td></tr>
          </table>

          <h2>Dados do Equipamento</h2>
          <table>
            <tr><th>Fabricante</th><td>${fabricante}</td></tr>
            <tr><th>Modelo</th><td>${modelo}</td></tr>
            <tr><th>Ano</th><td>${ano}</td></tr>
            <tr><th>Frota</th><td>${frota}</td></tr>
            <tr><th>Horímetro</th><td>${horimetro}</td></tr>
          </table>

          <h2>Aferições e Regulagens</h2>
          <table>
            <tr>
              <th>Circuito</th>
              <th>Motor 1</th>
              <th>Motor 2</th>
              <th>Carga Neutro</th>
              <th>Preditiva</th>
              <th>Eficiência</th>
            </tr>
            <tr>
              <td>P1</td>
              <td>${p1DianteiroDireito}</td>
              <td>${p1TraseiroEsquerdo}</td>
              <td>${p1CargaNeutro}</td>
              <td>${p1Preditiva}</td>
              <td>${p1Eficiencia}%</td>
            </tr>
            <tr>
              <td>P2</td>
              <td>${p2DianteiroEsquerdo}</td>
              <td>${p2TraseiroDireito}</td>
              <td>${p2CargaNeutro}</td>
              <td>${p2Preditiva}</td>
              <td>${p2Eficiencia}%</td>
            </tr>
          </table>

          <h2>Diagnóstico</h2>
          <table>
            <tr><th>Eficiência Preditiva</th><td>${eficienciaPreditiva}</td></tr>
            <tr><th>Observações</th><td>${observacoes}</td></tr>
            <tr><th>Conclusões</th><td>${conclusoes}</td></tr>
          </table>

          <h2>Responsável Técnico</h2>
          <table>
            <tr><th>Mecânico Responsável</th><td>${mecanico}</td></tr>
            <tr><th>Responsável Técnico</th><td>${responsavelTecnico}</td></tr>
          </table>
        </body>
      </html>
    `;

    const { uri } = await Print.printToFileAsync({ html: htmlContent });
    await Sharing.shareAsync(uri);
  };

  const renderInput = (
    label,
    value,
    setValue,
    multiline = false,
    keyboardType = "default",
    mask = null
  ) => (
    <>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={[styles.input, multiline && styles.textArea]}
        value={value}
        onChangeText={(text) => setValue(mask ? mask(text) : text)}
        placeholder={`Digite ${label.toLowerCase()}`}
        multiline={multiline}
        keyboardType={keyboardType}
      />
    </>
  );

  const renderPicker = (label, value, setValue, options) => (
    <>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.pickerContainer}>
        <Picker
          selectedValue={value}
          onValueChange={(itemValue) => setValue(itemValue)}
          style={styles.picker}
        >
          <Picker.Item label="Selecione..." value="" />
          {options.map((opt, index) => (
            <Picker.Item key={index} label={opt} value={opt} />
          ))}
        </Picker>
      </View>
    </>
  );

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.section}>📅 Informações Gerais</Text>
      {renderInput("Data", data, setData, false, "numeric", formatarData)}
      {renderInput("O.S. B", osB, setOsB, false, "numeric")}
      {renderInput("O.S. M", osM, setOsM, false, "numeric")}

      <Text style={styles.section}>👤 Dados do Cliente</Text>
      {renderInput("Nome", cliente, setCliente)}
      {renderInput("CNPJ/CPF", cnpj, setCnpj, false, "numeric")}
      {renderInput("Endereço", endereco, setEndereco)}
      {renderInput("Telefone", telefone, setTelefone, false, "numeric")}
      {renderInput("E-mail", email, setEmail)}

      <Text style={styles.section}>🛠️ Dados do Equipamento</Text>
      {renderInput("Fabricante", fabricante, setFabricante)}
      {renderInput("Modelo", modelo, setModelo)}
      {renderInput("Ano", ano, setAno, false, "numeric")}
      {renderInput("Frota", frota, setFrota, false, "numeric")}
      {renderInput("Horímetro", horimetro, setHorimetro, false, "numeric")}

      <Text style={styles.section}>🔧 Aferições e Regulagens</Text>
      {renderPicker("Circuito - P1",p1DianteiroDireito, setP1DianteiroDireito,
        ["Bomba Transmissão Primária", "Motor Dianteiro:Esquerdo","Motor Dianteiro:Direito","Motor Traseiro:Esquerdo","Motor Traseiro:Direito"]
      )}
        
        {renderInput("Linha (A)", LINHA_A,setLinhaA,false, "numeric")}
        {renderInput("Linha (B)", LINHA_B,setLinhaB,false, "numeric")}
        {renderInput("Carga", carga, setCarga)}
        {renderPicker("Neutro", neutro, setNeutro,["Sim","Não"])}
        {renderInput("Preditiva", p2Preditiva, setP2Preditiva)}

      {renderPicker("Circuito -P2", p2DianteiroEsquerdo, setP2DianteiroEsquerdo,["Bomba Transmissão Primária", "Motor Dianteiro:Esquerdo","Motor Dianteiro:Direito","Motor Traseiro:Esquerdo","Motor Traseiro:Direito"])}

      
      {renderInput("Preditiva", p2Preditiva, setP2Preditiva)}
      {renderInput("P2 - Eficiência (%)", p2Eficiencia, setP2Eficiencia)}

      <Text style={styles.section}>🧠 Diagnóstico</Text>
      {renderInput("Eficiência Preditiva", eficienciaPreditiva, setEficienciaPreditiva)}
      {renderInput("Observações", observacoes, setObservacoes, true)}
      {renderInput("Conclusões", conclusoes, setConclusoes, true)}

      <Text style={styles.section}>👨‍🔧 Responsável Técnico</Text>
      {renderInput("Mecânico Responsável", mecanico, setMecanico)}
      {renderInput("Responsável Técnico", responsavelTecnico, setResponsavelTecnico)}

      <TouchableOpacity style={styles.button} onPress={gerarPDF}>
        <Text style={styles.buttonText}>📄 Gerar Relatório PDF</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: "#f8f8f8",
  },
  section: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 20,
    marginBottom: 10,
    color: "#191970",
  },
  label: {
    fontSize: 14,
    marginBottom: 4,
    color: "#333",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 6,
    padding: 10,
    marginBottom: 12,
    backgroundColor: "#fff",
  },
  textArea: {
    height: 80,
    textAlignVertical: "top",
  },
  pickerContainer: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 6,
    marginBottom: 12,
    backgroundColor: "#fff",
  },
  picker: {
    height: 50,
    width: "100%",
  },
  button: {
    backgroundColor: "#191970",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 30,
    marginBottom: 40,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});

export default GerarRelatorioScreen;
