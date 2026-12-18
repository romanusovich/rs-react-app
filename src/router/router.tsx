import { createBrowserRouter, Link, Navigate, Outlet } from 'react-router-dom';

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
    children: [
      { index: true, element: <Navigate to="/characters?page=1" replace /> },
      {
        path: 'characters',
        element: (
          <div>
            <div>Character Catalog</div>
            <Outlet />
          </div>
        ),
        children: [
          {
            path: ':characterId',
            element: <div>Character Details</div>,
          },
        ],
      },
      { path: 'about', element: <div>About Page</div> },
    ],
  },
  { path: '*', element: <div>Page Not Found</div> },
]);
