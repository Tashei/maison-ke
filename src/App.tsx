import React, { useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { CollectionPage } from './pages/CollectionPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { CustomStudioPage } from './pages/CustomStudioPage';
import { TradeOrdersPage } from './pages/TradeOrdersPage';
import { BasketPage } from './pages/BasketPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { OrderStatusPage } from './pages/OrderStatusPage';
import { JournalPage } from './pages/JournalPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { PoliciesPage } from './pages/PoliciesPage';
import { ProjectInsightsPage } from './pages/ProjectInsightsPage';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

export function App() {
  return (
    <Layout>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/men" element={<CollectionPage mode="men" />} />
        <Route path="/women" element={<CollectionPage mode="women" />} />
        <Route path="/ready-to-wear" element={<CollectionPage mode="rtw" />} />
        <Route path="/product/:sku" element={<ProductDetailPage />} />
        <Route path="/custom-studio" element={<CustomStudioPage />} />
        <Route path="/trade" element={<TradeOrdersPage />} />
        <Route path="/basket" element={<BasketPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/orders/:ref" element={<OrderStatusPage />} />
        <Route path="/journal/:slug" element={<JournalPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/policies/:slug" element={<PoliciesPage />} />
        <Route path="/project-insights" element={<ProjectInsightsPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  );
}

export default App;
