import { createContext, useContext } from 'react';

export const STORAGE_KEY: string = 'app-theme';

export type ThemeMode = (typeof THEME_MODES)[number];
const THEME_MODES = ['light', 'dark'] as const;
export function isThemeMode(value: unknown): value is ThemeMode {
  return (THEME_MODES as readonly unknown[]).includes(value);
}

interface ThemeContextValue {
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function getInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') {
    return 'light';
  }
  let stored: string | null;
  try {
    stored = localStorage.getItem(STORAGE_KEY);
  } catch {
    stored = 'light';
  }
  if (isThemeMode(stored)) {
    return stored;
  }
  return 'light';
}

export const useTheme = () => {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme必须在 ThemeProvider 内使用');
  }
  return ctx;
};

export default ThemeContext;
