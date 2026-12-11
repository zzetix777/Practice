import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import type { RootState, AppDispatch } from '../../../store/store';
import { removeFromCart, changeQuantity } from '../../../store/cartSlice';
import styles from './CartPage.module.css';

export default function CartPage() {
  const dispatch = useDispatch<AppDispatch>();
  const cart = useSelector((state: RootState) => state.cart);

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (cart.length === 0) {
    return (
      <div className={styles.empty}>
        <div className="container">
          <h2>Корзина пуста</h2>
          <Link to="/catalog" className={styles.link}>
            Перейти в каталог
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <div className="container">
        <h1 className={styles.title}>Корзина</h1>
        <div className={styles.list}>
          {cart.map((item) => (
            <div key={item.id} className={styles.item}>
              <div className={styles.itemImage}>
                <img
                  src={
                    item.image
                      ? `http://localhost:3333${item.image}`
                      : '/placeholder.png'
                  }
                  alt={item.name}
                />
              </div>
              <div className={styles.itemInfo}>
                <h3>{item.name}</h3>
                <span className={styles.itemPrice}>{item.price} ₽</span>
              </div>
              <div className={styles.qty}>
                <button
                  onClick={() =>
                    dispatch(
                      changeQuantity({
                        id: item.id,
                        quantity: item.quantity - 1,
                      })
                    )
                  }
                >
                  −
                </button>
                <span>{item.quantity}</span>
                <button
                  onClick={() =>
                    dispatch(
                      changeQuantity({
                        id: item.id,
                        quantity: item.quantity + 1,
                      })
                    )
                  }
                >
                  +
                </button>
              </div>
              <span className={styles.itemTotal}>
                {item.price * item.quantity} ₽
              </span>
              <button
                className={styles.removeBtn}
                onClick={() => dispatch(removeFromCart(item.id))}
              >
                ✕
              </button>
            </div>
          ))}
        </div>
        <div className={styles.summary}>
          <span>Итого:</span>
          <strong>{total} ₽</strong>
        </div>
        <Link to="/checkout" className={styles.checkoutBtn}>
          Оформить заказ
        </Link>
      </div>
    </div>
  );
}