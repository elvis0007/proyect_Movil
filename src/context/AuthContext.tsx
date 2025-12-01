// src/context/AuthContext.tsx
import React, { createContext, useContext, useState, ReactNode } from "react";
import { loginDriver, Driver, LoginResponse } from "../services/auth.service";
import { setAuthToken } from "../services/api";

interface AuthContextProps {
  driver: Driver | null;
  token: string | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  updateDriver: (updates: Partial<Driver>) => void;
}

const AuthContext = createContext<AuthContextProps | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [driver, setDriver] = useState<Driver | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const login = async (email: string, password: string) => {
    setLoading(true);
    try {
      const res: LoginResponse = await loginDriver(email, password);
      const d = res.driver ?? res.user;
      if (!d) {
        throw new Error("Respuesta de login inválida");
      }
      setDriver(d);
      setToken(res.token);
      setAuthToken(res.token);
    } finally {
      setLoading(false);
    }
  };

  const updateDriver = (updates: Partial<Driver>) => {
    if (driver) {
      setDriver({ ...driver, ...updates });
    }
  };

  const logout = () => {
    setDriver(null);
    setToken(null);
    setAuthToken(null);
  };

  return (
    <AuthContext.Provider value={{ driver, token, loading, login, logout, updateDriver }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};
