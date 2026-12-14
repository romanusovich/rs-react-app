import { renderHook, act } from '@testing-library/react';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { useLocalStorage } from './useLocalStorage';
import { isSavedLocationArray } from '../utils/validateSavedLocations';
import type { SavedLocation } from '../types/unit';

const validWarsaw: SavedLocation = {
  id: '756135',
  name: 'Warsaw',
  latitude: 52.23,
  longitude: 21.01,
  units: 'metric',
  status: 'success',
  weather: { tempC: 15, code: 2, fetchedAt: 1700000000000 },
};

describe('useLocalStorage - reading and validation', () => {
  beforeEach(() => {
    window.localStorage.clear();
    vi.restoreAllMocks();
  });

  it('returns initialValue when key is missing in localStorage', () => {
    const { result } = renderHook(() =>
      useLocalStorage<SavedLocation[]>('favorites', [], isSavedLocationArray),
    );

    expect(result.current[0]).toEqual([]);
    expect(result.current[2]).toBeNull();
  });

  it('reads valid JSON passing isSavedLocationArray without error', () => {
    window.localStorage.setItem('favorites', JSON.stringify([validWarsaw]));

    const { result } = renderHook(() =>
      useLocalStorage<SavedLocation[]>('favorites', [], isSavedLocationArray),
    );

    expect(result.current[0]).toEqual([validWarsaw]);
    expect(result.current[2]).toBeNull();
  });

  it('falls back to initialValue and sets error when data fails validation', () => {
    window.localStorage.setItem('favorites', JSON.stringify([{ id: '1', invalid: true }]));

    const { result } = renderHook(() =>
      useLocalStorage<SavedLocation[]>('favorites', [], isSavedLocationArray),
    );

    expect(result.current[0]).toEqual([]);
    expect(result.current[2]).toBe('Saved data in localStorage has an invalid format.');
  });
});

describe('useLocalStorage - updating and errors', () => {
  beforeEach(() => {
    window.localStorage.clear();
    vi.restoreAllMocks();
  });

  it('updates state and persists serialized value to localStorage', () => {
    const { result } = renderHook(() =>
      useLocalStorage<SavedLocation[]>('favorites', [], isSavedLocationArray),
    );

    act(() => {
      result.current[1]([validWarsaw]);
    });

    expect(result.current[0]).toEqual([validWarsaw]);
    expect(window.localStorage.getItem('favorites')).toBe(JSON.stringify([validWarsaw]));
  });

  it('handles storage getItem and setItem errors gracefully', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementationOnce(() => {
      throw new DOMException('SecurityError', 'SecurityError');
    });

    const { result } = renderHook(() =>
      useLocalStorage<SavedLocation[]>('favorites', [], isSavedLocationArray),
    );
    expect(result.current[0]).toEqual([]);
    expect(result.current[2]).toBe('Failed to read saved data from localStorage.');

    vi.spyOn(Storage.prototype, 'setItem').mockImplementationOnce(() => {
      throw new DOMException('QuotaExceededError', 'QuotaExceededError');
    });

    act(() => {
      result.current[1]([validWarsaw]);
    });

    expect(result.current[0]).toEqual([validWarsaw]);
    expect(result.current[2]).toBe('Failed to save changes to localStorage.');
  });
});
