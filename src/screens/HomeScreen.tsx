// src/screens/HomeScreen.tsx
import React, { useEffect, useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from "react-native";
import { useAuth } from "../context/AuthContext";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import type { RootStackParamList } from "../navigation/types";
import { COLORS, SHADOWS } from "../constants/colors";
import { getTodayTrips } from "../services/trips.service";

type HomeNav = NativeStackNavigationProp<RootStackParamList, "Home">;

export default function HomeScreen() {
  const { driver, logout } = useAuth();
  const navigation = useNavigation<HomeNav>();
  const [todayTripsCount, setTodayTripsCount] = useState(0);

  useEffect(() => {
    const loadData = async () => {
      const trips = await getTodayTrips();
      setTodayTripsCount(trips.length);
    };
    loadData();
  }, []);

  const nombreCompleto = driver
    ? `${driver.nombres} ${driver.apellidos}`
    : "Chofer";

  const currentHour = new Date().getHours();
  const greeting = currentHour < 12 ? "Buenos días" : currentHour < 18 ? "Buenas tardes" : "Buenas noches";

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.greeting}>{greeting},</Text>
        <Text style={styles.title}>{nombreCompleto}</Text>
        <Text style={styles.subtitle}>Panel del chofer - AndinaBus</Text>
      </View>

      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>{todayTripsCount}</Text>
          <Text style={styles.statLabel}>Viajes hoy</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Acciones rápidas</Text>
        
        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate("Trips")}
        >
          
          <View style={styles.buttonContent}>
            <Text style={styles.buttonText}>Viaje de hoy</Text>
            <Text style={styles.buttonSubtext}>Ver viajes programados</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate("Routes")}
        >
        
          <View style={styles.buttonContent}>
            <Text style={styles.buttonText}>Mis rutas</Text>
            <Text style={styles.buttonSubtext}>Rutas asignadas</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate("History")}
        >
        
          <View style={styles.buttonContent}>
            <Text style={styles.buttonText}>Historial de viajes</Text>
            <Text style={styles.buttonSubtext}>Viajes anteriores</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate("Profile")}
        >
         
          <View style={styles.buttonContent}>
            <Text style={styles.buttonText}>Perfil</Text>
            <Text style={styles.buttonSubtext}>Editar información</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.buttonSecondary}
          onPress={() => navigation.navigate("Map")}
        >
          
          <View style={styles.buttonContent}>
            <Text style={styles.buttonSecondaryText}>Mapa del recorrido</Text>
            <Text style={styles.buttonSecondarySubtext}>GPS en tiempo real</Text>
          </View>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.logout} onPress={logout}>
        <Text style={styles.logoutText}>Cerrar sesión</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.lightGray,
  },
  header: {
    padding: 20,
    paddingTop: 24,
  },
  greeting: {
    fontSize: 18,
    color: COLORS.textSecondary,
    marginBottom: 4,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: COLORS.text,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: COLORS.textSecondary,
  },
  statsContainer: {
    flexDirection: "row",
    paddingHorizontal: 20,
    marginBottom: 24,
    gap: 12,
    flexWrap: "wrap",
  },
  statCard: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 20,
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
  section: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: COLORS.text,
    marginBottom: 16,
  },
  button: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
    ...SHADOWS.light,
  },
  buttonIcon: {
    fontSize: 32,
    marginRight: 16,
  },
  buttonContent: {
    flex: 1,
  },
  buttonText: {
    fontSize: 18,
    fontWeight: "bold",
    color: COLORS.primary,
    marginBottom: 4,
  },
  buttonSubtext: {
    fontSize: 14,
    color: COLORS.textSecondary,
  },
  buttonSecondary: {
    backgroundColor: COLORS.primary,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
    ...SHADOWS.medium,
  },
  buttonSecondaryText: {
    fontSize: 18,
    fontWeight: "bold",
    color: COLORS.white,
    marginBottom: 4,
  },
  buttonSecondarySubtext: {
    fontSize: 14,
    color: COLORS.white,
    opacity: 0.9,
  },
  logout: {
    margin: 20,
    marginTop: 8,
    padding: 16,
    alignItems: "center",
  },
  logoutText: {
    color: COLORS.error,
    fontSize: 16,
    fontWeight: "bold",
  },
});
