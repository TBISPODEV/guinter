import React, { useEffect, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  Animated,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import { FontAwesome } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";


const { width, height } = Dimensions.get("window");

const HomeScreen = ({ navigation }) => {
  const fadeLogo = useRef(new Animated.Value(0)).current;
  const translateLogo = useRef(new Animated.Value(50)).current;

  const fadeButton = useRef(new Animated.Value(0)).current;
  const scaleButton = useRef(new Animated.Value(0.8)).current;

  useEffect(() => {
    // Logo animation
    Animated.parallel([
      Animated.timing(fadeLogo, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(translateLogo, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start();

    // Button animation with delay
    Animated.parallel([
      Animated.timing(fadeButton, {
        toValue: 1,
        duration: 600,
        delay: 500,
        useNativeDriver: true,
      }),
      Animated.timing(scaleButton, {
        toValue: 1,
        duration: 600,
        delay: 500,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Animated.Image
          source={require("../assets/Logo.png")}
          style={[
            styles.logo,
            {
              opacity: fadeLogo,
              transform: [{ translateY: translateLogo }],
            },
          ]}
          resizeMode="contain"
        />

        <Animated.View
          style={[
            styles.buttonContainer,
            {
              opacity: fadeButton,
              transform: [{ scale: scaleButton }],
            },
          ]}
        >
          <TouchableOpacity
            style={styles.button}
            onPress={() => navigation.navigate("GerarRelatorio")}
          >
            <View style={styles.buttonContent}>
              <FontAwesome
                name="file-text"
                size={20}
                color="#fff"
                style={styles.icon}
              />

              <Text style={styles.buttonText}>Gerar Relatório Colhedeira </Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.button}
            onPress={() => navigation.navigate("RelatorioPulverizador")}
          >
            <View style={styles.buttonContent}>
              <FontAwesome
                name="file-text"
                size={20}
                color="#fff"
                style={styles.icon}
              />

              <Text style={styles.buttonText}>
                Gerar Relatório Pulverizador{" "}
              </Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.button}
            onPress={() => navigation.navigate("RelatoriosSalvos")}
          >
            <View style={styles.buttonContent}>
              <FontAwesome
                name="file-text"
                size={20}
                color="#fff"
                style={styles.icon}
              />

              <Text style={styles.buttonText}>Relatórios Salvos {""}</Text>
            </View>
          </TouchableOpacity>
        </Animated.View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#d9d9d9",
  },
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  logo: {
    width: width,
    height: height * 0.45,
    marginBottom: 3,
    
    
  },
  buttonContainer: {
    marginTop: 20,
  },
  button: {
    backgroundColor: "#191970",
    paddingVertical: 15,
    paddingHorizontal: 10,
    borderRadius: 50,
    marginVertical: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
    width: 300,
    borderWidth: 4, // espessura da borda
    borderColor: "#82d2f1ff", // cor da borda
  },
  buttonContent: {
    flexDirection: "row",
    alignItems: "center",
  },
  icon: {
    marginRight: 10,
  },
  buttonText: {
    color: "#fff",
    fontSize: 19,
  },
});

export default HomeScreen;
