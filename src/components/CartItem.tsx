import { incrementItem, decrementItem, removeItem } from '../store/cartSlice';
import { useAppDispatch } from '../store/hooks';
import type { CartItem } from '../types/types';

interface CartItemRowProps {
  item: CartItem;
}

export function CartItemRow({ item }: CartItemRowProps) {
  const dispatch = useAppDispatch();
  const { product, quantity } = item;

  return (
    <li className="cart-item">
      <img src={product.image} alt={product.title} className="cart-item__img" />

      <div className="cart-item__info">
        <h2 className="cart-item__title">{product.title}</h2>
        <p className="cart-item__price">
          ${product.price.toFixed(2)} × {quantity} = ${(product.price * quantity).toFixed(2)}
        </p>
      </div>

      <div className="qty-controls">
        <button
          type="button"
          className="btn btn--outline"
          aria-label={`Decrease quantity of ${product.title}`}
          onClick={() => dispatch(decrementItem(product.id))}
        >
          −
        </button>
        <span className="qty-controls__value">{quantity}</span>
        <button
          type="button"
          className="btn btn--outline"
          aria-label={`Increase quantity of ${product.title}`}
          onClick={() => dispatch(incrementItem(product.id))}
        >
          +
        </button>
      </div>

      <button
        type="button"
        className="btn btn--danger"
        aria-label={`Remove ${product.title}`}
        onClick={() => dispatch(removeItem(product.id))}
      >
        Remove
      </button>
    </li>
  );
}
