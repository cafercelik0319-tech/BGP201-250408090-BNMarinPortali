export interface Boat {
  id: string;
  brand: string;
  country: string;
  series: string;
  model: string;
  lengthM: number;
  beamM: number | null;
  engine: string;
  maxSpeedKnot: number;
  cabins: string | null;
  draft: string | null;
  isEstimated: boolean;
  sourceUrl: string | null;
}

export interface BoatSection {
  title: string;
  data: Boat[];
}

export type FuelType = 'diesel' | 'petrol';

export interface FuelFormValues {
  distance: string;
  speed: string;
  horsePower: string;
  price: string;
}

export type FuelFormErrors = Partial<Record<keyof FuelFormValues, string>>;

export interface FuelInput {
  distanceNm: number;
  speedKnot: number;
  horsePower: number;
  fuelType: FuelType;
  pricePerLiter: number;
}

export interface FuelResult {
  durationMin: number;
  liters: number;
  cost: number;
}

export interface Trip {
  id: string;
  uid: string;
  title: string;
  note: string;
  distanceNm: number;
  speedKnot: number;
  horsePower: number;
  fuelType: FuelType;
  pricePerLiter: number;
  liters: number;
  cost: number;
  durationMin: number;
  createdAt: number;
}

export type TripInput = Omit<Trip, 'id' | 'createdAt'>;

export interface AppUser {
  uid: string;
  email: string | null;
  displayName: string | null;
}

export interface Marina {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
}

export interface SeaConditions {
  time: string;
  waveHeightM: number | null;
  wavePeriodS: number | null;
  waveDirectionDeg: number | null;
  windSpeedKnot: number | null;
  temperatureC: number | null;
}

export interface MarineApiResponse {
  current?: {
    time: string;
    wave_height: number | null;
    wave_direction: number | null;
    wave_period: number | null;
  };
}

export interface ForecastApiResponse {
  current?: {
    time: string;
    temperature_2m: number | null;
    wind_speed_10m: number | null;
  };
}
