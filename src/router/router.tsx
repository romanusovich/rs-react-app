import { createBrowserRouter, Link, Navigate, Outlet } from 'react-router-dom';
import { charactersLoader, characterByIdLoader } from './loader';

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
        element: (
          <div>
            <h1>Character Catalog</h1>
            <Outlet />
          </div>
        ),
        loader: charactersLoader,
        children: [
          {
            path: ':characterId',
            element: <div>Character Details</div>,
            loader: characterByIdLoader,
          },
        ],
      },
      { path: 'about', element: <h1>About Page</h1> },
    ],
  },
  { path: '*', element: <h1>Page Not Found</h1> },
]);
