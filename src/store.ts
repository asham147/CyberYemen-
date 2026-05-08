import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type UserRole = 'Admin' | 'Moderator' | 'Trainee';

interface AppState {
  language: 'en' | 'ar';
  setLanguage: (lang: 'en' | 'ar') => void;
  theme: 'dark' | 'light';
  toggleTheme: () => void;
  role: UserRole;
  setRole: (role: UserRole) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      language: 'ar', // default to Arabic
      setLanguage: (lang) => set({ language: lang }),
      theme: 'dark',
      toggleTheme: () => set((state) => ({ theme: state.theme === 'dark' ? 'light' : 'dark' })),
      role: 'Trainee',
      setRole: (role) => set({ role })
    }),
    {
      name: 'cyberyemen-store',
    }
  )
);
