import { COLORS } from '../constants/theme';

export interface SeaStateInfo {
  label: string;
  color: string;
}

/** Dalga yuksekligine gore basit seyir yorumu (bilgilendirme amaclidir). */
export function describeSeaState(waveHeightM: number | null): SeaStateInfo {
  if (waveHeightM === null) {
    return { label: 'Veri yok', color: COLORS.textMuted };
  }
  if (waveHeightM < 0.5) {
    return { label: 'Sakin - seyir uygun', color: COLORS.success };
  }
  if (waveHeightM < 1.25) {
    return { label: 'Hafif dalgalı', color: COLORS.accent };
  }
  if (waveHeightM < 2.5) {
    return { label: 'Dalgalı - dikkatli olun', color: COLORS.warning };
  }
  return { label: 'Sert deniz - seyir önerilmez', color: COLORS.danger };
}

const COMPASS_POINTS = ['K', 'KD', 'D', 'GD', 'G', 'GB', 'B', 'KB'];

export function degreesToCompass(degrees: number | null): string {
  if (degrees === null) {
    return '-';
  }
  const index = Math.round((((degrees % 360) + 360) % 360) / 45) % 8;
  return COMPASS_POINTS[index];
}

export function formatValue(value: number | null, unit: string): string {
  return value === null ? '-' : `${value.toFixed(1)} ${unit}`;
}
