import React, { useEffect, useState } from "react";
import {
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
import { salvarRelatorio } from "../src/services/salvarRelatorio";
import { Platform } from "react-native";
import { readAsStringAsync, EncodingType } from "expo-file-system/legacy";
import * as MediaLibrary from "expo-media-library";
import { Alert } from "react-native";
import { useRoute } from "@react-navigation/native";
import * as FileSystem from "expo-file-system/legacy";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { enviarPDFparaFirebase } from "./services/enviarPDFparaFirebase";
import * as Linking from "react-native";

const RelatorioPulverizador = () => {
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
    const url = await enviarPDFparaFirebase(uriDoPDF, nomeDoArquivo); // uri gerado pelo Print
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

  //estados das bombas e motores

  const [bombaSelecionada, setBombaSelecionada] = useState("bomba01");
  const [motorSelecionado, setMotorSelecionado] = useState("motor01");

  // Bomba 01
  const [linhaA01, setLinhaA01] = useState("");
  const [linhaB01, setLinhaB01] = useState("");
  const [neutro01, setNeutro01] = useState("");
  const [cargaNominal01, setCargaNominal01] = useState("");
  const [cargaNominal1800_01, setCargaNominal1800_01] = useState("");
  const [cargaEstanquiedade01, setCargaEstanquiedade01] = useState("");
  const [cargaEstanquiedade1800_01, setCargaEstanquiedade1800_01] =
    useState("");

  // Bomba 02
  const [linhaA02, setLinhaA02] = useState("");
  const [linhaB02, setLinhaB02] = useState("");
  const [neutro02, setNeutro02] = useState("");
  const [cargaNominal02, setCargaNominal02] = useState("");
  const [cargaNominal1800_02, setCargaNominal1800_02] = useState("");
  const [cargaEstanquiedade02, setCargaEstanquiedade02] = useState("");
  const [cargaEstanquiedade1800_02, setCargaEstanquiedade1800_02] =
    useState("");

  // Motor 01
  const [motorLinhaA01, setMotorLinhaA01] = useState("");
  const [motorLinhaB01, setMotorLinhaB01] = useState("");
  const [motorCargaNominal01, setMotorCargaNominal01] = useState("");
  const [motorCargaNominal1800_01, setMotorCargaNominal1800_01] = useState("");
  const [motorCargaEstanquiedade01, setMotorCargaEstanquiedade01] =
    useState("");
  const [motorCargaEstanquiedade1800_01, setMotorCargaEstanquiedade1800_01] =
    useState("");

  //Motor 02
  const [motorLinhaA02, setMotorLinhaA02] = useState("");
  const [motorLinhaB02, setMotorLinhaB02] = useState("");
  const [motorCargaNominal02, setMotorCargaNominal02] = useState("");
  const [motorCargaNominal1800_02, setMotorCargaNominal1800_02] = useState("");
  const [motorCargaEstanquiedade02, setMotorCargaEstanquiedade02] =
    useState("");
  const [motorCargaEstanquiedade1800_02, setMotorCargaEstanquiedade1800_02] =
    useState("");

  //Motor 03
  const [motorLinhaA03, setMotorLinhaA03] = useState("");
  const [motorLinhaB03, setMotorLinhaB03] = useState("");
  const [motorCargaNominal03, setMotorCargaNominal03] = useState("");
  const [motorCargaNominal1800_03, setMotorCargaNominal1800_03] = useState("");
  const [motorCargaEstanquiedade03, setMotorCargaEstanquiedade03] =
    useState("");
  const [motorCargaEstanquiedade1800_03, setMotorCargaEstanquiedade1800_03] =
    useState("");

  //Motor 04
  const [motorLinhaA04, setMotorLinhaA04] = useState("");
  const [motorLinhaB04, setMotorLinhaB04] = useState("");
  const [motorCargaNominal04, setMotorCargaNominal04] = useState("");
  const [motorCargaNominal1800_04, setMotorCargaNominal1800_04] = useState("");
  const [motorCargaEstanquiedade04, setMotorCargaEstanquiedade04] =
    useState("");
  const [motorCargaEstanquiedade1800_04, setMotorCargaEstanquiedade1800_04] =
    useState("");

  useEffect(() => {
    if (route.params?.dados) {
      const d = route.params.dados;

      // Colhedeira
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

      // Pulverizador
      setBombaSelecionada(d.bombaSelecionada);
      setMotorSelecionado(d.motorSelecionado);

      // Bomba 01
      setLinhaA01(d.linhaA01);
      setLinhaB01(d.linhaB01);
      setNeutro01(d.neutro01);
      setCargaNominal01(d.cargaNominal01);
      setCargaNominal1800_01(d.cargaNominal1800_01);
      setCargaEstanquiedade01(d.cargaEstanquiedade01);
      setCargaEstanquiedade1800_01(d.cargaEstanquiedade1800_01);

      // Bomba 02
      setLinhaA02(d.linhaA02);
      setLinhaB02(d.linhaB02);
      setNeutro02(d.neutro02);
      setCargaNominal02(d.cargaNominal02);
      setCargaNominal1800_02(d.cargaNominal1800_02);
      setCargaEstanquiedade02(d.cargaEstanquiedade02);
      setCargaEstanquiedade1800_02(d.cargaEstanquiedade1800_02);

      // Motor 01
      setMotorLinhaA01(d.motorLinhaA01);
      setMotorLinhaB01(d.motorLinhaB01);
      setMotorCargaNominal01(d.motorCargaNominal01);
      setMotorCargaNominal1800_01(d.motorCargaNominal1800_01);
      setMotorCargaEstanquiedade01(d.motorCargaEstanquiedade01);
      setMotorCargaEstanquiedade1800_01(d.motorCargaEstanquiedade1800_01);

      // Motor 02
      setMotorLinhaA02(d.motorLinhaA02);
      setMotorLinhaB02(d.motorLinhaB02);
      setMotorCargaNominal02(d.motorCargaNominal02);
      setMotorCargaNominal1800_02(d.motorCargaNominal1800_02);
      setMotorCargaEstanquiedade02(d.motorCargaEstanquiedade02);
      setMotorCargaEstanquiedade1800_02(d.motorCargaEstanquiedade1800_02);

      // Motor 03
      setMotorLinhaA03(d.motorLinhaA03);
      setMotorLinhaB03(d.motorLinhaB03);
      setMotorCargaNominal03(d.motorCargaNominal03);
      setMotorCargaNominal1800_03(d.motorCargaNominal1800_03);
      setMotorCargaEstanquiedade03(d.motorCargaEstanquiedade03);
      setMotorCargaEstanquiedade1800_03(d.motorCargaEstanquiedade1800_03);

      // Motor 04
      setMotorLinhaA04(d.motorLinhaA04);
      setMotorLinhaB04(d.motorLinhaB04);
      setMotorCargaNominal04(d.motorCargaNominal04);
      setMotorCargaNominal1800_04(d.motorCargaNominal1800_04);
      setMotorCargaEstanquiedade04(d.motorCargaEstanquiedade04);
      setMotorCargaEstanquiedade1800_04(d.motorCargaEstanquiedade1800_04);
    }
  }, []);

  // função para calcular a porcentagem
  const calcularPorcentagem = (nominal, estanquiedade) => {
    const n = parseFloat(nominal) || 0;
    const e = parseFloat(estanquiedade) || 0;
    return n > 0 ? Math.round((e / n) * 100) : 0;
  };
  //porcentagem bomba01
  const porcentagemCarga1 = calcularPorcentagem(
    cargaNominal01,
    cargaEstanquiedade01
  );
  const porcentagemCarga2 = calcularPorcentagem(
    cargaNominal1800_01,
    cargaEstanquiedade1800_01
  );

  //porcentagem bomba02
  const porcentagemCarga3 = calcularPorcentagem(
    cargaNominal02,
    cargaEstanquiedade02
  );
  const porcentagemCarga4 = calcularPorcentagem(
    cargaNominal1800_02,
    cargaEstanquiedade1800_02
  );

  //porcentagem Motor01
  const porcentagemCarga5 = calcularPorcentagem(
    motorCargaNominal01,
    motorCargaEstanquiedade01
  );
  const porcentagemCarga6 = calcularPorcentagem(
    motorCargaNominal1800_01,
    motorCargaEstanquiedade1800_01
  );

  //porcentagem Motor02
  const porcentagemCarga7 = calcularPorcentagem(
    motorCargaNominal02,
    motorCargaEstanquiedade02
  );
  const porcentagemCarga8 = calcularPorcentagem(
    motorCargaNominal1800_02,
    motorCargaEstanquiedade1800_02
  );

  //porcentagem Motor03
  const porcentagemCarga9 = calcularPorcentagem(
    motorCargaNominal03,
    motorCargaEstanquiedade03
  );
  const porcentagemCarga10 = calcularPorcentagem(
    motorCargaNominal1800_03,
    motorCargaEstanquiedade1800_03
  );

  //porcentagem Motor04
  const porcentagemCarga11 = calcularPorcentagem(
    motorCargaNominal04,
    motorCargaEstanquiedade04
  );
  const porcentagemCarga12 = calcularPorcentagem(
    motorCargaNominal1800_04,
    motorCargaEstanquiedade1800_04
  );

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
              font-size: 9px;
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
  
  
         <h2>📠 Cálculos de Carga Bomba 01 </h2>
         <table>
            <tr>
              <th>Linha (A)</th>
              <th>Linha (B)</th>
              <th>Neutro</th>
            </tr>
            <tr>
              <td>${linhaA01}</td>
              <td>${linhaB01}</td>
              <td>${neutro01}</td>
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
         <td>${cargaNominal01}Psi</td>
         <td>${cargaEstanquiedade01}Psi</td>
          <td>${porcentagemCarga1}%</td>
         <td>${cargaNominal1800_01}Psi</td>
          <td>${cargaEstanquiedade1800_01}Psi</td>
         <td>${porcentagemCarga2}%</td>
         </tr>
         </table>

          <h2>📠 Cálculos de Carga Bomba 02 </h2>
         <table>
            <tr>
              <th>Linha (A)</th>
              <th>Linha (B)</th>
              <th>Neutro</th>
            </tr>
            <tr>
              <td>${linhaA02}</td>
              <td>${linhaB02}</td>
              <td>${neutro02}</td>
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
         <td>${cargaNominal02}Psi</td>
         <td>${cargaEstanquiedade02}Psi</td>
          <td>${porcentagemCarga3}%</td>
         <td>${cargaNominal1800_02}Psi</td>
          <td>${cargaEstanquiedade1800_02}Psi</td>
         <td>${porcentagemCarga4}%</td>
         </tr>
         </table>
  
        <h2>📠 Cálculos de Carga dos Motores</h2>
<table>
  <tr>
    <th>Motor</th>
    <th>Linha (A)</th>
    <th>Linha (B)</th>
    <th>Carga Nominal 1000 RPM</th>
    <th>Carga Estanquiedade 1000 RPM</th>
    <th>Eficiência Média</th>
    <th>Carga Nominal 1800 RPM</th>
    <th>Carga Estanquiedade 1800 RPM</th>
    <th>Eficiência Média</th>
  </tr>
  <tr>
    <td>Motor 01</td>
    <td>${motorLinhaA01}</td>
    <td>${motorLinhaB01}</td>
    <td>${motorCargaNominal01}Psi</td>
    <td>${motorCargaEstanquiedade01}Psi</td>
    <td>${porcentagemCarga5}%</td>
    <td>${motorCargaNominal1800_01}Psi</td>
    <td>${motorCargaEstanquiedade1800_01}Psi</td>
    <td>${porcentagemCarga6}%</td>
  </tr>
  <tr>
    <td>Motor 02</td>
    <td>${motorLinhaA02}</td>
    <td>${motorLinhaB02}</td>
    <td>${motorCargaNominal02}Psi</td>
    <td>${motorCargaEstanquiedade02}Psi</td>
    <td>${porcentagemCarga7}%</td>
    <td>${motorCargaNominal1800_02}Psi</td>
    <td>${motorCargaEstanquiedade1800_02}Psi</td>
    <td>${porcentagemCarga8}%</td>
  </tr>
  <tr>
    <td>Motor 03</td>
    <td>${motorLinhaA03}</td>
    <td>${motorLinhaB03}</td>
    <td>${motorCargaNominal03}Psi</td>
    <td>${motorCargaEstanquiedade03}Psi</td>
    <td>${porcentagemCarga9}%</td>
    <td>${motorCargaNominal1800_03}Psi</td>
    <td>${motorCargaEstanquiedade1800_03}Psi</td>
    <td>${porcentagemCarga10}%</td>
  </tr>
  <tr>
    <td>Motor 04</td>
    <td>${motorLinhaA04}</td>
    <td>${motorLinhaB04}</td>
    <td>${motorCargaNominal04}Psi</td>
    <td>${motorCargaEstanquiedade04}Psi</td>
    <td>${porcentagemCarga11}%</td>
    <td>${motorCargaNominal1800_04}Psi</td>
    <td>${motorCargaEstanquiedade1800_04}Psi</td>
    <td>${porcentagemCarga12}%</td>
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
      // Gera o PDF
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

        // Estados específicos do pulverizador
        bombaSelecionada,
        motorSelecionado,

        // Bomba 01
        linhaA01,
        linhaB01,
        neutro01,
        cargaNominal01,
        cargaNominal1800_01,
        cargaEstanquiedade01,
        cargaEstanquiedade1800_01,

        // Bomba 02
        linhaA02,
        linhaB02,
        neutro02,
        cargaNominal02,
        cargaNominal1800_02,
        cargaEstanquiedade02,
        cargaEstanquiedade1800_02,

        // Motor 01
        motorLinhaA01,
        motorLinhaB01,
        motorCargaNominal01,
        motorCargaNominal1800_01,
        motorCargaEstanquiedade01,
        motorCargaEstanquiedade1800_01,

        // Motor 02
        motorLinhaA02,
        motorLinhaB02,
        motorCargaNominal02,
        motorCargaNominal1800_02,
        motorCargaEstanquiedade02,
        motorCargaEstanquiedade1800_02,

        // Motor 03
        motorLinhaA03,
        motorLinhaB03,
        motorCargaNominal03,
        motorCargaNominal1800_03,
        motorCargaEstanquiedade03,
        motorCargaEstanquiedade1800_03,

        // Motor 04
        motorLinhaA04,
        motorLinhaB04,
        motorCargaNominal04,
        motorCargaNominal1800_04,
        motorCargaEstanquiedade04,
        motorCargaEstanquiedade1800_04,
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
        tipo: "pulverizador",
        dados: dadosRelatorio,
      };

      const listaAtual =
        JSON.parse(await AsyncStorage.getItem("relatorios")) || [];
      listaAtual.push(novoRelatorio);
      await AsyncStorage.setItem("relatorios", JSON.stringify(listaAtual));
      await salvarRelatorio("pulverizador", novoRelatorio.dados);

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

        <Text style={styles.label}>Selecionar Bomba:</Text>
        <View style={styles.pickerContainer}>
          <Picker
            selectedValue={bombaSelecionada}
            onValueChange={(value) => setBombaSelecionada(value)}
            style={styles.picker}
          >
            <Picker.Item label="Bomba 01" value="bomba01" />
            <Picker.Item label="Bomba 02" value="bomba02" />
          </Picker>
          <Ionicons
            name="chevron-down"
            size={20}
            color="#666"
            style={styles.icon}
          />
        </View>

        <View style={styles.sectionRow}>
          <Image
            source={require("../assets/emojis.com bomba-hidráulica.png")}
            style={styles.emoji}
          />
          <Text style={styles.section}>
            {bombaSelecionada === "bomba01" ? "Bomba 01" : "Bomba 02"}
          </Text>
        </View>

        {bombaSelecionada === "bomba01" ? (
          <>
            {renderInput("Linha (A)", linhaA01, setLinhaA01, false, "numeric")}
            {renderInput("Linha (B)", linhaB01, setLinhaB01, false, "numeric")}
            {renderPicker("Neutro", neutro01, setNeutro01, ["Ok", "Não"])}
            {renderInput(
              "Carga Nominal 1000 RPM",
              cargaNominal01,
              setCargaNominal01,
              false,
              "numeric"
            )}

            {renderInput(
              "Carga Estanquiedade 1000 RPM",
              cargaEstanquiedade01,
              setCargaEstanquiedade01,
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
              cargaNominal1800_01,
              setCargaNominal1800_01,
              false,
              "numeric"
            )}
            {renderInput(
              "Carga Estanquiedade 1800 RPM",
              cargaEstanquiedade1800_01,
              setCargaEstanquiedade1800_01,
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
          </>
        ) : (
          <>
            {renderInput("Linha (A)", linhaA02, setLinhaA02, false, "numeric")}
            {renderInput("Linha (B)", linhaB02, setLinhaB02, false, "numeric")}
            {renderPicker("Neutro", neutro02, setNeutro02, ["Ok", "Não"])}
            {renderInput(
              "Carga Nominal 1000 RPM",
              cargaNominal02,
              setCargaNominal02,
              false,
              "numeric"
            )}

            {renderInput(
              "Carga Estanquiedade 1000 RPM",
              cargaEstanquiedade02,
              setCargaEstanquiedade02,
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
              cargaNominal1800_02,
              setCargaNominal1800_02,
              false,
              "numeric"
            )}
            {renderInput(
              "Carga Estanquiedade 1800 RPM",
              cargaEstanquiedade1800_02,
              setCargaEstanquiedade1800_02,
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
          </>
        )}

        <Text style={styles.label}>Selecionar Motor:</Text>
        <View style={styles.pickerContainer}>
          <Picker
            selectedValue={motorSelecionado}
            onValueChange={(value) => setMotorSelecionado(value)}
            style={styles.picker}
          >
            <Picker.Item label="Motor 01" value="motor01" />
            <Picker.Item label="Motor 02" value="motor02" />
            <Picker.Item label="Motor 03" value="motor03" />
            <Picker.Item label="Motor 04" value="motor04" />
          </Picker>
          <Ionicons
            name="chevron-down"
            size={20}
            color="#666"
            style={styles.icon}
          />
        </View>

        <View style={styles.sectionRow}>
          <Image
            source={require("../assets/Hydraulic Motor.jpg")}
            style={styles.emoji}
          />
          <Text style={styles.section}>
            {motorSelecionado.replace("motor", "Motor ")}
          </Text>
        </View>

        {motorSelecionado === "motor01" && (
          <>
            {renderInput(
              "Linha (A)",
              motorLinhaA01,
              setMotorLinhaA01,
              false,
              "numeric"
            )}
            {renderInput(
              "Linha (B)",
              motorLinhaB01,
              setMotorLinhaB01,
              false,
              "numeric"
            )}
            {renderInput(
              "Carga Nominal 1000 RPM",
              motorCargaNominal01,
              setMotorCargaNominal01,
              false,
              "numeric"
            )}
            
            {renderInput(
              "Carga Estanquiedade 1000 RPM",
              motorCargaEstanquiedade01,
              setMotorCargaEstanquiedade01,
              false,
              "numeric"
            )}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Eficiência Média a 1000 RPM</Text>
              <TextInput
                style={styles.input}
                value={`${porcentagemCarga5}%`}
                editable={false}
              />
            </View>

            {renderInput(
              "Carga Nominal 1800 RPM",
              motorCargaNominal1800_01,
              setMotorCargaNominal1800_01,
              false,
              "numeric"
            )}
            {renderInput(
              "Carga Estanquiedade 1800 RPM",
              motorCargaEstanquiedade1800_01,
              setMotorCargaEstanquiedade1800_01,
              false,
              "numeric"
            )}
              <View style={styles.inputGroup}>
              <Text style={styles.label}>Eficiência Média a 1800 RPM</Text>
              <TextInput
                style={styles.input}
                value={`${porcentagemCarga6}%`}
                editable={false}
              />
            </View>
          </>
        )}

        {motorSelecionado === "motor02" && (
          <>
            {renderInput(
              "Linha (A)",
              motorLinhaA02,
              setMotorLinhaA02,
              false,
              "numeric"
            )}
            {renderInput(
              "Linha (B)",
              motorLinhaB02,
              setMotorLinhaB02,
              false,
              "numeric"
            )}
            {renderInput(
              "Carga Nominal 1000 RPM",
              motorCargaNominal02,
              setMotorCargaNominal02,
              false,
              "numeric"
            )}
            {renderInput(
              "Carga Estanquiedade 1000 RPM",
              motorCargaEstanquiedade02,
              setMotorCargaEstanquiedade02,
              false,
              "numeric"
            )}

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Eficiência Média a 1000 RPM</Text>
              <TextInput
                style={styles.input}
                value={`${porcentagemCarga7}%`}
                editable={false}
              />
            </View>

            {renderInput(
              "Carga Nominal 1800 RPM",
              motorCargaNominal1800_02,
              setMotorCargaNominal1800_02,
              false,
              "numeric"
            )}
            {renderInput(
              "Carga Estanquiedade 1800 RPM",
              motorCargaEstanquiedade1800_02,
              setMotorCargaEstanquiedade1800_02,
              false,
              "numeric"
            )}

               <View style={styles.inputGroup}>
              <Text style={styles.label}>Eficiência Média a 1800 RPM</Text>
              <TextInput
                style={styles.input}
                value={`${porcentagemCarga8}%`}
                editable={false}
              />
            </View>
          </>
        )}

        {motorSelecionado === "motor03" && (
          <>
            {renderInput(
              "Linha (A)",
              motorLinhaA03,
              setMotorLinhaA03,
              false,
              "numeric"
            )}
            {renderInput(
              "Linha (B)",
              motorLinhaB03,
              setMotorLinhaB03,
              false,
              "numeric"
            )}
            {renderInput(
              "Carga Nominal 1000 RPM",
              motorCargaNominal03,
              setMotorCargaNominal03,
              false,
              "numeric"
            )}
            {renderInput(
              "Carga Estanquiedade 1000 RPM",
              motorCargaEstanquiedade03,
              setMotorCargaEstanquiedade03,
              false,
              "numeric"
            )}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Eficiência Média a 1000 RPM</Text>
              <TextInput
                style={styles.input}
                value={`${porcentagemCarga9}%`}
                editable={false}
              />
            </View>

             {renderInput(
              "Carga Nominal 1800 RPM",
              motorCargaNominal1800_03,
              setMotorCargaNominal1800_03,
              false,
              "numeric"
            )}
            {renderInput(
              "Carga Estanquiedade 1800 RPM",
              motorCargaEstanquiedade1800_03,
              setMotorCargaEstanquiedade1800_03,
              false,
              "numeric"
            )}
             <View style={styles.inputGroup}>
              <Text style={styles.label}>Eficiência Média a 1800 RPM</Text>
              <TextInput
                style={styles.input}
                value={`${porcentagemCarga10}%`}
                editable={false}
              />
            </View>
          </>
        )}

        {motorSelecionado === "motor04" && (
          <>
            {renderInput(
              "Linha (A)",
              motorLinhaA04,
              setMotorLinhaA04,
              false,
              "numeric"
            )}
            {renderInput(
              "Linha (B)",
              motorLinhaB04,
              setMotorLinhaB04,
              false,
              "numeric"
            )}
            {renderInput(
              "Carga Nominal 1000 RPM",
              motorCargaNominal04,
              setMotorCargaNominal04,
              false,
              "numeric"
            )}
           
            {renderInput(
              "Carga Estanquiedade 1000 RPM",
              motorCargaEstanquiedade04,
              setMotorCargaEstanquiedade04,
              false,
              "numeric"
            )}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Eficiência Média a 1000 RPM</Text>
              <TextInput
                style={styles.input}
                value={`${porcentagemCarga11}%`}
                editable={false}
              />
            </View>
             {renderInput(
              "Carga Nominal 1800 RPM",
              motorCargaNominal1800_04,
              setMotorCargaNominal1800_04,
              false,
              "numeric"
            )}
            {renderInput(
              "Carga Estanquiedade 1800 RPM",
              motorCargaEstanquiedade1800_04,
              setMotorCargaEstanquiedade1800_04,
              false,
              "numeric"
            )}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Eficiência Média a 1800 RPM</Text>
              <TextInput
                style={styles.input}
                value={`${porcentagemCarga12}%`}
                editable={false}
              />
            </View>
          </>
        )}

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
    fontWeight: "bold",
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

export default RelatorioPulverizador;
