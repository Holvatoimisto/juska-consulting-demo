import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ChiropractorTemplate } from '@/ChiropractorTemplate';
import { ScrollManager } from '@/components/ScrollManager';

function App() {
  return (
    <HashRouter>
      <ScrollManager />
      <Routes>
        <Route path="/" element={<ChiropractorTemplate />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </HashRouter>
  );
}

export default App;
