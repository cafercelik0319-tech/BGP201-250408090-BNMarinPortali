import type { NavigatorScreenParams } from '@react-navigation/native';

export type MainTabParamList = {
  Catalog: undefined;
  Fuel: { speedKnot?: number } | undefined;
  Sea: undefined;
  Trips: undefined;
  Profile: undefined;
};

export type RootStackParamList = {
  Main: NavigatorScreenParams<MainTabParamList>;
  BoatDetail: { boatId: string };
  Login: undefined;
  Register: undefined;
  TripEdit: { tripId: string; title: string; note: string };
};
