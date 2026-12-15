// Uygulamanin tum veri modelleri burada tutulur (yonerge 3.3: any kullanilmaz).

/** Katalogdaki bir tekne modeli (yachts.json'dan donusturulmustur). */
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

/** Markaya gore gruplanmis liste icin (SectionList). */
export interface BoatSection {
  title: string;
  data: Boat[];
}

export type FuelType = 'diesel' | 'petrol';

/** Yakit formundaki ham (metin) degerler. */
export interface FuelFormValues {
  distance: string;
  speed: string;
  horsePower: string;
  price: string;
}

export type FuelFormErrors = Partial<Record<keyof FuelFormValues, string>>;

/** Dogrulanmis, sayiya cevrilmis hesap girdisi. */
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

/** Firestore'da saklanan kayitli sefer. */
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

/** Open-Meteo Marine API yaniti (kullandigimiz alanlar). */
export interface MarineApiResponse {
  current?: {
    time: string;
    wave_height: number | null;
    wave_direction: number | null;
    wave_period: number | null;
  };
}

/** Open-Meteo Forecast API yaniti (kullandigimiz alanlar). */
export interface ForecastApiResponse {
  current?: {
    time: string;
    temperature_2m: number | null;
    wind_speed_10m: number | null;
  };
}
