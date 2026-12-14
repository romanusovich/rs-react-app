import { useEffect } from 'react';
import type { Dispatch } from 'react';
import type { SavedLocation } from '../types/unit';
import type { FavoritesAction } from '../reducers/favoritesReducer';
import { fetchLocationWeather } from '../api/weatherApi';
import { getWeatherDescription } from '../utils/weatherCode';
import { WeatherCard } from './WeatherCard';

interface FavoriteCardItemProps {
  location: SavedLocation;
  dispatch: Dispatch<FavoritesAction>;
}

export function FavoriteCardItem({ location, dispatch }: FavoriteCardItemProps) {
  const isLoading = location.status === 'loading';

  useEffect(() => {
    if (!isLoading) return;

    const controller = new AbortController();

    fetchLocationWeather(location.latitude, location.longitude, controller.signal)
      .then(({ tempC, code }) => {
        if (controller.signal.aborted) return;
        dispatch({
          type: 'FETCH_FAVORITE_SUCCESS',
          payload: { id: location.id, tempC, code, fetchedAt: Date.now() },
        });
      })
      .catch((err: unknown) => {
        if (controller.signal.aborted) return;
        const message = err instanceof Error ? err.message : 'Failed to refresh weather';
        dispatch({ type: 'FETCH_FAVORITE_ERROR', payload: { id: location.id, error: message } });
      });

    return () => controller.abort();
  }, [isLoading, location.id, location.latitude, location.longitude, dispatch]);

  const temperature = location.weather
    ? location.units === 'metric'
      ? location.weather.tempC
      : Math.round((location.weather.tempC * 9) / 5 + 32)
    : undefined;

  return (
    <WeatherCard
      city={location.name}
      country=""
      temperature={temperature}
      unit={location.units}
      description={location.weather ? getWeatherDescription(location.weather.code) : ''}
      isFavorite={true}
      status={location.status}
      error={location.error}
      onRefresh={() => dispatch({ type: 'FETCH_FAVORITE_START', payload: location.id })}
      onToggleFavorite={() => dispatch({ type: 'REMOVE_FAVORITE', payload: location.id })}
    />
  );
}
