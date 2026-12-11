import { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch, RootState } from '../../../store/store';
import { fetchProductById } from '../../../store/productsSlice';
import { addToCart } from '../../../store/cartSlice';
import { productTranslations } from '../../../utils/translations';
import styles from './ProductPage.module.css';

export default function ProductPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();

  const product = useSelector((state: RootState) => state.products.selectedProduct);
  const loading = useSelector((state: RootState) => state.products.loading);

  useEffect(() => {
    if (id) {
      dispatch(fetchProductById(Number(id)));
    }
  }, [dispatch, id]);

  if (loading) {
    return (
      <div className={styles.page}>
        <div className={styles.container}>
          <p className={styles.loading}>Загрузка информации о товаре</p>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className={styles.page}>
        <div className={styles.container}>
          <div className={styles.notFound}>
            <h2>Товар не найден</h2>
            <button className={styles.backBtn} onClick={() => navigate('/catalog')}>
              Вернуться в каталог
            </button>
          </div>
        </div>
      </div>
    );
  }

  const title = productTranslations[product.title] || product.title;

  const rawPrice = Number(product.price) || 0;
  const rawDiscount = product.discont_price ? Number(product.discont_price) : 0;
  const hasDiscount = rawDiscount > 0 && rawDiscount < rawPrice;
  const finalPrice = hasDiscount ? rawDiscount : rawPrice;

  const discountPercent = hasDiscount
    ? Math.round(((rawPrice - rawDiscount) / rawPrice) * 100)
    : 0;

  const imageUrl = product.image
    ? `http://localhost:3333${product.image}`
    : '/placeholder.png';

  const handleAdd = () => {
    dispatch(
      addToCart({
        id: product.id,
        name: product.title,
        price: finalPrice,
        image: product.image || '',
      })
    );
  };

  return (
    <div className={styles.page}>
      <div className={styles.container}>

        { }
        <button className={styles.goBackBtn} onClick={() => navigate(-1)}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Назад
        </button>

        <div className={styles.content}>

          <div className={styles.imageWrap}>
            <img
              src={imageUrl}
              alt={title}
              onError={(e) => {
                (e.target as HTMLImageElement).src = '/placeholder.png';
              }}
            />
          </div>

          <div className={styles.info}>
            <h1 className={styles.title}>{title}</h1>

            <div className={styles.descriptionBlock}>
              <p className={styles.description}>
                {product.description || 'Краткое описание товара временно отсутствует'}
              </p>
            </div>

            <div className={styles.priceBlock}>
              {hasDiscount && (
                <>
                  <span className={styles.discountBadge}>~{discountPercent}%</span>
                  <span className={styles.oldPrice}>{rawPrice.toFixed(2)} ₽</span>
                </>
              )}
              <span className={styles.price}>{finalPrice.toFixed(2)} ₽</span>
            </div>

            <button className={styles.addBtn} onClick={handleAdd}>
              Добавить в корзину
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}