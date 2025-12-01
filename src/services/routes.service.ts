// src/services/routes.service.ts
import { USE_MOCK_API } from "../config/env";

export interface Route {
  id: number;
  nombre: string;
  origen: string;
  destino: string;
  distancia: number; // en km
  duracionEstimada: string; // "2h 30min"
  frecuencia: string; // "Diaria", "Lunes a Viernes", etc.
  activa: boolean;
}

export const getDriverRoutes = async (): Promise<Route[]> => {
  if (USE_MOCK_API) {
    return new Promise((resolve) =>
      setTimeout(() => {
        resolve([
          {
            id: 1,
            nombre: "Ruta 1",
            origen: "Ambato",
            destino: "Quito",
            distancia: 120,
            duracionEstimada: "2h 30min",
            frecuencia: "Lunes",
            activa: true,
          },
          {
            id: 2,
            nombre: "Ruta 2",
            origen: "Quito",
            destino: "Ibarra",
            distancia: 95,
            duracionEstimada: "2h 15min",
            frecuencia: "Lunes",
            activa: true,
          },
          {
            id: 3,
            nombre: "Ruta 3",
            origen: "Ambato",
            destino: "Riobamba",
            distancia: 65,
            duracionEstimada: "1h 30min",
            frecuencia: "Martes",
            activa: true,
          },
          {
            id: 4,
            nombre: "Ruta 4",
            origen: "Riobamba",
            destino: "Guayaquil",
            distancia: 420,
            duracionEstimada: "8h 00min",
            frecuencia: "Miecoles",
            activa: true,
          },
        ]);
      }, 500)
    );
  }

  throw new Error("No implementado");
};


