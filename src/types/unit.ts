export type Units = 'metric' | 'imperial';
export type Status = 'idle' | 'loading' | 'success' | 'error';

export interface SavedLocation {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  units: Units;
  weather?: { tempC: number; code: number; fetchedAt: number };
  status: Status;
  error?: string;
}

export interface SearchResultLocation {
  id: string;
  name: string;
  country?: string;
  latitude: number;
  longitude: number;
  units: Units;
  temperature: number;
  weatherCode: number;
}

export interface GeocodingResultItem {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  country?: string;
}

export interface GeocodingResponse {
  results?: GeocodingResultItem[];
}

export interface ForecastResponse {
  current: {
    temperature_2m: number;
    weather_code: number;
  };
}

export type ForecastApiResponse = ForecastResponse | ForecastResponse[];
