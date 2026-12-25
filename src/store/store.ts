import { configureStore, createListenerMiddleware, isAnyOf } from '@reduxjs/toolkit';
import productsReducer from './productsSlice';
import cartReducer, {
  addItem,
  incrementItem,
  decrementItem,
  removeItem,
  clearCart,
  type CartState,
} from './cartSlice';

export const CART_STORAGE_KEY = 'cart';

export function loadCartFromStorage(): { cart: CartState } | undefined {
  try {
    const saved = localStorage.getItem(CART_STORAGE_KEY);
    if (!saved) return undefined;

    const parsed = JSON.parse(saved) as CartState;
    if (parsed && typeof parsed.items === 'object') {
      return { cart: parsed };
    }
    return undefined;
  } catch {
    return undefined;
  }
}

const cartListenerMiddleware = createListenerMiddleware();

cartListenerMiddleware.startListening({
  matcher: isAnyOf(addItem, incrementItem, decrementItem, removeItem, clearCart),
  effect: (_action, listenerApi) => {
    const state = listenerApi.getState() as { cart: CartState };
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(state.cart));
  },
});

export function createAppStore(preloadedState = loadCartFromStorage()) {
  return configureStore({
    reducer: {
      cart: cartReducer,
      products: productsReducer,
    },
    preloadedState,
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().prepend(cartListenerMiddleware.middleware),
  });
}

export const store = createAppStore();

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
