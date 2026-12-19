import { createBrowserRouter, Navigate, NavLink, Outlet } from 'react-router-dom';
import { charactersLoader, characterByIdLoader } from './loader';
import { CharactersCatalog } from '../components/CharactersCatalog';
import { CharacterDetails } from '../components/CharacterDetails';
import { AboutPage } from '../components/AboutPage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: (
      <div>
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
      { path: 'about', element: <AboutPage /> },
    ],
  },
  { path: '*', element: <h1>Page Not Found</h1> },
]);
