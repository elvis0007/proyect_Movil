import React, { useState, useEffect, useMemo } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  Image,
  Alert,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { COLORS, SHADOWS } from "../constants/colors";
import { getTodayTrips, Trip } from "../services/trips.service";
import { addHistoryTripFromTrip } from "../services/history.service";
import type { RootStackParamList } from "../navigation/types";

const { width } = Dimensions.get("window");

interface Location {
  lat: number;
  lng: number;
  name: string;
  timestamp: Date;
}

const MAPBOX_TOKEN =
  "pk.eyJ1IjoiZWZsb3JlczAyODIiLCJhIjoiY21pbXdmaTlsMGphaDNsb296c3MzbnJwdCJ9.hHeI0Ih6ibFZFqmXsrs43g";

const ORIGIN = { lat: -1.24908, lng: -78.61675 }; // Ambato
const DESTINATION = { lat: -0.18065, lng: -78.46783 }; // Quito
const DISTANCIA_TOTAL_KM = 128;

type MapNav = NativeStackNavigationProp<RootStackParamList, "Map">;

export default function MapScreen() {
  const navigation = useNavigation<MapNav>();
  const [currentTrip, setCurrentTrip] = useState<Trip | null>(null);
  const [currentLocation, setCurrentLocation] = useState<Location | null>(null);
  const [routeProgress, setRouteProgress] = useState(72);
  const [finishing, setFinishing] = useState(false);

  useEffect(() => {
    const loadTrip = async () => {
      const trips = await getTodayTrips();
      if (trips.length > 0) {
        setCurrentTrip(trips[0]);
        setCurrentLocation({
          ...ORIGIN,
          name: trips[0].origen,
          timestamp: new Date(),
        });
      }
    };
    loadTrip();
  }, []);

  const mapDimensions = useMemo(() => {
    const mapWidth = Math.min(Math.round(width * 0.9), 800);
    return { mapWidth, mapHeight: Math.round(mapWidth * 0.6) };
  }, []);

  const mapUrl = useMemo(() => {
    const centerLat = (ORIGIN.lat + DESTINATION.lat) / 2;
    const centerLng = (ORIGIN.lng + DESTINATION.lng) / 2;
  
    // ✔ Ruta correcta
    const path = `path-5+0066ff(${ORIGIN.lng},${ORIGIN.lat};${DESTINATION.lng},${DESTINATION.lat})`;
  
    // ✔ Pin del chofer
    const pinBus = `pin-s-bus+0066ff(${(currentLocation ?? ORIGIN).lng},${(currentLocation ?? ORIGIN).lat})`;
  
    // ✔ Pin destino
    const pinDestino = `pin-s-a+00cc88(${DESTINATION.lng},${DESTINATION.lat})`;
  
    // Unimos todo
    const pins = `${path},${pinBus},${pinDestino}`;
  
    const url = `https://api.mapbox.com/styles/v1/mapbox/outdoors-v12/static/${pins}/${centerLng},${centerLat},7/${mapDimensions.mapWidth}x${mapDimensions.mapHeight}?access_token=${MAPBOX_TOKEN}`;

  
    console.log("FINAL URL =>", url);
  
    return url;
  }, [currentLocation, mapDimensions]);
  
  
  
  

  if (!currentTrip || !currentLocation) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Mapa del recorrido</Text>
        </View>
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyIcon}>📍</Text>
          <Text style={styles.emptyText}>No hay viajes activos</Text>
          <Text style={styles.emptySubtext}>
            El mapa se mostrará cuando tengas un viaje en curso
          </Text>
        </View>
      </View>
    );
  }

  const distanciaRestante = Math.max(
    0,
    Math.round(DISTANCIA_TOTAL_KM * (1 - routeProgress / 100))
  );
  const tiempoRestante = Math.max(0, Math.round((distanciaRestante / 70) * 60)); // 70 km/h aprox

  const handleFinishRoute = () => {
    if (!currentTrip) return;

    Alert.alert(
      "Terminar recorrido",
      "¿Confirmas que ya llegaste a destino? Esto enviará el viaje al historial.",
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Sí, llegamos",
          style: "default",
          onPress: async () => {
            try {
              setFinishing(true);
              const updatedTrip: Trip = {
                ...currentTrip,
                seats: currentTrip.seats.map((seat) =>
                  seat.estado === "VENDIDO_NO_LLEGA"
                    ? { ...seat, estado: "VENDIDO_ABORDO" }
                    : seat
                ),
              };
              setCurrentTrip(updatedTrip);
              setRouteProgress(100);
              await addHistoryTripFromTrip(updatedTrip);
              Alert.alert(
                "Recorrido finalizado",
                "El viaje fue enviado al historial.",
                [
                  {
                    text: "Ver historial",
                    onPress: () => navigation.navigate("History"),
                  },
                ]
              );
            } finally {
              setFinishing(false);
            }
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Mapa del recorrido</Text>
        <Text style={styles.subtitle}>
          {currentTrip.origen} → {currentTrip.destino}
        </Text>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.mapContainer}>
          <View style={styles.mapWrapper}>
            <Image
              source={{ uri: mapUrl }}
              style={[styles.mapImage, { height: mapDimensions.mapHeight }]}
            />
            <View style={styles.mapOverlay}>
              <Text style={styles.mapText}>Ruta</Text>
              
            </View>
          </View>

          
        </View>

       

       

        <TouchableOpacity
          style={[styles.finishButton, finishing && styles.finishButtonDisabled]}
          onPress={handleFinishRoute}
          disabled={finishing}
        >
          <Text style={styles.finishButtonText}>
            {finishing ? "Enviando al historial..." : "Terminar recorrido"}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.lightGray,
  },
  scrollView: {
    flex: 1,
  },
  header: {
    padding: 20,
    paddingBottom: 12,
    backgroundColor: COLORS.white,
    ...SHADOWS.light,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: COLORS.text,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: COLORS.textSecondary,
  },
  mapContainer: {
    margin: 20,
    marginBottom: 16,
  },
  mapWrapper: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    overflow: "hidden",
    ...SHADOWS.light,
  },
  mapImage: {
    width: "100%",
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },
  mapOverlay: {
    padding: 16,
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  mapText: {
    fontSize: 18,
    fontWeight: "bold",
    color: COLORS.text,
    marginBottom: 4,
  },
  mapSubtext: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },
  routeInfo: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 20,
    marginTop: 16,
    ...SHADOWS.light,
  },
  routePoint: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  pointDot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    marginRight: 12,
  },
  pointOrigin: {
    backgroundColor: COLORS.success,
  },
  pointDestination: {
    backgroundColor: COLORS.primary,
  },
  pointInfo: {
    flex: 1,
  },
  pointLabel: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginBottom: 2,
  },
  pointName: {
    fontSize: 16,
    fontWeight: "600",
    color: COLORS.text,
  },
  pointMeta: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },
  routeLine: {
    marginVertical: 16,
    paddingLeft: 14,
  },
  routeProgressBar: {
    height: 8,
    backgroundColor: COLORS.lightGray,
    borderRadius: 4,
    overflow: "hidden",
    marginBottom: 8,
  },
  routeProgressFill: {
    height: "100%",
    backgroundColor: COLORS.primary,
    borderRadius: 4,
  },
  routeProgressText: {
    fontSize: 14,
    color: COLORS.textSecondary,
    textAlign: "center",
  },
  locationCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 20,
    marginHorizontal: 20,
    marginBottom: 16,
    ...SHADOWS.light,
  },
  locationTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: COLORS.text,
    marginBottom: 12,
  },
  locationDetails: {
    gap: 8,
  },
  locationRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  locationLabel: {
    fontSize: 14,
    color: COLORS.textSecondary,
  },
  locationValue: {
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.text,
  },
  statsContainer: {
    flexDirection: "row",
    paddingHorizontal: 20,
    marginBottom: 32,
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
  statIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  statValue: {
    fontSize: 20,
    fontWeight: "bold",
    color: COLORS.primary,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: COLORS.textSecondary,
    textAlign: "center",
  },
  finishButton: {
    backgroundColor: COLORS.primary,
    padding: 18,
    borderRadius: 16,
    marginHorizontal: 20,
    marginBottom: 32,
    alignItems: "center",
    ...SHADOWS.medium,
  },
  finishButtonDisabled: {
    opacity: 0.7,
  },
  finishButtonText: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: "bold",
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 40,
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  emptyText: {
    fontSize: 20,
    fontWeight: "bold",
    color: COLORS.text,
    marginBottom: 8,
    textAlign: "center",
  },
  emptySubtext: {
    fontSize: 14,
    color: COLORS.textSecondary,
    textAlign: "center",
  },
});  