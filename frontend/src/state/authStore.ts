import { AuthRequest } from '../types/auth';
import { login } from '../api/api';

class AuthStore {
  user: string | null = null;
  loading = false;
  error: string | null = null;

  constructor() {
    const token = localStorage.getItem('access_token');
    const storedUser = localStorage.getItem('user');
    if (token && storedUser) {
      this.user = storedUser;
    }
  }

  async login(data: AuthRequest) {
    this.loading = true;
    this.error = null;
    try {
      const response = await login(data);
      localStorage.setItem('access_token', response.access_token);
      localStorage.setItem('user', data.username);
      this.user = data.username;
    } catch (err) {
      this.error = err instanceof Error ? err.message : 'Login failed';
      throw err;
    } finally {
      this.loading = false;
    }
  }

  logout() {
    localStorage.removeItem('access_token');
    localStorage.removeItem('user');
    this.user = null;
  }

  isAuthenticated() {
    return !!this.user;
  }
}

export const authStore = new AuthStore();