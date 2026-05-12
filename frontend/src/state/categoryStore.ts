import { MenuCategory, MenuCategoryCreate, MenuCategoryUpdate } from '../types/menu';
import { createCategory, updateCategory, deleteCategory } from '../api/api';

class CategoryStore {
  categories: MenuCategory[] = [];
  loading = false;
  error: string | null = null;

  setCategories(categories: MenuCategory[]) {
    this.categories = categories;
  }

  async createCategory(data: MenuCategoryCreate) {
    this.loading = true;
    this.error = null;
    try {
      const newCategory = await createCategory(data);
      this.categories = [...this.categories, newCategory];
      return newCategory;
    } catch (err) {
      this.error = err instanceof Error ? err.message : 'Failed to create category';
      throw err;
    } finally {
      this.loading = false;
    }
  }

  async updateCategory(id: number, data: MenuCategoryUpdate) {
    this.loading = true;
    this.error = null;
    try {
      const updated = await updateCategory(id, data);
      this.categories = this.categories.map((c) => (c.id === id ? updated : c));
      return updated;
    } catch (err) {
      this.error = err instanceof Error ? err.message : 'Failed to update category';
      throw err;
    } finally {
      this.loading = false;
    }
  }

  async deleteCategory(id: number) {
    this.loading = true;
    this.error = null;
    try {
      await deleteCategory(id);
      this.categories = this.categories.filter((c) => c.id !== id);
    } catch (err) {
      this.error = err instanceof Error ? err.message : 'Failed to delete category';
      throw err;
    } finally {
      this.loading = false;
    }
  }
}

export const categoryStore = new CategoryStore();