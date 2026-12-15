import type { Marina } from '../types';

export interface PresetRoute {
  label: string;
  distanceNm: number;
}

// bnmarin.com.tr yakit hesaplayicisindaki hazir rotalar.
export const PRESET_ROUTES: PresetRoute[] = [
  { label: 'Bodrum - Göcek', distanceNm: 85 },
  { label: 'Marmaris - Göcek', distanceNm: 45 },
  { label: 'Çeşme - Sakız Adası', distanceNm: 12 },
  { label: 'Ataköy - Bozcaada', distanceNm: 140 },
  { label: 'Bodrum - Datça', distanceNm: 25 },
];

// Deniz durumu ekrani icin (yaklasik deniz koordinatlari).
export const MARINAS: Marina[] = [
  { id: 'bodrum', name: 'Bodrum', latitude: 37.0, longitude: 27.3 },
  { id: 'gocek', name: 'Göcek', latitude: 36.7, longitude: 28.95 },
  { id: 'marmaris', name: 'Marmaris', latitude: 36.78, longitude: 28.3 },
  { id: 'cesme', name: 'Çeşme', latitude: 38.3, longitude: 26.2 },
  { id: 'istanbul', name: 'İstanbul (Marmara)', latitude: 40.92, longitude: 28.85 },
  { id: 'datca', name: 'Datça', latitude: 36.65, longitude: 27.6 },
];
