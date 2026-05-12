import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import React from 'react';
import { ProductForm } from '../src/components/ProductForm';
import { MenuCategory } from '../src/types/menu';

describe('ProductForm', () => {
  const mockCategories: MenuCategory[] = [
    { id: 1, name: 'Entradas', description: null, order: 1 },
    { id: 2, name: 'Platos', description: null, order: 2 },
  ];

  it('renders create form with category selector', () => {
    render(<ProductForm categories={mockCategories} onSubmit={() => {}} loading={false} />);
    expect(screen.getByText('Categoría')).toBeDefined();
    expect(screen.getByText('Nombre')).toBeDefined();
    expect(screen.getByText('Precio')).toBeDefined();
    expect(screen.getByText('Disponible')).toBeDefined();
  });

  it('shows loading state', () => {
    render(<ProductForm categories={mockCategories} onSubmit={() => {}} loading={true} />);
    const button = document.querySelector('button');
    expect(button?.textContent).toBe('Guardando...');
  });

  it('does not show category selector when editing', () => {
    const product = {
      id: 1,
      category_id: 1,
      name: 'Test',
      description: null,
      price: 10.00,
      available: true,
      order: 1,
    };
    render(<ProductForm product={product} categories={mockCategories} onSubmit={() => {}} loading={false} />);
    expect(screen.queryByText('Categoría')).toBeNull();
  });
});