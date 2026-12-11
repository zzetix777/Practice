import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { selectCategory } from '../../../store/productsSlice';
import type { Category } from '../../../store/productsSlice';
import styles from './CategoryCard.module.css';

const categoryTranslations: Record<number, string> = {
  1: 'Однолетники',
  2: 'Питомник',
  3: 'Садовый декор',
  4: 'Уход за растениями',
  5: 'Сезонные товары',
};

interface Props {
  category: Category;
}

export default function CategoryCard({ category }: Props) {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const title = categoryTranslations[category.id] || category.title;

  const handleClick = () => {
    dispatch(selectCategory(category.id));
    navigate('/catalog');
  };

  return (
    <div className={styles.card} onClick={handleClick}>
      <div className={styles.imageWrap}>
        <img
          src={
            category.image
              ? `http://localhost:3333${category.image}`
              : '/placeholder.png'
          }
          alt={title}
        />
      </div>
      <h3>{title}</h3>
    </div>
  );
}