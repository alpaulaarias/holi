import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React, { useContext } from "react";

import { UserContext } from "./frontend/services/UserContext";
import { UserProvider } from "./frontend/services/UserProvider";
import { StackParamList } from "./frontend/types/types";

import DetalleUsuario from "./frontend/screens/DetalleUsuario"; // CORREGIDO
import EscanerQr from "./frontend/screens/EscanerQr";
import Formulario from "./frontend/screens/Formulario";
import PresentacionPantalla from "./frontend/screens/PresentacionPantalla";

const Stack = createNativeStackNavigator<StackParamList>();

const MainNavigator = () => {
  const { user } = useContext(UserContext);

  return (
    <Stack.Navigator screenOptions={{ headerShown: false, animation: "fade" }}>
      
      {!user && (
        <Stack.Screen
          name="PresentacionPantalla"
          component={PresentacionPantalla}
        />
      )}

      <Stack.Screen name="Formulario" component={Formulario} />
      <Stack.Screen name="EscanerQr" component={EscanerQr} />
      <Stack.Screen name="DetalleUsuario" component={DetalleUsuario} /> 
    </Stack.Navigator>
  );
};

export default function App() {
  return (
    <UserProvider>
      <NavigationContainer>
        <MainNavigator />
      </NavigationContainer>
    </UserProvider>
  );
}
