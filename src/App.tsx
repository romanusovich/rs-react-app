/**
 * Placeholder starting point.
 *
 * This is a coaching starter, not a finished app. Do NOT ask the AI to build the
 * whole Mini-shop here — read docs/TASK.md, plan the approach with your assistant, and
 * build it in small, understood steps. Replace this component as you go, and
 * record each decision in CHANGELOG.md.
 */
import { Provider } from 'react-redux';
import { RouterProvider } from 'react-router';
import { ThemeProvider } from './context/ThemeContext';
import { router } from './router';
import { store } from './store/store';
import './App.css';

export function App() {
  return (
    <Provider store={store}>
      <ThemeProvider>
        <RouterProvider router={router} />
      </ThemeProvider>
    </Provider>
  );
}
