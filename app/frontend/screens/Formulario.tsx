import React, { useState } from "react";
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

// Importación correcta del QR
import QRCode from "react-native-qrcode-svg";

// --- Tipos ---
type StackParamList = {
    registrarUsuario: undefined; 
    Home: undefined;
    MostrarQR: { userData: { nombre: string; cedula: string; correo: string; id: string } }; 
};

type UserData = { 
    nombre: string; 
    cedula: string; 
    correo: string; 
    id: string 
};

// --- Función Simulación de Registro ---
const registrarUsuario = async (datosUsuario: { 
    nombre: string; 
    correo: string; 
    cedula: string; 
    fechaRegistro: string 
}): Promise<string | null> => {

    await new Promise(resolve => setTimeout(resolve, 1000));
    return 'UUID-EJEMPLO-' + Math.floor(Math.random() * 1000);
};

// --- Pantalla ---
const RegistroUsuariosPantalla: React.FC = () => {

    const [nombre, setNombre] = useState("");
    const [cedula, setCedula] = useState("");
    const [correo, setCorreo] = useState("");
    const [userData, setUserData] = useState<UserData | null>(null);

    const guardar = async () => {
        if (!nombre || !cedula || !correo) {
            Alert.alert("Error", "Todos los campos son obligatorios.");
            return;
        }

        try {
            const id = await registrarUsuario({
                nombre,
                correo,
                cedula,
                fechaRegistro: new Date().toISOString(), 
            });

            if (id) {
                setUserData({
                    nombre,
                    cedula,
                    correo,
                    id
                });

                setNombre("");
                setCedula("");
                setCorreo("");

            } else {
                Alert.alert("Error", "No se pudo obtener el ID.");
            }
        } catch (error) {
            Alert.alert("Error", "Hubo un problema registrando el usuario.");
        }
    };

    const volverARegistrar = () => setUserData(null);

    // --- RENDER QR ---
    if (userData) {
        const qrData = JSON.stringify(userData);

        return (
            <View style={style.qrContainerView}>
                <Text style={style.title}>✅ Registro Exitoso</Text>
                <Text style={style.subtitle}>Código QR del Usuario</Text>

                <View style={style.qrBox}>
                    <QRCode
                        value={qrData}
                        size={200}
                        color="black"
                        backgroundColor="white"
                    />
                </View>

                <Text style={style.detailText}>ID: {userData.id}</Text>
                <Text style={style.detailText}>Nombre: {userData.nombre}</Text>

                <TouchableOpacity style={[style.btn, { backgroundColor: '#FF6B6B', marginTop: 30 }]} onPress={volverARegistrar}>
                    <Text style={style.btnText}>Volver a Registrar</Text>
                </TouchableOpacity>
            </View>
        );
    }

    // --- RENDER FORMULARIO ---
    return (
        <View style={style.container}>
            <Text style={style.title}>Registrar Usuario</Text>

            <TextInput
                style={style.input}
                placeholder="Nombre"
                value={nombre}
                onChangeText={setNombre}
            />

            <TextInput
                style={style.input}
                placeholder="Cédula"
                value={cedula}
                onChangeText={setCedula}
                keyboardType="numeric"
            />

            <TextInput
                style={style.input}
                placeholder="Correo"
                value={correo}
                onChangeText={setCorreo}
                keyboardType="email-address"
            />

            <TouchableOpacity style={style.btn} onPress={guardar}>
                <Text style={style.btnText}>Guardar y Generar QR</Text>
            </TouchableOpacity>
        </View>
    );
};

// --- Estilos ---
const style = StyleSheet.create({
    container: { flex: 1, padding: 20, justifyContent: "center" },
    qrContainerView: { flex: 1, padding: 20, justifyContent: "center", alignItems: 'center' },
    title: { fontSize: 24, textAlign: "center", marginBottom: 10, fontWeight: 'bold' },
    subtitle: { fontSize: 18, textAlign: "center", marginBottom: 20, color: '#006D77' },
    input: { borderWidth: 1, borderColor: '#ccc', padding: 10, marginBottom: 15, borderRadius: 5, width: '100%' },
    btn: { backgroundColor: "#006D77", padding: 15, borderRadius: 10, width: '100%', marginTop: 10 },
    btnText: { color: "#fff", textAlign: "center", fontWeight: "bold" },
    qrBox: { marginBottom: 30, padding: 15, backgroundColor: '#fff', borderRadius: 10, elevation: 5 },
    detailText: { fontSize: 16, marginBottom: 5, textAlign: 'center' },
});

export default RegistroUsuariosPantalla;
