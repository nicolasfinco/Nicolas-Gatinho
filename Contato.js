import {View, StyleSheet, Text, Button,} from "react-native";

export default function Contato({ navigation }) {
    return (
        <View style={styles.container}>
            <Text em contato></Text>
            <Button title={"Home Voltar"} onPress={function(){
                navigation.navigate("Especie")
            }} />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#F5FCFF',

    }
})