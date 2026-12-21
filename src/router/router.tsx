import { createBrowserRouter, Navigate, NavLink, Outlet } from 'react-router-dom';
import { charactersLoader, characterByIdLoader } from './loader';
import { CharactersCatalog } from '../components/CharactersCatalog';
import { CharacterDetails } from '../components/CharacterDetails';
import { AboutPage } from '../components/AboutPage';
import { NotFoundPage } from '../components/NotFoundPage';

export const routes = [
  {
    path: '/',
    element: (
      <div className="container">
        <header>
          <nav>
            <NavLink
              to="/characters?page=1"
              style={({ isActive }) => ({ fontWeight: isActive ? 'bold' : 'normal' })}
            >
              Characters
            </NavLink>
            <NavLink
              to="/about"
              style={({ isActive }) => ({ fontWeight: isActive ? 'bold' : 'normal' })}
            >
              About
            </NavLink>
          </nav>
        </header>
        <Outlet />
      </div>
    ),
    HydrateFallback: () => <p>Loading...</p>,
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
      { path: 'about', element: <AboutPage /> },
    ],
  },
  { path: '*', element: <NotFoundPage /> },
];

export const router = createBrowserRouter(routes, {
  basename: import.meta.env.BASE_URL,
});
