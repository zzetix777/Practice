import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch, RootState } from '../../store/store';
import { fetchCategories, fetchProducts } from '../../store/productsSlice';
import CategoryCard from '../../components/Header/CategoryCard/CategoryCard';
import ProductCard from '../../components/Header/ProductCard/ProductCard';
import styles from './HomePage.module.css';

export default function HomePage() {
  const dispatch = useDispatch<AppDispatch>();

  const productsState = useSelector((state: RootState) => state.products);
  const categories = productsState?.categories || [];
  const products = productsState?.products || [];
  const loading = productsState?.loading || false;

  useEffect(() => {
    if (categories.length === 0 && products.length === 0 && !loading) {
      dispatch(fetchCategories());
      dispatch(fetchProducts());
    }
  }, [dispatch, categories.length, products.length, loading]);

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className="container">
          <h1>Всё для вашего сада</h1>
          <p>Семена, инструменты, удобрения и многое другое с доставкой</p>
        </div>
      </section>

      <section className="container">
        <h2 className={styles.sectionTitle}>Категории</h2>
        {loading && categories.length === 0 ? (
          <p style={{ textAlign: 'center', padding: '20px' }}>Загрузка категорий</p>
        ) : (
          <div className={styles.categoriesGrid}>
            {categories.map((cat) => (
              <CategoryCard key={cat.id} category={cat} />
            ))}
          </div>
        )}
      </section>

      <section className="container">
        <h2 className={styles.sectionTitle}>Популярные товары</h2>
        {loading && products.length === 0 ? (
          <p style={{ textAlign: 'center', padding: '20px' }}>Загрузка товаров</p>
        ) : (
          <div className={styles.productsGrid}>
            { }
            {products.slice(0, 8).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}