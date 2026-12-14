import type { Units, SearchResultLocation, SavedLocation } from '../types/unit';

export type FavoritesAction = {
  type: 'ADD_FAVORITE';
  payload: SearchResultLocation;
};

function toCelsius(temperature: number, units: Units): number {
  if (units === 'imperial') {
    return ((temperature - 32) * 5) / 9;
  }
  return temperature;
}

function createSavedLocation(item: SearchResultLocation): SavedLocation {
  return {
    id: item.id,
    name: item.name,
    latitude: item.latitude,
    longitude: item.longitude,
    units: item.units,
    status: 'success',
    weather: {
      tempC: toCelsius(item.temperature, item.units),
      code: item.weatherCode,
      fetchedAt: Date.now(),
    },
  };
}

export function favoritesReducer(state: SavedLocation[], action: FavoritesAction): SavedLocation[] {
  switch (action.type) {
    case 'ADD_FAVORITE': {
      const isDuplicate = state.some((loc) => loc.id === action.payload.id);

      if (isDuplicate) {
        return state;
      }

      const newLocation = createSavedLocation(action.payload);
      return [...state, newLocation];
    }

    default:
      return state;
  }
}
