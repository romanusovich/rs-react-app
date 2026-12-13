import { useState } from 'react';
import { SearchIcon } from './Icons';

interface SearchBarProps {
  onSearch: (city: string) => void;
}

export function SearchBar({ onSearch }: SearchBarProps) {
  const [city, setCity] = useState('');

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedCity = city.trim();
    if (!trimmedCity) return;
    onSearch(trimmedCity);
  };

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Search for a city..."
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />
      <button className="search-button" type="submit" aria-label="Search">
        <SearchIcon />
      </button>
    </form>
  );
}
