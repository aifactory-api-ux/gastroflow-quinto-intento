import { useState, useCallback } from 'react';
import { MenuCategory, MenuCategoryCreate, MenuCategoryUpdate } from '../types/menu';
import { createCategory, updateCategory, deleteCategory } from '../api/api';

interface UseCategoriesReturn {
  categories: MenuCategory[];
  loading: boolean;
  error: string | null;
  createCategory: (data: MenuCategoryCreate) => Promise<MenuCategory>;
  updateCategory: (id: number, data: MenuCategoryUpdate) => Promise<MenuCategory>;
  deleteCategory: (id: number) => Promise<void>;
  setCategories: (categories: MenuCategory[]) => void;
}

export const useCategories = (
  initialCategories: MenuCategory[] = []
): UseCategoriesReturn & { setCategories: (categories: MenuCategory[]) => void } => {
  const [categories, setCategories] = useState<MenuCategory[]>(initialCategories);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const createCategoryFn = useCallback(async (data: MenuCategoryCreate): Promise<MenuCategory> => {
    try {
      setLoading(true);
      setError(null);
      const newCategory = await createCategory(data);
      setCategories((prev) => [...prev, newCategory]);
      return newCategory;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to create category';
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const updateCategoryFn = useCallback(async (id: number, data: MenuCategoryUpdate): Promise<MenuCategory> => {
    try {
      setLoading(true);
      setError(null);
      const updated = await updateCategory(id, data);
      setCategories((prev) => prev.map((c) => (c.id === id ? updated : c)));
      return updated;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to update category';
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const deleteCategoryFn = useCallback(async (id: number): Promise<void> => {
    try {
      setLoading(true);
      setError(null);
      await deleteCategory(id);
      setCategories((prev) => prev.filter((c) => c.id !== id));
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to delete category';
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    categories,
    loading,
    error,
    createCategory: createCategoryFn,
    updateCategory: updateCategoryFn,
    deleteCategory: deleteCategoryFn,
    setCategories,
  };
};