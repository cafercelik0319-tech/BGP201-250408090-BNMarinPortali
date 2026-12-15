import type { NavigatorScreenParams } from '@react-navigation/native';

// Sekmeli (Tab) bolumdeki ekranlarin parametreleri.
export type MainTabParamList = {
  Catalog: undefined;
  Fuel: { speedKnot?: number } | undefined;
  Sea: undefined;
  Trips: undefined;
  Profile: undefined;
};

// Ana (Stack) navigasyondaki ekranlarin parametreleri.
export type RootStackParamList = {
  Main: NavigatorScreenParams<MainTabParamList>;
  BoatDetail: { boatId: string };
  Login: undefined;
  Register: undefined;
  TripEdit: { tripId: string; title: string; note: string };
};
