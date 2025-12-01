// src/services/history.service.ts
import { USE_MOCK_API } from "../config/env";
import type { Trip } from "./trips.service";

export interface HistoryTrip {
  id: number;
  fecha: string;
  origen: string;
  destino: string;
  horaSalida: string;
  horaLLegada: string;
  pasajeros: number;
  capacidad: number;
  estado: "COMPLETADO" | "CANCELADO" | "EN_CURSO";
}

let mockHistoryTrips: HistoryTrip[] | null = null;

const generateHistoryTrips = (): HistoryTrip[] => {
  const today = new Date();
  const trips: HistoryTrip[] = [];

  for (let i = 0; i < 30; i++) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);

    if (Math.random() > 0.3) {
      const tripDate = date.toISOString().split("T")[0];
      const routes = [
        { origen: "Ambato", destino: "Quito" },
        { origen: "Quito", destino: "Ibarra" },
      ];
      const route = routes[Math.floor(Math.random() * routes.length)];
      const pasajeros = Math.floor(Math.random() * 35) + 10;

      trips.push({
        id: 1000 + i,
        fecha: tripDate,
        origen: route.origen,
        destino: route.destino,
        horaSalida: `${Math.floor(Math.random() * 12) + 6}:${String(
          Math.floor(Math.random() * 60)
        ).padStart(2, "0")}`,
        horaLLegada: `${Math.floor(Math.random() * 12) + 8}:${String(
          Math.floor(Math.random() * 60)
        ).padStart(2, "0")}`,
        pasajeros,
        capacidad: 40,
        estado: i === 0 ? "EN_CURSO" : "COMPLETADO",
      });
    }
  }

  return trips.sort(
    (a, b) => new Date(b.fecha).getTime() - new Date(a.fecha).getTime()
  );
};

const ensureHistoryTrips = () => {
  if (!mockHistoryTrips) {
    mockHistoryTrips = generateHistoryTrips();
  }
  return mockHistoryTrips;
};

export const getTripHistory = async (): Promise<HistoryTrip[]> => {
  if (USE_MOCK_API) {
    return new Promise((resolve) =>
      setTimeout(() => {
        const data = ensureHistoryTrips().filter(t => t.estado === "COMPLETADO"); // 👈 FILTRO
        resolve([...data]);
      }, 400)
    );
  }

  throw new Error("No implementado");
};


export const addHistoryTripFromTrip = async (trip: Trip): Promise<HistoryTrip> => {
  if (!USE_MOCK_API) throw new Error("No implementado");

  const now = new Date();
  const newHistoryTrip: HistoryTrip = {
    id: now.getTime(),
    fecha: now.toISOString().split("T")[0],
    origen: trip.origen,
    destino: trip.destino,
    horaSalida: trip.horaSalida,
    horaLLegada: now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    pasajeros: trip.seats.filter(
      (s) => s.estado === "VENDIDO_ABORDO" || s.estado === "VENDIDO_NO_LLEGA"
    ).length,
    capacidad: trip.capacidad,
    estado: "COMPLETADO",
  };

  mockHistoryTrips = [newHistoryTrip, ...ensureHistoryTrips()];
  return newHistoryTrip;
};
