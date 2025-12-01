// src/context/NotificationContext.tsx
import React, { createContext, useContext, useState, ReactNode, useEffect } from "react";
import { Alert } from "react-native";

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: "info" | "success" | "warning" | "error";
  timestamp: Date;
  read: boolean;
}

interface NotificationContextProps {
  notifications: Notification[];
  unreadCount: number;
  addNotification: (notification: Omit<Notification, "id" | "timestamp" | "read">) => void;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  clearNotifications: () => void;
}

const NotificationContext = createContext<NotificationContextProps | undefined>(undefined);

export const NotificationProvider = ({ children }: { children: ReactNode }) => {
  const [notifications, setNotifications] = useState<Notification[]>([]);

  // Simular notificaciones periódicas
  useEffect(() => {
    const interval = setInterval(() => {
      const random = Math.random();
      if (random > 0.7) {
        // 30% de probabilidad de generar una notificación
        const types: Notification["type"][] = ["info", "success", "warning"];
        const messages = [
          { title: "Nuevo pasajero", message: "Un pasajero ha abordado el bus", type: "success" as const },
          { title: "Recordatorio", message: "Próxima parada en 5 minutos", type: "info" as const },
          { title: "Atención", message: "Verificar estado del vehículo", type: "warning" as const },
        ];
        const message = messages[Math.floor(Math.random() * messages.length)];
        addNotification(message);
      }
    }, 30000); // Cada 30 segundos

    return () => clearInterval(interval);
  }, []);

  const addNotification = (notification: Omit<Notification, "id" | "timestamp" | "read">) => {
    const newNotification: Notification = {
      ...notification,
      id: Date.now().toString(),
      timestamp: new Date(),
      read: false,
    };
    setNotifications((prev) => [newNotification, ...prev]);
    
    // Mostrar alerta en algunos casos
    if (notification.type === "warning" || notification.type === "error") {
      Alert.alert(notification.title, notification.message);
    }
  };

  const markAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const clearNotifications = () => {
    setNotifications([]);
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <NotificationContext.Provider
      value={{
        notifications,
        unreadCount,
        addNotification,
        markAsRead,
        markAllAsRead,
        clearNotifications,
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotifications = () => {
  const ctx = useContext(NotificationContext);
  if (!ctx) throw new Error("useNotifications must be used within NotificationProvider");
  return ctx;
};


