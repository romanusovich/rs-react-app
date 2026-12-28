import { NavLink, Outlet } from 'react-router';
import { useTheme } from '../context/ThemeContext';
import { useAppSelector } from '../store/hooks';
import { selectCartTotalCount } from '../store/cartSlice';

export function Layout() {
  const { theme, toggleTheme } = useTheme();
  const totalCount = useAppSelector(selectCartTotalCount);

  return (
    <div className="app-shell">
      <header className="header">
        <nav className="nav" aria-label="Main navigation">
          <NavLink
            to="/"
            end
            className={({ isActive }) => (isActive ? 'nav__link active' : 'nav__link')}
          >
            Catalog
          </NavLink>
          <NavLink
            to="/cart"
            className={({ isActive }) => (isActive ? 'nav__link active' : 'nav__link')}
          >
            Cart ({totalCount})
          </NavLink>
        </nav>

        <button
          type="button"
          onClick={toggleTheme}
          className="theme-btn"
          aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
        >
          {theme === 'light' ? '🌙' : '☀️'}
        </button>
      </header>

      <main className="container main">
        <Outlet />
      </main>
    </div>
  );
}
