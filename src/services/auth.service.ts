// src/services/auth.service.ts
import { api } from "./api";
import { USE_MOCK_API } from "../config/env";

export interface Driver {
  id: number;
  email: string;
  nombres: string;
  apellidos: string;
  rol: string;
  tipoBus?: "dos_pisos" | "un_piso";
}

export interface LoginResponse {
  token: string;
  driver?: Driver; // por si el backend usa "driver"
  user?: Driver;   // por si usa "user"
}

// Login: si USE_MOCK_API = true → ignora backend
export const loginDriver = async (
  email: string,
  password: string
): Promise<LoginResponse> => {
  if (USE_MOCK_API) {
    // Simulación: solo dos choferes válidos
    const choferes = [
      {
        id: 1,
        email: "chofer1@gmail.com",
        password: "chofer12345@",
        nombres: "Elvis Sebastian",
        apellidos: "Flores Tacuaman",
        rol: "CHOFER",
        tipoBus: "dos_pisos" as const,
      },
      {
        id: 2,
        email: "chofer2@gmail.com",
        password: "chofer12345#",
        nombres: "Jose Luis",
        apellidos: "Agular Real",
        rol: "CHOFER",
        tipoBus: "un_piso" as const,
      },
    ];

    const chofer = choferes.find(
      (c) => c.email === email && c.password === password
    );

    if (!chofer) {
      throw new Error("Credenciales inválidas");
    }

    return new Promise((resolve) =>
      setTimeout(() => {
        resolve({
          token: `mock-token-chofer-${chofer.id}`,
          driver: {
            id: chofer.id,
            email: chofer.email,
            nombres: chofer.nombres,
            apellidos: chofer.apellidos,
            rol: chofer.rol,
            tipoBus: chofer.tipoBus,
          },
        });
      }, 700)
    );
  }

  const { data } = await api.post<LoginResponse>("/auth/login", {
    email,
    password,
  });
  return data;
};
