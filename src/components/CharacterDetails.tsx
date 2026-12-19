import { useLoaderData, useNavigate, useNavigation, useSearchParams } from 'react-router-dom';
import type { Character } from '../types/types';

export function CharacterDetails() {
  const character = useLoaderData() as Character;

  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const navigation = useNavigation();
  const isDetailLoading =
    navigation.state === 'loading' && navigation.location?.pathname.startsWith('/characters/');

  const handleClose = () => {
    const query = searchParams.toString();
    navigate(query ? `/characters?${query}` : '/characters?page=1');
  };

  return (
    <aside>
      <div>
        <h2>Character Details</h2>
        <button type="button" onClick={handleClose} aria-label="Close details">
          Close
        </button>
      </div>

      {isDetailLoading ? (
        <p>Loading details...</p>
      ) : (
        <div>
          <img src={character.image} alt={character.name} />
          <h3>{character.name}</h3>
          <p>Status: {character.status}</p>
          <p>Species: {character.species}</p>
          <p>Gender: {character.gender}</p>
          <p>Origin: {character.origin.name}</p>
          <p>Location: {character.location.name}</p>
        </div>
      )}
    </aside>
  );
}
