import React, { useState, useEffect } from 'react';
import { Text, View, Button, StyleSheet, Alert } from 'react-native';
import { BarCodeScanner, BarCodeScannerResult } from 'expo-barcode-scanner';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { StackParamList } from '../types/types';

type NavigationProp = NativeStackNavigationProp<StackParamList, 'EscanerQr'>;

export default function EscanerQr() {
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [scanned, setScanned] = useState(false);

  const navigation = useNavigation<NavigationProp>();

  // Solicitar permisos la primera vez
  useEffect(() => {
    (async () => {
      const { status } = await BarCodeScanner.requestPermissionsAsync();
      setHasPermission(status === 'granted');
    })();
  }, []);

  // Manejo del QR escaneado
  const handleBarCodeScanned = ({ data }: BarCodeScannerResult) => {
    setScanned(true);

    try {
      const parsed = JSON.parse(data);

      if (!parsed.id || !parsed.cedula) {
        Alert.alert('QR inválido', 'El código escaneado no contiene datos válidos.');
        return;
      }

      // Navegamos y enviamos los datos
      navigation.navigate('DetalleUsuario', {
        userData: {
          id: parsed.id,
          cedula: parsed.cedula,
        },
      });
    } catch (error) {
      Alert.alert('Error', 'El QR no contiene un JSON válido.');
    }
  };

  if (hasPermission === null) {
    return <Text style={styles.text}>Solicitando permisos...</Text>;
  }

  if (hasPermission === false) {
    return <Text style={styles.text}>Permiso para usar la cámara denegado 😞</Text>;
  }

  return (
    <View style={styles.container}>
      <BarCodeScanner
        style={StyleSheet.absoluteFillObject}
        onBarCodeScanned={scanned ? undefined : handleBarCodeScanned}
      />

      {scanned && (
        <View style={styles.buttonContainer}>
          <Button title="Escanear de nuevo" onPress={() => setScanned(false)} />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
  },
  text: {
    fontSize: 18,
    padding: 20,
  },
  buttonContainer: {
    position: 'absolute',
    bottom: 40,
    alignSelf: 'center',
  },
});
