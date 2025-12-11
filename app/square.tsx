import { View ,Text , Button , StyleSheet , TextInput} from "react-native";
import { useState } from "react";


export default function Square(){

    const [width, setWidth] = useState(0)
    const [lenght, setLenght] = useState(0)
    const [area, setArea] = useState(0)

    return(
        <View style={styles.container}>
            <Text style={styles.mainTitle}>คำนวญพื้นที่ 4เหลี่ยม</Text>
            <Button title="กลับหน้าแรก" />

            <TextInput 
            style={styles.textinput} 
            placeholder="กรอกความกว้าา"
            value={width.toString()}
            onChangeText={(w) => setWidth(Number(w))}/>

            <TextInput style={styles.textinput} placeholder="กรอกความยาว"/>

            <button title = "คำนวณ"/>
        </View>

    )
}

const styles = StyleSheet.create({
    container:{
        flex: 1,
        backgroundColor:"Green",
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
        borderColor:"red",
        height:40

    }

})