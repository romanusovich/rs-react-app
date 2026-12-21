import { type LoaderFunctionArgs, redirect } from 'react-router-dom';
import { fetchCharacters, fetchCharacterById } from '../api/fetchCharacters';
import type { CharacterResponse, Character } from '../types/types';

export async function charactersLoader({
  request,
}: LoaderFunctionArgs): Promise<CharacterResponse | Response> {
  const url = new URL(request.url);
  const rawPage = url.searchParams.get('page');
  const page = Number(rawPage);
  const name = url.searchParams.get('search') || '';

  if (!rawPage || !Number.isInteger(page) || page < 1) {
    url.searchParams.set('page', '1');
    return redirect(`${url.pathname}?${url.searchParams.toString()}`);
  }

  const data = await fetchCharacters(page, name, request.signal);
  if (data.info.pages === 0 && page > 1) {
    url.searchParams.set('page', '1');
    return redirect(`${url.pathname}?${url.searchParams.toString()}`);
  }
  return data;
}

export function characterByIdLoader({ params, request }: LoaderFunctionArgs): Promise<Character> {
  const characterId = Number(params.characterId);
  if (isNaN(characterId)) {
    throw new Response('Invalid character ID', { status: 400 });
  }
  return fetchCharacterById(characterId, request.signal);
}
