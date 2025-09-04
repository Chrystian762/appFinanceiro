import { useState, useEffect } from "react";
import { View, Text, Image, StyleSheet } from "react-native";
import Api from "./Api";

interface PropsMoeda {
  nome: string;
  imagem: any;
  logo: any;
}

export default function Moeda({ nome, imagem, logo }: PropsMoeda) {
  const [valor, setValor] = useState<number | null>(null);

  async function carregar() {
    
      const response = await Api.get("finance?key=96199229");
      const dados = response.data.results;

      const simbolos: any = {
        Dólar: dados.currencies?.USD?.buy,
        Euro: dados.currencies?.EUR?.buy,
        Libra: dados.currencies?.GBP?.buy,
      };

      setValor(simbolos[nome] ?? null);
   
  }

  useEffect(() => {
    carregar();
  }, []);

  return (
    <View style={styles.card}>
      <Image source={imagem} style={styles.img} />
      <View style={styles.moeda}>
        <View style={styles.nomeMoeda}>
          <Image source={logo} style={styles.logo} />
          <Text style={styles.tituloMoeda}>{nome}</Text>
        </View>
        <Text style={styles.real}>R$: {valor?.toFixed(2) ?? "..."}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    marginTop: 30,
    width: "60%",
  },
  img: {
    width: 70,
    height: 70,
    borderRadius: 30,
  },
  logo: {
    width: 25,
    height: 25,
    marginRight: 10,
  },
  moeda: {
    marginLeft: 10,
  },
  nomeMoeda: {
    flexDirection: "row",
    alignItems: "center",
  },
  tituloMoeda: {
    fontSize: 20,
    fontWeight: "bold",
  },
  real: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#169b16ff",
  },
});
