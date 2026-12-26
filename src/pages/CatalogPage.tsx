import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { fetchProductsThunk } from '../store/productsSlice';
import { ProductCard } from '../components/ProductCard';

export function CatalogPage() {
  const dispatch = useAppDispatch();
  const { products, status, error } = useAppSelector((state) => state.products);

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchProductsThunk());
    }
  }, [status, dispatch]);

  if (status === 'loading') {
    return <output>Loading...</output>;
  }
  if (status === 'failed') {
    return (
      <div className="error-message">
        <output role="alert">Error: {error}</output>
        <button
          type="button"
          className="btn btn--primary"
          onClick={() => dispatch(fetchProductsThunk())}
        >
          Retry
        </button>
      </div>
    );
  }
  if (status === 'succeeded' && products.length === 0) {
    return <output role="alert">No products found.</output>;
  }

  return (
    <section>
      <h1 className="page-title">Catalog</h1>
      <div className="products-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
