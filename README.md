# Chofer App Fixed

Una aplicación móvil de React Native diseñada para gestionar viajes, rutas y actividades de conductores. La app proporciona un sistema completo de seguimiento de viajes, escaneo de códigos QR, mapas interactivos y perfiles de usuario.

## Características Principales

- **Autenticación de Usuario**: Sistema de login seguro para conductores
- **Panel de Control**: Vista dashboard con información de viajes del día
- **Gestión de Viajes**: Visualización de viajes activos, completados e histórico
- **Rutas**: Planificación y visualización de rutas de viaje
- **Mapas Interactivos**: Integración de mapas para seguimiento de ubicación
- **Escaneo de Códigos QR**: Funcionalidad de lectura de códigos QR
- **Perfil de Usuario**: Gestión de información personal del conductor
- **Historial**: Registro completo de viajes pasados
- **Notificaciones**: Sistema de notificaciones en tiempo real

##  Requisitos Previos

- **Node.js** >= 20
- **React Native CLI**
- **Android Studio** (para desarrollo Android)
- **Xcode** (para desarrollo iOS)
- **npm** o **yarn**

##  Tecnologías Utilizadas

### Frontend
- **React** 19.1.1
- **React Native** 0.82.1
- **TypeScript** 5.8.3

### Navegación
- **@react-navigation/native** 7.1.22
- **@react-navigation/native-stack** 7.8.2

### Mapas y Cámara
- **react-native-maps** 1.26.19
- **react-native-vision-camera** 4.7.3

### Herramientas
- **Axios** 1.13.2 (para peticiones HTTP)
- **Jest** 29.6.3 (para testing)
- **ESLint** 8.19.0 (linting)
- **Prettier** 2.8.8 (formato de código)

##  Estructura del Proyecto

```
choferAppFixed/
├── src/
│   ├── components/          # Componentes reutilizables
│   │   ├── Loading.tsx
│   │   └── TicketCard.tsx
│   ├── config/             # Configuraciones
│   │   └── env.ts
│   ├── constants/          # Constantes de la app
│   │   ├── colors.ts
│   │   └── styles.ts
│   ├── context/            # Context API
│   │   ├── AuthContext.tsx
│   │   └── NotificationContext.tsx
│   ├── navigation/         # Configuración de navegación
│   │   ├── AppNavigator.tsx
│   │   └── types.ts
│   ├── screens/            # Pantallas de la app
│   │   ├── HomeScreen.tsx
│   │   ├── LoginScreen.tsx
│   │   ├── MapScreen.tsx
│   │   ├── ProfileScreen.tsx
│   │   ├── RoutesScreen.tsx
│   │   ├── ScannerScreen.tsx
│   │   ├── TripDetailScreen.tsx
│   │   ├── TripsScreen.tsx
│   │   └── HistoriryScreen.tsx
│   └── services/           # Servicios API
│       ├── api.ts
│       ├── auth.service.ts
│       ├── history.service.ts
│       ├── routes.service.ts
│       └── trips.service.ts
├── android/                # Código nativo Android
├── ios/                    # Código nativo iOS
├── __tests__/             # Tests
├── App.tsx                # Componente raíz
├── app.json              # Configuración de la app
├── package.json          # Dependencias del proyecto
├── tsconfig.json         # Configuración de TypeScript
└── jest.config.js        # Configuración de Jest
```

##  Instalación

### 1. Clonar el repositorio

```bash
git clone https://github.com/elvis0007/proyect_Movil.git
cd choferAppFixed
```

### 2. Instalar dependencias

```bash
npm install
# o
yarn install
```

### 3. Configurar variables de entorno

Crea un archivo `.env` en la raíz del proyecto con las siguientes variables:

```env
API_BASE_URL=<URL_DE_TU_API>
API_TIMEOUT=10000
```

##  Ejecutar la Aplicación

### Para Android

```bash
npm run android
# o
react-native run-android
```

### Para iOS

```bash
npm run ios
# o
react-native run-ios
```

### Iniciar Metro Bundler

```bash
npm start
# o
react-native start
```

## Pantallas Disponibles

| Pantalla | Descripción |
|----------|-------------|
| **Login** | Autenticación del conductor con credenciales |
| **Home** | Dashboard con información de viajes del día |
| **Trips** | Lista completa de viajes |
| **Trip Detail** | Detalles específicos de un viaje |
| **Routes** | Visualización de rutas disponibles |
| **Map** | Mapa interactivo de ubicación |
| **Scanner** | Escaneo de códigos QR |
| **History** | Historial de viajes completados |
| **Profile** | Información y configuración del perfil |

##  Testing

Ejecutar tests unitarios:

```bash
npm test
```

Ejecutar linting:

```bash
npm run lint
```

##  Servicios API

### AuthService
- Login de usuario
- Logout
- Validación de sesión

### TripsService
- Obtener viajes del día
- Obtener lista de viajes
- Obtener detalles de viaje
- Actualizar estado de viaje

### RoutesService
- Obtener rutas disponibles
- Obtener detalles de ruta

### HistoryService
- Obtener historial de viajes
- Filtrado de viajes por fecha

##  Contextos Utilizados

### AuthContext
Gestiona el estado de autenticación y datos del usuario conductor

```typescript
{
  driver: DriverData
  login: (email, password) => Promise
  logout: () => void
  isLoading: boolean
}
```

### NotificationContext
Gestiona notificaciones en tiempo real de la aplicación

## 🎨 Diseño y Estilos

Los estilos están centralizados en `src/constants/colors.ts` y `src/constants/styles.ts` para mantener consistencia visual en toda la aplicación.

### Colores Principales
- **Primary**: Color principal de la app
- **Secondary**: Color secundario
- **White**: Blanco para fondos
- **Gray**: Grises para textos secundarios

##  Notas Importantes

- La aplicación requiere permisos de localización para las funcionalidades de mapas
- La cámara necesita permiso para funcionar con el escáner QR
- Se debe configurar correctamente la URL base de la API antes de ejecutar la app

##  Troubleshooting

### El app no inicia
```bash
npm install
cd android
./gradlew clean
cd ..
npm run android
```

### Problemas con Metro Bundler
```bash
npm start -- --reset-cache
```

### Errores de TypeScript
```bash
npm run lint
```

##  Desarrollo

### Crear un nuevo componente

1. Crear archivo en `src/components/`
2. Implementar con TypeScript
3. Exportar desde `src/components/index.ts`

### Crear una nueva pantalla

1. Crear archivo en `src/screens/`
2. Agregar ruta en `AppNavigator.tsx`
3. Actualizar tipos en `navigation/types.ts`

### Agregar un nuevo servicio

1. Crear archivo en `src/services/`
2. Implementar con axios
3. Usar desde las pantallas o contextos

##  Soporte

Para reportar problemas o sugerencias, contacta al equipo de desarrollo.

##  Licencia

Este proyecto es propietario. Todos los derechos reservados.

---

**Última actualización:** Diciembre 2025
