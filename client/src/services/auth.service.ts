import { api } from './api';
import { AuthResponse, LoginCredentials, RegisterCredentials, User } from '@/types/auth';

export const authService = {
  register: async (credentials: RegisterCredentials): Promise<AuthResponse> => {
    const { data } = await api.post<AuthResponse>('/auth/register', {
      email: credentials.email,
      password: credentials.password,
    });
    return data;
  },

  login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
    const { data } = await api.post<AuthResponse>('/auth/login', credentials);
    return data;
  },

  getCurrentUser: async (): Promise<User> => {
    const { data } = await api.get<{ user: User }>('/auth/me');
    return data.user;
  },

  logout: (): void => {
    // Clear localStorage handled by authStore
  },
};
