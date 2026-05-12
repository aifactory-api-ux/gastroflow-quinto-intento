import { useState, useCallback } from 'react';
import { MenuProduct, MenuProductCreate, MenuProductUpdate } from '../types/menu';
import { createProduct, updateProduct, deleteProduct, uploadProductImage, deleteProductImage } from '../api/api';

interface UseProductsReturn {
  products: MenuProduct[];
  loading: boolean;
  error: string | null;
  createProduct: (data: MenuProductCreate) => Promise<MenuProduct>;
  updateProduct: (id: number, data: MenuProductUpdate) => Promise<MenuProduct>;
  deleteProduct: (id: number) => Promise<void>;
  uploadProductImage: (productId: number, file: File) => Promise<string>;
  deleteProductImage: (productId: number) => Promise<void>;
  setProducts: (products: MenuProduct[]) => void;
}

export const useProducts = (
  initialProducts: MenuProduct[] = []
): UseProductsReturn & { setProducts: (products: MenuProduct[]) => void } => {
  const [products, setProducts] = useState<MenuProduct[]>(initialProducts);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const createProductFn = useCallback(async (data: MenuProductCreate): Promise<MenuProduct> => {
    try {
      setLoading(true);
      setError(null);
      const newProduct = await createProduct(data);
      setProducts((prev) => [...prev, newProduct]);
      return newProduct;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to create product';
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const updateProductFn = useCallback(async (id: number, data: MenuProductUpdate): Promise<MenuProduct> => {
    try {
      setLoading(true);
      setError(null);
      const updated = await updateProduct(id, data);
      setProducts((prev) => prev.map((p) => (p.id === id ? updated : p)));
      return updated;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to update product';
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const deleteProductFn = useCallback(async (id: number): Promise<void> => {
    try {
      setLoading(true);
      setError(null);
      await deleteProduct(id);
      setProducts((prev) => prev.filter((p) => p.id !== id));
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to delete product';
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const uploadProductImageFn = useCallback(async (productId: number, file: File): Promise<string> => {
    try {
      setLoading(true);
      setError(null);
      const imageUrl = await uploadProductImage(productId, file);
      setProducts((prev) =>
        prev.map((p) => (p.id === productId ? { ...p, image_url: imageUrl } : p))
      );
      return imageUrl;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to upload image';
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const deleteProductImageFn = useCallback(async (productId: number): Promise<void> => {
    try {
      setLoading(true);
      setError(null);
      await deleteProductImage(productId);
      setProducts((prev) =>
        prev.map((p) => (p.id === productId ? { ...p, image_url: undefined } : p))
      );
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to delete image';
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    products,
    loading,
    error,
    createProduct: createProductFn,
    updateProduct: updateProductFn,
    deleteProduct: deleteProductFn,
    uploadProductImage: uploadProductImageFn,
    deleteProductImage: deleteProductImageFn,
    setProducts,
  };
};