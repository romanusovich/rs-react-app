import { AddFavoriteIcon, RemoveFavoriteIcon } from './Icons';

interface WeatherCardProps {
  city: string;
  country: string;
  temperature: string;
  description: string;
  isFavorite: boolean;
}

export function WeatherCard({
  city,
  country,
  temperature,
  description,
  isFavorite,
}: WeatherCardProps) {
  return (
    <div className="weather-card">
      <span className="weather-card-text">
        {city}, {country}
      </span>
      <div className="weather-card-weather">
        <span className="weather-card-temp">{temperature}</span>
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
