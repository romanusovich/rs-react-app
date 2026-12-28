import { fireEvent, render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ThemeProvider } from './context/ThemeContext';
import { routes } from './router';
import { createAppStore } from './store/store';
import type { Product } from './types/types';

// Smoke test — proves the Vitest + RTL + jsdom + jest-dom setup works.
// Replace / expand with real behavior tests as you build the app (see docs/TASK.md, Feature 8).
const mockProducts: Product[] = [
  {
    id: 1,
    title: 'Backpack',
    price: 100,
    description:
      'Your perfect pack for everyday use and walks in the forest. Stash your laptop (up to 15 inches) in the padded sleeve, your everyday',
    category: "men's clothing",
    image: 'https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png',
  },
  {
    id: 2,
    title: 'T-Shirt',
    price: 50,
    description:
      'Slim-fitting style, contrast raglan long sleeve, three-button henley placket, light weight & soft fabric for breathable and comfortable wearing. And Solid stitched shirts with round neck made for durability and a great fit for casual fashion wear and diehard baseball fans. The Henley style round neckline includes a three-button placket.',
    category: "men's clothing",
    image: 'https://fakestoreapi.com/img/71-3HjGNDUL._AC_SY879._SX._UX._SY._UY_t.png',
  },
];

function renderApp(initialEntries = ['/']) {
  const store = createAppStore();
  const router = createMemoryRouter(routes, { initialEntries });

  render(
    <Provider store={store}>
      <ThemeProvider>
        <RouterProvider router={router} />
      </ThemeProvider>
    </Provider>,
  );

  return { store, router };
}

describe('App', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('loads catalog, adds items, navigates to cart and updates totals', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(mockProducts),
    } as Response);

    renderApp();

    expect(await screen.findByText('Backpack')).toBeInTheDocument();
    expect(screen.getByText('T-Shirt')).toBeInTheDocument();

    const addButtons = screen.getAllByRole('button', { name: 'Add to cart' });
    fireEvent.click(addButtons[0]);
    fireEvent.click(screen.getByRole('button', { name: 'Increase quantity of Backpack' }));
    fireEvent.click(screen.getByRole('button', { name: 'Add to cart' }));

    const cartLink = screen.getByRole('link', { name: /Cart \(3\)/iu });
    fireEvent.click(cartLink);

    expect(await screen.findByRole('heading', { name: 'Cart' })).toBeInTheDocument();
    expect(screen.getByText('$250.00')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Remove T-Shirt' }));
    expect(screen.queryByText('T-Shirt')).not.toBeInTheDocument();
    expect(screen.getByText('$200.00')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Clear cart' }));
    expect(screen.getByText('Your cart is empty')).toBeInTheDocument();
  });
});

describe('App error handling', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('shows error state and retries fetching on Retry click', async () => {
    const fetchSpy = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValueOnce({ ok: false, status: 500 } as Response)
      .mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve(mockProducts),
      } as Response);

    renderApp();

    expect(await screen.findByRole('alert')).toHaveTextContent('Failed to fetch products');

    fireEvent.click(screen.getByRole('button', { name: 'Retry' }));
    expect(await screen.findByText('Backpack')).toBeInTheDocument();
    expect(fetchSpy).toHaveBeenCalledTimes(2);
  });

  it('shows empty state when API returns empty array', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true,
      json: () => Promise.resolve([]),
    } as Response);

    renderApp();
    expect(await screen.findByText('No products found.')).toBeInTheDocument();
  });
});
