import {useNavigation,} from '@react-navigation/native';
import { View, Text, TouchableOpacity, StyleSheet, ImageBackground, Image} from 'react-native'


export default function Home(){


  const navigation = useNavigation();
    const logoCH =  require("../assets/logoCH.png");


    return(

    <ImageBackground
      source={require("../assets/fundo.jpg")} 
      style={{ flex: 1 }}
      resizeMode="cover"
    >


            <View style={styles.container}>
                
                <Image source={logoCH} style={styles.logo}  />

                <Text style={styles.Titulo}>CH TRIPS</Text>

                <Text style={styles.Texto}> Aqui você encontra os melhores pacotes de viagem internacional com o melhor preço!</Text>

                <TouchableOpacity onPress={()=>navigation.navigate('Valores' as never)}     style={styles.btn}>
                    <Text style={styles.textoBtn}>Valores</Text>
                </TouchableOpacity>

                <TouchableOpacity onPress={()=>navigation.navigate('Pacotes' as never)}     style={styles.btn}>
                    <Text style={styles.textoBtn}>Pacotes de Viagem</Text>
                </TouchableOpacity>

                <TouchableOpacity onPress={()=>navigation.navigate('Financiamento' as never)}     style={styles.btn}>
                    <Text style={styles.textoBtn}>Financiamento</Text>
                </TouchableOpacity>

                <TouchableOpacity onPress={()=>navigation.navigate('Investimento' as never)}     style={styles.btn}>
                    <Text style={styles.textoBtn}>Investimento</Text>
                </TouchableOpacity>


            </View>

</ImageBackground>  
    

    );
}




const styles = StyleSheet.create({
    container:{
        alignItems:'center',
        justifyContent:'center'
    },
    Titulo:{
        fontSize:30,
        fontWeight:'bold',
         fontFamily:'times',
         fontStyle:'italic',
         color:'white',
        
    },

    Texto:{
        color:'white',
        width:350,
        textAlign:'center'
    },

    textoBtn:{
        color:'white',
        textAlign:'center',
        fontSize:20
    },
    btn:{
    backgroundColor: '#a523b6ff',
    width:'80%',
    padding: 10,
    marginBottom:20,
    marginTop:20,
    borderRadius: 30

    },

    logo:{
            marginTop:20,
            width:110,
            height:70,
    },



});