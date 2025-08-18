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
import { TextInputMask } from "react-native-masked-text";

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
  const [equipamento, setEquipamento] = useState("");
  const [fabricante, setFabricante] = useState("");
  const [modelo, setModelo] = useState("");
  const [ano, setAno] = useState("");
  const [frota, setFrota] = useState("");
  const [horimetro, setHorimetro] = useState("");
  const [circuito1, setCircuito1] = useState("");
  const [p1TraseiroEsquerdo, setP1TraseiroEsquerdo] = useState("");
  const [p1CargaNeutro, setP1CargaNeutro] = useState("");
  const [p1Preditiva, setP1Preditiva] = useState("");
  const [p1Eficiencia, setP1Eficiencia] = useState("");
  const [circuito2, setCircuito2] = useState("");
  const [p2TraseiroDireito, setP2TraseiroDireito] = useState("");
  const [p2CargaNeutro, setP2CargaNeutro] = useState("");
  const [eficiencia1, setEficiencia1] = useState("");
  const [eficiencia2, setEficiencia2] = useState("");
  const [p2Eficiencia, setP2Eficiencia] = useState("");
  const [eficienciaPreditiva, setEficienciaPreditiva] = useState("");
  const [observacoes, setObservacoes] = useState("");
  const [conclusoes, setConclusoes] = useState("");
  const [mecanico, setMecanico] = useState("");
  const [responsavelTecnico, setResponsavelTecnico] = useState("");
  const [LINHA_A, setLinhaA] = useState("");
  const [LINHA_B, setLinhaB] = useState("");
  const [carga, setCarga] = useState("");
  const [neutro, setNeutro] = useState("");
  const [LINHA_AB, setLinhaAB] = useState("");
  const [LINHA_BC, setLinhaBC] = useState("");
  const [carga2, setCarga2] = useState("");
  const [neutro2, setNeutro2] = useState("");
  const [cargaNominal, setCargaNominal] = useState("");
  const [cargaEstanquiedade, setCargaEstanquiedade] = useState("");
  const [tipoDocumento, setTipoDocumento] = useState("cpf"); // ou "cnpj"
  const [documento, setDocumento] = useState("");
  const [cnpjCpf, setCnpjCpf] = useState("");


  const valor1 = parseFloat(cargaNominal) || 0;
  const valor2 = parseFloat(cargaEstanquiedade) || 0;
  const porcentagemCarga = Math.round((valor1 + valor2) / 2);

  const gerarPDF = async () => {
    const logoUrl = "https://i.imgur.com/wdmqdBr.png";

    const htmlContent = `
    <html>
      <head>
        <style>
          @page {
            size: A4;
            margin: 30px;
          }

           body {
            font-family: Arial,sans-serif;
            font-size: 10px;
            margin: 0;
            padding: 0;
            color: #000;
          }

          header {
            text-align: center;
            border-bottom: 1px solid #000;
            margin-bottom: 10px;
            padding-bottom:5px;
          }

          header h1 {
            margin: 4px 0;
            font-size: 12px;
            text-transform:uppercase;
          }

          header p {
            margin: 2px 0;
          }

          .data {
            margin-top: 5px;
            font-weight: bold;
          }
          .os1 {
            margin-top: 5px;
            font-weight: bold;
          }
          .os2 {
            margin-top: 5px;
            font-weight: bold;

          }
          
          .Tecnico{
          text-align:center;
          margin:0;
          border:none;
          }
           
        .cliente {
          background-color: #f4f6f8;
          border-left: 5px solid #4a90e2;
          padding: 15px 20px;
          margin-bottom: 20px;
          border-radius: 8px;
          font-family: 'Segoe UI', sans-serif;
          box-shadow: 0 2px 5px rgba(0,0,0,0.1);
          }
 
          .cliente p {
            margin: 8px 0;
            font-size: 16px;
            color: #333;
          }

          .cliente strong {
            color: #1a1a1a;
          }


        

          h2 {
            margin: 10px 0 5px;
            font-size: 18px;
            color: #191970;
           
          }

          table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 10px;
          }

          th, td {
            border: 1px solid #ccc;
            padding: 3px;
            text-align: left;
          }

          th {
            background-color: #f0f0f0;
          }
        </style>

      </head>
      <body>
       <header style="display: flex; align-items: center; justify-content: space-between;">
       <img src="${logoUrl}" alt="Logo da empresa" style="height: 80px; margin-right: 20px;" />
       <div style="text-align: left; flex: 1;">
       <h1 style="margin: 0; font-size: 12px; text-transform: uppercase;">RELATÓRIO TÉCNICO DE TESTE EM BANCADA DIGITAL</h1>
       <p style="margin: 2px 0;">End: Rua dos Limoeiros, 3725 - Bairro: Jardim Colibri - Dourados-MS</p>
       <p style="margin: 2px 0;">CNPJ: 35.303.688/0001-63 | Tel: (67) 3421-4800 | Email: hidraulicaecomguinther@gmail.com</p>
       <p style="margin: 2px 0;"><strong>Data:</strong> ${data} | <strong>O.S B:</strong> ${osB} | <strong>O.S M:</strong> ${osM}</p>
       </div>
       </header>

       <h2>👤 Cliente</h2>
        <div class="cliente">
          <p><strong>Nome:</strong> ${cliente}</p>
          <p><strong>CNPJ/CPF:</strong> ${cnpjCpf}</p>
          <p><strong>Endereço:</strong> ${endereco}</p>
          <p><strong>Telefone:</strong> ${telefone}</p>
          <p><strong>E-mail:</strong> ${email}</p>
        </div>


     

        

        <h2>🛠️Dados do Equipamento</h2>
        <table>
          <tr>
            <th>Equipamento:</th>
            <th>Fabricante:</th>
            <th>Modelo:</th>
            <th>Ano:</th>
            <th>Frota:</th>
            <th>Horímetro:</th>
          </tr>
          <tr>
            <td>${equipamento}</td>
            <td>${fabricante}</td>
            <td>${modelo}</td>
            <td>${ano}</td>
            <td>${frota}</td>
            <td>${horimetro}</td>
          </tr>
        </table>

        <h2>🔧Aferições e Regulagens</h2>
        <table>
          <tr>
            <th>Circuito</th>
            <th>Peça</th>
            <th>Linha (A)</th>
            <th>Linha (B)</th>
            <th>Neutro</th>
            <th>Carga</th>
          </tr>
          <tr>
            <td>P1</td>
            <td>${circuito1}</td>
            <td>${LINHA_A}</td>
            <td>${LINHA_B}</td>
            <td>${neutro}</td>
            <td>${carga}</td>
          </tr>
          <tr>
            <td>P2</td>
            <td>${circuito2}</td>
            <td>${LINHA_AB}</td>
            <td>${LINHA_BC}</td>
            <td>${neutro2}</td>
            <td>${carga2}</td>
          </tr>
        </table> 

       <h2>🧮 Cálculos de Carga</h2>

       <table>
        <tr>
          <th>Carga Nominal:</th>
          <th>Carga Estanquiedade:</th>
          <th>Eficiência Média:</th>
        </tr>

       <tr>
       <td>${cargaNominal}Psi</td>
       <td>${cargaEstanquiedade}Psi</td>
       <td>${porcentagemCarga}%</td>
       </tr>
       </table>

      <h2>🧠 Parâmetros e Diagnósticos</h2>
<table style="width: 100%; border-collapse: collapse;">
  <tr>
    <th colspan="2" style="text-align: left;">
      Eficiência Preditiva:
    </th>
  </tr>
  <tr>
    <td colspan="2" style="text-align: justify;font-family: 'Segoe UI', sans-serif;">
      90 a 100% Ótimo. <br>
      85 à 90% Princípio de desgaste e aumento de folgas internas, que ocasiona a aceleração dos processos de fuga. <br>
      80 à 85% Níveis médios de vazamentos internos, presença de folgas internas fora dos padrões de montagem, possível desgaste das placas e buchas do bloco de cilindros. <br>
      Abaixo de 80% Alto índice de fuga interna, aumento do fluxo de dreno de carcaça, possível elevação da temperatura do óleo hidráulico, alteração na viscosidade e capacidade de lubrificação, início de processos de cavitação das partes móveis do conjunto.
    </td>
  </tr>
  <tr>
    <th colspan="2" style="text-align:left;">Observações:</th>
  </tr>
  <tr>
  <td colspan="2">${observacoes}</td>

  <tr>
    <th colspan="2" style="text-align:"left;>Conclusões:
    </th>
  </tr>
  <tr>
  <td colspan="2"> ${conclusoes} </td>
  </tr>

</table>

      

   <table style="width: 100%; border-collapse: collapse; margin-top: 40px;">
         <tr>
         <td colspan="2" style="border:none;"><h2 class="Tecnico">👨‍🔧Responsável Técnico</h2></td>
         </tr>
    <tr>
    <!-- Mecânico -->
    <td style="width: 50%; text-align: center; padding-left: 80px; border:none;">
      <div style="display: inline-block; text-align: left;">
        <span style="
          font-family: 'Brush Script MT', cursive;
          font-size: 14px;
          display: block;
          margin-bottom: 4px;
        ">${mecanico}</span>
        <hr style="width: 200px; margin: 0;">
        <span style="font-size: 10px;">Mecânico Responsável</span>
      </div>
    </td>

    <!-- Responsável Técnico -->
    <td style="width: 50%; text-align: center; padding-right: 80px; border:none;">
      <div style="display: inline-block; text-align: right;">
        <span style="
          font-family: 'Brush Script MT', cursive;
          font-size: 14px;
          display: block;
          margin-bottom: 4px;
        ">${responsavelTecnico}</span>
        <hr style="width: 200px; margin: 0;">
        <span style="font-size: 10px;">Responsável Técnico</span>
      </div>
    </td>
  </tr>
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

  {/* Seletor de tipo */}
  <Text style={styles.label}>Tipo de Documento:</Text>
  <Picker
    selectedValue={tipoDocumento}
    onValueChange={(value) => setTipoDocumento(value)}
    style={styles.picker}
  >
    <Picker.Item label="CPF" value="cpf" />
    <Picker.Item label="CNPJ" value="cnpj" />
  </Picker>

  {/* Campo com máscara dinâmica */}
  <Text style={styles.label}>CNPJ/CPF:</Text>
  <TextInputMask
    type={tipoDocumento}
    value={cnpjCpf}
    onChangeText={setCnpjCpf}
    keyboardType="numeric"
    placeholder={
      tipoDocumento === "cpf"
        ? "Digite o CPF: exemplo 000.040.080-70"
        : "Digite o CNPJ: exemplo 11.872.0001/19"
    }
    style={styles.input}
  />

  {renderInput("Endereço", endereco, setEndereco)}

  <Text style={styles.label}>Telefone:</Text>
  <TextInputMask
    type={"cel-phone"}
    options={{ maskType: "BRL", withDDD: true, dddMask: "(99) " }}
    value={telefone}
    onChangeText={setTelefone}
    keyboardType="numeric"
    placeholder="Digite o telefone exemplo (67)xxxxx-xxxx"
    style={styles.input}
  />
      {renderInput("E-mail", email, setEmail)}

      <Text style={styles.section}>🛠️ Dados do Equipamento</Text>
      {renderInput("Equipamento", equipamento, setEquipamento)}
      {renderInput("Fabricante", fabricante, setFabricante)}
      {renderInput("Modelo", modelo, setModelo)}
      {renderInput("Ano", ano, setAno, false, "numeric")}
      {renderInput("Frota", frota, setFrota, false, "numeric")}
      {renderInput("Horímetro", horimetro, setHorimetro, false, "numeric")}

      <Text style={styles.section}>⚙️ Cargas</Text>
      {renderInput(
        "Carga Nominal",
        cargaNominal,
        setCargaNominal,
        false,
        "numeric"
      )}
      {renderInput(
        "Carga Estanquiedade",
        cargaEstanquiedade,
        setCargaEstanquiedade,
        false,
        "numeric"
      )}

      <Text style={styles.section}>🔧 Aferição das pressões</Text>
      {renderPicker("Circuito - P1", circuito1, setCircuito1, [
        "Bomba Transmissão Primária",
        "Motor Dianteiro:Esquerdo",
        "Motor Dianteiro:Direito",
        "Motor Traseiro:Esquerdo",
        "Motor Traseiro:Direito",
      ])}

      {renderInput("Linha (A)", LINHA_A, setLinhaA, false, "numeric")}
      {renderInput("Linha (B)", LINHA_B, setLinhaB, false, "numeric")}
      {renderInput("Carga", carga, setCarga)}
      {renderPicker("Neutro", neutro, setNeutro, ["Sim", "Não"])}
     

      {renderPicker("Circuito -P2", circuito2, setCircuito2, [
        "Bomba Transmissão Primária",
        "Motor Dianteiro:Esquerdo",
        "Motor Dianteiro:Direito",
        "Motor Traseiro:Esquerdo",
        "Motor Traseiro:Direito",
      ])}

      {renderInput("Linha (A)", LINHA_AB, setLinhaAB, false, "numeric")}
      {renderInput("Linha (B)", LINHA_BC, setLinhaBC, false, "numeric")}
      {renderInput("Carga", carga2, setCarga2)}
      {renderPicker("Neutro", neutro2, setNeutro2, ["Sim", "Não"])}
    

      <Text style={styles.section}>🧠 Diagnóstico</Text>
    
      {renderInput("Observações", observacoes, setObservacoes, true)}
      {renderInput("Conclusões", conclusoes, setConclusoes, true)}

      <Text style={styles.section}>👨‍🔧 Responsável Técnico</Text>
      {renderInput("Mecânico Responsável", mecanico, setMecanico)}
      {renderInput(
        "Responsável Técnico",
        responsavelTecnico,
        setResponsavelTecnico
      )}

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
    borderWidth: 2,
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
    borderWidth: 2,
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
