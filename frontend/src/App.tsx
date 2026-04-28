// frontend/src/App.tsx
import { ConfigProvider, theme, App as AntApp } from 'antd';
import { ResumePage } from './pages/ResumePage/ResumePage.tsx';
import './App.css'; // Важно импортировать CSS для анимаций заголовка

const App = () => (
  <ConfigProvider
    theme={{
      algorithm: theme.darkAlgorithm,
      token: {
        colorPrimary: '#722ed1',
        borderRadius: 16,
        colorBgContainer: '#141414',
        // Исправлено: используем корректные имена свойств для теней
        boxShadow: 'none',
        boxShadowSecondary: 'none',
        boxShadowTertiary: 'none',
      },
      components: {
        Card: {
          colorBgContainer: 'rgba(255, 255, 255, 0.03)',
        },
      }
    }}
  >
    <AntApp>
      <div className="app-container">
        <ResumePage />
      </div>
    </AntApp>
  </ConfigProvider>
);

export default App;
