import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import React from 'react';
import { CategoryForm } from '../src/components/CategoryForm';
import { MenuCategory } from '../src/types/menu';

describe('CategoryForm', () => {
  it('renders create form', () => {
    render(<CategoryForm onSubmit={() => {}} loading={false} />);
    expect(screen.getByText('Nombre')).toBeDefined();
    expect(screen.getByText('Descripción')).toBeDefined();
    expect(screen.getByText('Orden')).toBeDefined();
    expect(screen.getByText('Crear')).toBeDefined();
  });

  it('renders edit form with category data', () => {
    const category: MenuCategory = { id: 1, name: 'Test', description: 'Test desc', order: 1 };
    render(<CategoryForm category={category} onSubmit={() => {}} loading={false} />);
    expect(screen.getByText('Actualizar')).toBeDefined();
  });

  it('shows loading state', () => {
    render(<CategoryForm onSubmit={() => {}} loading={true} />);
    const button = document.querySelector('button');
    expect(button?.textContent).toBe('Guardando...');
  });
});