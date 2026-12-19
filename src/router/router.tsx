import { createBrowserRouter, Link, Navigate, Outlet } from 'react-router-dom';
import { charactersLoader, characterByIdLoader } from './loader';
import { CharactersCatalog } from '../components/CharactersCatalog';
import { CharacterDetails } from '../components/CharacterDetails';

export const router = createBrowserRouter([
  {
    path: '/',
    element: (
      <div>
        <nav>
          <Link to="/characters?page=1">Characters</Link>
          <Link to="/about">About</Link>
        </nav>
        <Outlet />
      </div>
    ),
    errorElement: <h1>Error occurred</h1>,
    children: [
      { index: true, element: <Navigate to="/characters?page=1" replace /> },
      {
        path: 'characters',
        element: <CharactersCatalog />,
        loader: charactersLoader,
        children: [
          {
            path: ':characterId',
            element: <CharacterDetails />,
            loader: characterByIdLoader,
          },
        ],
      },
      { path: 'about', element: <h1>About Page</h1> },
    ],
  },
  { path: '*', element: <h1>Page Not Found</h1> },
]);
