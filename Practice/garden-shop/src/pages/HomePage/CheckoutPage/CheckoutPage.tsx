import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import type { RootState, AppDispatch } from '../../../store/store';
import { clearCart } from '../../../store/cartSlice';
import styles from './CheckoutPage.module.css';

interface FormData {
  name: string;
  email: string;
  phone: string;
  address: string;
  coupon?: string;
}

export default function CheckoutPage() {
  const dispatch = useDispatch<AppDispatch>();
  const cart = useSelector((state: RootState) => state.cart);
  const [isSuccess, setIsSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>();

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const onSubmit = async (data: FormData) => {
    const orderData = {
      customer: {
        name: data.name,
        email: data.email,
        phone: data.phone,
        address: data.address,
      },
      items: cart.map((item) => ({
        id: item.id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
      })),
      total,
      couponCode: data.coupon || null,
    };

    try {
      const res = await fetch('http://localhost:3333/order/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderData),
      });
      if (res.ok) {
        dispatch(clearCart());
        setIsSuccess(true);
      } else {
        alert('Ошибка при оформлении заказа');
      }
    } catch {
      alert('Ошибка соединения с сервером');
    }
  };

  if (isSuccess) {
    return (
      <div className={styles.successMessage}>
        <h2>Заказ успешно оформлен!</h2>
        <p>Спасибо за покупку. Мы свяжемся с вами в ближайшее время</p>
        <Link to="/" className={styles.homeLink}>На главную</Link>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className={styles.empty}>
        <div className="container">
          <h2>Корзина пуста</h2>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <div className="container">
        <h1 className={styles.title}>Оформление заказа</h1>
        <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
          <div className={styles.field}>
            <label>Имя *</label>
            <input
              {...register('name', { required: 'Обязательное поле' })}
              placeholder="Иван Иванов"
            />
            {errors.name && (
              <span className={styles.error}>{errors.name.message}</span>
            )}
          </div>

          <div className={styles.field}>
            <label>Email *</label>
            <input
              {...register('email', {
                required: 'Обязательное поле',
                pattern: {
                  value: /\S+@\S+\.\S+/,
                  message: 'Некорректный email',
                },
              })}
              placeholder="ivan@mail.ru"
            />
            {errors.email && (
              <span className={styles.error}>{errors.email.message}</span>
            )}
          </div>

          <div className={styles.field}>
            <label>Телефон *</label>
            <input
              {...register('phone', { required: 'Обязательное поле' })}
              placeholder="+7 (999) 123-45-67"
            />
            {errors.phone && (
              <span className={styles.error}>{errors.phone.message}</span>
            )}
          </div>

          <div className={styles.field}>
            <label>Адрес доставки *</label>
            <textarea
              {...register('address', { required: 'Обязательное поле' })}
              placeholder="Город, улица, дом, квартира"
              rows={3}
            />
            {errors.address && (
              <span className={styles.error}>{errors.address.message}</span>
            )}
          </div>

          <div className={styles.field}>
            <label>Промокод</label>
            <input {...register('coupon')} placeholder="Если есть" />
          </div>

          <div className={styles.summary}>
            <span>Итого к оплате:</span>
            <strong>{total} ₽</strong>
          </div>

          <button
            type="submit"
            className={styles.submitBtn}
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Отправка' : 'Подтвердить заказ'}
          </button>
        </form>
      </div>
    </div>
  );
}