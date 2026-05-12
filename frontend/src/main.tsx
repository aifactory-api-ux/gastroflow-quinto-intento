import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { PublicMenu } from './pages/index';
import { AdminIndex } from './pages/admin/index';
import { AdminLogin } from './pages/admin/login';
import { AdminCategories } from './pages/admin/categories';
import { AdminProducts } from './pages/admin/products';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<PublicMenu />} />
        <Route path="/admin" element={<AdminIndex />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/categories" element={<AdminCategories />} />
        <Route path="/admin/products" element={<AdminProducts />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;