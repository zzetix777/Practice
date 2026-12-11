import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import type { AppDispatch, RootState } from '../../../store/store';
import { fetchProducts, clearSelectedCategory } from '../../../store/productsSlice';
import ProductCard from '../../../components/Header/ProductCard/ProductCard';
import styles from './CatalogPage.module.css';

export default function CatalogPage() {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const productsState = useSelector((state: RootState) => state.products);
  const products = productsState?.products || [];
  const selectedCategory = productsState?.selectedCategory;
  const loading = productsState?.loading || false;

  useEffect(() => {
    if (products.length === 0 && !loading) {
      dispatch(fetchProducts());
    }
  }, [dispatch, products.length, loading]);

  const filteredProducts = selectedCategory
    ? products.filter((p) => p.categoryId === selectedCategory)
    : products;

  const pageTitle = selectedCategory
    ? `Категория: ${['', 'Однолетники', 'Питомник', 'Садовый декор', 'Уход за растениями', 'Сезонные товары'][selectedCategory] || 'Другая'}`
    : 'Все товары';

  const handleBack = () => {
    dispatch(clearSelectedCategory());
    navigate('/');
  };

  return (
    <div className={styles.page}>
      <div className="container">
        <div className={styles.headerBlock}>
          { }
          {selectedCategory ? (
            <button
              className={styles.backBtn}
              onClick={handleBack}
              type="button"
              aria-label="Вернуться на главную"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 12H5M5 12L12 19M5 12L12 5" />
              </svg>
            </button>
          ) : (
            <button
              className={styles.backBtn}
              onClick={() => navigate('/')}
              type="button"
              aria-label="На главную"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                <polyline points="9 22 9 12 15 12 15 22"></polyline>
              </svg>
            </button>
          )}

          <h1 className={styles.title}>{pageTitle}</h1>
        </div>

        {loading && products.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px', color: '#555' }}>
            Загрузка товаров
          </div>
        ) : filteredProducts.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px', color: '#555' }}>
            В этой категории пока нет товаров
          </div>
        ) : (
          <div className={styles.grid}>
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}