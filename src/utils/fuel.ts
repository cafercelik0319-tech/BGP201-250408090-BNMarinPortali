import type { FuelInput, FuelResult, FuelType } from '../types';

export const LITERS_PER_HP_HOUR: Record<FuelType, number> = {
  diesel: 0.215,
  petrol: 0.3,
};

export const FUEL_TYPE_LABELS: Record<FuelType, string> = {
  diesel: 'Dizel (Motorin)',
  petrol: 'Benzin',
};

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
