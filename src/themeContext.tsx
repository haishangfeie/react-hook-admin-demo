import {
  createContext,
  type ReactNode,
  useState,
  useMemo,
  useEffect,
} from 'react';

const THEME_CONFIG = {
  DEFAULT: 'DEFAULT',
  DARK: 'DARK',
} as const;
type Theme = (typeof THEME_CONFIG)[keyof typeof THEME_CONFIG];

interface ThemeContextValue {
  theme: Theme;
  setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: THEME_CONFIG.DEFAULT,
  setTheme: (_theme: Theme) => {},
});

const STORAGE_KEY: string = 'app-theme';

function getInitialTheme(): Theme {
  if (typeof window === void 0) {
    return THEME_CONFIG.DEFAULT;
  }
  try {
    const theme = localStorage.getItem(STORAGE_KEY);
    if ((Object.values(THEME_CONFIG) as (string | null)[]).includes(theme)) {
      return theme as Theme;
    }
  } catch (error) {}
  return THEME_CONFIG.DEFAULT;
}

export function AppTheme({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const themeContextValue = useMemo(() => {
    return {
      theme,
      setTheme,
    };
  }, [theme]);
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, theme);
    } catch (error) {
      console.log('error', error);
    }
  }, [theme]);
  return <ThemeContext value={themeContextValue}>{children}</ThemeContext>;
}

export default ThemeContext;
