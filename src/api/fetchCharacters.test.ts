import { describe, it, expect, vi, afterEach } from 'vitest';
import { fetchCharacters, fetchCharacterById } from './fetchCharacters';

describe('fetchCharacters', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should fetch characters', async () => {
    const mockData = {
      info: {
        count: 1,
        pages: 1,
        next: null,
        prev: null,
      },
      results: [{ id: 1, name: 'Rick Sanchez', status: 'Alive', species: 'Human', gender: 'Male' }],
    };
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: true,
      status: 200,
      json: async () => await mockData,
    } as Response);

    const data = await fetchCharacters(1, 'rick');

    expect(data).toEqual(mockData);
  });

  it('should return empty result if nothing fount', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: false,
      status: 404,
      json: async () => await { info: { count: 0, pages: 0, next: null, prev: null }, results: [] },
    } as Response);

    const data = await fetchCharacters(1, 'wrghWEEWHEW');

    expect(data).toEqual({ info: { count: 0, pages: 0, next: null, prev: null }, results: [] });
  });

  it('should throw error with clear message for 429 status', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: false,
      status: 429,
    } as Response);

    await expect(fetchCharacters(1, 'rick')).rejects.toThrow(
      'Too many requests, please try again later',
    );
  });
});

describe('fetchCharacterById', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should fetch a character by ID', async () => {
    const mockData = {
      id: 1,
      name: 'Rick Sanchez',
      status: 'Alive',
      species: 'Human',
      gender: 'Male',
    };
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: true,
      status: 200,
      json: async () => await mockData,
    } as Response);

    const character = await fetchCharacterById(1);

    expect(character).toEqual(mockData);
  });

  it('should throw error with clear message for 404 status', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: false,
      status: 404,
    } as Response);

    await expect(fetchCharacterById(1)).rejects.toThrow('Character not found');
  });

  it('should throw error with clear message for 429 status', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: false,
      status: 429,
    } as Response);

    await expect(fetchCharacterById(1)).rejects.toThrow(
      'Too many requests, please try again later',
    );
  });
});

describe('fetchCharacters and fetchCharacterById other errors', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('fetchCharacters should throw error with clear message for different errors', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: false,
      status: 400,
    } as Response);

    await expect(fetchCharacters(1, 'rick')).rejects.toThrow(`Failed to fetch characters`);
  });

  it('fetchCharacterById should throw error with clear message for different errors', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: false,
      status: 400,
    } as Response);

    await expect(fetchCharacterById(1)).rejects.toThrow(`Failed to fetch character`);
  });
});
