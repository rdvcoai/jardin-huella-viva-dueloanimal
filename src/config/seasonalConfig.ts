/**
 * Configuración centralizada de temporadas especiales para Jardín Huella Viva.
 * Todas las fechas se evalúan respecto a la zona horaria America/Bogota.
 */
export const SEASONAL_TIMEZONE = 'America/Bogota';

export const CHRISTMAS_SEASON_CONFIG = {
  id: 'navidad-2026',
  label: 'Especial de Navidad',
  timezone: SEASONAL_TIMEZONE,
  /** Inicio de temporada: 1 de diciembre de 2026, 00:00:00 America/Bogota */
  startIso: '2026-12-01T00:00:00-05:00',
  /** Fin exclusivo: 7 de enero de 2027, 00:00:00 America/Bogota (6 de enero inclusive) */
  endExclusiveIso: '2027-01-07T00:00:00-05:00',
} as const;

function getBogotaComparableStamp(date: Date): string {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: SEASONAL_TIMEZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(date);

  const map: Record<string, string> = {};
  for (const p of parts) {
    if (p.type !== 'literal') map[p.type] = p.value;
  }
  return `${map.year}-${map.month}-${map.day}T${map.hour}:${map.minute}:${map.second}`;
}

/**
 * Devuelve true durante la temporada navideña en America/Bogota:
 * desde el 1 de diciembre de 2026 hasta el 6 de enero de 2027 inclusive.
 * A partir del 7 de enero de 2027 a las 00:00:00 America/Bogota devuelve false.
 */
export function isChristmasSeasonActive(now: Date = new Date()): boolean {
  const currentBogota = getBogotaComparableStamp(now);
  return currentBogota >= '2026-12-01T00:00:00' && currentBogota < '2027-01-07T00:00:00';
}

export function isBogotaNightHour(now: Date = new Date()): boolean {
  const hourStr = new Intl.DateTimeFormat('en-US', {
    timeZone: SEASONAL_TIMEZONE,
    hour: 'numeric',
    hourCycle: 'h23',
  }).format(now);
  const hour = Number(hourStr);
  return hour >= 18 || hour < 6;
}
