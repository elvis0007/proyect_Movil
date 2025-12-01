// src/navigation/types.ts
export type RootStackParamList = {
  Login: undefined;
  Home: undefined;
  Trips: undefined;
  TripDetail: { tripId: number };
  Scanner: { tripId: number } | undefined;
  Routes: undefined;
  History: undefined;
  Profile: undefined;
  Map: undefined;
};
