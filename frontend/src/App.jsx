import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './components/layout/MainLayout';
import Home from './pages/Home';

const Playground = lazy(() => import('./pages/Playground'));
const FrontendCompiler = lazy(() => import('./pages/FrontendCompiler'));
const CpGuide = lazy(() => import('./pages/CpGuide'));

function PageFallback() {
  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%', color: 'var(--text-secondary)' }}>
      Loading...
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<PageFallback />}>
        <Routes>
          <Route path="/" element={<MainLayout />}>
            <Route index element={<Home />} />
            <Route path="playground" element={<Playground />} />
            <Route path="frontend-compiler" element={<FrontendCompiler />} />
            <Route path="cp-guide/*" element={<CpGuide />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
