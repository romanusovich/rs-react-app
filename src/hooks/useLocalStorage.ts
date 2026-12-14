import { useCallback, useState } from 'react';

export type StorageValidator<T> = (value: unknown) => value is T;

export function useLocalStorage<T>(
  key: string,
  initialValue: T,
  validate: StorageValidator<T>,
): [T, (value: T) => void, string | null] {
  const [storedValue, setStoredValue] = useState<{
    value: T;
    error: string | null;
  }>(() => {
    try {
      const raw = window.localStorage.getItem(key);
      if (raw === null)
        return {
          value: initialValue,
          error: null,
        };
      const parsed: unknown = JSON.parse(raw);
      if (!validate(parsed)) {
        return {
          value: initialValue,
          error: 'Saved data in localStorage has an invalid format.',
        };
      }
      return {
        value: parsed as T,
        error: null,
      };
    } catch {
      return {
        value: initialValue,
        error: 'Failed to read saved data from localStorage.',
      };
    }
  });
  const setValue = useCallback(
    (value: T) => {
      try {
        window.localStorage.setItem(key, JSON.stringify(value));
        setStoredValue({ value, error: null });
      } catch {
        setStoredValue({
          value,
          error: 'Failed to save changes to localStorage.',
        });
      }
    },
    [key],
  );
  return [storedValue.value, setValue, storedValue.error];
}
