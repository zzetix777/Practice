import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import type { AppDispatch } from '../../../store/store';
import { addToCart } from '../../../store/cartSlice';
import type { Product } from '../../../store/productsSlice';
import { productTranslations } from '../../../utils/translations';
import styles from './ProductCard.module.css';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();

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

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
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
    <div className={styles.card} onClick={() => navigate(`/product/${product.id}`)}>
      <div className={styles.imageWrap}>
        <img
          src={imageUrl}
          alt={title}
          onError={(e) => { (e.target as HTMLImageElement).src = '/placeholder.png'; }}
        />
        {hasDiscount && (
          <span className={styles.discountBadge}>~{discountPercent}%</span>
        )}
      </div>

      <div className={styles.info}>
        <h3 className={styles.title}>{title}</h3>

        <div className={styles.priceBlock}>
          {hasDiscount && (
            <span className={styles.oldPrice}>{rawPrice.toFixed(2)} ₽</span>
          )}
          <span className={styles.price}>{finalPrice.toFixed(2)} ₽</span>
        </div>

        <button className={styles.addBtn} onClick={handleAdd}>
          В корзину
        </button>
      </div>
    </div>
  );
}