import type {
  Units,
  GeocodingResponse,
  ForecastApiResponse,
  SearchResultLocation,
  GeocodingResultItem,
} from '../types/unit';

const GEOCODING_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast';

export async function searchCityForecast(
  city: string,
  unit: Units,
  signal: AbortSignal,
): Promise<SearchResultLocation[]> {
  const locations = await fetchGeocodingLocation(city, signal);

  if (locations.length === 0) {
    throw new Error(`City ${city} not found`);
  }

  return fetchForecastForLocations(locations, unit, signal);
}

async function fetchGeocodingLocation(
  city: string,
  signal: AbortSignal,
): Promise<GeocodingResultItem[]> {
  const geoUrl = `${GEOCODING_URL}?name=${encodeURIComponent(city)}&count=10&language=en&format=json`;
  const geoResponse = await fetch(geoUrl, { signal });

  if (!geoResponse.ok) {
    throw new Error('Failed to fetch geocoding data');
  }

  const geoData = (await geoResponse.json()) as GeocodingResponse;
  return geoData.results ?? [];
}

async function fetchForecastForLocations(
  locations: GeocodingResultItem[],
  unit: Units,
  signal: AbortSignal,
): Promise<SearchResultLocation[]> {
  const latitudes = locations.map((loc) => loc.latitude).join(',');
  const longitudes = locations.map((loc) => loc.longitude).join(',');
  const temperatureUnit = unit === 'metric' ? 'celsius' : 'fahrenheit';

  const forecastUrl = `${FORECAST_URL}?latitude=${latitudes}&longitude=${longitudes}&current=temperature_2m,weather_code&forecast_days=1&temperature_unit=${temperatureUnit}`;
  const forecastResponse = await fetch(forecastUrl, { signal });

  if (!forecastResponse.ok) {
    throw new Error('Failed to fetch weather data');
  }

  const forecastData = (await forecastResponse.json()) as ForecastApiResponse;

  return mapForecastToLocations(locations, forecastData, unit);
}

export function mapForecastToLocations(
  locations: GeocodingResultItem[],
  forecast: ForecastApiResponse,
  unit: Units,
): SearchResultLocation[] {
  const forecastNormalized = Array.isArray(forecast) ? forecast : [forecast];

  if (forecastNormalized.length !== locations.length) {
    throw new Error('Weather data count does not match locations.');
  }

  return locations.map((loc, index) => {
    const weatherItem = forecastNormalized[index];

    if (!weatherItem || !weatherItem.current) {
      throw new Error(`Weather data missing for location ${loc.name}`);
    }

    return {
      id: String(loc.id),
      name: loc.name,
      country: loc.country,
      latitude: loc.latitude,
      longitude: loc.longitude,
      units: unit,
      temperature: weatherItem.current.temperature_2m,
      weatherCode: weatherItem.current.weather_code,
    };
  });
}

export async function fetchLocationWeather(
  latitude: number,
  longitude: number,
  signal: AbortSignal,
): Promise<{ tempC: number; code: number }> {
  const url = `${FORECAST_URL}?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weather_code&forecast_days=1&temperature_unit=celsius`;
  const response = await fetch(url, { signal });

  if (!response.ok) {
    throw new Error('Failed to fetch weather data');
  }

  const data = (await response.json()) as ForecastApiResponse;
  const item = Array.isArray(data) ? data[0] : data;

  if (!item?.current) {
    throw new Error('Weather data is missing');
  }

  return {
    tempC: item.current.temperature_2m,
    code: item.current.weather_code,
  };
}
