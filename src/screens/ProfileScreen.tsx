import React, { useState, useEffect } from "react";
import { View, Text, TextInput, StyleSheet, TouchableOpacity, ScrollView, Alert } from "react-native";
import { useAuth } from "../context/AuthContext";
import { COLORS, SHADOWS } from "../constants/colors";

export default function ProfileScreen() {
  const { driver, updateDriver } = useAuth();

  const [nombres, setNombres] = useState(driver?.nombres ?? "");
  const [apellidos, setApellidos] = useState(driver?.apellidos ?? "");
  const [telefono, setTelefono] = useState("0987654321");
  const [licencia, setLicencia] = useState("1234567890");
  const [hasChanges, setHasChanges] = useState(false);

  useEffect(() => {
    if (driver) {
      setNombres(driver.nombres);
      setApellidos(driver.apellidos);
    }
  }, [driver]);

  useEffect(() => {
    const changed =
      nombres !== driver?.nombres ||
      apellidos !== driver?.apellidos;

    setHasChanges(changed);
  }, [nombres, apellidos, driver]);

  const handleSave = () => {
    if (driver) {
      updateDriver({
        nombres,
        apellidos,
      });

      Alert.alert(
        "Perfil actualizado",
        "Los cambios se han guardado correctamente.",
        [{ text: "OK" }]
      );

      setHasChanges(false);
    }
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {driver?.nombres?.[0]}{driver?.apellidos?.[0]}
          </Text>
        </View>

        <Text style={styles.name}>
          {driver?.nombres} {driver?.apellidos}
        </Text>

        <Text style={styles.role}>Chofer - AndinaBus</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Información personal</Text>

        <View style={styles.field}>
          <Text style={styles.label}>Correo electrónico</Text>
          <View style={styles.valueContainer}>
            <Text style={styles.value}>{driver?.email}</Text>
          </View>
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Nombres</Text>
          <TextInput
            style={styles.input}
            value={nombres}
            onChangeText={setNombres}
            placeholder="Ingrese sus nombres"
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Apellidos</Text>
          <TextInput
            style={styles.input}
            value={apellidos}
            onChangeText={setApellidos}
            placeholder="Ingrese sus apellidos"
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Teléfono</Text>
          <TextInput
            style={styles.input}
            value={telefono}
            onChangeText={setTelefono}
            placeholder="Ingrese su teléfono"
            keyboardType="phone-pad"
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Número de licencia</Text>
          <TextInput
            style={styles.input}
            value={licencia}
            onChangeText={setLicencia}
            placeholder="Ingrese número de licencia"
          />
        </View>
      </View>

      
      {hasChanges && (
        <TouchableOpacity style={styles.button} onPress={handleSave}>
          <Text style={styles.buttonText}>Guardar cambios</Text>
        </TouchableOpacity>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.lightGray,
  },
  header: {
    backgroundColor: COLORS.white,
    alignItems: "center",
    paddingVertical: 32,
    paddingHorizontal: 20,
    marginBottom: 16,
    ...SHADOWS.light,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
  },
  avatarText: {
    fontSize: 36,
    fontWeight: "bold",
    color: COLORS.white,
  },
  name: {
    fontSize: 24,
    fontWeight: "bold",
    color: COLORS.text,
    marginBottom: 4,
  },
  role: {
    fontSize: 16,
    color: COLORS.textSecondary,
  },
  section: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    marginHorizontal: 20,
    ...SHADOWS.light,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: COLORS.text,
    marginBottom: 16,
  },
  field: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.text,
    marginBottom: 8,
  },
  valueContainer: {
    backgroundColor: COLORS.lightGray,
    borderRadius: 12,
    padding: 14,
  },
  value: {
    fontSize: 16,
    color: COLORS.text,
  },
  input: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 14,
    fontSize: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOWS.light,
  },
  statsGrid: {
    flexDirection: "row",
    gap: 12,
  },
  statItem: {
    flex: 1,
    backgroundColor: COLORS.lightGray,
    borderRadius: 12,
    padding: 16,
    alignItems: "center",
  },
  statValue: {
    fontSize: 28,
    fontWeight: "bold",
    color: COLORS.primary,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 14,
    color: COLORS.textSecondary,
  },
  button: {
    backgroundColor: COLORS.primary,
    padding: 18,
    borderRadius: 12,
    alignItems: "center",
    marginHorizontal: 20,
    marginBottom: 32,
    ...SHADOWS.medium,
  },
  buttonText: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: "bold",
  },
});
