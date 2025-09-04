import { View, Text, StyleSheet, FlatList, Image } from "react-native";
import { useState, useEffect } from "react";
import Api from "../componentes/Api";
import Pacote from "../componentes/Pacote";

export default function Pacotes() {
    const logoCH =  require("../assets/logoCH.png");


  const [cotacaoDolar, setCotacaoDolar] = useState<number | null>(null);
  const [cotacaoEuro, setCotacaoEuro] = useState<number | null>(null);
  const [cotacaoLibra, setCotacaoLibra] = useState<number | null>(null);

  async function carregarCotacao() {
    const response = await Api.get("finance?key=96199229");
    const dados = response.data.results;

    setCotacaoDolar(dados.currencies?.USD?.buy);
    setCotacaoEuro(dados.currencies?.EUR?.buy);
    setCotacaoLibra(dados.currencies?.GBP?.buy);
  }

  useEffect(() => {
    carregarCotacao();
  }, []);

  const pacotes = [
    {
      id: "1",
      destino: "Nova York",
      imagem: require("../assets/nw.jpg"),
      moeda: "$",
      preco: 800,
      cotacao: cotacaoDolar,
      tempo: "4 dias | 3 noites",
    },
    {
      id: "2",
      destino: "Paris",
      imagem: require("../assets/paris2.jpg"),
      moeda: "€",
      preco: 650,
      cotacao: cotacaoEuro,
      tempo: "3 dias | 2 noites",
    },
    {
      id: "3",
      destino: "Londres",
      imagem: require("../assets/ld6.jpg"),
      moeda: "£",
      preco: 1800,
      cotacao: cotacaoLibra,
      tempo: "7 dias | 6 noites",
     
    },
    {
      id: "4",
      destino: "Luxemburgo",
      imagem: require("../assets/lx.jpg"),
      moeda: "€",
      preco: 1100,
      cotacao: cotacaoEuro,
      tempo: "4 dias | 3 noites",
     
    },
    {
      id: "5",
      destino: "Texas",
      imagem: require("../assets/tx.jpg"),
      moeda: "$",
      preco: 1400,
      cotacao: cotacaoDolar,
      tempo: "5 dias | 4 noites",
     
    },
  ];

  return (
    <View style={styles.container}>
      <Image source={logoCH} style={styles.logo}  />
      <Text style={styles.Texto}>CH TRIPS</Text>
      <Text style={{ textAlign: "center", width:200 }}>
        Aqui você encontra os melhores pacotes de viagem internacional com o melhor preço!
      </Text>

      <FlatList
        data={pacotes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Pacote
            destino={item.destino}
            imagem={item.imagem}
            moeda={item.moeda}
            preco={item.preco}
            cotacao={item.cotacao}
            tempo={item.tempo}
            
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
  },
  Texto: {
    fontSize: 30,
    fontWeight: "bold",
    fontFamily: "times",
    fontStyle: "italic",
    marginBottom: 10,
  },

  logo:{
            marginTop:20,
            width:110,
            height:70,
    },

});
