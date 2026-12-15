export function formatDuration(totalMinutes: number): string {
  const rounded = Math.round(totalMinutes);
  const hours = Math.floor(rounded / 60);
  const minutes = rounded % 60;
  return `${hours}s ${minutes}dk`;
}

export function formatTl(amount: number): string {
  const rounded = Math.round(amount).toString();
  return `${rounded.replace(/\B(?=(\d{3})+(?!\d))/g, '.')} ₺`;
}

export function formatLiters(liters: number): string {
  return `${Math.round(liters)} L`;
}

export function formatDate(timestamp: number): string {
  if (timestamp === 0) {
    return '-';
  }
  const date = new Date(timestamp);
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  return `${day}.${month}.${date.getFullYear()}`;
}
