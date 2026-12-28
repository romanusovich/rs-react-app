import { afterEach, describe, it, expect, vi } from 'vitest';
import { fetchProductsThunk } from './productsSlice';
import type { Product } from '../types/types';
import { createAppStore } from './store';

const mockProducts: Product[] = [
  {
    id: 1,
    title: 'Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops',
    price: 109.95,
    description:
      'Your perfect pack for everyday use and walks in the forest. Stash your laptop (up to 15 inches) in the padded sleeve, your everyday',
    category: "men's clothing",
    image: 'https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png',
  },
];

describe('productsSlice', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('fetches products successfully', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(mockProducts),
    } as Response);

    const store = createAppStore();
    expect(store.getState().products.status).toBe('idle');

    const promise = store.dispatch(fetchProductsThunk());
    expect(store.getState().products.status).toBe('loading');

    await promise;
    expect(store.getState().products.status).toBe('succeeded');
    expect(store.getState().products.products).toEqual(mockProducts);
    expect(store.getState().products.error).toBeNull();
  });

  it('sets status to failed when API returns error status', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: false,
      status: 500,
    } as Response);

    const store = createAppStore();
    await store.dispatch(fetchProductsThunk());

    expect(store.getState().products.status).toBe('failed');
    expect(store.getState().products.error).toContain('Failed to fetch products');
  });

  it('sets status to failed when API disabled', async () => {
    vi.spyOn(globalThis, 'fetch').mockRejectedValue(new Error('API disabled'));

    const store = createAppStore();
    await store.dispatch(fetchProductsThunk());

    expect(store.getState().products.status).toBe('failed');
    expect(store.getState().products.error).toContain('API disabled');
  });
});
