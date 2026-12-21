import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <div className="not-found-page">
      <h1>Page Not Found</h1>
      <h2>The page you are looking for does not exist.</h2>
      <Link to="/characters?page=1">Go Home</Link>
    </div>
  );
}
