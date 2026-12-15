import type {
  ForecastApiResponse,
  MarineApiResponse,
  Marina,
  SeaConditions,
} from '../types';

// Open-Meteo: ucretsiz, API anahtari gerektirmeyen hava ve deniz durumu servisi.
const MARINE_API_URL = 'https://marine-api.open-meteo.com/v1/marine';
const FORECAST_API_URL = 'https://api.open-meteo.com/v1/forecast';

async function fetchJson<T>(url: string): Promise<T> {
  let response: Response;
  try {
    response = await fetch(url);
  } catch {
    throw new Error('İnternet bağlantısı kurulamadı. Bağlantınızı kontrol edin.');
  }
  if (!response.ok) {
    throw new Error(`Sunucu hatası (${response.status}). Daha sonra tekrar deneyin.`);
  }
  return (await response.json()) as T;
}

/** Secilen noktanin dalga, ruzgar ve sicaklik bilgisini getirir. */
export async function fetchSeaConditions(marina: Marina): Promise<SeaConditions> {
  const position = `latitude=${marina.latitude}&longitude=${marina.longitude}&timezone=auto`;
  const marineUrl = `${MARINE_API_URL}?${position}&current=wave_height,wave_direction,wave_period`;
  const forecastUrl = `${FORECAST_API_URL}?${position}&current=temperature_2m,wind_speed_10m&wind_speed_unit=kn`;

  const [marine, forecast] = await Promise.all([
    fetchJson<MarineApiResponse>(marineUrl),
    fetchJson<ForecastApiResponse>(forecastUrl),
  ]);

  if (!marine.current && !forecast.current) {
    throw new Error('Bu konum için veri bulunamadı.');
  }

  return {
    time: marine.current?.time ?? forecast.current?.time ?? '',
    waveHeightM: marine.current?.wave_height ?? null,
    wavePeriodS: marine.current?.wave_period ?? null,
    waveDirectionDeg: marine.current?.wave_direction ?? null,
    windSpeedKnot: forecast.current?.wind_speed_10m ?? null,
    temperatureC: forecast.current?.temperature_2m ?? null,
  };
}
