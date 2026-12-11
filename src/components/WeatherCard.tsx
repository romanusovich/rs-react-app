import { AddFavoriteIcon, RemoveFavoriteIcon } from './Icons';
import type { TemperatureUnit } from '../types/unit';

interface WeatherCardProps {
  city: string;
  country: string;
  temperature: number;
  unit: TemperatureUnit;
  description: string;
  isFavorite: boolean;
}

export function WeatherCard({
  city,
  country,
  temperature,
  unit,
  description,
  isFavorite,
}: WeatherCardProps) {
  const tempInSelectedUnit = unit === 'C' ? temperature : (temperature * 9) / 5 + 32;
  const displayTemp = `${tempInSelectedUnit > 0 ? '+' : ''}${tempInSelectedUnit}°${unit}`;
  return (
    <div className="weather-card">
      <span className="weather-card-text">
        {city}, {country}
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
        >
          {isFavorite ? <RemoveFavoriteIcon /> : <AddFavoriteIcon />}
        </button>
      </div>
    </div>
  );
}
