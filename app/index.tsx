import { useRouter } from "expo-router";
import { Button, StyleSheet, Text, View } from "react-native";

export default function App(){
    const router = useRouter()


    return(
        <View style={styles.container}>
            <Text style={styles.mainTitle}>หน้าเเรก</Text>
            <Button title="คำนวณ พื้นที่"onPress={() =>  router.navigate('/square')}/>
            <Button title="คำนวณ เซลเซียสเป็นฟาเรนไฮต์"onPress={() =>  router.navigate('/c2f')}/>
        </View>

    )
}

const styles = StyleSheet.create({
    container:{
        flex: 1,
        backgroundColor:"Green", 
        justifyContent:"center",
        alignItems:"center",
        gap : 10
    },
    mainTitle:{
        fontSize:20,
        fontWeight:"700"
    }
})