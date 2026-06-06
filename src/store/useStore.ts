import type { Session, User } from '@supabase/supabase-js';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

type ToastType = 'success' | 'error' | 'info';
export type AppToast = { id: string; title: string; description?: string; type: ToastType };

type StoreState = {
  user: User | null;
  session: Session | null;
  isAuthLoading: boolean;
  theme: 'light' | 'dark';
  isSidebarOpen: boolean;
  toasts: AppToast[];
  setAuth: (session: Session | null) => void;
  setAuthLoading: (loading: boolean) => void;
  toggleTheme: () => void;
  setTheme: (theme: 'light' | 'dark') => void;
  toggleSidebar: () => void;
  closeSidebar: () => void;
  addToast: (toast: Omit<AppToast, 'id'>) => void;
  removeToast: (id: string) => void;
};

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      user: null,
      session: null,
      isAuthLoading: true,
      theme: 'light',
      isSidebarOpen: false,
      toasts: [],
      setAuth: (session) => set({ session, user: session?.user ?? null }),
      setAuthLoading: (isAuthLoading) => set({ isAuthLoading }),
      toggleTheme: () => {
        const theme = get().theme === 'dark' ? 'light' : 'dark';
        document.documentElement.classList.toggle('dark', theme === 'dark');
        set({ theme });
      },
      setTheme: (theme) => {
        document.documentElement.classList.toggle('dark', theme === 'dark');
        set({ theme });
      },
      toggleSidebar: () => set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),
      closeSidebar: () => set({ isSidebarOpen: false }),
      addToast: (toast) => {
        const id = crypto.randomUUID();
        set((state) => ({ toasts: [...state.toasts, { id, ...toast }] }));
        window.setTimeout(() => get().removeToast(id), 4200);
      },
      removeToast: (id) => set((state) => ({ toasts: state.toasts.filter((toast) => toast.id !== id) })),
    }),
    { name: 'cinecat-store', partialize: (state) => ({ theme: state.theme }) },
  ),
);
