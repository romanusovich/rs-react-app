import type { CharacterResponse, Character } from '../types/types';

const API_URL = 'https://rickandmortyapi.com/api';

export async function fetchCharacters(
  page: number,
  name: string,
  signal?: AbortSignal,
): Promise<CharacterResponse> {
  const url = new URL(`${API_URL}/character`);
  url.searchParams.set('page', page.toString());
  if (name) url.searchParams.set('name', name);

  const response = await fetch(url.toString(), { signal });
  if (response.status === 404) {
    return { info: { count: 0, pages: 0, next: null, prev: null }, results: [] };
  }
  if (response.status === 429) {
    throw new Error('Too many requests, please try again later');
  }
  if (!response.ok) {
    throw new Error(`Failed to fetch characters: ${response.statusText}`);
  }
  return response.json();
}

export async function fetchCharacterById(
  characterId: number,
  signal?: AbortSignal,
): Promise<Character> {
  const url = new URL(`${API_URL}/character/${characterId}`);
  const response = await fetch(url.toString(), { signal });
  if (response.status === 404) {
    throw new Error('Character not found');
  }
  if (response.status === 429) {
    throw new Error('Too many requests, please try again later');
  }
  if (!response.ok) {
    throw new Error(`Failed to fetch character: ${response.statusText}`);
  }
  return response.json();
}
