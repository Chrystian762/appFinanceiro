import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";

interface PropsPacote {
  destino: string;
  imagem: any;
  moeda: string;
  preco: number;
  cotacao: number | null;
  tempo: string;
}

const check = require("../assets/check.png");

export default function Pacote({ destino, imagem, moeda, preco, cotacao, tempo }: PropsPacote) {
  const navigation = useNavigation();

  return (
            <View>
                 <TouchableOpacity onPress={()=>navigation.navigate('Valores' as never)}     style={styles.cardPacote}>
                       <View style={styles.tempoTitulo}>
                                <Image source={imagem} style={styles.imgPacote}/>
                                <View style={styles.tempo}><Text  style={{ color:'white', fontSize:10,}}>{tempo}</Text></View>
                        </View>
                                <View style={{marginLeft:15,}}>
                                        <Text style={styles.tituloPacote} >{destino}</Text>
                                        <Text style={styles.infoLocal}>Saindo de São Paulo</Text>
                                        <View style={styles.itemCheck}><Image source={check} style={styles.imgCheck}/><Text style={styles.infoTexto}>Aéreo ida e volta</Text></View>
                                        <View style={styles.itemCheck}><Image source={check} style={styles.imgCheck}/><Text style={styles.infoTexto}>Hospedagem</Text></View>
                                        <View style={styles.itemCheck}><Image source={check} style={styles.imgCheck}/><Text style={styles.infoTexto}>Transfer e tours</Text></View>
                                        <Text style={styles.moeda} >{moeda}{preco}</Text>
                                        <Text style={styles.real}>R$: {cotacao ? (preco * cotacao).toFixed(2) : "..."}</Text>
                                        <Text style={{color:'#848484ff', fontSize:11}}>Taxas e impostos inclusos</Text>
                            </View>
                </TouchableOpacity>
            </View>
    );
}




const styles = StyleSheet.create({
    container:{
        alignItems:'center',
        justifyContent:'center'
    },
    Texto:{
        fontSize:30,
        fontWeight:'bold',
         fontFamily:'times',
         fontStyle:'italic'
    },
  
   

    imgPacote:{
        height:100,
        width:250,
    },


    itemCheck:{
        display:'flex',
        flexDirection:'row',
    },

    imgCheck:{
        height:18,
        width:18,
    },


    cardPacote:{
        backgroundColor:'#f3f3f3ff',
        borderRadius:15,
        marginTop:30,
        width: 230,
        height: 300,
        overflow: "hidden",
        elevation: 4,     
        shadowOpacity: 0.2,
        shadowRadius: 4,
    },

    tituloPacote:{
        fontWeight:'bold',
        fontSize:20,
    },

    tempo:{
        position:'absolute',
        bottom:-8,
        display:'flex',
        width:90,
        height:18,
        backgroundColor:'#a523b6ff',
        borderRadius:6,
        alignItems:'center',
        justifyContent:'center',
        marginLeft:125,
    },

    tempoTitulo:{
        display:'flex',
        flexDirection:'row',

    },

    infoLocal:{
        color:'#4e4e4eff',
        fontSize:13,
    },

    infoTexto:{
        fontFamily:'sans-serif'
    },

    moeda: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#169b16ff",
    },

    real: {
    fontSize: 13,
    fontWeight: "bold",
    color: "#868686ff",
    },

});