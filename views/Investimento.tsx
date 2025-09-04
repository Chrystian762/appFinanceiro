import { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Image } from "react-native";

export default function Investimento() {

    const logoCH =  require("../assets/logoCH.png");


  const [valor, setValor] = useState("");
  const [aporte, setAporte] = useState("");
  const [meses, setMeses] = useState("");
  const [taxa, setTaxa] = useState("");
  const [resultado, setResultado] = useState("");

  function calcular() {
    const v = Number(valor);
    const a = Number(aporte);
    const m = Number(meses);
    const t = Number(taxa);

    const i = Math.pow(1 + t / 100, 1 / 12) - 1;
    const montante = v * Math.pow(1 + i, m) + a * ((Math.pow(1 + i, m) - 1) / i);

    setResultado("Você terá R$ " + montante.toFixed(2));
  }

  return (
    <View style={styles.container}>
       <Image source={logoCH} style={styles.logo}  />

                <Text style={styles.Titulo}>CH TRIPS</Text>
      <Text style={styles.titulo}>Investimento em Viagem</Text>

      <TextInput style={styles.input} placeholder="Valor Inicial (R$)" keyboardType="numeric" value={valor} onChangeText={setValor} />
      <TextInput style={styles.input} placeholder="Aporte Mensal (R$)" keyboardType="numeric" value={aporte} onChangeText={setAporte} />
      <TextInput style={styles.input} placeholder="Meses" keyboardType="numeric" value={meses} onChangeText={setMeses} />
      <TextInput style={styles.input} placeholder="Taxa ao ano (%)" keyboardType="numeric" value={taxa} onChangeText={setTaxa} />

      <TouchableOpacity style={styles.btn} onPress={calcular}>
        <Text style={styles.textoBtn}>Calcular</Text>
      </TouchableOpacity>

      <Text style={styles.resultado}>{resultado}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    marginTop: 30,
    padding: 10,
  },

  Titulo:{
        fontSize:30,
        fontWeight:'bold',
         fontFamily:'times',
         fontStyle:'italic',
        
    },
  titulo: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#a523b6ff",
    marginBottom: 10,
  },
  input: {
    width: 220,
    padding: 8,
    marginVertical: 5,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    textAlign: "center",
  },
  btn: {
    width: 200,
    padding: 10,
    marginTop: 10,
    borderRadius: 8,
    backgroundColor: "#a523b6ff",
    alignItems: "center",
  },
  textoBtn: {
    color: "#fff",
    fontWeight: "bold",
  },
  resultado: {
    marginTop: 15,
    fontSize: 18,
    color: "#169b16ff",
    fontWeight: "bold",
  },
   logo:{
            marginTop:20,
            width:110,
            height:70,
    },

});
