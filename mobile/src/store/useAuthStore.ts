import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { UserProfile } from '../services/mockData';

interface AuthState {
  isAuthenticated: boolean;
  user: UserProfile | null;
  role: 'farmer' | 'buyer' | 'fpo' | 'transporter' | 'admin' | null;
  token: string | null;
  language: string;
  loading: boolean;

  setLanguage: (lang: string) => Promise<void>;
  login: (user: UserProfile, token: string) => Promise<void>;
  logout: () => Promise<void>;
  restoreSession: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  isAuthenticated: false,
  user: null,
  role: null,
  token: null,
  language: 'en',
  loading: true,

  setLanguage: async (lang) => {
    await AsyncStorage.setItem('user-language', lang);
    set({ language: lang });
  },

  login: async (user, token) => {
    await AsyncStorage.setItem('auth_token', token);
    await AsyncStorage.setItem('auth_user', JSON.stringify(user));
    set({
      isAuthenticated: true,
      user,
      role: user.role,
      token,
      loading: false,
    });
  },

  logout: async () => {
    await AsyncStorage.removeItem('auth_token');
    await AsyncStorage.removeItem('auth_user');
    set({
      isAuthenticated: false,
      user: null,
      role: null,
      token: null,
      loading: false,
    });
  },

  restoreSession: async () => {
    try {
      set({ loading: true });
      const token = await AsyncStorage.getItem('auth_token');
      const userJson = await AsyncStorage.getItem('auth_user');
      const lang = await AsyncStorage.getItem('user-language') || 'en';

      if (token && userJson) {
        const user = JSON.parse(userJson) as UserProfile;
        set({
          isAuthenticated: true,
          user,
          role: user.role,
          token,
          language: lang,
          loading: false,
        });
      } else {
        set({
          isAuthenticated: false,
          user: null,
          role: null,
          token: null,
          language: lang,
          loading: false,
        });
      }
    } catch (e) {
      set({ loading: false });
    }
  },
}));
