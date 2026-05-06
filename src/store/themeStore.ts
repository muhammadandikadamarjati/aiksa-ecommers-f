import { create } from 'zustand';

interface ThemeState {
  isDark: boolean;
  toggle: () => void;
  setDark: (val: boolean) => void;
}

const getInitial = (): boolean => {
  if (typeof window === 'undefined') return false;
  const saved = localStorage.getItem('aiksa-theme');
  if (saved) return saved === 'dark';
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
};

const applyTheme = (isDark: boolean) => {
  const root = document.documentElement;
  if (isDark) root.classList.add('dark');
  else root.classList.remove('dark');
  localStorage.setItem('aiksa-theme', isDark ? 'dark' : 'light');
};

export const useThemeStore = create<ThemeState>((set) => {
  const initial = getInitial();
  applyTheme(initial);

  return {
    isDark: initial,
    toggle: () =>
      set((state) => {
        const next = !state.isDark;
        applyTheme(next);
        return { isDark: next };
      }),
    setDark: (val) =>
      set(() => {
        applyTheme(val);
        return { isDark: val };
      }),
  };
});
