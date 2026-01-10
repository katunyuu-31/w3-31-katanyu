import { View ,Text , Button , StyleSheet , TextInput} from "react-native";
import { useState } from "react";
import { useRouter } from "expo-router";


export default function Square(){

    const router = useRouter()

    const [width, setWidth] = useState(0)
    const [lenght, setLenght] = useState(0)
    const [area, setArea] = useState(0)

     function calSquare(){
        let result = width * lenght
        setArea(result)
     
}
    return(
        <View style={styles.container}>
            <Text style={styles.mainTitle}>คำนวญ พื้นที่</Text>
            <Button title="กลับหน้าแรก" onPress={() =>  router.navigate('/')}/>

        <Text>กว้าง {width} ชม. ยาว {lenght} ชม. พื้นที่ {area} ตร.ซม.</Text>

            <TextInput 
            style={styles.textinput} 
            placeholder="กรอกความกว้าง"
            value={width.toString()}
            onChangeText={(w) => setWidth(Number(w))}/>

            <TextInput 
            value={lenght.toString()} 
            onChangeText={(l) => setLenght(Number(l))}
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
        backgroundColor:"skyblue",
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