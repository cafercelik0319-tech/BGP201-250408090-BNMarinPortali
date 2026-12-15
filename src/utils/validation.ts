import type { FuelFormErrors, FuelFormValues, FuelInput, FuelType } from '../types';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** "12,5" ve "12.5" yazimlarini sayiya cevirir; gecersizse NaN doner. */
export function parseDecimal(raw: string): number {
  const cleaned = raw.trim().replace(',', '.');
  if (cleaned === '') {
    return NaN;
  }
  return Number(cleaned);
}

export function validateEmail(value: string): string | null {
  if (value.trim() === '') {
    return 'E-posta adresi boş bırakılamaz.';
  }
  if (!EMAIL_REGEX.test(value.trim())) {
    return 'Geçerli bir e-posta adresi girin.';
  }
  return null;
}

export function validatePassword(value: string): string | null {
  if (value === '') {
    return 'Şifre boş bırakılamaz.';
  }
  if (value.length < 6) {
    return 'Şifre en az 6 karakter olmalı.';
  }
  return null;
}

export function validateName(value: string): string | null {
  if (value.trim().length < 2) {
    return 'Ad soyad en az 2 karakter olmalı.';
  }
  return null;
}

/** Pozitif sayi kontrolu; hata varsa mesaj, yoksa null doner. */
export function validatePositiveNumber(
  raw: string,
  label: string,
  max: number,
): string | null {
  const value = parseDecimal(raw);
  if (Number.isNaN(value)) {
    return `${label} için sayı girin.`;
  }
  if (value <= 0) {
    return `${label} sıfırdan büyük olmalı.`;
  }
  if (value > max) {
    return `${label} en fazla ${max} olabilir.`;
  }
  return null;
}

export interface FuelValidation {
  errors: FuelFormErrors;
  input: FuelInput | null;
}

/** Yakit formunun tum alanlarini dogrular; hata yoksa sayisal girdiyi dondurur. */
export function validateFuelForm(
  values: FuelFormValues,
  fuelType: FuelType,
): FuelValidation {
  const errors: FuelFormErrors = {};

  const distanceError = validatePositiveNumber(values.distance, 'Mesafe', 5000);
  if (distanceError) {
    errors.distance = distanceError;
  }
  const speedError = validatePositiveNumber(values.speed, 'Hız', 80);
  if (speedError) {
    errors.speed = speedError;
  }
  const hpError = validatePositiveNumber(values.horsePower, 'Toplam güç', 10000);
  if (hpError) {
    errors.horsePower = hpError;
  }
  const priceError = validatePositiveNumber(values.price, 'Yakıt fiyatı', 1000);
  if (priceError) {
    errors.price = priceError;
  }

  if (Object.keys(errors).length > 0) {
    return { errors, input: null };
  }

  return {
    errors,
    input: {
      distanceNm: parseDecimal(values.distance),
      speedKnot: parseDecimal(values.speed),
      horsePower: parseDecimal(values.horsePower),
      fuelType,
      pricePerLiter: parseDecimal(values.price),
    },
  };
}
