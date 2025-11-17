import React, { useEffect, useState } from "react";
import {
  Platform,
  KeyboardAvoidingView,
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
import { MaskedTextInput } from "react-native-mask-text";
import { Image } from "react-native";
import { Ionicons } from "react-native-vector-icons";
import { salvarRelatorio as salvarRelatorioFirebase } from "../src/services/salvarRelatorio";
import { Platform } from "react-native";
import {
  getStorage,
  ref,
  uploadString,
  uploadBytes,
  getDownloadURL,
} from "firebase/storage";
import { readAsStringAsync, EncodingType } from "expo-file-system/legacy";
import * as MediaLibrary from "expo-media-library";
import { Alert } from "react-native";
import { useRoute } from "@react-navigation/native";
import * as FileSystem from "expo-file-system/legacy";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { enviarPDFparaFirebase } from "../src/services/enviarPDFparaFirebase";
import * as Linking from "react-native";
import { getFirestore, collection, addDoc } from "firebase/firestore";

const storage = getStorage();
const firestore = getFirestore();
const isWeb = Platform.OS === 'web';

const GerarRelatorio = () => {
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

  const compartilharOuAbrirPDF = async () => {
    const url = await enviarPDFparaFirebase(
      uriDoPDF,
      nomeDoArquivo,
      dadosRelatorio
    ); // uri gerado pelo Print
    if (url) {
      console.log("URL do PDF:", url);
      Linking.openURL(url); // Abre no navegador
      // Ou use expo-sharing para compartilhar
    } else {
      alert("Não foi possível acessar o PDF.");
    }
  };

  const compartilharPDF = async () => {
    const url = await enviarPDFparaFirebase(uriDoPDF, nomeDoArquivo);
    if (url) {
      await Sharing.shareAsync(url);
    } else {
      alert("Não foi possível compartilhar o PDF.");
    }
  };

  const route = useRoute();

  // Estados
  const [data, setData] = useState("");
  const [osB, setOsB] = useState("");
  const [osM, setOsM] = useState("");
  const [cliente, setCliente] = useState("");
  const [endereco, setEndereco] = useState("");
  const [telefone, setTelefone] = useState("");
  const [email, setEmail] = useState("");
  const [equipamento, setEquipamento] = useState("");
  const [fabricante, setFabricante] = useState("");
  const [modelo, setModelo] = useState("");
  const [ano, setAno] = useState("");
  const [frota, setFrota] = useState("");
  const [horimetro, setHorimetro] = useState("");
  const [p1CargaNeutro, setP1CargaNeutro] = useState("");
  const [p1Preditiva, setP1Preditiva] = useState("");
  const [p1Eficiencia, setP1Eficiencia] = useState("");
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
  const [cargaNominal2, setCargaNominal2] = useState("");
  const [cargaEstanquiedade, setCargaEstanquiedade] = useState("");
  const [cargaEstanquiedade2, setCargaEstanquiedade2] = useState("");
  const [cargaNominalM, setCargaNominalM] = useState("");
  const [cargaEstanquiedadeM, setCargaEstanquiedadeM] = useState("");
  const [cargaNm1800, setCargaNm1800] = useState("");
  const [cargaEstM1800, setCargaEst1800] = useState("");
  const [tipoDocumento, setTipoDocumento] = useState("cpf");
  const [documento, setDocumento] = useState("");
  const [cnpjCpf, setCnpjCpf] = useState("");

  useEffect(() => {
    if (route.params?.dados) {
      const d = route.params.dados;
      setCliente(d.cliente);
      setData(d.data);
      setOsB(d.osB);
      setOsM(d.osM);
      setEquipamento(d.equipamento);
      setEndereco(d.endereco);
      setTelefone(d.telefone);
      setEmail(d.email);
      setFabricante(d.fabricante);
      setModelo(d.modelo);
      setAno(d.ano);
      setFrota(d.frota);
      setHorimetro(d.horimetro);
      setP1CargaNeutro(d.p1CargaNeutro);
      setP1Preditiva(d.p1Preditiva);
      setP1Eficiencia(d.p1Eficiencia);
      setP2CargaNeutro(d.p2CargaNeutro);
      setEficiencia1(d.eficiencia1);
      setEficiencia2(d.eficiencia2);
      setP2Eficiencia(d.p2Eficiencia);
      setEficienciaPreditiva(d.eficienciaPreditiva);
      setObservacoes(d.observacoes);
      setConclusoes(d.conclusoes);
      setMecanico(d.mecanico);
      setResponsavelTecnico(d.responsavelTecnico);
      setLinhaA(d.LINHA_A);
      setLinhaB(d.LINHA_B);
      setCarga(d.carga);
      setNeutro(d.neutro);
      setLinhaAB(d.LINHA_AB);
      setLinhaBC(d.LINHA_BC);
      setCarga2(d.carga2);
      setNeutro2(d.neutro2);
      setCargaNominal(d.cargaNominal);
      setCargaNominal2(d.cargaNominal2);
      setCargaEstanquiedade(d.cargaEstanquiedade);
      setCargaEstanquiedade2(d.cargaEstanquiedade2);
      setCargaNominalM(d.cargaNominalM);
      setCargaEstanquiedadeM(d.cargaEstanquiedadeM);
      setCargaNm1800(d.cargaNm1800);
      setCargaEst1800(d.cargaEstM1800);
      setTipoDocumento(d.tipoDocumento);
      setDocumento(d.documento);
      setCnpjCpf(d.cnpjCpf);
    }
  }, []);

  const calcularPorcentagem = (nominal, estanquiedade) => {
    const n = parseFloat(nominal) || 0;
    const e = parseFloat(estanquiedade) || 0;
    return n > 0 ? Math.round((e / n) * 100) : 0;
  };

  const porcentagemCarga1 = calcularPorcentagem(
    cargaNominal,
    cargaEstanquiedade
  );
  const porcentagemCarga2 = calcularPorcentagem(
    cargaNominal2,
    cargaEstanquiedade2
  );
  const porcentagemCarga3 = calcularPorcentagem(
    cargaNominalM,
    cargaEstanquiedadeM
  );
  const porcentagemCarga4 = calcularPorcentagem(cargaNm1800, cargaEstM1800);

  const gerarPDF = async () => {
    console.log("Botão foi clicado");

    try {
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
            font-size: 9px;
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
            font-size: 12px;
            color: #333;
          }

          .cliente strong {
            color: #1a1a1a;
          }


        

          h2 {
            margin: 6px 0 4px;
            font-size: 11px;
            color: #191970;
           
          }

          table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 6px;
          }

          th, td {
            border: 1px solid #ccc;
            padding: 2px;
            text-align: left;
            font-size:9px;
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


       <h2>📠 Cálculos de Carga Bomba</h2>
       <table>
          <tr>
            <th>Linha (A)</th>
            <th>Linha (B)</th>
            <th>Neutro</th>
          </tr>
          <tr>
            <td>${LINHA_A}</td>
            <td>${LINHA_B}</td>
            <td>${neutro}</td>
          </tr>
        
        </table> 

       <table>
        <tr>
          <th>Carga Nominal 1000 RPM:</th>
          <th>Carga Estanquiedade 1000 RPM:</th>
          <th>Eficiência Média:</th>
          <th>Carga Nominal 1800 RPM:</th>
          <th>Carga Estanquiedade 1800 RPM:</th>
          <th>Eficiência Média:</th>
        </tr>

       <tr>
       <td>${cargaNominal}Psi</td>
       <td>${cargaEstanquiedade}Psi</td>
        <td>${porcentagemCarga1}%</td>
       <td>${cargaNominal2}Psi</td>
        <td>${cargaEstanquiedade2}Psi</td>
       <td>${porcentagemCarga2}%</td>
       </tr>
       </table>

       <h2>📠 Cálculos de Carga Motor</h2>
         <table>
          <tr>
            <th>Linha (A)</th>
            <th>Linha (B)</th>
          </tr>
          <tr>
            <td>${LINHA_AB}</td>
            <td>${LINHA_BC}</td>
          </tr>
        
        </table> 
        <table>
        <tr>
          <th>Carga Nominal 1000 RPM:</th>
          <th>Carga Estanquiedade 1000 RPM:</th>
          <th>Eficiência Média:</th>
          <th>Carga Nominal 1800 RPM:</th>
          <th>Carga Estanquiedade 1800 RPM:</th>
          <th>Eficiência Média:</th>
        </tr>

       <tr>
       <td>${cargaNominalM}Psi</td>
       <td>${cargaEstanquiedadeM}Psi</td>
       <td>${porcentagemCarga3}%</td>
       <td>${cargaNm1800}Psi</td>
        <td>${cargaEstM1800}Psi</td>
       <td>${porcentagemCarga4}%</td>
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
  `; // Gera o PDF
      const { uri } = await Print.printToFileAsync({ html: htmlContent });

      // Gerar nome do arquivo
      const nomeArquivo = `${cliente}-${data}.pdf`.replace(/\s+/g, "_");

      // Definir destino
      const destino = `${FileSystem.documentDirectory}${nomeArquivo}`;

      // Copiar PDF para pasta local
      await FileSystem.copyAsync({ from: uri, to: destino });

      const dadosRelatorio = {
        data,
        osB,
        osM,
        cliente,
        endereco,
        telefone,
        email,
        equipamento,
        fabricante,
        modelo,
        ano,
        frota,
        horimetro,
        p1CargaNeutro,
        p1Preditiva,
        p1Eficiencia,
        p2CargaNeutro,
        eficiencia1,
        eficiencia2,
        p2Eficiencia,
        eficienciaPreditiva,
        observacoes,
        conclusoes,
        mecanico,
        responsavelTecnico,
        LINHA_A,
        LINHA_B,
        carga,
        neutro,
        LINHA_AB,
        LINHA_BC,
        carga2,
        neutro2,
        cargaNominal,
        cargaNominal2,
        cargaEstanquiedade,
        cargaEstanquiedade2,
        cargaNominalM,
        cargaEstanquiedadeM,
        cargaNm1800,
        cargaEstM1800,
        tipoDocumento,
        documento,
        cnpjCpf,
        porcentagemCarga1,
        porcentagemCarga2,
        porcentagemCarga3,
        porcentagemCarga4,
      };

      // Envia o PDF e salva no Firestore
      const urlPDF = await enviarPDFparaFirebase(
        destino,
        nomeArquivo,
        dadosRelatorio
      );
      console.log("URI do PDF:", uri);

      //Adiciona a URL ao objeto
      dadosRelatorio.urlPDF = urlPDF;

      // Monta o relatório completo
      const novoRelatorio = {
        caminho: destino,
        tipo: "colhedeira",
        dados: dadosRelatorio,
      };

      const listaAtual =
        JSON.parse(await AsyncStorage.getItem("relatorios")) || [];
      listaAtual.push(novoRelatorio);
      await AsyncStorage.setItem("relatorios", JSON.stringify(listaAtual));

      //Salva no Firebase
      await salvarRelatorioFirebase("colhedeira", novoRelatorio.dados);

      // Compartilha o PDF
      await Sharing.shareAsync(uri);
      console.log("PDF compartilhado com sucesso!");
    } catch (error) {
      console.error("Erro ao gerar ou compartilhar PDF:", error);
    }
  };

  const validarCPF = (cpf) => {
    const numeros = cpf.replace(/\D/g, "");
    if (numeros.length !== 11 || /^(\d)\1+$/.test(numeros)) return false;

    let soma = 0;
    for (let i = 0; i < 9; i++) soma += parseInt(numeros.charAt(i)) * (10 - i);
    let resto = (soma * 10) % 11;
    if (resto === 10 || resto === 11) resto = 0;
    if (resto !== parseInt(numeros.charAt(9))) return false;

    soma = 0;
    for (let i = 0; i < 10; i++) soma += parseInt(numeros.charAt(i)) * (11 - i);
    resto = (soma * 10) % 11;
    if (resto === 10 || resto === 11) resto = 0;
    return resto === parseInt(numeros.charAt(10));
  };

  const validarCNPJ = (cnpj) => {
    const numeros = cnpj.replace(/\D/g, "");
    if (numeros.length !== 14 || /^(\d)\1+$/.test(numeros)) return false;

    let tamanho = numeros.length - 2;
    let numerosBase = numeros.substring(0, tamanho);
    const digitos = numeros.substring(tamanho);
    let soma = 0;
    let pos = tamanho - 7;

    for (let i = tamanho; i >= 1; i--) {
      soma += parseInt(numerosBase.charAt(tamanho - i)) * pos--;
      if (pos < 2) pos = 9;
    }

    let resultado = soma % 11 < 2 ? 0 : 11 - (soma % 11);
    if (resultado !== parseInt(digitos.charAt(0))) return false;

    tamanho += 1;
    numerosBase = numeros.substring(0, tamanho);
    soma = 0;
    pos = tamanho - 7;

    for (let i = tamanho; i >= 1; i--) {
      soma += parseInt(numerosBase.charAt(tamanho - i)) * pos--;
      if (pos < 2) pos = 9;
    }

    resultado = soma % 11 < 2 ? 0 : 11 - (soma % 11);
    return resultado === parseInt(digitos.charAt(1));
  };

  const validarTelefone = (telefone) => {
    const numeros = telefone.replace(/\D/g, "");
    return numeros.length === 11;
  };

  const formatarDataInput = (texto) => {
    const numeros = texto.replace(/\D/g, "");
    const dia = numeros.slice(0, 2);
    const mes = numeros.slice(2, 4);
    const ano = numeros.slice(4, 8);

    let dataFormatada = dia;
    if (mes) dataFormatada += "/" + mes;
    if (ano) dataFormatada += "/" + ano;

    return dataFormatada;
  };

  const formatarCPF = (texto) => {
    const numeros = texto.replace(/\D/g, "").slice(0, 11);
    return numeros
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d{1,2})$/, "$1-$2");
  };

  const formatarCNPJ = (texto) => {
    const numeros = texto.replace(/\D/g, "").slice(0, 14);
    return numeros
      .replace(/^(\d{2})(\d)/, "$1.$2")
      .replace(/^(\d{2})\.(\d{3})(\d)/, "$1.$2.$3")
      .replace(/\.(\d{3})(\d)/, ".$1/$2")
      .replace(/(\d{4})(\d)/, "$1-$2");
  };

  const formatarTelefone = (texto) => {
    const numeros = texto.replace(/\D/g, "").slice(0, 11);
    return numeros
      .replace(/^(\d{2})(\d)/, "($1) $2")
      .replace(/(\d{5})(\d)/, "$1-$2")
      .replace(/(\d{2})$/, "$1");
  };

  const renderInput = (
    label,
    value,
    setValue,
    multiline = false,
    keyboardType = "default",
    maskType = null,
    maskOptions = {},
    mask = null
  ) => {
    const isMasked = maskType === "custom" && maskOptions?.mask;

    return (
      <>
        <Text style={styles.label}>{label}</Text>
        {isMasked ? (
          <MaskedTextInput
            type="custom"
            options={maskOptions}
            value={value}
            onChangeText={setValue}
            placeholder={`Digite ${label.toLowerCase()}`}
            keyboardType={keyboardType}
            style={[styles.input, multiline && styles.textArea]}
          />
        ) : (
          <TextInput
            style={[styles.input, multiline && styles.textArea]}
            value={value}
            onChangeText={(text) => setValue(mask ? mask(text) : text)}
            placeholder={`Digite ${label.toLowerCase()}`}
            keyboardType={keyboardType}
            multiline={multiline}
          />
        )}
      </>
    );
  };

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
  const maskOptions =
    tipoDocumento === "cpf"
      ? { mask: "999.999.999-99" }
      : { mask: "99.999.999/9999-99" };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={Platform.OS === "ios" ? 100 : 0}
    >
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.section}>📅 Informações Gerais</Text>
        {renderInput(
          "Data",
          data,
          setData,
          false,
          "numeric",
          null,
          {},
          formatarDataInput
        )}
        {renderInput("O.S. B", osB, setOsB, false, "numeric")}
        {renderInput("O.S. M", osM, setOsM, false, "numeric")}

        <Text style={styles.section}>👤 Dados do Cliente</Text>

        {renderInput("Nome", cliente, setCliente)}
        {renderInput("Endereço", endereco, setEndereco)}
        {renderInput(
          "Telefone",
          telefone,
          setTelefone,
          false,
          "numeric",
          null,
          {},
          formatarTelefone
        )}
        {!validarTelefone(telefone) && telefone.length > 0 && (
          <Text style={{ color: "red", marginBottom: 10 }}>
            Telefone inválido
          </Text>
        )}

        <Text style={styles.label}>Tipo de Documento:</Text>
        <View style={styles.pickerContainer}>
          <Picker
            selectedValue={tipoDocumento}
            onValueChange={(value) => setTipoDocumento(value)}
            style={styles.picker}
          >
            <Picker.Item label="CPF" value="cpf" />
            <Picker.Item label="CNPJ" value="cnpj" />
          </Picker>
          <Ionicons
            name="chevron-down"
            size={20}
            color="#666"
            style={styles.icon}
          />
        </View>

        {renderInput(
          "CPF/CNPJ",
          cnpjCpf,
          setCnpjCpf,
          false,
          "numeric",
          null,
          {},
          tipoDocumento === "cpf" ? formatarCPF : formatarCNPJ
        )}
        {tipoDocumento === "cpf" &&
          !validarCPF(cnpjCpf) &&
          cnpjCpf.length > 0 && (
            <Text style={{ color: "red", marginBottom: 10 }}>CPF inválido</Text>
          )}
        {tipoDocumento === "cnpj" &&
          !validarCNPJ(cnpjCpf) &&
          cnpjCpf.length > 0 && (
            <Text style={{ color: "red", marginBottom: 10 }}>
              CNPJ inválido
            </Text>
          )}

        {renderInput("E-mail", email, setEmail)}

        <Text style={styles.section}>🛠️ Dados do Equipamento</Text>
        {renderInput("Equipamento", equipamento, setEquipamento)}
        {renderInput("Fabricante", fabricante, setFabricante)}
        {renderInput("Modelo", modelo, setModelo)}
        {renderInput("Ano", ano, setAno, false, "numeric")}
        {renderInput("Frota", frota, setFrota, false, "numeric")}
        {renderInput("Horímetro", horimetro, setHorimetro, false, "numeric")}

        <View style={styles.sectionRow}>
          <Image
            source={require("../assets/emojis.com bomba-hidráulica.png")}
            style={styles.emoji}
          />
          <Text style={styles.section}>Bomba</Text>
        </View>

        {renderInput("Linha (A)", LINHA_A, setLinhaA, false, "numeric")}
        {renderInput("Linha (B)", LINHA_B, setLinhaB, false, "numeric")}
        {renderPicker("Neutro", neutro, setNeutro, ["Ok", "Não"])}

        {renderInput(
          "Carga Nominal 1000 RPM",
          cargaNominal,
          setCargaNominal,
          false,
          "numeric"
        )}

        {renderInput(
          "Carga Estanquiedade 1000 RPM",
          cargaEstanquiedade,
          setCargaEstanquiedade,
          false,
          "numeric"
        )}

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Eficiência Média a 1000 RPM</Text>
          <TextInput
            style={styles.input}
            value={`${porcentagemCarga1}%`}
            editable={false}
          />
        </View>

        {renderInput(
          "Carga Nominal 1800 RPM",
          cargaNominal2,
          setCargaNominal2,
          false,
          "numeric"
        )}

        {renderInput(
          "Carga Estanquiedade 1800 RPM",
          cargaEstanquiedade2,
          setCargaEstanquiedade2,
          false,
          "numeric"
        )}

         <View style={styles.inputGroup}>
          <Text style={styles.label}>Eficiência Média a 1800 RPM</Text>
          <TextInput
            style={styles.input}
            value={`${porcentagemCarga2}%`}
            editable={false}
          />
        </View>

        <View style={styles.sectionRow}>
          <Image
            source={require("../assets/Hydraulic Motor.jpg")}
            style={styles.emoji}
          />
          <Text style={styles.section}>Motor</Text>
        </View>

        {renderInput("Linha (A)", LINHA_AB, setLinhaAB, false, "numeric")}
        {renderInput("Linha (B)", LINHA_BC, setLinhaBC, false, "numeric")}

        {renderInput(
          "Carga Nominal 1000 RPM",
          cargaNominalM,
          setCargaNominalM,
          false,
          "numeric"
        )}


        {renderInput(
          "Carga Estanquiedade 1000 RPM",
          cargaEstanquiedadeM,
          setCargaEstanquiedadeM,
          false,
          "numeric"
        )}

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Eficiência Média a 1000 RPM</Text>
          <TextInput
            style={styles.input}
            value={`${porcentagemCarga3}%`}
            editable={false}
          />
        </View>

        
        {renderInput(
          "Carga Nominal 1800 RPM",
          cargaNm1800,
          setCargaNm1800,
          false,
          "numeric"
        )}

        {renderInput(
          "Carga Estanquiedade 1800 RPM",
          cargaEstM1800,
          setCargaEst1800,
          false,
          "numeric"
        )}

        
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Eficiência Média a 1800 RPM</Text>
          <TextInput
            style={styles.input}
            value={`${porcentagemCarga4}%`}
            editable={false}
          />
        </View>

        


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
    </KeyboardAvoidingView>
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

  icon: {
    position: "absolute",
    right: 12,
    top: "50%",
    transform: [{ translateY: -10 }],
  },

  label: {
    fontSize: 14,
    marginBottom: 4,
    color: "#333",
    fontWeight:"bold"
  },
  input: {
    borderWidth: 2,
    borderColor: "#6c79e9ff",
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
    borderColor: "#d17e7eff",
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
  sectionRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  
  emoji: {
    width: 24,
    height: 24,
    marginRight: 8,
  },
});

export default GerarRelatorio;
