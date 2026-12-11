/**
 * Placeholder starting point.
 *
 * This is a coaching starter, not a finished app. Do NOT ask the AI to fill in
 * the whole Weather Dashboard here — read TASK.md, plan the approach with your
 * assistant, and build it in small, understood steps. Replace this component as
 * you go, and record each decision in CHANGELOG.md.
 */
import './App.css';
import { WeatherCard } from './components/WeatherCard';
import { SearchBar } from './components/SearchBar';

export function App() {
  return (
    <main>
      <h1>Weather Dashboard</h1>
      {/* RadioGroup C | F */}
      <div className="radio-group">
        <label>
          <input type="radio" name="temperature-unit" value="C" defaultChecked />
          °C
        </label>
        <label>
          <input type="radio" name="temperature-unit" value="F" />
          °F
        </label>
      </div>

      {/* SearchBar */}
      <SearchBar />

      {/* Error */}
      <div className="error-message" role="alert">
        City not found.
      </div>

      {/* SearchResults */}
      <div className="search-results">
        <WeatherCard
          city="Warszawa"
          country="Poland"
          temperature="+1°C"
          description="Cloudy"
          isFavorite={false}
        />
      </div>

      {/* Favorites */}
      <h2>Favorites</h2>
      <div className="favorites">
        <WeatherCard
          city="Warszawa"
          country="Poland"
          temperature="+1°C"
          description="Cloudy"
          isFavorite={true}
        />
      </div>

      {/* ErrorTrigger */}
      <button className="error-trigger" type="button">
        Trigger Error
      </button>
    </main>
  );
}
