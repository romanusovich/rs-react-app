import type { Units, SearchResultLocation, SavedLocation } from '../types/unit';

export type FavoritesAction =
  | {
      type: 'ADD_FAVORITE';
      payload: SearchResultLocation;
    }
  | {
      type: 'REMOVE_FAVORITE';
      payload: string;
    }
  | { type: 'FETCH_FAVORITE_START'; payload: string }
  | {
      type: 'FETCH_FAVORITE_SUCCESS';
      payload: { id: string; tempC: number; code: number; fetchedAt: number };
    }
  | { type: 'FETCH_FAVORITE_ERROR'; payload: { id: string; error: string } };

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
    case 'REMOVE_FAVORITE': {
      return state.filter((loc) => loc.id !== action.payload);
    }
    case 'FETCH_FAVORITE_START': {
      return state.map((loc) =>
        loc.id === action.payload ? { ...loc, status: 'loading', error: undefined } : loc,
      );
    }
    case 'FETCH_FAVORITE_SUCCESS': {
      const { id, tempC, code, fetchedAt } = action.payload;
      return state.map((loc) =>
        loc.id === id
          ? {
              ...loc,
              status: 'success',
              error: undefined,
              weather: { tempC, code, fetchedAt },
            }
          : loc,
      );
    }
    case 'FETCH_FAVORITE_ERROR': {
      return state.map((loc) =>
        loc.id === action.payload.id
          ? { ...loc, status: 'error', error: action.payload.error }
          : loc,
      );
    }

    default:
      return state;
  }
}
