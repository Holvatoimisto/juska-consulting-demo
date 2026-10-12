import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { LanguageProvider } from '@/contexts/LanguageContext';
import { CartProvider } from '@/contexts/CartContext';
import { CartDrawer } from '@/components/shop/CartDrawer';
import { ChiropractorTemplate } from '@/ChiropractorTemplate';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { ScrollManager } from '@/components/ScrollManager';

const RedirectHome = () => <Navigate to="/" replace />;

function App() {
  return (
    <HelmetProvider>
      <LanguageProvider>
        <CartProvider>
          <HashRouter>
            <ScrollManager />
            <Routes>
              <Route path="/" element={<ChiropractorTemplate />} />
              {/* Legacy ME Massage secondary pages are intentionally unavailable
                  in this homepage-only VSFysio sales demo. All old routes redirect
                  to the VSFysio homepage so no ME Massage content is reachable. */}
              <Route path="/palvelut" element={<RedirectHome />} />
              <Route path="/palvelut/:slug" element={<RedirectHome />} />
              <Route path="/meista" element={<RedirectHome />} />
              <Route path="/hinnasto" element={<RedirectHome />} />
              <Route path="/asiakkaiden-kokemuksia" element={<RedirectHome />} />
              <Route path="/yhteystiedot" element={<RedirectHome />} />
              <Route path="/toimipisteet/:slug" element={<RedirectHome />} />
              <Route path="/usein-kysyttya" element={<RedirectHome />} />
              <Route path="/verkkokauppa" element={<RedirectHome />} />
              <Route path="/verkkokauppa/lahjakortit" element={<RedirectHome />} />
              <Route path="/verkkokauppa/sarjakortit" element={<RedirectHome />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
            <CartDrawer />
          </HashRouter>
        </CartProvider>
      </LanguageProvider>
    </HelmetProvider>
  );
}

export default App;
