import {Button, Text, View} from "react-native";

export default function Galeria() {
    return (
        <View style={styles.container}>
            <Text Nossos Gatos></Text>
            <Button title={"Voltar para espécie"} onPress={function(){
                navigation.navigate("Especie")
            }} />
        </View>
    )
}