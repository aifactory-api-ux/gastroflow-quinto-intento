import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthForm } from '../../components/AuthForm';
import { useAuth } from '../../hooks/useAuth';

export const AdminLogin: React.FC = () => {
  const { login, loading, error } = useAuth();
  const navigate = useNavigate();
  const [loginError, setLoginError] = useState<string | undefined>(error);

  const handleSubmit = async (data: { username: string; password: string }) => {
    try {
      await login(data);
      navigate('/admin');
    } catch (err) {
      setLoginError(err instanceof Error ? err.message : 'Login failed');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
        <h1 className="text-2xl font-bold mb-6 text-center">Iniciar Sesión</h1>
        <AuthForm onSubmit={handleSubmit} loading={loading} error={loginError} />
      </div>
    </div>
  );
};