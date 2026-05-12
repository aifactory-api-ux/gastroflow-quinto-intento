import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MenuList } from '../../components/MenuList';
import { useMenu } from '../../hooks/useMenu';

export const PublicMenu: React.FC = () => {
  const { menu, loading, error, refreshMenu } = useMenu();

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-gray-900">Menú del Restaurante</h1>
        </div>
      </header>
      <main className="max-w-7xl mx-auto px-4 py-8">
        {loading && <p className="text-center text-gray-600">Cargando menú...</p>}
        {error && <p className="text-center text-red-600">Error: {error}</p>}
        {!loading && !error && menu && (
          <MenuList categories={menu.categories} products={menu.products} />
        )}
      </main>
    </div>
  );
};