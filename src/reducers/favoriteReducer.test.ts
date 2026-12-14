import { describe, it, expect } from 'vitest';
import { favoritesReducer } from './favoritesReducer';
import type { SearchResultLocation } from '../types/unit';

const warsawMetric: SearchResultLocation = {
  id: '756135',
  name: 'Warsaw',
  country: 'Poland',
  latitude: 52.23,
  longitude: 21.01,
  units: 'metric',
  temperature: 15,
  weatherCode: 2,
};

const minskImperial: SearchResultLocation = {
  id: '625144',
  name: 'Minsk',
  country: 'Belarus',
  latitude: 53.9,
  longitude: 27.57,
  units: 'imperial',
  temperature: 68,
  weatherCode: 0,
};

describe('favoritesReducer', () => {
  it('adds a new metric location and preserves units and Celsius temperature', () => {
    const nextState = favoritesReducer([], {
      type: 'ADD_FAVORITE',
      payload: warsawMetric,
    });

    expect(nextState).toHaveLength(1);
    expect(nextState[0]).toMatchObject({
      id: '756135',
      name: 'Warsaw',
      latitude: 52.23,
      longitude: 21.01,
      units: 'metric',
      status: 'success',
      weather: {
        tempC: 15,
        code: 2,
      },
    });
    expect(typeof nextState[0].weather?.fetchedAt).toBe('number');
  });
});

describe('favoritesReducer', () => {
  it('converts imperial temperature to Celsius while keeping imperial units', () => {
    const nextState = favoritesReducer([], {
      type: 'ADD_FAVORITE',
      payload: minskImperial,
    });

    expect(nextState).toHaveLength(1);
    expect(nextState[0]).toMatchObject({
      id: '625144',
      name: 'Minsk',
      units: 'imperial',
      weather: {
        tempC: 20,
      },
    });
  });
});

describe('favoritesReducer', () => {
  it('ignores duplicate location with the same ID', () => {
    const initialState = favoritesReducer([], {
      type: 'ADD_FAVORITE',
      payload: warsawMetric,
    });

    const nextState = favoritesReducer(initialState, {
      type: 'ADD_FAVORITE',
      payload: { ...warsawMetric, temperature: 30 },
    });

    expect(nextState).toBe(initialState);
    expect(nextState).toHaveLength(1);
    expect(nextState[0].weather?.tempC).toBe(15);
  });
});

describe('favoritesReducer', () => {
  it('removes a location by ID and keeps other saved locations', () => {
    const withWarsaw = favoritesReducer([], {
      type: 'ADD_FAVORITE',
      payload: warsawMetric,
    });
    const withBoth = favoritesReducer(withWarsaw, {
      type: 'ADD_FAVORITE',
      payload: minskImperial,
    });

    const afterRemove = favoritesReducer(withBoth, {
      type: 'REMOVE_FAVORITE',
      payload: '756135',
    });

    expect(afterRemove).toHaveLength(1);
    expect(afterRemove[0].id).toBe('625144');
  });
});
