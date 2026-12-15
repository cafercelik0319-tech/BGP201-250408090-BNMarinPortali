// Tum renkler, bosluklar ve yazi boyutlari buradan alinir (yonerge 3.3).

export const COLORS = {
  primary: '#0B3C5D',
  accent: '#1AA6B7',
  background: '#F2F6F9',
  card: '#FFFFFF',
  text: '#102A43',
  textMuted: '#627D98',
  border: '#D9E2EC',
  danger: '#D64545',
  success: '#2F9E6E',
  warning: '#E8A33D',
  white: '#FFFFFF',
} as const;

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
} as const;

export const FONT_SIZES = {
  small: 12,
  body: 14,
  subtitle: 16,
  title: 20,
  headline: 26,
} as const;

export const RADIUS = {
  sm: 8,
  md: 12,
  lg: 20,
} as const;
