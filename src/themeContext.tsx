import {
  createContext,
  useState,
  useMemo,
  useEffect,
  type PropsWithChildren,
} from 'react';
import { ConfigProvider, theme as antdTheme } from 'antd';

export const THEME_CONFIG = {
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
  if (typeof window === 'undefined') {
    return THEME_CONFIG.DEFAULT;
  }
  try {
    const theme = localStorage.getItem(STORAGE_KEY);
    if ((Object.values(THEME_CONFIG) as (string | null)[]).includes(theme)) {
      return theme as Theme;
    }
  } catch (error) {
    /* localStorage 不可用时降级为默认主题 */
  }
  return THEME_CONFIG.DEFAULT;
}

export function ThemeProvider({ children }: PropsWithChildren) {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const themeContextValue = useMemo(() => {
    return {
      theme,
      setTheme,
    };
  }, [theme]);
  const algorithm =
    theme === THEME_CONFIG.DARK
      ? antdTheme.darkAlgorithm
      : antdTheme.defaultAlgorithm;

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, theme);
    } catch (error) {
      console.log('error', error);
    }
  }, [theme]);
  return (
    <ThemeContext value={themeContextValue}>
      <ConfigProvider
        theme={{
          algorithm,
        }}
      >
        {children}
      </ConfigProvider>
    </ThemeContext>
  );
}

export default ThemeContext;
