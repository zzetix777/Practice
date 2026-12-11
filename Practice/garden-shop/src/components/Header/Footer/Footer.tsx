import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <p>GardenShop — Интернет-магазин садовых принадлежностей</p>
      </div>
    </footer>
  );
}