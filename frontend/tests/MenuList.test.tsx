import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import React from 'react';
import { MenuList } from '../src/components/MenuList';
import { MenuCategory, MenuProduct } from '../src/types/menu';

describe('MenuList', () => {
  const mockCategories: MenuCategory[] = [
    { id: 1, name: 'Entradas', description: 'Para comenzar', order: 1 },
    { id: 2, name: 'Platos Principales', description: null, order: 2 },
  ];

  const mockProducts: MenuProduct[] = [
    { id: 1, category_id: 1, name: 'Bruschetta', description: 'Tomates frescos', price: 8.50, available: true, order: 1, image_url: null },
    { id: 2, category_id: 2, name: 'Filete', description: 'Carne premium', price: 24.00, available: false, order: 1, image_url: null },
  ];

  it('renders categories', () => {
    render(<MenuList categories={mockCategories} products={mockProducts} />);
    expect(screen.getByText('Entradas')).toBeDefined();
    expect(screen.getByText('Platos Principales')).toBeDefined();
  });

  it('renders products under correct categories', () => {
    render(<MenuList categories={mockCategories} products={mockProducts} />);
    expect(screen.getByText('Bruschetta')).toBeDefined();
    expect(screen.getByText('Filete')).toBeDefined();
  });

  it('displays product prices', () => {
    render(<MenuList categories={mockCategories} products={mockProducts} />);
    expect(screen.getByText('$8.50')).toBeDefined();
    expect(screen.getByText('$24.00')).toBeDefined();
  });

  it('shows unavailable badge for unavailable products', () => {
    render(<MenuList categories={mockCategories} products={mockProducts} />);
    const unavailableBadge = document.querySelector('.text-red-500');
    expect(unavailableBadge?.textContent).toBe('No disponible');
  });
});