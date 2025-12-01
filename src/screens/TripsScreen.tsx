// src/screens/TripsScreen.tsx
import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, FlatList, RefreshControl, TouchableOpacity } from "react-native";
import { getTodayTrips, Trip } from "../services/trips.service";
import TicketCard from "../components/TicketCard";
import Loading from "../components/Loading";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import type { RootStackParamList } from "../navigation/types";
import { COLORS, SHADOWS } from "../constants/colors";

type TripsNav = NativeStackNavigationProp<RootStackParamList, "Trips">;

export default function TripsScreen() {
  const [trips, setTrips] = useState<Trip[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const navigation = useNavigation<TripsNav>();

  const loadTrips = async () => {
    const data = await getTodayTrips();
    setTrips(data);
    setLoading(false);
  };

  useEffect(() => {
    loadTrips();
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    await loadTrips();
    setRefreshing(false);
  };

  const canStartTrip = (trip: Trip) =>
    !(trip.origen === "Quito" && trip.destino === "Ibarra");

  if (loading) return <Loading />;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Viajes de hoy</Text>
        <Text style={styles.subtitle}>
          {trips.length} {trips.length === 1 ? "viaje programado" : "viajes programados"}
        </Text>
      </View>

      {trips.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyIcon}></Text>
          <Text style={styles.emptyText}>No tienes viajes programados para hoy</Text>
          <Text style={styles.emptySubtext}>Los viajes aparecerán aquí cuando estén asignados</Text>
        </View>
      ) : (
        <FlatList
          data={trips}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <View>
              <TicketCard
                trip={item}
                onPress={() =>
                  navigation.navigate("TripDetail", { tripId: item.id })
                }
              />
              {canStartTrip(item) && (
                <TouchableOpacity
                  style={styles.startTripButton}
                  onPress={() => navigation.navigate("Map")}
                >
                  <Text style={styles.startTripButtonText}>Iniciar viaje</Text>
                </TouchableOpacity>
              )}
            </View>
          )}
          contentContainerStyle={styles.listContent}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              colors={[COLORS.primary]}
            />
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.lightGray,
  },
  header: {
    padding: 20,
    paddingBottom: 12,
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
  listContent: {
    padding: 20,
    paddingTop: 8,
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
  startTripButton: {
    backgroundColor: COLORS.primary,
    borderRadius: 12,
    padding: 16,
    alignItems: "center",
    marginTop: -8,
    marginBottom: 16,
    marginHorizontal: 0,
    ...SHADOWS.medium,
  },
  startTripButtonText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: "bold",
  },
});
