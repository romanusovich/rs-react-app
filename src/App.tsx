/**
 * Placeholder starting point.
 *
 * This is a coaching starter, not a finished app. Do NOT ask the AI to fill in
 * the whole Weather Dashboard here — read TASK.md, plan the approach with your
 * assistant, and build it in small, understood steps. Replace this component as
 * you go, and record each decision in CHANGELOG.md.
 */
import './App.css';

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
          <svg width="20" height="20" viewBox="0 0 512 512" aria-hidden="true">
            <path
              d="M221.09,64A157.09,157.09,0,1,0,378.18,221.09,157.1,157.1,0,0,0,221.09,64Z"
              fill="none"
              stroke="currentColor"
              strokeMiterlimit="10"
              strokeWidth="32"
            />
            <line
              x1="338.29"
              y1="338.29"
              x2="448"
              y2="448"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeMiterlimit="10"
              strokeWidth="32"
            />
          </svg>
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
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M11.993 5.09691C11.0387 4.25883 9.78328 3.75 8.40796 3.75C5.42122 3.75 3 6.1497 3 9.10988C3 10.473 3.50639 11.7242 4.35199 12.67L12 20.25L19.4216 12.8944L19.641 12.6631C20.4866 11.7172 21 10.473 21 9.10988C21 6.1497 18.5788 3.75 15.592 3.75C14.2167 3.75 12.9613 4.25883 12.007 5.09692L12 5.08998L11.993 5.09691ZM12 7.09938L12.0549 7.14755L12.9079 6.30208L12.9968 6.22399C13.6868 5.61806 14.5932 5.25 15.592 5.25C17.763 5.25 19.5 6.99073 19.5 9.10988C19.5 10.0813 19.1385 10.9674 18.5363 11.6481L18.3492 11.8453L12 18.1381L5.44274 11.6391C4.85393 10.9658 4.5 10.0809 4.5 9.10988C4.5 6.99073 6.23699 5.25 8.40796 5.25C9.40675 5.25 10.3132 5.61806 11.0032 6.22398L11.0921 6.30203L11.9452 7.14752L12 7.09938Z"
                  fill="currentColor"
                />
              </svg>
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
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M11.993 5.09691C11.0387 4.25883 9.78328 3.75 8.40796 3.75C5.42122 3.75 3 6.1497 3 9.10988C3 10.473 3.50639 11.7242 4.35199 12.67L12 20.25L19.4216 12.8944L19.641 12.6631C20.4866 11.7172 21 10.473 21 9.10988C21 6.1497 18.5788 3.75 15.592 3.75C14.2167 3.75 12.9613 4.25883 12.007 5.09692L12 5.08998L11.993 5.09691Z"
                  fill="red"
                />
              </svg>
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
