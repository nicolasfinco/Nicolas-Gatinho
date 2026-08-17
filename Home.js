import {View, Text, StyleSheet, Button,} from "react-native";

export default function Home({navigation}) {
    return (
        <View>
            <Text>Home</Text>
            <Button title={"Iniciar"} onPress={function(){
                navigation.navigate("Curiosidades");
            }} />

            <Text>
                Apresentandos diversos tipos de gatos fofinhos para você <Image
                source={require("../assets/images-removebg-preview.png")}
                style={styles.imagem}
            />

            </Text>
        </View>
    )
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#fff',
        fontSize: 30,
    }
})