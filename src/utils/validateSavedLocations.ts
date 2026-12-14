import type { SavedLocation } from '../types/unit';

function isSavedLocation(item: unknown): item is SavedLocation {
  if (typeof item !== 'object' || item === null) return false;
  const loc = item as Record<string, unknown>;

  const hasValidWeather =
    loc.weather === undefined ||
    (typeof loc.weather === 'object' &&
      loc.weather !== null &&
      typeof (loc.weather as Record<string, unknown>).tempC === 'number' &&
      typeof (loc.weather as Record<string, unknown>).code === 'number' &&
      typeof (loc.weather as Record<string, unknown>).fetchedAt === 'number');

  return (
    typeof loc.id === 'string' &&
    typeof loc.name === 'string' &&
    typeof loc.latitude === 'number' &&
    typeof loc.longitude === 'number' &&
    (typeof loc.error === 'string' || loc.error === undefined) &&
    (loc.units === 'metric' || loc.units === 'imperial') &&
    ['idle', 'loading', 'success', 'error'].includes(loc.status as string) &&
    hasValidWeather
  );
}

export function isSavedLocationArray(value: unknown): value is SavedLocation[] {
  return Array.isArray(value) && value.every((item) => isSavedLocation(item));
}
