import './App.css';
import { App as AntdApp, Button } from 'antd';
import ThemeContext, { ThemeProvider, THEME_CONFIG } from './themeContext';
import { useContext } from 'react';

function AppContent() {
  const { theme: themeValue, setTheme } = useContext(ThemeContext);
  const { message, notification, modal } = AntdApp.useApp();
  return (
    <>
      <Button
        onClick={() => {
          if (themeValue === THEME_CONFIG.DARK) {
            setTheme(THEME_CONFIG.DEFAULT);
          } else if (themeValue === THEME_CONFIG.DEFAULT) {
            setTheme(THEME_CONFIG.DARK);
          }
        }}
      >
        切换主题
      </Button>
      <Button
        onClick={() => {
          message.success('Good!');
          notification.info({ title: 'Good' });
          modal.warning({ title: 'Good' });
        }}
      >
        测试
      </Button>
    </>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AntdApp>
        <AppContent />
      </AntdApp>
    </ThemeProvider>
  );
}

export default App;
