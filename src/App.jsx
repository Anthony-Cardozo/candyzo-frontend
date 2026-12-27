import { BrowserRouter, Navigate, Route, Routes, useParams } from 'react-router-dom';
import Bar from './components/Bar';
import NavBar from './components/NavBar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import Candies from './pages/Candies';
import Candy from './pages/Candy';
import About from './pages/About';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';
import { findByLegacyId } from './data/products';

// Links shared while the site was a store used database ids.
function LegacyProductRedirect() {
  const product = findByLegacyId(useParams().productId);
  return product ? <Navigate to={`/candies/${product.slug}`} replace /> : <NotFound />;
}

export function AppContent() {
  return (
    <ScrollToTop>
      <Bar />
      <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/candies" element={<Candies />} />
        <Route path="/candies/:slug" element={<Candy />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/shop" element={<Navigate to="/candies" replace />} />
        <Route path="/product/:productId" element={<LegacyProductRedirect />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </ScrollToTop>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}
