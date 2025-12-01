import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, FlatList, RefreshControl } from "react-native";
import { getTripHistory, HistoryTrip } from "../services/history.service";
import Loading from "../components/Loading";
import { COLORS, SHADOWS } from "../constants/colors";

export default function HistoryScreen() {
  const [trips, setTrips] = useState<HistoryTrip[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadHistory = async () => {
    const data = await getTripHistory();
    setTrips(data);
    setLoading(false);
  };

  useEffect(() => {
    loadHistory();
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    await loadHistory();
    setRefreshing(false);
  };

  if (loading) return <Loading />;

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) {
      return "Hoy";
    } else if (date.toDateString() === yesterday.toDateString()) {
      return "Ayer";
    } else {
      return date.toLocaleDateString("es-ES", {
        day: "numeric",
        month: "short",
        year: "numeric",
      });
    }
  };

  const getStatusColor = (estado: string) => {
    switch (estado) {
      case "COMPLETADO":
        return COLORS.success;
      case "CANCELADO":
        return COLORS.error;
      case "EN_CURSO":
        return COLORS.primary;
      default:
        return COLORS.textSecondary;
    }
  };

  const renderTrip = ({ item }: { item: HistoryTrip }) => (
    <View style={styles.tripCard}>
      <View style={styles.tripHeader}>
        <View style={styles.tripRoute}>
          <Text style={styles.tripOrigin}>{item.origen}</Text>
          <Text style={styles.tripArrow}>→</Text>
          <Text style={styles.tripDestination}>{item.destino}</Text>
        </View>
        <View style={[styles.statusBadge, { backgroundColor: getStatusColor(item.estado) + "20" }]}>
          <Text style={[styles.statusText, { color: getStatusColor(item.estado) }]}>
            {item.estado.replace("_", " ")}
          </Text>
        </View>
      </View>

      <View style={styles.tripDate}>
        <Text style={styles.dateIcon}></Text>
        <Text style={styles.dateText}>{formatDate(item.fecha)}</Text>
      </View>

      <View style={styles.tripInfo}>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}> H- Salida:</Text>
          <Text style={styles.infoValue}>{item.horaSalida}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}> Llegada:</Text>
          <Text style={styles.infoValue}>{item.horaLLegada}</Text>
        </View>
      </View>

      <View style={styles.tripStats}>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{item.pasajeros}/{item.capacidad}</Text>
          <Text style={styles.statLabel}>Pasajeros</Text>
        </View>
      </View>
    </View>
  );

  const totalTrips = trips.length;
  const totalPasajeros = trips.reduce((sum, t) => sum + t.pasajeros, 0);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Historial de viajes</Text>
        <Text style={styles.subtitle}>{totalTrips} viajes registrados</Text>
      </View>

     

      <FlatList
        data={trips}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderTrip}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={[COLORS.primary]}
          />
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyIcon}>📋</Text>
            <Text style={styles.emptyText}>No hay viajes en el historial</Text>
          </View>
        }
      />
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
  summary: {
    flexDirection: "row",
    paddingHorizontal: 20,
    marginBottom: 16,
    gap: 12,
  },
  summaryCard: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 20,
    alignItems: "center",
    ...SHADOWS.light,
  },
  summaryValue: {
    fontSize: 24,
    fontWeight: "bold",
    color: COLORS.primary,
    marginBottom: 4,
  },
  summaryLabel: {
    fontSize: 14,
    color: COLORS.textSecondary,
  },
  listContent: {
    padding: 20,
    paddingTop: 8,
  },
  tripCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    ...SHADOWS.light,
  },
  tripHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  tripRoute: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  tripOrigin: {
    fontSize: 18,
    fontWeight: "bold",
    color: COLORS.text,
  },
  tripArrow: {
    fontSize: 18,
    color: COLORS.primary,
    marginHorizontal: 8,
  },
  tripDestination: {
    fontSize: 18,
    fontWeight: "bold",
    color: COLORS.text,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  statusText: {
    fontSize: 12,
    fontWeight: "600",
  },
  tripDate: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  dateIcon: {
    fontSize: 16,
    marginRight: 8,
  },
  dateText: {
    fontSize: 14,
    color: COLORS.textSecondary,
  },
  tripInfo: {
    marginBottom: 12,
    gap: 8,
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  infoLabel: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginRight: 8,
    width: 100,
  },
  infoValue: {
    fontSize: 16,
    fontWeight: "600",
    color: COLORS.text,
  },
  tripStats: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  statItem: {
    alignItems: "center",
    flex: 1,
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
  },
  statDivider: {
    width: 1,
    backgroundColor: COLORS.border,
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
    fontSize: 18,
    color: COLORS.textSecondary,
    textAlign: "center",
  },
});
