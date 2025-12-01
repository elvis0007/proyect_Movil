// src/screens/TripDetailScreen.tsx
import React, { useEffect, useState, useCallback } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from "react-native";
import { RouteProp, useRoute, useNavigation, useFocusEffect } from "@react-navigation/native"; // ⭐ AGREGADO useFocusEffect
import type { RootStackParamList } from "../navigation/types";
import {
  getTripById,
  Trip,
  Seat,
  markSeatBoarded,
} from "../services/trips.service";
import Loading from "../components/Loading";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { COLORS, SHADOWS } from "../constants/colors";
import { useAuth } from "../context/AuthContext";

type DetailRoute = RouteProp<RootStackParamList, "TripDetail">;
type DetailNav = NativeStackNavigationProp<RootStackParamList, "TripDetail">;

export default function TripDetailScreen() {
  const route = useRoute<DetailRoute>();
  const navigation = useNavigation<DetailNav>();
  const { tripId } = route.params;
  const { driver } = useAuth();

  const [trip, setTrip] = useState<Trip | null>(null);
  const [loading, setLoading] = useState(true);

  // ⭐ FUNCIÓN QUE CARGA EL VIAJE (se llama en foco y al iniciar)
  const loadTrip = async () => {
    const t = await getTripById(tripId);
    setTrip(t);
    setLoading(false);
  };

  // ⭐ CARGA INICIAL
  useEffect(() => {
    loadTrip();
  }, [tripId]);

  // ⭐ SE EJECUTA CADA VEZ QUE REGRESAS DESDE EL ESCÁNER
  useFocusEffect(
    useCallback(() => {
      loadTrip();
    }, [tripId])
  );

  if (loading || !trip) return <Loading />;

  const pasajerosAbordo = trip.seats.filter((s) => s.estado === "VENDIDO_ABORDO").length;
  const pasajerosPendientes = trip.seats.filter((s) => s.estado === "VENDIDO_NO_LLEGA").length;
  const porcentaje = Math.round((pasajerosAbordo / trip.capacidad) * 100);

  const handleFakeScan = async () => {
    const seatToBoard = trip.seats.find(
      (s) => s.estado === "VENDIDO_NO_LLEGA"
    );
    if (!seatToBoard) {
      Alert.alert("Info", "No hay pasajeros pendientes por abordar");
      return;
    }

    const updated = await markSeatBoarded(trip, seatToBoard.numero);
    setTrip(updated);
    Alert.alert("Éxito", `Pasajero del asiento ${seatToBoard.numero} marcado como a bordo`);
  };

  const renderSeat = (seat: Seat) => {
    let bg = COLORS.lightGray;
    let textColor = COLORS.text;

    if (seat.estado === "VACIO") {
      bg = "#D1FAE5";
      textColor = COLORS.success;
    } else if (seat.estado === "VENDIDO_NO_LLEGA") {
      bg = "#FEE2E2";
      textColor = COLORS.error;
    } else if (seat.estado === "VENDIDO_ABORDO") {
      bg = COLORS.primary;
      textColor = COLORS.white;
    } else if (seat.estado === "NO_VENDIDO") {
      bg = COLORS.white;
      textColor = COLORS.textSecondary;
    }

    return (
      <View key={seat.numero} style={[styles.seat, { backgroundColor: bg }]}>
        <Text style={[styles.seatText, { color: textColor }]}>{seat.numero}</Text>
      </View>
    );
  };

  const createRows = (seats: Seat[]) => {
    const columns = 4;
    const rows: Seat[][] = [];
    for (let i = 0; i < seats.length; i += columns) {
      rows.push(seats.slice(i, i + columns));
    }
    return rows;
  };

  const seatsPrimerPiso = trip.seats.filter((s) => s.numero <= 20);
  const seatsSegundoPiso = trip.seats.filter((s) => s.numero > 20);

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <View style={styles.routeHeader}>
          <Text style={styles.origin}>{trip.origen}</Text>
          <Text style={styles.arrow}>→</Text>
          <Text style={styles.destination}>{trip.destino}</Text>
        </View>
        <Text style={styles.time}> Salida: {trip.horaSalida}</Text>
      </View>

      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>{pasajerosAbordo}</Text>
          <Text style={styles.statLabel}>A bordo</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>{pasajerosPendientes}</Text>
          <Text style={styles.statLabel}>Pendientes</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>{trip.capacidad}</Text>
          <Text style={styles.statLabel}>Capacidad</Text>
        </View>
      </View>

      <View style={styles.progressContainer}>
        <View style={styles.progressHeader}>
          <Text style={styles.progressLabel}>Ocupación del bus</Text>
          <Text style={styles.progressPercent}>{porcentaje}%</Text>
        </View>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: `${porcentaje}%` }]} />
        </View>
      </View>

      <View style={styles.legend}>
        <Text style={styles.legendTitle}>Estados de los asientos</Text>
        <View style={styles.legendGrid}>
          <View style={styles.legendItem}>
            <View style={[styles.legendSquare, { backgroundColor: COLORS.primary }]} />
            <Text style={styles.legendText}>A bordo</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendSquare, { backgroundColor: "#FEE2E2" }]} />
            <Text style={styles.legendText}>Pendiente</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendSquare, { backgroundColor: "#D1FAE5" }]} />
            <Text style={styles.legendText}>Desabilitado</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendSquare, { backgroundColor: COLORS.white, borderWidth: 1, borderColor: COLORS.border }]} />
            <Text style={styles.legendText}>No vendido</Text>
          </View>
        </View>
      </View>

      <View style={styles.busSection}>
        <Text style={styles.sectionTitle}>Vista del bus</Text>
        {driver?.tipoBus === "dos_pisos" ? (
          <>
            <View style={styles.floorSection}>
              <Text style={styles.floorTitle}>Primer piso</Text>
              <View style={styles.busContainer}>
                {createRows(seatsPrimerPiso).map((row, idx) => (
                  <View key={`piso1-${idx}`} style={styles.row}>
                    {row.map(renderSeat)}
                  </View>
                ))}
              </View>
            </View>
            <View style={styles.floorSection}>
              <Text style={styles.floorTitle}>Segundo piso</Text>
              <View style={styles.busContainer}>
                {createRows(seatsSegundoPiso).map((row, idx) => (
                  <View key={`piso2-${idx}`} style={styles.row}>
                    {row.map(renderSeat)}
                  </View>
                ))}
              </View>
            </View>
          </>
        ) : (
          <View style={styles.busContainer}>
            {createRows(trip.seats).map((row, idx) => (
              <View key={idx} style={styles.row}>
                {row.map(renderSeat)}
              </View>
            ))}
          </View>
        )}
      </View>

      <View style={styles.actions}>
        {!(trip.origen === "Ambato" && trip.destino === "Quito") && (
          <TouchableOpacity style={styles.scanButton} onPress={handleFakeScan}>
            <Text style={styles.scanText}>Simular escaneo QR</Text>
          </TouchableOpacity>
        )}

        <TouchableOpacity
          style={styles.scanButtonSecondary}
          onPress={() => navigation.navigate("Scanner", { tripId })}
        >
          <Text style={styles.scanSecondaryText}>Abrir escáner</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

