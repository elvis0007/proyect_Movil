// src/screens/ScannerScreen.tsx
import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  Animated,
} from "react-native";
import { useNavigation, useRoute, RouteProp } from "@react-navigation/native";
import type { RootStackParamList } from "../navigation/types";
import { COLORS, SHADOWS } from "../constants/colors";
import { getTripById, markSeatBoarded } from "../services/trips.service";

// Cámara
import { Camera, useCameraDevices } from "react-native-vision-camera";

type ScannerRoute = RouteProp<RootStackParamList, "Scanner">;

export default function ScannerScreen() {
  const navigation = useNavigation();
  const route = useRoute<ScannerRoute>();
  const tripId = route.params?.tripId;

  const [scanning, setScanning] = useState(false);
  const [cameraActive, setCameraActive] = useState(false);
  const [lastScanned, setLastScanned] = useState<string | null>(null);
  const [scanAnimation] = useState(new Animated.Value(0));
  const [scanCount, setScanCount] = useState(0);

  // Obtener dispositivos de cámara
  const devices = useCameraDevices();
  const device = devices?.find((d) => d.position === "back") || null;

  // Pedir permisos al entrar
  useEffect(() => {
    const requestPermission = async () => {
      const status = await Camera.requestCameraPermission();

      if (status === "denied") {
        Alert.alert(
          "Permiso requerido",
          "Debes permitir el acceso a la cámara para usar el escáner"
        );
        return;
      }

      setCameraActive(true);
    };

    requestPermission();
  }, []);

  // Animación de la línea
  useEffect(() => {
    if (scanning) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(scanAnimation, {
            toValue: 1,
            duration: 1500,
            useNativeDriver: true,
          }),
          Animated.timing(scanAnimation, {
            toValue: 0,
            duration: 1500,
            useNativeDriver: true,
          }),
        ])
      ).start();
    }
  }, [scanning]);

  // Simulación del escaneo QR
  const simulateScan = async () => {
    if (!tripId) {
      Alert.alert("Error", "No se encontró información del viaje");
      return;
    }

    setScanning(true);

    setTimeout(async () => {
      try {
        const trip = await getTripById(tripId);

        let seatsToBoard: number[] = [];
        let message = "";

        // PRIMER ESCANEO → 19
        if (scanCount === 0) {
          const s19 = trip.seats.find((s) => s.numero === 19);
          if (s19 && s19.estado !== "VENDIDO_ABORDO") {
            seatsToBoard = [19];
            message = "Pasajero del asiento 19 marcado como a bordo";
          }
        }

        // SEGUNDO ESCANEO → 20, 21 y 22
        else if (scanCount === 1) {
          const targetSeats = [20, 21, 22];
          seatsToBoard = trip.seats
            .filter(
              (s) => targetSeats.includes(s.numero) && s.estado !== "VENDIDO_ABORDO"
            )
            .map((s) => s.numero);

          if (seatsToBoard.length > 0) {
            message = `Pasajeros de asientos ${seatsToBoard.join(
              ", "
            )} marcados como a bordo`;
          }
        }

        // SIGUIENTES ESCANEOS → siguiente pendiente
        else {
          const pending = trip.seats.find(
            (s) => s.estado === "VENDIDO_NO_LLEGA"
          );

          if (pending) {
            seatsToBoard = [pending.numero];
            message = `Pasajero del asiento ${pending.numero} marcado como a bordo`;
          }
        }

        if (seatsToBoard.length === 0) {
          Alert.alert("Info", "No hay pasajeros pendientes");
          setScanning(false);
          return;
        }

        // Actualizar asientos
        let updated = trip;
        for (const num of seatsToBoard) {
          updated = await markSeatBoarded(updated, num);
        }

        setLastScanned(`Asientos: ${seatsToBoard.join(", ")}`);
        setScanCount((prev) => prev + 1);

        Alert.alert("Escaneo exitoso", message, [
          { text: "Seguir escaneando" },
          {
            text: "Ver viaje",
            onPress: () => navigation.goBack(),
          },
        ]);

        setScanning(false);
      } catch (error) {
        console.log(error);
        Alert.alert("Error", "No se pudo procesar el escaneo");
        setScanning(false);
      }
    }, 2000);
  };

  const scanOpacity = scanAnimation.interpolate({
    inputRange: [0, 1],
    outputRange: [0.3, 1],
  });

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.title}>Escáner de QR</Text>
        <Text style={styles.subtitle}>Apunta al código QR del boleto</Text>
      </View>

      {/* ÁREA DEL ESCÁNER */}
      <View style={styles.scannerArea}>
        <View style={styles.scannerFrame}>
          {/* CÁMARA */}
          {cameraActive && device && (
            <Camera
              style={StyleSheet.absoluteFill}
              device={device}
              isActive={cameraActive}
            />
          )}

          {/* ESQUINAS */}
          <View style={[styles.corner, styles.topLeft]} />
          <View style={[styles.corner, styles.topRight]} />
          <View style={[styles.corner, styles.bottomLeft]} />
          <View style={[styles.corner, styles.bottomRight]} />

          {/* LÍNEA ANIMADA */}
          {scanning && (
            <Animated.View
              style={[styles.scanLine, { opacity: scanOpacity }]}
            />
          )}
        </View>

        {!cameraActive && (
          <Text style={styles.instructionText}>
            Otorga permiso para activar la cámara
          </Text>
        )}
      </View>

      {/* ÚLTIMO ESCANEADO */}
      {lastScanned && (
        <View style={styles.lastScanned}>
          <Text style={styles.lastScannedLabel}>Último escaneado:</Text>
          <Text style={styles.lastScannedValue}>{lastScanned}</Text>
        </View>
      )}

      {/* BOTONES */}
      <View style={styles.actions}>
        <TouchableOpacity
          style={[styles.scanButton, scanning && styles.scanButtonDisabled]}
          onPress={simulateScan}
          disabled={scanning}
        >
          <Text style={styles.scanButtonIcon}>📷</Text>
          <Text style={styles.scanButtonText}>
            {scanning ? "Escaneando..." : "Escanear QR"}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.infoButton}
          onPress={() =>
            Alert.alert(
              "Información",
              "Esta es una simulación de escaneo QR. En producción se leerá un QR real."
            )
          }
        >
          <Text style={styles.infoButtonText}>ℹ️ Información</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

