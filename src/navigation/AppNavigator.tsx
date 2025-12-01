// src/navigation/AppNavigator.tsx
import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { NativeStackNavigationOptions } from "@react-navigation/native-stack";
import { RootStackParamList } from "./types";
import { COLORS } from "../constants/colors";

import LoginScreen from "../screens/LoginScreen";
import HomeScreen from "../screens/HomeScreen";
import TripsScreen from "../screens/TripsScreen";
import TripDetailScreen from "../screens/TripDetailScreen";
import ScannerScreen from "../screens/ScannerScreen";
import RoutesScreen from "../screens/RoutesScreen";
import HistoryScreen from "../screens/HistoriryScreen";
import ProfileScreen from "../screens/ProfileScreen";
import MapScreen from "../screens/MapScreen";

import { useAuth } from "../context/AuthContext";

const Stack = createNativeStackNavigator<RootStackParamList>();

const headerOptions: NativeStackNavigationOptions = {
  headerStyle: {
    backgroundColor: COLORS.white,
  },
  headerTintColor: COLORS.primary,
  headerTitleStyle: {
    fontWeight: "bold",
    fontSize: 20,
  },
  headerShadowVisible: true,
};

export default function AppNavigator() {
  const { token } = useAuth();

  return (
    <NavigationContainer>
      <Stack.Navigator>
        {!token ? (
          <Stack.Screen
            name="Login"
            component={LoginScreen}
            options={{ headerShown: false }}
          />
        ) : (
          <>
            <Stack.Screen
              name="Home"
              component={HomeScreen}
              options={{
                ...headerOptions,
                title: "Panel del Chofer",
              }}
            />
            <>
  <Stack.Screen
    name="Trips"
    component={TripsScreen}
    options={{
      ...headerOptions,
      title: "Viajes"
    }}
  />

  <Stack.Screen
    name="TripDetail"
    component={TripDetailScreen}
    options={{
      ...headerOptions,
      title: "Detalle del Viaje"
    }}
  />

  <Stack.Screen
    name="Scanner"
    component={ScannerScreen}
    options={{
      ...headerOptions,
      title: "Escáner"
    }}
  />

  <Stack.Screen
    name="Routes"
    component={RoutesScreen}
    options={{
      ...headerOptions,
      title: "Rutas"
    }}
  />

  <Stack.Screen
    name="History"
    component={HistoryScreen}
    options={{
      ...headerOptions,
      title: "Historial"
    }}
  />

  <Stack.Screen
    name="Profile"
    component={ProfileScreen}
    options={{
      ...headerOptions,
      title: "Perfil"
    }}
  />

  <Stack.Screen
    name="Map"
    component={MapScreen}
    options={{
      ...headerOptions,
      title: "Mapa"
    }}
  />
</>

          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
