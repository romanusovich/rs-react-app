import { useAppDispatch, useAppSelector } from '../store/hooks';
import { addItem, incrementItem, decrementItem, selectItemQuantity } from '../store/cartSlice';
import type { Product } from '../types/types';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const dispatch = useAppDispatch();
  const quantity = useAppSelector(selectItemQuantity(product.id));

  return (
    <article className="product-card">
      <div className="product-card__img-wrap">
        <img src={product.image} alt={product.title} className="product-card__img" loading="lazy" />
      </div>

      <span className="product-card__category">{product.category}</span>
      <h2 className="product-card__title">{product.title}</h2>
      <p className="product-card__price">${product.price.toFixed(2)}</p>

      <div className="product-card__actions">
        {quantity === 0 ? (
          <button
            type="button"
            className="btn btn--primary"
            onClick={() => dispatch(addItem(product))}
          >
            Add to cart
          </button>
        ) : (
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
        )}
      </div>
    </article>
  );
}
