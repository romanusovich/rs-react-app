import { useState } from 'react';
import { Link, Outlet, useLoaderData, useNavigation, useSearchParams } from 'react-router-dom';
import type { Character, CharacterResponse } from '../types/types';

interface SearchBarProps {
  initialValue: string;
  onSearch: (value: string) => void;
}

function SearchBar({ initialValue, onSearch }: SearchBarProps) {
  const [value, setValue] = useState(initialValue);

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSearch(value.trim());
  };

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Search characters"
        name="search"
      />
      <button type="submit">Search</button>
    </form>
  );
}

interface CharactersListProps {
  characters: Character[];
  queryString: string;
}

function CharactersList({ characters, queryString }: CharactersListProps) {
  if (characters.length === 0) {
    return <p>No characters found.</p>;
  }

  return (
    <div className="characters-list">
      {characters.map((character) => (
        <div key={character.id}>
          <Link to={`/characters/${character.id}?${queryString}`}>
            <img src={character.image} alt={character.name} loading="lazy" />
            <p>
              {character.name} - {character.species}
            </p>
          </Link>
        </div>
      ))}
    </div>
  );
}

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  isLoading: boolean;
  onPageChange: (page: number) => void;
}

function Pagination({ currentPage, totalPages, isLoading, onPageChange }: PaginationProps) {
  if (totalPages <= 0) return null;

  return (
    <div className="pagination">
      <button
        type="button"
        disabled={currentPage <= 1 || isLoading}
        onClick={() => onPageChange(currentPage - 1)}
      >
        Prev
      </button>
      <span>
        Page {currentPage} of {totalPages}
      </span>
      <button
        type="button"
        disabled={currentPage >= totalPages || isLoading}
        onClick={() => onPageChange(currentPage + 1)}
      >
        Next
      </button>
    </div>
  );
}

export function CharactersCatalog() {
  const data = useLoaderData() as CharacterResponse;
  const [searchParams, setSearchParams] = useSearchParams();
  const navigation = useNavigation();

  const searchUrl = searchParams.get('search') || '';
  const currentPage = Number(searchParams.get('page')) || 1;
  const isLoading = navigation.state === 'loading';
  const isDetailsLoading =
    navigation.state === 'loading' && navigation.location?.pathname.includes('/characters/');

  const handleSearch = (trimmedSearch: string) => {
    setSearchParams({ page: '1', ...(trimmedSearch ? { search: trimmedSearch } : {}) });
  };

  const handlePageChange = (newPage: number) => {
    setSearchParams({ page: newPage.toString(), ...(searchUrl ? { search: searchUrl } : {}) });
  };

  return (
    <main>
      <h1>Characters Catalog</h1>
      <SearchBar key={searchUrl} initialValue={searchUrl} onSearch={handleSearch} />
      {isLoading && <p>Loading...</p>}
      <div className="characters-catalog">
        <CharactersList characters={data.results} queryString={searchParams.toString()} />
        {isDetailsLoading ? <p>Loading...</p> : <Outlet />}
      </div>
      <Pagination
        currentPage={currentPage}
        totalPages={data.info.pages}
        isLoading={isLoading}
        onPageChange={handlePageChange}
      />
    </main>
  );
}
