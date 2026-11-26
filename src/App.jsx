import { Route, Routes, Navigate } from 'react-router-dom';
import Header from './components/Header';
import ShopPage from './pages/ShopPage';
import PaymentPage from './pages/PaymentPage';

export default function App() {
  return (
    <div className="app-shell">
      <Header />
      <Routes>
        <Route path="/" element={<ShopPage />} />
        <Route path="/payment" element={<PaymentPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <footer className="site-footer"><span>stride.</span><span>Find your everyday favourite.</span><span>© 2026 Stride Store</span></footer>
    </div>
  );
}
