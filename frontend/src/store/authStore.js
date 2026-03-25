import { create } from 'zustand';

export const useAuthStore = create((set) => ({
    user: { name: 'Demo User', email: 'default@emergefi.com' },
    isAuthenticated: true,
    loading: false,
    error: null,
    logout: () => {}
}));
