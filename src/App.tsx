/**
 * Placeholder starting point.
 *
 * This is a coaching starter, not a finished app. Do NOT ask the AI to fill in
 * the whole Character Catalog here — read TASK.md, plan the approach with your
 * assistant, and build it in small, understood steps. Replace this component as
 * you go, and record each decision in CHANGELOG.md.
 */
import { BrowserRouter, Route, Routes, Navigate, Link, Outlet } from 'react-router-dom';

export function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/characters?page=1">Characters</Link>
        <Link to="/about">About</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Navigate to="/characters?page=1" replace />} />
        <Route
          path="/characters"
          element={
            <div>
              Character Catalog <Outlet />
            </div>
          }
        >
          <Route path=":characterId" element={<div>Character Details</div>} />
        </Route>
        <Route path="/about" element={<div>About page</div>} />
        <Route path="*" element={<div>404 Not Found</div>} />
      </Routes>
    </BrowserRouter>
  );
}
