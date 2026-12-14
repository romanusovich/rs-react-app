/**
 * Placeholder starting point.
 *
 * This is a coaching starter, not a finished app. Do NOT ask the AI to fill in
 * the whole Weather Dashboard here — read TASK.md, plan the approach with your
 * assistant, and build it in small, understood steps. Replace this component as
 * you go, and record each decision in CHANGELOG.md.
 */
import './App.css';
import { useState, useReducer, useEffect } from 'react';
import type { Units, SavedLocation, SearchResultLocation } from './types/unit';
import { WeatherCard } from './components/WeatherCard';
import { SearchBar } from './components/SearchBar';
import { RadioGroup } from './components/RadioGroup';
import { useWeatherSearch } from './hooks/useWeatherSearch';
import { getWeatherDescription } from './utils/weatherCode';
import { favoritesReducer } from './reducers/favoritesReducer';
import { useLocalStorage } from './hooks/useLocalStorage';
import { isSavedLocationArray } from './utils/validateSavedLocations';

export function App() {
  const [unit, setUnit] = useState<Units>('metric');
  const { results, isLoading, error, search } = useWeatherSearch();
  const [storedFavorites, setStoredFavorites, storageError] = useLocalStorage<SavedLocation[]>(
    'favorites',
    [],
    isSavedLocationArray,
  );
  const [favorites, dispatch] = useReducer(favoritesReducer, storedFavorites);
  useEffect(() => {
    if (favorites === storedFavorites) return;
    setStoredFavorites(favorites);
  }, [favorites, storedFavorites, setStoredFavorites]);
  const handleToggleFavorite = (result: SearchResultLocation, isSaved: boolean) => {
    if (isSaved) {
      dispatch({ type: 'REMOVE_FAVORITE', payload: result.id });
    } else {
      dispatch({ type: 'ADD_FAVORITE', payload: result });
    }
  };
  return (
    <main>
      <h1>Weather Dashboard</h1>
      <RadioGroup unit={unit} onChange={setUnit} />
      <SearchBar onSearch={(city) => search(city, unit)} />
      {(error || storageError) && (
        <div className="error-message" role="alert">
          {error ?? storageError}
        </div>
      )}
      {isLoading && <output className="loading">Loading...</output>}
      {!isLoading && results.length > 0 && (
        <SearchResults
          results={results}
          favorites={favorites}
          onToggleFavorite={handleToggleFavorite}
        />
      )}
      {favorites.length > 0 && <h2>Favorites</h2>}
      <FavoritesList
        favorites={favorites}
        onRemoveFavorite={(id) => dispatch({ type: 'REMOVE_FAVORITE', payload: id })}
      />
      <button className="error-trigger" type="button">
        Trigger Error
      </button>
    </main>
  );
}

function SearchResults({
  results,
  favorites,
  onToggleFavorite,
}: {
  results: SearchResultLocation[];
  favorites: SavedLocation[];
  onToggleFavorite: (result: SearchResultLocation, isSaved: boolean) => void;
}) {
  if (results.length === 0) return null;

  return (
    <div className="search-results">
      {results.map((result) => {
        const isSaved = favorites.some((fav) => fav.id === result.id);

        return (
          <WeatherCard
            key={result.id}
            city={result.name}
            country={result.country ?? ''}
            temperature={result.temperature}
            unit={result.units}
            description={getWeatherDescription(result.weatherCode)}
            isFavorite={isSaved}
            onToggleFavorite={() => onToggleFavorite(result, isSaved)}
          />
        );
      })}
    </div>
  );
}

function FavoritesList({
  favorites,
  onRemoveFavorite,
}: {
  favorites: SavedLocation[];
  onRemoveFavorite: (id: string) => void;
}) {
  if (favorites.length === 0) return null;

  return (
    <div className="favorites">
      {favorites.map((fav) => (
        <WeatherCard
          key={fav.id}
          city={fav.name}
          country=""
          temperature={
            fav.weather
              ? fav.units === 'metric'
                ? fav.weather.tempC
                : Math.round((fav.weather.tempC * 9) / 5 + 32)
              : 0
          }
          unit={fav.units}
          description={fav.weather ? getWeatherDescription(fav.weather.code) : ''}
          isFavorite={true}
          onToggleFavorite={() => onRemoveFavorite(fav.id)}
        />
      ))}
    </div>
  );
}
