import {Button, Text, View} from "react-native";

export default function Especies( {Navigation} ) {
    return (
        <View style={styles.container}>
            <Text Ver espécies></Text>
            <Button title={"Voltar para Galeria"} onPress={function(){
                navigation.navigate("Galeria")
            }} />
        </View>
    )
}

