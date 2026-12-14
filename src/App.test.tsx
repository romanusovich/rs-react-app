import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { App } from './App';
import { ErrorBoundary } from './components/ErrorBoundary';

// Smoke test — proves the Vitest + RTL + jsdom + jest-dom setup works.
// Replace / expand with real behavior tests as you build the app (see TASK.md, Feature 8).
function renderApp() {
  return render(
    <ErrorBoundary>
      <App />
    </ErrorBoundary>,
  );
}

beforeEach(() => {
  localStorage.clear();
  vi.restoreAllMocks();
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('Weather Dashboard search and favorites', () => {
  it('searches a city, adds to favorites, refreshes, and removes it', async () => {
    const user = userEvent.setup();
    const fetchMock = vi.fn((input: RequestInfo | URL) => {
      const payload = String(input).includes('geocoding')
        ? {
            results: [
              { id: '1', name: 'Berlin', country: 'Germany', latitude: 52.52, longitude: 13.41 },
            ],
          }
        : { current: { temperature_2m: 20, weather_code: 0 } };
      return Promise.resolve(new Response(JSON.stringify(payload), { status: 200 }));
    });
    vi.stubGlobal('fetch', fetchMock);
    renderApp();

    await user.type(screen.getByRole('textbox'), 'Berlin');
    await user.click(screen.getByRole('button', { name: /search/iu }));
    expect(await screen.findByText(/Berlin, Germany/iu)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /add to favorites/iu }));
    const refreshButton = await screen.findByRole('button', { name: /refresh/iu });
    await user.click(refreshButton);
    await waitFor(() => expect(refreshButton).toBeEnabled());

    const removeButtons = screen.getAllByRole('button', { name: /remove from favorites/iu });
    await user.click(removeButtons[0]);
    expect(screen.queryByRole('heading', { name: /favorites/iu })).not.toBeInTheDocument();
  });
});

describe('Weather Dashboard persistence and units', () => {
  it('loads saved imperial locations and switches unit radio buttons', async () => {
    const user = userEvent.setup();
    localStorage.setItem(
      'favorites',
      JSON.stringify([
        {
          id: '2',
          name: 'London',
          latitude: 51.5,
          longitude: -0.12,
          units: 'imperial',
          weather: { tempC: 10, code: 3, fetchedAt: 1000 },
          status: 'success',
        },
      ]),
    );
    vi.stubGlobal(
      'fetch',
      vi.fn(() =>
        Promise.resolve(
          new Response(JSON.stringify({ current: { temperature_2m: 15, weather_code: 1 } })),
        ),
      ),
    );
    renderApp();

    expect(await screen.findByText(/\+ 59°F/iu)).toBeInTheDocument();
    await user.click(screen.getByRole('radio', { name: /°F/iu }));
    expect(screen.getByRole('radio', { name: /°F/iu })).toBeChecked();
  });
});

describe('Weather Dashboard error handling', () => {
  it('shows an alert when search request fails', async () => {
    const user = userEvent.setup();
    vi.stubGlobal(
      'fetch',
      vi.fn(() => Promise.resolve(new Response(null, { status: 500 }))),
    );
    renderApp();

    await user.type(screen.getByRole('textbox'), 'Nowhere');
    await user.click(screen.getByRole('button', { name: /search/iu }));
    expect(await screen.findByRole('alert')).toBeInTheDocument();
  });

  it('catches render errors with ErrorBoundary and recovers on retry', async () => {
    const user = userEvent.setup();
    vi.spyOn(console, 'error').mockImplementation(() => {});
    renderApp();

    await user.click(screen.getByRole('button', { name: /trigger error/iu }));
    expect(screen.getByText(/something went wrong/iu)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /try again/iu }));
    expect(screen.getByRole('heading', { name: /weather dashboard/iu })).toBeInTheDocument();
  });
});