// (Aquí no modificamos nada del CSS)
// … tus estilos siguen igual …

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.lightGray,
  },
  header: {
    backgroundColor: COLORS.white,
    padding: 20,
    marginBottom: 16,
    ...SHADOWS.light,
  },
  routeHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  origin: {
    fontSize: 24,
    fontWeight: "bold",
    color: COLORS.text,
  },
  arrow: {
    fontSize: 24,
    color: COLORS.primary,
    marginHorizontal: 12,
  },
  destination: {
    fontSize: 24,
    fontWeight: "bold",
    color: COLORS.text,
  },
  time: {
    fontSize: 16,
    color: COLORS.textSecondary,
  },
  statsContainer: {
    flexDirection: "row",
    paddingHorizontal: 20,
    marginBottom: 16,
    gap: 12,
  },
  statCard: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 16,
    alignItems: "center",
    ...SHADOWS.light,
  },
  statValue: {
    fontSize: 32,
    fontWeight: "bold",
    color: COLORS.primary,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 14,
    color: COLORS.textSecondary,
  },
  progressContainer: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 20,
    marginHorizontal: 20,
    marginBottom: 16,
    ...SHADOWS.light,
  },
  progressHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  progressLabel: {
    fontSize: 16,
    fontWeight: "600",
    color: COLORS.text,
  },
  progressPercent: {
    fontSize: 18,
    fontWeight: "bold",
    color: COLORS.primary,
  },
  progressBar: {
    height: 12,
    backgroundColor: COLORS.lightGray,
    borderRadius: 6,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    backgroundColor: COLORS.primary,
    borderRadius: 6,
  },
  legend: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 20,
    marginHorizontal: 20,
    marginBottom: 16,
    ...SHADOWS.light,
  },
  legendTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: COLORS.text,
    marginBottom: 12,
  },
  legendGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 16,
  },
  legendItem: {
    flexDirection: "row",
    alignItems: "center",
    width: "45%",
  },
  legendSquare: {
    width: 20,
    height: 20,
    borderRadius: 4,
    marginRight: 8,
  },
  legendText: {
    fontSize: 14,
    color: COLORS.text,
  },
  busSection: {
    marginHorizontal: 20,
    marginBottom: 16,
  },
  floorSection: {
    marginBottom: 16,
  },
  floorTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: COLORS.textSecondary,
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: COLORS.text,
    marginBottom: 12,
  },
  busContainer: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 16,
    ...SHADOWS.light,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  seat: {
    width: 60,
    height: 40,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  seatText: {
    fontSize: 14,
    fontWeight: "bold",
  },
  actions: {
    paddingHorizontal: 20,
    paddingBottom: 32,
    gap: 12,
  },
  scanButton: {
    backgroundColor: COLORS.primary,
    borderRadius: 16,
    padding: 18,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    ...SHADOWS.medium,
  },
  scanIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  scanText: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: "bold",
  },
  scanButtonSecondary: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 18,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: COLORS.primary,
  },
  scanSecondaryText: {
    color: COLORS.primary,
    fontSize: 18,
    fontWeight: "bold",
  },
});
