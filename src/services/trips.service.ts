// src/services/trips.service.ts
import { api } from "./api";
import { USE_MOCK_API } from "../config/env";

// ---------------------------------------------------
// TIPOS
// ---------------------------------------------------
export type SeatStatus =
  | "VACIO"
  | "VENDIDO_NO_LLEGA"
  | "VENDIDO_ABORDO"
  | "NO_VENDIDO";

export interface Seat {
  numero: number;
  estado: SeatStatus;
}

export interface Trip {
  id: number;
  origen: string;
  destino: string;
  horaSalida: string;
  pasajeros: number;
  capacidad: number;
  seats: Seat[];
}

// ---------------------------------------------------
// MOCK SEATS
// ---------------------------------------------------
const generateAmbatoQuitoSeats = (): Seat[] => {
  return Array.from({ length: 40 }).map((_, idx) => {
    const n = idx + 1;

    if (n <= 18) {
      return { numero: n, estado: "VENDIDO_ABORDO" };
    }
    if (n === 19) {
      return { numero: n, estado: "VENDIDO_NO_LLEGA" };
    }
    if (n >= 20 && n <= 22) {
      return { numero: n, estado: "VENDIDO_NO_LLEGA" };
    }
    if (n <= 23) {
      return { numero: n, estado: "NO_VENDIDO" };
    }
    if (n <= 35) {
      return { numero: n, estado: "NO_VENDIDO" };
    }
    return { numero: n, estado: "VACIO" };
  });
};

const generateQuitoIbarraSeats = (): Seat[] => {
  return Array.from({ length: 40 }).map((_, idx) => ({
    numero: idx + 1,
    estado: "VENDIDO_NO_LLEGA",
  }));
};

const buildTrip = (id: number, origen: string, destino: string, horaSalida: string, seats: Seat[]): Trip => {
  const pasajerosAbordo = seats.filter((s) => s.estado === "VENDIDO_ABORDO").length;
  const pasajerosPendientes = seats.filter((s) => s.estado === "VENDIDO_NO_LLEGA").length;

  return {
    id,
    origen,
    destino,
    horaSalida,
    pasajeros: pasajerosAbordo + pasajerosPendientes,
    capacidad: seats.length,
    seats,
  };
};

let mockTrips: Trip[] = [
  buildTrip(1, "Ambato", "Quito", "13:00", generateAmbatoQuitoSeats()),
  buildTrip(2, "Quito", "Ibarra", "17:30", generateQuitoIbarraSeats()),
];

const updateTripStore = (updated: Trip) => {
  mockTrips = mockTrips.map((trip) => (trip.id === updated.id ? updated : trip));
};

// ---------------------------------------------------
// SERVICIOS
// ---------------------------------------------------
export const getTodayTrips = async (): Promise<Trip[]> => {
  if (USE_MOCK_API) {
    return new Promise((resolve) =>
      setTimeout(() => {
        // Retornar todos los viajes del día
        resolve(mockTrips.map((trip) => ({ ...trip, seats: trip.seats.map((s) => ({ ...s })) })));
      }, 500)
    );
  }

  const { data } = await api.get<Trip[]>("/trips/today");
  return data;
};

export const getTripById = async (id: number): Promise<Trip> => {
  if (USE_MOCK_API) {
    return new Promise((resolve, reject) =>
      setTimeout(() => {
        const trip = mockTrips.find((t) => t.id === id);
        if (!trip) {
          reject(new Error("Viaje no encontrado"));
          return;
        }
        resolve({ ...trip, seats: trip.seats.map((s) => ({ ...s })) });
      }, 400)
    );
  }
  const { data } = await api.get<Trip>(`/trips/${id}`);
  return data;
};

// ---------------------------------------------------
// CAMBIAR ASIENTO A "ABORDADO" (MOCK)
// ---------------------------------------------------
export const markSeatBoarded = async (
  trip: Trip,
  seatNumber: number
): Promise<Trip> => {
  if (USE_MOCK_API) {
    const seats = trip.seats.map((s) =>
      s.numero === seatNumber
        ? { ...s, estado: "VENDIDO_ABORDO" as SeatStatus }
        : s
    );

    const pasajerosAbordo = seats.filter((s) => s.estado === "VENDIDO_ABORDO").length;
    const pasajerosPendientes = seats.filter((s) => s.estado === "VENDIDO_NO_LLEGA").length;
    const updatedTrip = { ...trip, seats, pasajeros: pasajerosAbordo + pasajerosPendientes };
    updateTripStore(updatedTrip);
    return updatedTrip;
  }

  // Aquí irá un PATCH real cuando el backend esté listo
  return trip;
};
