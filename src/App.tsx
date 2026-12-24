import './App.css';
import { App as AntdApp, Button } from 'antd';
import ThemeProvider from './ThemeProvider';
import { useTheme } from './ThemeContext';

function AppContent() {
  const { toggleTheme } = useTheme();
  const { message, notification, modal } = AntdApp.useApp();
  return (
    <>
      <Button onClick={toggleTheme}>切换主题</Button>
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
