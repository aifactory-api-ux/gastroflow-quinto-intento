import { useState, useCallback, useEffect } from 'react';
import { AuthRequest } from '../types/auth';
import { login } from '../api/api';

interface UseAuthReturn {
  user: string | null;
  loading: boolean;
  error: string | null;
  login: (data: AuthRequest) => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
}

export const useAuth = (): UseAuthReturn => {
  const [user, setUser] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const token = localStorage.getItem('access_token');
    const storedUser = localStorage.getItem('user');
    if (token && storedUser) {
      setUser(storedUser);
    }
  }, []);

  const loginFn = useCallback(async (data: AuthRequest): Promise<void> => {
    try {
      setLoading(true);
      setError(null);
      const response = await login(data);
      localStorage.setItem('access_token', response.access_token);
      localStorage.setItem('user', data.username);
      setUser(data.username);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Login failed';
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('user');
    setUser(null);
  }, []);

  return {
    user,
    loading,
    error,
    login: loginFn,
    logout,
    isAuthenticated: !!user,
  };
};