import { describe, it, expect } from 'vitest';
import { mapForecastToLocations } from '../api/weatherApi';
import type { ForecastApiResponse, GeocodingResultItem } from '../types/unit';

describe('mapForecastToLocations', () => {
  const locations: GeocodingResultItem[] = [
    {
      id: 1,
      name: 'Warsaw',
      country: 'Poland',
      latitude: 52.2298,
      longitude: 21.0118,
    },
    {
      id: 2,
      name: 'Minsk',
      country: 'Belarus',
      latitude: 53.9002,
      longitude: 27.5665,
    },
  ];
  it('map every location with forecast strictly by their indexes', () => {
    const forecasts: ForecastApiResponse = [
      { current: { temperature_2m: 15, weather_code: 3 } },
      { current: { temperature_2m: -5, weather_code: 71 } },
    ];

    const result = mapForecastToLocations(locations, forecasts, 'metric');

    expect(result).toEqual([
      {
        id: '1',
        name: 'Warsaw',
        country: 'Poland',
        latitude: 52.2298,
        longitude: 21.0118,
        units: 'metric',
        temperature: 15,
        weatherCode: 3,
      },
      {
        id: '2',
        name: 'Minsk',
        country: 'Belarus',
        latitude: 53.9002,
        longitude: 27.5665,
        units: 'metric',
        temperature: -5,
        weatherCode: 71,
      },
    ]);
  });

  it('throws an error if the number of forecasts does not match the number of locations', () => {
    const forecasts: ForecastApiResponse = [{ current: { temperature_2m: 15, weather_code: 3 } }];

    expect(() => mapForecastToLocations(locations, forecasts, 'metric')).toThrow(
      'Weather data count does not match locations.',
    );
  });

  it('throws an error if a forecast is missing the current weather data', () => {
    const forecasts = [
      { current: { temperature_2m: 15, weather_code: 3 } },
      {},
    ] as ForecastApiResponse;

    expect(() => mapForecastToLocations(locations, forecasts, 'metric')).toThrow(
      'Weather data missing for location Minsk',
    );
  });
});
