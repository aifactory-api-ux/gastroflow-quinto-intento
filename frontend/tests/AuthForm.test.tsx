import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import React from 'react';
import { AuthForm } from '../src/components/AuthForm';

describe('AuthForm', () => {
  it('renders login form', () => {
    render(<AuthForm onSubmit={() => {}} loading={false} />);
    expect(screen.getByText('Usuario')).toBeDefined();
    expect(screen.getByText('Contraseña')).toBeDefined();
    expect(screen.getByText('Iniciar Sesión')).toBeDefined();
  });

  it('shows loading state', () => {
    render(<AuthForm onSubmit={() => {}} loading={true} />);
    const button = document.querySelector('button');
    expect(button?.textContent).toBe('Ingresando...');
  });

  it('shows error message', () => {
    render(<AuthForm onSubmit={() => {}} loading={false} error="Credenciales inválidas" />);
    expect(screen.getByText('Credenciales inválidas')).toBeDefined();
  });
});