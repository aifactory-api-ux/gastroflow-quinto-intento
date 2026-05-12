import { MenuProduct, MenuProductCreate, MenuProductUpdate } from '../types/menu';
import { createProduct, updateProduct, deleteProduct, uploadProductImage, deleteProductImage } from '../api/api';

class ProductStore {
  products: MenuProduct[] = [];
  loading = false;
  error: string | null = null;

  setProducts(products: MenuProduct[]) {
    this.products = products;
  }

  async createProduct(data: MenuProductCreate) {
    this.loading = true;
    this.error = null;
    try {
      const newProduct = await createProduct(data);
      this.products = [...this.products, newProduct];
      return newProduct;
    } catch (err) {
      this.error = err instanceof Error ? err.message : 'Failed to create product';
      throw err;
    } finally {
      this.loading = false;
    }
  }

  async updateProduct(id: number, data: MenuProductUpdate) {
    this.loading = true;
    this.error = null;
    try {
      const updated = await updateProduct(id, data);
      this.products = this.products.map((p) => (p.id === id ? updated : p));
      return updated;
    } catch (err) {
      this.error = err instanceof Error ? err.message : 'Failed to update product';
      throw err;
    } finally {
      this.loading = false;
    }
  }

  async deleteProduct(id: number) {
    this.loading = true;
    this.error = null;
    try {
      await deleteProduct(id);
      this.products = this.products.filter((p) => p.id !== id);
    } catch (err) {
      this.error = err instanceof Error ? err.message : 'Failed to delete product';
      throw err;
    } finally {
      this.loading = false;
    }
  }

  async uploadProductImage(productId: number, file: File) {
    this.loading = true;
    this.error = null;
    try {
      const imageUrl = await uploadProductImage(productId, file);
      this.products = this.products.map((p) =>
        p.id === productId ? { ...p, image_url: imageUrl } : p
      );
      return imageUrl;
    } catch (err) {
      this.error = err instanceof Error ? err.message : 'Failed to upload image';
      throw err;
    } finally {
      this.loading = false;
    }
  }

  async deleteProductImage(productId: number) {
    this.loading = true;
    this.error = null;
    try {
      await deleteProductImage(productId);
      this.products = this.products.map((p) =>
        p.id === productId ? { ...p, image_url: undefined } : p
      );
    } catch (err) {
      this.error = err instanceof Error ? err.message : 'Failed to delete image';
      throw err;
    } finally {
      this.loading = false;
    }
  }
}

export const productStore = new ProductStore();