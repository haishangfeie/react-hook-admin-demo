import './App.css';
import { App as AntdApp, ConfigProvider, theme, Button } from 'antd';
import ThemeContext, { AppTheme } from './themeContext';
import {useContext} from 'react'
function App() {
  const theme = useContext(ThemeContext)
  return (
    <AppTheme>
      <ConfigProvider
        theme={{
          algorithm: theme.defaultAlgorithm,
        }}
      >
        <AntdApp>
          <div>
            <Button type="primary">Submit</Button>
          </div>
        </AntdApp>
      </ConfigProvider>
    </AppTheme>
  );
}

export default App;
