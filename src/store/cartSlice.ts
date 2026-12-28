import { createSlice, createSelector, type PayloadAction } from '@reduxjs/toolkit';
import type { Product, CartItem } from '../types/types';
import { fetchProductsThunk } from './productsSlice';

export interface CartState {
  items: Record<number, CartItem>;
}

const initialState: CartState = {
  items: {},
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem: (state, action: PayloadAction<Product>) => {
      const product = action.payload;
      const existingItem = state.items[product.id];
      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.items[product.id] = { product, quantity: 1 };
      }
    },
    incrementItem: (state, action: PayloadAction<number>) => {
      const product = state.items[action.payload];
      if (product) {
        product.quantity += 1;
      }
    },
    decrementItem: (state, action: PayloadAction<number>) => {
      const product = state.items[action.payload];
      if (product) {
        product.quantity -= 1;
        if (product.quantity <= 0) {
          delete state.items[action.payload];
        }
      }
    },
    removeItem: (state, action: PayloadAction<number>) => {
      delete state.items[action.payload];
    },
    clearCart: (state) => {
      state.items = {};
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchProductsThunk.fulfilled, (state, action) => {
      action.payload.forEach((freshProduct) => {
        if (state.items[freshProduct.id]) {
          state.items[freshProduct.id].product = freshProduct;
        }
      });
    });
  },
});

export const selectCartItemsMap = (state: { cart: CartState }) => state.cart.items;

export const selectItemQuantity = (productId: number) => (state: { cart: CartState }) =>
  state.cart.items[productId]?.quantity ?? 0;

export const selectCartItemsList = createSelector([selectCartItemsMap], (itemsMap) =>
  Object.values(itemsMap),
);

export const selectCartTotalCount = createSelector([selectCartItemsList], (items) =>
  items.reduce((sum, item) => sum + item.quantity, 0),
);

export const selectCartTotalPrice = createSelector([selectCartItemsList], (items) =>
  items.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
);

export const { addItem, incrementItem, decrementItem, removeItem, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
