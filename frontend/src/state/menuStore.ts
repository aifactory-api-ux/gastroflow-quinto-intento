import { MenuResponse } from '../types/menu';
import { getMenu } from '../api/api';

class MenuStore {
  menu: MenuResponse | null = null;
  loading = false;
  error: string | null = null;

  async refreshMenu() {
    this.loading = true;
    this.error = null;
    try {
      this.menu = await getMenu();
    } catch (err) {
      this.error = err instanceof Error ? err.message : 'Failed to load menu';
    } finally {
      this.loading = false;
    }
  }

  setMenu(menu: MenuResponse) {
    this.menu = menu;
  }
}

export const menuStore = new MenuStore();