
import {createNativeStackNavigator,} from "@react-navigation/native-stack";
import {NavigationContainer} from "@react-navigation/native";
import Home from "./telas/Home";
import Contato from "./telas/Contato";
import Especies from "./telas/Especies";
import Galeria from "./telas/Galeria";

const Stack = createNativeStackNavigator()


export default function App(){
    return (
        <NavigationContainer>
            <Stack.Navigator>
                <Stack.Screen name={"Home"} component={Home} />
                <Stack.Screen name={"Curiosidades"} component={Contato} />
                <Stack.Screen name={"Espécies"} component={Especies} />
                <Stack.Screen name={"Galeria"} component={Galeria} />
            </Stack.Navigator>
        </NavigationContainer>

    )
}