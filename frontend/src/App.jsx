import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './components/layout/MainLayout';
import Home from './pages/Home';
import Playground from './pages/Playground';
import FrontendCompiler from './pages/FrontendCompiler';
import CpGuide from './pages/CpGuide';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="playground" element={<Playground />} />
          <Route path="frontend-compiler" element={<FrontendCompiler />} />
          <Route path="cp-guide/*" element={<CpGuide />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
