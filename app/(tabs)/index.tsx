import { useState } from "react";
import { Button, StyleSheet, Text, TextInput, View } from "react-native";

export default function HomeScreen() {

  const [peso, setPeso] = useState("");
  const [altura, setAltura] = useState("");
  const [resultado, setResultado] = useState("");

  function calcularIMC() {

    const p = parseFloat(peso);
    let a = parseFloat(altura);

    if (!p || !a) {
      setResultado("Digite valores válidos");
      return;
    }

    if (a > 3) {
      a = a / 100;
    }

    const imc = p / (a * a);

    if (imc < 18.5) {
      setResultado("Abaixo do peso");
    } else if (imc < 25) {
      setResultado("Peso normal");
    } else if (imc < 30) {
      setResultado("Sobrepeso");
    } else if (imc < 35) {
      setResultado("Obesidade grau 1");
    } else if (imc < 40) {
      setResultado("Obesidade grau 2");
    } else {
      setResultado("Obesidade grau 3");
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Calculadora de IMC</Text>

      <TextInput
        style={styles.input}
        placeholder="Peso (kg)"
        keyboardType="numeric"
        value={peso}
        onChangeText={setPeso}
      />

      <TextInput
        style={styles.input}
        placeholder="Altura (cm ou m)"
        keyboardType="numeric"
        value={altura}
        onChangeText={setAltura}
      />

      <Button title="Calcular IMC" onPress={calcularIMC} />

      <Text style={styles.resultado}>{resultado}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#ffffff"
  },
  titulo: {
    fontSize: 28,
    textAlign: "center",
    marginBottom: 20
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginBottom: 10,
    borderRadius: 8
  },
  resultado: {
    marginTop: 20,
    fontSize: 20,
    textAlign: "center"
  }
});
