import type { FuelInput, FuelResult, FuelType } from '../types';

// Yaklasik tuketim katsayilari (litre / beygir gucu / saat).
// Dizel icin 0.215 degeri bnmarin.com.tr hesaplayicisindaki ornek sonuctan turetilmistir.
export const LITERS_PER_HP_HOUR: Record<FuelType, number> = {
  diesel: 0.215,
  petrol: 0.3,
};

export const FUEL_TYPE_LABELS: Record<FuelType, string> = {
  diesel: 'Dizel (Motorin)',
  petrol: 'Benzin',
};

/**
 * Sure = mesafe / hiz
 * Saatlik tuketim = toplam beygir gucu x katsayi
 * Toplam yakit = saatlik tuketim x sure
 * Tutar = toplam yakit x litre fiyati
 */
export function calculateFuel(input: FuelInput): FuelResult {
  const durationHours = input.distanceNm / input.speedKnot;
  const litersPerHour = input.horsePower * LITERS_PER_HP_HOUR[input.fuelType];
  const liters = litersPerHour * durationHours;
  return {
    durationMin: durationHours * 60,
    liters,
    cost: liters * input.pricePerLiter,
  };
}
