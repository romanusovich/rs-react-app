/**
 * Placeholder starting point.
 *
 * This is a coaching starter, not a finished app. Do NOT ask the AI to fill in
 * the whole Weather Dashboard here — read TASK.md, plan the approach with your
 * assistant, and build it in small, understood steps. Replace this component as
 * you go, and record each decision in CHANGELOG.md.
 */
import './App.css';
import { useState } from 'react';
import type { Units } from './types/unit';
import { WeatherCard } from './components/WeatherCard';
import { SearchBar } from './components/SearchBar';
import { RadioGroup } from './components/RadioGroup';
import { useWeatherSearch } from './hooks/useWeatherSearch';
import { getWeatherDescription } from './utils/weatherCode';

export function App() {
  const [unit, setUnit] = useState<Units>('metric');
  const { results, isLoading, error, search } = useWeatherSearch();

  return (
    <main>
      <h1>Weather Dashboard</h1>
      {/* RadioGroup C | F */}
      <RadioGroup unit={unit} onChange={setUnit} />
      <SearchBar onSearch={(city) => search(city, unit)} />

      {error && (
        <div className="error-message" role="alert">
          {error}
        </div>
      )}

      {isLoading && <output className="loading">Loading...</output>}

      {!isLoading && results.length > 0 && (
        <div className="search-results">
          {results.map((result) => (
            <WeatherCard
              key={result.id}
              city={result.name}
              country={result.country ?? ''}
              temperature={result.temperature}
              unit={result.units}
              description={getWeatherDescription(result.weatherCode)}
              isFavorite={false}
            />
          ))}
        </div>
      )}

      <h2>Favorites</h2>
      <div className="favorites"></div>

      <button className="error-trigger" type="button">
        Trigger Error
      </button>
    </main>
  );
}
