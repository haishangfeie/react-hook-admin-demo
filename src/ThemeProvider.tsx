import {
  useState,
  useMemo,
  useEffect,
  type PropsWithChildren,
  useCallback,
} from 'react';
import { ConfigProvider, theme as antdTheme } from 'antd';
import ThemeContext, {
  type ThemeMode,
  getInitialTheme,
  STORAGE_KEY,
} from './ThemeContext';

export default function ThemeProvider({ children }: PropsWithChildren) {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      return prev === 'dark' ? 'light' : 'dark';
    });
  }, []);
  const themeContextValue = useMemo(() => {
    return {
      theme,
      setTheme,
      toggleTheme,
    };
  }, [theme, toggleTheme]);
  const algorithm =
    theme === 'dark' ? antdTheme.darkAlgorithm : antdTheme.defaultAlgorithm;
  const configProviderTheme = useMemo(() => {
    return {
      algorithm,
    };
  }, [algorithm]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, theme);
    } catch (error) {
      console.log('保存主题失败', error);
    }
  }, [theme]);
  return (
    <ThemeContext value={themeContextValue}>
      <ConfigProvider theme={configProviderTheme}>{children}</ConfigProvider>
    </ThemeContext>
  );
}
