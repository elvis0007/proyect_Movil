import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, FlatList, RefreshControl } from "react-native";
import { getDriverRoutes, Route } from "../services/routes.service";
import Loading from "../components/Loading";
import { COLORS, SHADOWS } from "../constants/colors";

export default function RoutesScreen() {
  const [routes, setRoutes] = useState<Route[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadRoutes = async () => {
    const data = await getDriverRoutes();
    setRoutes(data);
    setLoading(false);
  };

  useEffect(() => {
    loadRoutes();
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    await loadRoutes();
    setRefreshing(false);
  };

  if (loading) return <Loading />;

  const activeRoutes = routes.filter((r) => r.activa);
  const inactiveRoutes = routes.filter((r) => !r.activa);

  const renderRoute = ({ item }: { item: Route }) => (
    <View style={[styles.routeCard, !item.activa && styles.routeCardInactive]}>
      <View style={styles.routeHeader}>
        <View style={styles.routeInfo}>
          <Text style={styles.routeName}>{item.nombre}</Text>
          <View style={styles.statusBadge}>
            <View style={[styles.statusDot, item.activa && styles.statusDotActive]} />
            <Text style={styles.statusText}>
              {item.activa ? "Activa" : "Inactiva"}
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.routeDetails}>
        <View style={styles.routeRow}>
          <Text style={styles.routeLabel}> Origen:</Text>
          <Text style={styles.routeValue}>{item.origen}</Text>
        </View>
        <View style={styles.routeRow}>
          <Text style={styles.routeLabel}> Destino:</Text>
          <Text style={styles.routeValue}>{item.destino}</Text>
        </View>
        <View style={styles.routeStats}>
          <View style={styles.stat}>
            <Text style={styles.routeValue}>Distancia</Text>
            <Text style={styles.statText}>{item.distancia} km</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.routeValue}>Tiempo</Text>
            <Text style={styles.statText}>{item.duracionEstimada}</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.routeValue}>Dia</Text>
            <Text style={styles.statText}>{item.frecuencia}</Text>
          </View>
        </View>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Mis rutas</Text>
        <Text style={styles.subtitle}>
          {activeRoutes.length} {activeRoutes.length === 1 ? "ruta activa" : "rutas activas"}
        </Text>
      </View>

      <FlatList
        data={routes}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderRoute}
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
            <Text style={styles.emptyIcon}></Text>
            <Text style={styles.emptyText}>No hay rutas asignadas</Text>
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
  listContent: {
    padding: 20,
    paddingTop: 8,
  },
  routeCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    ...SHADOWS.light,
  },
  routeCardInactive: {
    opacity: 0.7,
  },
  routeHeader: {
    marginBottom: 16,
  },
  routeInfo: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  routeName: {
    fontSize: 20,
    fontWeight: "bold",
    color: COLORS.text,
    flex: 1,
  },
  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.lightGray,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.textSecondary,
    marginRight: 6,
  },
  statusDotActive: {
    backgroundColor: COLORS.success,
  },
  statusText: {
    fontSize: 12,
    fontWeight: "600",
    color: COLORS.text,
  },
  routeDetails: {
    gap: 12,
  },
  routeRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  routeLabel: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginRight: 8,
    width: 80,
  },
  routeValue: {
    fontSize: 16,
    fontWeight: "600",
    color: COLORS.text,
    flex: 1,
  },
  routeStats: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 8,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  stat: {
    alignItems: "center",
  },
  statIcon: {
    fontSize: 20,
    marginBottom: 4,
  },
  statText: {
    fontSize: 12,
    color: COLORS.textSecondary,
    textAlign: "center",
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
