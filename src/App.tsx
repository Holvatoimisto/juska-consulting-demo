import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { ChiropractorTemplate } from '@/ChiropractorTemplate';
import { StrategiakonsultointiPage } from '@/pages/StrategiakonsultointiPage';
import { ScrollManager } from '@/components/ScrollManager';

function App() {
  return (
    <HelmetProvider>
      <HashRouter>
        <ScrollManager />
        <Routes>
          <Route path="/" element={<ChiropractorTemplate />} />
          <Route path="/palvelut/strategiakonsultointi" element={<StrategiakonsultointiPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </HashRouter>
    </HelmetProvider>
  );
}

export default App;
