import { Link } from 'react-router';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import {
  clearCart,
  selectCartItemsList,
  selectCartTotalCount,
  selectCartTotalPrice,
} from '../store/cartSlice';
import { CartItemRow } from '../components/CartItem';

export function CartPage() {
  const dispatch = useAppDispatch();
  const cartItems = useAppSelector(selectCartItemsList);
  const totalCount = useAppSelector(selectCartTotalCount);
  const totalPrice = useAppSelector(selectCartTotalPrice);

  if (cartItems.length === 0) {
    return (
      <section>
        <h1 className="page-title">Your cart is empty</h1>
        <Link to="/" className="btn btn--primary">
          Back to catalog
        </Link>
      </section>
    );
  }

  return (
    <section>
      <div className="cart-header">
        <h1 className="page-title">Cart</h1>
        <button type="button" className="btn btn--danger" onClick={() => dispatch(clearCart())}>
          Clear cart
        </button>
      </div>

      <ul className="cart-list">
        {cartItems.map((item) => (
          <CartItemRow key={item.product.id} item={item} />
        ))}
      </ul>

      <div className="cart-summary">
        <p>
          Total items: <strong>{totalCount}</strong>
        </p>
        <p>
          Total price: <strong>${totalPrice.toFixed(2)}</strong>
        </p>
      </div>
    </section>
  );
}
