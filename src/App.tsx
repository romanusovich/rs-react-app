/**
 * Placeholder starting point.
 *
 * This is a coaching starter, not a finished app. Do NOT ask the AI to fill in
 * the whole Weather Dashboard here — read TASK.md, plan the approach with your
 * assistant, and build it in small, understood steps. Replace this component as
 * you go, and record each decision in CHANGELOG.md.
 */
import './App.css';
import { SearchIcon, AddFavoriteIcon, RemoveFavoriteIcon } from './components/Icons';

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
      <form className="search-bar">
        <input type="text" placeholder="Search for a city..." />
        <button className="search-button" type="submit" aria-label="Search">
          {/* SearchSvg */}
          <SearchIcon />
        </button>
      </form>

      {/* Error */}
      <div className="error-message" role="alert">
        City not found.
      </div>

      {/* SearchResults */}
      <div className="search-results">
        <div className="search-result-item">
          <span className="search-result-text">Warszawa, Poland</span>
          <div className="search-result-weather">
            <span className="search-result-temp">+1°C</span>
            <span className="search-result-description">Cloudy</span>
          </div>
          <div className="search-result-action">
            <button
              className="search-result-add-favorite"
              type="button"
              aria-label="Add to favorites"
            >
              {/* FavoriteSvg */}
              <AddFavoriteIcon />
            </button>
          </div>
        </div>
      </div>

      {/* Favorites */}
      <h2>Favorites</h2>
      <div className="favorites">
        <div className="favorite-item">
          <span className="favorite-text">Warszawa, Poland</span>
          <div className="favorite-weather">
            <span className="favorite-temp">+1°C</span>
            <span className="favorite-description">Cloudy</span>
          </div>
          <div className="favorite-action">
            <button className="favorite-remove" type="button" aria-label="Remove from favorites">
              {/* RemoveSvg */}
              <RemoveFavoriteIcon />
            </button>
          </div>
        </div>
      </div>

      {/* ErrorTrigger */}
      <button className="error-trigger" type="button">
        Trigger Error
      </button>
    </main>
  );
}
