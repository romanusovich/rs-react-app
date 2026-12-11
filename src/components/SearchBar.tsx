import { SearchIcon } from './Icons';

export function SearchBar() {
  return (
    <form className="search-bar">
      <input type="text" placeholder="Search for a city..." />
      <button className="search-button" type="submit" aria-label="Search">
        <SearchIcon />
      </button>
    </form>
  );
}
