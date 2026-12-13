import { useCallback, useEffect, useState } from 'react';
import type { Units, SearchResultLocation } from '../types/unit';
import { searchCityForecast } from '../api/weatherApi';

interface SearchRequest {
  city: string;
  unit: Units;
  attempt: number;
}

export function useWeatherSearch() {
  const [request, setRequest] = useState<SearchRequest | null>(null);
  const [results, setResults] = useState<SearchResultLocation[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const search = useCallback((city: string, unit: Units) => {
    const trimmedCity = city.trim();
    if (!trimmedCity) return;
    setRequest((prev) => ({
      city: trimmedCity,
      unit,
      attempt: prev ? prev.attempt + 1 : 1,
    }));
  }, []);

  useEffect(() => {
    if (!request) return;

    const controller = new AbortController();

    const runSearch = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const data = await searchCityForecast(request.city, request.unit, controller.signal);

        setResults(data);
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        setResults([]);
        setError(err instanceof Error ? err.message : 'Unknown error');
      } finally {
        if (!controller.signal.aborted) setIsLoading(false);
      }
    };

    void runSearch();

    return () => {
      controller.abort();
    };
  }, [request]);

  return { results, isLoading, error, search };
}
