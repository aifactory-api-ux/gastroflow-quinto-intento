import { useState, useEffect, useCallback } from 'react';
import { MenuResponse } from '../types/menu';
import { getMenu } from '../api/api';

interface UseMenuReturn {
  menu: MenuResponse | null;
  loading: boolean;
  error: string | null;
  refreshMenu: () => Promise<void>;
}

export const useMenu = (): UseMenuReturn => {
  const [menu, setMenu] = useState<MenuResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refreshMenu = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getMenu();
      setMenu(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load menu');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshMenu();
  }, [refreshMenu]);

  return { menu, loading, error, refreshMenu };
};