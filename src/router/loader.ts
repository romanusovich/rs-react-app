import type { LoaderFunctionArgs } from 'react-router-dom';
import { fetchCharacters, fetchCharacterById } from '../api/fetchCharacters';
import type { CharacterResponse, Character } from '../types/types';

export function charactersLoader({ request }: LoaderFunctionArgs): Promise<CharacterResponse> {
  const url = new URL(request.url);
  const page = Number(url.searchParams.get('page')) || 1;
  const name = url.searchParams.get('search') || '';
  return fetchCharacters(page, name, request.signal);
}

export function characterByIdLoader({ params, request }: LoaderFunctionArgs): Promise<Character> {
  const characterId = Number(params.characterId);
  if (isNaN(characterId)) {
    throw new Response('Invalid character ID', { status: 400 });
  }
  return fetchCharacterById(characterId, request.signal);
}
