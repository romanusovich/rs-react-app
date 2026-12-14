import { AddFavoriteIcon, RemoveFavoriteIcon, RefreshIcon } from './Icons';
import type { Units } from '../types/unit';

interface WeatherCardProps {
  city: string;
  country: string;
  temperature?: number;
  unit: Units;
  description: string;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  status?: 'idle' | 'loading' | 'success' | 'error';
  error?: string;
  onRefresh?: () => void;
}
// eslint-disable-next-line max-lines-per-function
export function WeatherCard({
  city,
  country,
  temperature,
  unit,
  description,
  isFavorite,
  onToggleFavorite,
  status,
  error,
  onRefresh,
}: WeatherCardProps) {
  const displayTemp =
    temperature === undefined
      ? '—'
      : `${temperature > 0 ? '+' : ''} ${temperature}°${unit === 'metric' ? 'C' : 'F'}`;
  return (
    <div className="weather-card">
      <span className="weather-card-text">
        {city}
        {country ? `, ${country}` : ''}
      </span>
      <div className="weather-card-weather">
        <span className="weather-card-temp">{displayTemp}</span>
        <span className="weather-card-description">{description}</span>
        {status === 'loading' && <output>Refreshing...</output>}
        {status === 'error' && error && <span role="alert">{error}</span>}
      </div>
      <div className="weather-card-action">
        {onRefresh && (
          <button
            className="weather-card-button"
            type="button"
            aria-label="Refresh weather"
            onClick={onRefresh}
            disabled={status === 'loading'}
          >
            <RefreshIcon />
          </button>
        )}
        <button
          className="weather-card-button"
          type="button"
          aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
          onClick={onToggleFavorite}
        >
          {isFavorite ? <RemoveFavoriteIcon /> : <AddFavoriteIcon />}
        </button>
      </div>
    </div>
  );
}
