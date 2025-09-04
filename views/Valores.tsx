import { useState, useEffect } from "react";
import { View, Text, TextInput, StyleSheet, FlatList, TouchableOpacity, Image } from "react-native";
import Moeda from "../componentes/Moeda";
import Api from "../componentes/Api";

const moedas = [
  { id: "1", nome: "Libra", imagem: require("../assets/libra.jpg"), logo: require("../assets/libraLogo.png") },
  { id: "2", nome: "Dólar", imagem: require("../assets/dolar.jpg"), logo: require("../assets/dolarLogo.png") },
  { id: "3", nome: "Euro", imagem: require("../assets/euro.jpg"), logo: require("../assets/euroLogo.png") },
];

export default function Valores() {
            const logoCH =  require("../assets/logoCH.png");

            const [valor, setValor] = useState("");
            const [cotacoes, setCotacoes] = useState<any>(null);
            const [moedaSelecionada, setMoedaSelecionada] = useState("USD");


            useEffect(() => {
              (async () => {
                try {
                  const response = await Api.get("finance?key=96199229");
                  setCotacoes(response.data?.results?.currencies ?? null);
                } catch (error) {
                  console.log("Erro ao carregar cotações:", error);
                }
              })();
            }, []);

  return (
    <View style={styles.container}>     
    <Image source={logoCH} style={styles.logo}  />
      <Text style={styles.titulo}>CH TRIPS</Text>     
            <Text style={styles.subtitulo}>Cotação Atual</Text>
            <FlatList
              data={moedas}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <Moeda nome={item.nome} imagem={item.imagem} logo={item.logo} />
              )}
            />

      <Text style={styles.subtitulo}>Câmbio de Moeda</Text>

          <View style={styles.calculadora}>
            <Text style={styles.textoCalculadora}>Calcular</Text>

                <View style={styles.botoesMoeda}>
                  {["USD", "EUR", "GBP"].map((moeda) => (
                    <TouchableOpacity
                      key={moeda}
                      style={[
                        styles.botaoMoeda,
                        moedaSelecionada === moeda ? styles.botaoSelecionado : styles.botaoNaoSelecionado,
                      ]}
                      onPress={() => setMoedaSelecionada(moeda)}>

                      <Text
                        style={[
                          styles.textoBotao,
                          moedaSelecionada === moeda ? styles.textoSelecionado : styles.textoNaoSelecionado,
                        ]}
                      >
                        {moeda === "USD" ? "Dólar" : moeda === "EUR" ? "Euro" : "Libra"}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>

          
            <TextInput
              style={styles.input}
              placeholder={`Digite valor em ${moedaSelecionada}`}
              keyboardType="numeric"
              value={valor}
              onChangeText={setValor}
            />

           
                <Text style={styles.resultado}>
                  {valor && cotacoes?.[moedaSelecionada]?.buy
                    ? `R$ ${(parseFloat(valor.replace(",", ".")) * cotacoes[moedaSelecionada].buy).toFixed(2)}`
                    : ""}
                </Text>
          </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
  },
  titulo: {
    fontSize: 30,
    marginTop: 5,
    fontWeight: "bold",
    fontFamily: "times",
    fontStyle: "italic",
  },
  subtitulo: {
    fontSize: 20,
    marginTop: 30,
    color: "#a523b6ff",
    fontWeight: "bold",
  },
  calculadora: {
    marginTop: 20,
    alignItems: "center",
  },
  textoCalculadora: {
    fontSize: 18,
    fontWeight: "bold",
  },
  botoesMoeda: {
    flexDirection: "row",
    marginTop: 10,
  },
  botaoMoeda: {
    padding: 8,
    marginHorizontal: 5,
    borderRadius: 5,
  },
  botaoSelecionado: {
    backgroundColor: "#a523b6ff",
  },
  botaoNaoSelecionado: {
    backgroundColor: "#ccc",
  },
  textoBotao: {
    fontWeight: "bold",
  },
  textoSelecionado: {
    color: "#fff",
  },
  textoNaoSelecionado: {
    color: "#000",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 8,
    marginTop: 10,
    width: 200,
    borderRadius: 8,
    textAlign: "center",
  },
  resultado: {
    fontSize: 18,
    marginTop: 10,
    color: "#169b16ff",
    fontWeight: "bold",
  },
  logo:{
            marginTop:20,
            width:110,
            height:70,
    },

});
