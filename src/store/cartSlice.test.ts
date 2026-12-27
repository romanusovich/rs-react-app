import { describe, it, expect } from 'vitest';
import type { Product } from '../types/types';
import cartReducer, {
  addItem,
  incrementItem,
  decrementItem,
  removeItem,
  clearCart,
  selectCartItemsList,
  selectCartTotalCount,
  selectCartTotalPrice,
  selectItemQuantity,
} from './cartSlice';
import { fetchProductsThunk } from './productsSlice';
import { CART_STORAGE_KEY, createAppStore, loadCartFromStorage } from './store';

const mockProduct1: Product = {
  id: 1,
  title: 'Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops',
  price: 109.95,
  description:
    'Your perfect pack for everyday use and walks in the forest. Stash your laptop (up to 15 inches) in the padded sleeve, your everyday',
  category: "men's clothing",
  image: 'https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png',
};

const mockProduct2: Product = {
  id: 2,
  title: 'Mens Casual Premium Slim Fit T-Shirts ',
  price: 22.3,
  description:
    'Slim-fitting style, contrast raglan long sleeve, three-button henley placket, light weight & soft fabric for breathable and comfortable wearing. And Solid stitched shirts with round neck made for durability and a great fit for casual fashion wear and diehard baseball fans. The Henley style round neckline includes a three-button placket.',
  category: "men's clothing",
  image: 'https://fakestoreapi.com/img/71-3HjGNDUL._AC_SY879._SX._UX._SY._UY_t.png',
};

describe('cartSlice', () => {
  it('should handle adding a product to the cart', () => {
    const action = addItem(mockProduct1);
    let state = cartReducer(undefined, action);

    expect(state.items[1]).toEqual({ product: mockProduct1, quantity: 1 });

    state = cartReducer(state, action);
    expect(state.items[1]).toEqual({ product: mockProduct1, quantity: 2 });
  });

  it('increments, decrements and removes item when quantity reaches 0', () => {
    let state = cartReducer(undefined, addItem(mockProduct1));

    state = cartReducer(state, incrementItem(mockProduct1.id));
    expect(state.items[1]).toEqual({ product: mockProduct1, quantity: 2 });

    state = cartReducer(state, decrementItem(mockProduct1.id));
    expect(state.items[1]).toEqual({ product: mockProduct1, quantity: 1 });

    state = cartReducer(state, decrementItem(mockProduct1.id));
    expect(state.items[1]).toBeUndefined();
  });

  it('removes item and clears the cart', () => {
    let state = cartReducer(undefined, addItem(mockProduct1));
    state = cartReducer(state, addItem(mockProduct2));

    state = cartReducer(state, removeItem(mockProduct1.id));
    expect(state.items[2]).toEqual({ product: mockProduct2, quantity: 1 });

    state = cartReducer(state, clearCart());
    expect(state.items).toEqual({});
  });
});

describe('cartSlice', () => {
  it('calculates selectors correctly', () => {
    let state = cartReducer(undefined, addItem(mockProduct1));
    state = cartReducer(state, addItem(mockProduct1));
    state = cartReducer(state, addItem(mockProduct2));

    const root = { cart: state };
    expect(selectItemQuantity(1)(root)).toBe(2);
    expect(selectItemQuantity(999)(root)).toBe(0);
    expect(selectCartItemsList(root)).toHaveLength(2);
    expect(selectCartTotalCount(root)).toBe(3);
    expect(selectCartTotalPrice(root)).toBe(mockProduct1.price * 2 + mockProduct2.price);
  });

  it('updates saved product details when catalog refreshes', () => {
    const state = cartReducer(undefined, addItem(mockProduct1));
    const updatedProduct = { ...mockProduct1, price: 75, title: 'Updated Backpack' };

    const updatedState = cartReducer(state, {
      type: fetchProductsThunk.fulfilled.type,
      payload: [updatedProduct],
    });

    expect(updatedState.items[1].product.price).toBe(75);
    expect(updatedState.items[1].product.title).toBe('Updated Backpack');
  });
});

describe('cart storage', () => {
  it('saves cart to localStorage on actions and restores it on store init', () => {
    localStorage.clear();

    const store1 = createAppStore();
    store1.dispatch(addItem(mockProduct1));

    const savedState = localStorage.getItem(CART_STORAGE_KEY);
    expect(savedState).toContain(mockProduct1.title);

    const store2 = createAppStore();
    expect(selectCartTotalCount(store2.getState())).toBe(1);
  });

  it('handles corrupted JSON in localStorage safely', () => {
    localStorage.setItem(CART_STORAGE_KEY, '{broken-json');
    expect(loadCartFromStorage()).toBeUndefined();
  });
});
