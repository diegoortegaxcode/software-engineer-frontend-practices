import { create } from 'zustand';
import { User } from '../models/types';
import { authService } from '../services/authService';

interface AuthState {
    user: User | null;
    isAuthenticated: boolean;
    loading: boolean;
    error: string | null;
    me: () => Promise<void>
    login: (email: string, pass: string) => Promise<void>;
    logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
    user: null,
    isAuthenticated: false,
    loading: false,
    error: null,

    login: async (email, pass) => {
        set({ loading: true, error: null });
        try {
            const user = await authService.login(email, pass);
            set({ user, isAuthenticated: true, loading: false });
            const parseUser = JSON.stringify(user)
            localStorage.setItem('user', parseUser);
        } catch (err: any) {
            set({ error: err.message, loading: false });
        }
    },
    logout: () => {
        set({ user: null, isAuthenticated: false });
    },
    me: async () => {
        try {
            const storedUser = localStorage.getItem('user');
            if (storedUser) {
                const user = JSON.parse(storedUser);
                set({ user, isAuthenticated: true });
            }
        } catch (error) {
            console.error("Error parsing user from local storage", error);
            set({ user: null, isAuthenticated: false });
        }
    }
}));