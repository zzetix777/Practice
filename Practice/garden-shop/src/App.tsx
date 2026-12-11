import { Routes, Route } from 'react-router-dom';
import Header from './components/Header/Header';
import Footer from './components/Header/Footer/Footer';
import HomePage from './pages/HomePage/HomePage';
import CatalogPage from './pages/HomePage/CatalogPage/CatalogPage';
import ProductPage from './pages/HomePage/ProductPage/ProductPage';
import CartPage from './pages/HomePage/CartPage/CartPage';
import CheckoutPage from './pages/HomePage/CheckoutPage/CheckoutPage';

export default function App() {
  return (
    <div style={{ minHeight: '100vh', paddingBottom: '80px', position: 'relative' }}>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/catalog" element={<CatalogPage />} />
          <Route path="/product/:id" element={<ProductPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}