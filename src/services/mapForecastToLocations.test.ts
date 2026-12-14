import { renderHook, act, waitFor } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { mapForecastToLocations } from '../api/weatherApi';
import type { ForecastApiResponse, GeocodingResultItem, SearchResultLocation } from '../types/unit';
import { useWeatherSearch } from '../hooks/useWeatherSearch';
import * as weatherApi from '../api/weatherApi';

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

const forecasts: ForecastApiResponse = [
  { current: { temperature_2m: 15, weather_code: 3 } },
  { current: { temperature_2m: -5, weather_code: 71 } },
];

const mappedForecast: SearchResultLocation[] = [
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
];

describe('mapForecastToLocations', () => {
  it('map every location with forecast strictly by their indexes', () => {
    const result = mapForecastToLocations(locations, forecasts, 'metric');

    expect(result).toEqual(mappedForecast);
  });

  it('throws an error if the number of forecasts does not match the number of locations', () => {
    expect(() => mapForecastToLocations(locations, forecasts[0], 'metric')).toThrow(
      'Weather data count does not match locations.',
    );
  });

  it('throws an error if a forecast is missing the current weather data', () => {
    const badForecasts = [
      { current: { temperature_2m: 15, weather_code: 3 } },
      {},
    ] as ForecastApiResponse;

    expect(() => mapForecastToLocations(locations, badForecasts, 'metric')).toThrow(
      `Weather data missing for location ${locations[1].name}`,
    );
  });

  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('ignore canceled search with no error', async () => {
    vi.spyOn(weatherApi, 'searchCityForecast').mockRejectedValueOnce(
      new DOMException('Aborted', 'AbortError'),
    );
    const { result } = renderHook(() => useWeatherSearch());
    await act(async () => {
      await result.current.search('Warsaw', 'metric');
    });
    expect(result.current.error).toBeNull();
    expect(result.current.results).toEqual([]);
    expect(result.current.isLoading).toBe(false);
  });
});

describe('useWeatherSearch', () => {
  it('canceled search should not update results of last search', async () => {
    let finishFirst!: (data: SearchResultLocation[]) => void;
    let finishSecond!: (data: SearchResultLocation[]) => void;
    let firstSignal: AbortSignal | undefined;

    vi.spyOn(weatherApi, 'searchCityForecast')
      .mockImplementationOnce((_city, _units, signal) => {
        firstSignal = signal;
        return new Promise((resolve) => {
          finishFirst = resolve;
        });
      })
      .mockImplementationOnce(() => {
        return new Promise((resolve) => {
          finishSecond = resolve;
        });
      });

    const { result } = renderHook(() => useWeatherSearch());

    act(() => {
      result.current.search('Warsaw', 'metric');
    });
    expect(firstSignal?.aborted).toBe(false);

    act(() => {
      result.current.search('Minsk', 'metric');
    });
    expect(firstSignal?.aborted).toBe(true);

    await act(async () => {
      await finishSecond([mappedForecast[1]]);
    });
    await waitFor(() => expect(result.current.results).toEqual([mappedForecast[1]]));
    await act(async () => {
      await finishFirst([mappedForecast[0]]);
    });
    expect(result.current.results).toEqual([mappedForecast[1]]);
    expect(result.current.error).toBeNull();
  });
});
