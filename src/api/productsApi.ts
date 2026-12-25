import type { ProductResponse } from '../types/types';

const API_URL = 'https://fakestoreapi.com';

export async function fetchProducts(signal?: AbortSignal): Promise<ProductResponse> {
  const response = await fetch(`${API_URL}/products`, { signal });
  if (!response.ok) {
    throw new Error('Failed to fetch products');
  }
  return response.json();
}
