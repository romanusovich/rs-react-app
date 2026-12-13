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

export function App() {
  const [unit, setUnit] = useState<Units>('metric');

  return (
    <main>
      <h1>Weather Dashboard</h1>
      {/* RadioGroup C | F */}
      <RadioGroup unit={unit} onChange={setUnit} />
      <SearchBar onSearch={(city) => console.log(city, unit)} />

      <div className="error-message" role="alert">
        City not found.
      </div>

      <div className="search-results">
        <WeatherCard
          city="Warszawa"
          country="Poland"
          temperature={1}
          unit="metric"
          description="Cloudy"
          isFavorite={false}
        />
      </div>

      <h2>Favorites</h2>
      <div className="favorites">
        <WeatherCard
          city="Warszawa"
          country="Poland"
          temperature={1}
          unit="metric"
          description="Cloudy"
          isFavorite={true}
        />
      </div>

      <button className="error-trigger" type="button">
        Trigger Error
      </button>
    </main>
  );
}
