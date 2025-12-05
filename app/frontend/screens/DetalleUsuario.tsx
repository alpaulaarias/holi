import { RouteProp, useRoute } from '@react-navigation/native';
import React, { useEffect, useState } from 'react';
import { Alert, StyleSheet, Text, View, ActivityIndicator } from 'react-native';
import { StackParamList } from '../types/types';

type DetalleUsuarioRouteProp = RouteProp<StackParamList, 'DetalleUsuario'>;

export default function DetalleUsuarioPantalla() {
  const route = useRoute<DetalleUsuarioRouteProp>();
  const { userData } = route.params; 
  const [detalle, setDetalle] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // 🚀 URL de tu backend
  const API = "http://192.168.100.103:3000"; 
  // ⚠ Usa la IP de tu PC (ipconfig → IPv4)
  // No uses localhost con Expo

  // ============================================================
  // 1️⃣ Cargar datos del usuario desde el backend
  // ============================================================
  const fetchUser = async () => {
    try {
      const response = await fetch(`${API}/api/qr/scan`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: userData.id,
          cedula: userData.cedula,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        Alert.alert("Error", data.error || "No se encontró usuario.");
        return;
      }

      setDetalle(data);

      // Después de obtener el usuario → asistencia
      await registrarAsistencia(data.id);

    } catch (error) {
      Alert.alert("Error", "No se pudo conectar al servidor.");
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  // ============================================================
  // 2️⃣ Registrar asistencia
  // ============================================================
  const registrarAsistencia = async (userId: string) => {
    try {
      await fetch(`${API}/api/attendance`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_id: userId,
          device_info: "Entrada desde App Expo",
        }),
      });
    } catch (error) {
      console.log("Error al registrar asistencia", error);
    }
  };

  useEffect(() => {
    fetchUser();
  }, []);

  if (loading) {
    return (
      <View style={styles.resultContainer}>
        <ActivityIndicator size="large" color="#006D77" />
        <Text style={styles.centerText}>Validando usuario...</Text>
      </View>
    );
  }

  if (!detalle) {
    return (
      <View style={styles.resultContainer}>
        <Text style={styles.centerText}>No se pudo cargar la información.</Text>
      </View>
    );
  }

  return (
    <View style={styles.resultContainer}>
      <Text style={styles.title}>👤 Usuario Verificado</Text>

      <View style={styles.detailsBox}>
        <Text style={styles.detailText}>ID: {detalle.id}</Text>
        <Text style={styles.detailText}>Cédula: {detalle.cedula}</Text>
        <Text style={styles.detailText}>Nombre: {detalle.first_name} {detalle.last_name}</Text>
        <Text style={styles.detailText}>Correo: {detalle.email}</Text>

        <Text style={[styles.detailText, styles.verification]}>
          ✓ Asistencia registrada
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  resultContainer: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
  },
  centerText: {
    fontSize: 18,
    marginTop: 12,
    color: "#777",
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 25,
    color: "#006D77",
  },
  detailsBox: {
    backgroundColor: "#fff",
    width: "90%",
    padding: 20,
    borderRadius: 10,
    elevation: 4,
  },
  detailText: {
    fontSize: 16,
    marginBottom: 10,
  },
  verification: {
    marginTop: 10,
    textAlign: "center",
    color: "green",
    fontWeight: "bold",
  },
});
