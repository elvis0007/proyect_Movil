// src/components/TicketCard.tsx
import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import type { Trip } from "../services/trips.service";
import { COLORS, SHADOWS } from "../constants/colors";

interface Props {
  trip: Trip;
  onPress: () => void;
}

export default function TicketCard({ trip, onPress }: Props) {
  const pasajerosAbordo = trip.seats.filter(s => s.estado === "VENDIDO_ABORDO").length;
  const pasajerosPendientes = trip.seats.filter(s => s.estado === "VENDIDO_NO_LLEGA").length;
  const porcentaje = Math.round((pasajerosAbordo / trip.capacidad) * 100);

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.7}>
      <View style={styles.header}>
        <View style={styles.routeContainer}>
          <Text style={styles.origin}>{trip.origen}</Text>
          <Text style={styles.arrow}>→</Text>
          <Text style={styles.destination}>{trip.destino}</Text>
        </View>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{porcentaje}%</Text>
        </View>
      </View>
      
      <View style={styles.infoRow}>
        <Text style={styles.timeIcon}>🕐</Text>
        <Text style={styles.time}>Salida: {trip.horaSalida}</Text>
      </View>

      <View style={styles.statsRow}>
        <View style={styles.stat}>
          <Text style={styles.statValue}>{pasajerosAbordo}</Text>
          <Text style={styles.statLabel}>A bordo</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.stat}>
          <Text style={styles.statValue}>{pasajerosPendientes}</Text>
          <Text style={styles.statLabel}>Pendientes</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.stat}>
          <Text style={styles.statValue}>{trip.capacidad}</Text>
          <Text style={styles.statLabel}>Capacidad</Text>
        </View>
      </View>

      <View style={styles.progressBar}>
        <View style={[styles.progressFill, { width: `${porcentaje}%` }]} />
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.white,
    padding: 20,
    borderRadius: 16,
    marginBottom: 16,
    ...SHADOWS.light,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  routeContainer: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  origin: {
    fontSize: 20,
    fontWeight: "bold",
    color: COLORS.text,
  },
  arrow: {
    fontSize: 20,
    color: COLORS.primary,
    marginHorizontal: 8,
  },
  destination: {
    fontSize: 20,
    fontWeight: "bold",
    color: COLORS.text,
  },
  badge: {
    backgroundColor: COLORS.primary,
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  badgeText: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: "bold",
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  timeIcon: {
    fontSize: 16,
    marginRight: 8,
  },
  time: {
    fontSize: 16,
    color: COLORS.textSecondary,
  },
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: 16,
    paddingVertical: 12,
    backgroundColor: COLORS.lightGray,
    borderRadius: 12,
  },
  stat: {
    alignItems: "center",
    flex: 1,
  },
  statValue: {
    fontSize: 24,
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
  progressBar: {
    height: 8,
    backgroundColor: COLORS.lightGray,
    borderRadius: 4,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    backgroundColor: COLORS.primary,
    borderRadius: 4,
  },
});
