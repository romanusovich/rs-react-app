import { AddFavoriteIcon, RemoveFavoriteIcon } from './Icons';
import type { Units } from '../types/unit';

interface WeatherCardProps {
  city: string;
  country: string;
  temperature: number;
  unit: Units;
  description: string;
  isFavorite: boolean;
  onToggleFavorite: () => void;
}

export function WeatherCard({
  city,
  country,
  temperature,
  unit,
  description,
  isFavorite,
  onToggleFavorite,
}: WeatherCardProps) {
  const displayTemp = `${temperature > 0 ? '+' : ''} ${temperature}°${unit === 'metric' ? 'C' : 'F'}`;
  return (
    <div className="weather-card">
      <span className="weather-card-text">
        {city}
        {country ? `, ${country}` : ''}
      </span>
      <div className="weather-card-weather">
        <span className="weather-card-temp">{displayTemp}</span>
        <span className="weather-card-description">{description}</span>
      </div>
      <div className="weather-card-action">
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
