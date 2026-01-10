import { useRouter } from "expo-router";
import { useState } from "react";
import { Button, StyleSheet, Text, TextInput, View } from "react-native";


export default function c2f(){

    const router = useRouter()

    

     const [f, setF] = useState(0)
     const [c, setC] = useState(0)

    function calSquare() {
     let result = (9/5 * c) + 32
     setF(result)
    }

    return(
        <View style={styles.container}>
            <Text style={styles.mainTitle}>คำนวญ เซลเซียสเป็นฟาเรนไฮต์</Text>
            <Button title="กลับหน้าแรก" onPress={() =>  router.navigate('/')}/>

        <Text>ฟาเรนไฮต์ = {f}°F</Text>

            <TextInput 
            value={c.toString()} 
            onChangeText={(l) => setC(Number(l))}
            style={styles.textinput}
            placeholder="กรอกความยาว"
            />

            <Button title = "คำนวณ" onPress={()=> calSquare()}/>
        </View>

    )
}

const styles = StyleSheet.create({
    container:{
        flex: 1,
        backgroundColor:"pink",
        justifyContent:"center",
        alignItems:"center",
        gap:10
    },
    mainTitle:{
        fontSize:20,
        fontWeight:"700"
    },

    textinput:{
        borderWidth:1 ,  
        width:"80%",
        borderColor:"Black",
        height:40

    }

})