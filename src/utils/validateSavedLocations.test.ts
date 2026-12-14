import { describe, it, expect } from 'vitest';
import { isSavedLocationArray } from './validateSavedLocations';

const validLocation = {
  id: '756135',
  name: 'Warsaw',
  latitude: 52.23,
  longitude: 21.01,
  units: 'metric',
  status: 'success',
  weather: {
    tempC: 15,
    code: 2,
    fetchedAt: 1700000000000,
  },
};

describe('isSavedLocationArray', () => {
  it('accepts valid SavedLocation array with optional error and missing weather', () => {
    const locationWithError = {
      id: '625144',
      name: 'Minsk',
      latitude: 53.9,
      longitude: 27.57,
      units: 'imperial',
      status: 'error',
      error: 'Network failed',
    };

    expect(isSavedLocationArray([validLocation, locationWithError])).toBe(true);
  });

  it('rejects weather object missing required fetchedAt field', () => {
    const missingFetchedAt = {
      ...validLocation,
      weather: { tempC: 15, code: 2 },
    };

    expect(isSavedLocationArray([missingFetchedAt])).toBe(false);
  });

  it('rejects non-array root or invalid optional error type', () => {
    expect(isSavedLocationArray({ notAnArray: true })).toBe(false);
    expect(isSavedLocationArray([{ ...validLocation, error: 404 }])).toBe(false);
  });
});