// ------------------------------------
// ESTILOS
// ------------------------------------
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.lightGray,
  },
  header: {
    backgroundColor: COLORS.white,
    padding: 20,
    ...SHADOWS.light,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
  },
  subtitle: {
    fontSize: 16,
    color: COLORS.textSecondary,
  },
  scannerArea: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  scannerFrame: {
    width: 300,
    height: 300,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: COLORS.primary,
    overflow: "hidden",
    position: "relative",
  },
  corner: {
    position: "absolute",
    width: 30,
    height: 30,
    borderColor: COLORS.primary,
  },
  topLeft: {
    top: -2,
    left: -2,
    borderTopWidth: 4,
    borderLeftWidth: 4,
  },
  topRight: {
    top: -2,
    right: -2,
    borderTopWidth: 4,
    borderRightWidth: 4,
  },
  bottomLeft: {
    bottom: -2,
    left: -2,
    borderBottomWidth: 4,
    borderLeftWidth: 4,
  },
  bottomRight: {
    bottom: -2,
    right: -2,
    borderBottomWidth: 4,
    borderRightWidth: 4,
  },
  scanLine: {
    position: "absolute",
    width: "100%",
    height: 3,
    backgroundColor: COLORS.primary,
    top: 0,
  },
  instructionText: {
    marginTop: 10,
    fontSize: 14,
    color: COLORS.textSecondary,
  },
  lastScanned: {
    backgroundColor: COLORS.white,
    padding: 16,
    borderRadius: 12,
    margin: 16,
    ...SHADOWS.light,
  },
  lastScannedLabel: {
    fontSize: 14,
    color: COLORS.textSecondary,
  },
  lastScannedValue: {
    fontSize: 18,
    fontWeight: "bold",
    color: COLORS.primary,
  },
  actions: {
    padding: 20,
    gap: 12,
  },
  scanButton: {
    backgroundColor: COLORS.primary,
    padding: 20,
    borderRadius: 16,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  scanButtonDisabled: {
    opacity: 0.6,
  },
  scanButtonIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  scanButtonText: {
    fontSize: 18,
    color: COLORS.white,
    fontWeight: "bold",
  },
  infoButton: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 16,
    padding: 16,
    alignItems: "center",
  },
  infoButtonText: {
    fontSize: 16,
    color: COLORS.text,
  },
});
