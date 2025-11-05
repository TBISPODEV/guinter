import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import GerarRelatorio from './src/GerarRelatorio';
import HomeScreen from './src/HomeScreen';
import RelatorioPulverizador from './src/RelatorioPulverizador';
import GerarRelatorioScreen from './src/GerarRelatorio';
import RelatoriosScreen from './src/screens/RelatoriosScreen'
import RelatoriosSalvos from './src/screens/RelatoriosSalvos';
import RelatoriosFirebase from "./src/screens/RelatoriosFirebase";

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="GerarRelatorio" component={GerarRelatorio} options={{title:"Relatório Colhedeira"}}/>
        <Stack.Screen name="RelatorioPulverizador" component={RelatorioPulverizador} options={{title:"Relatório Pulverizador"}}/>
        <Stack.Screen name="RelatoriosSalvos" component={RelatoriosSalvos} options={{title:"Relatórios Salvos"}}/>
        <Stack.Screen name="RelatoriosFirebase" component={RelatoriosFirebase} options={{title:"Relatorios Banco de dados"}}/>
      </Stack.Navigator>
      <StatusBar style="auto" />
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

