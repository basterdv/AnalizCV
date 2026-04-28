import { Typography } from 'antd';

export const ResumeHeader = () => (
  <header style={{ textAlign: 'center' }}>
    <Typography.Title level={1} className="main-title">
      Resume <span className="animated-gradient-text">Intelligence</span>
    </Typography.Title>
    <Typography.Text type="secondary" style={{ fontSize: '16px', letterSpacing: '0.5px' }}>
      Профессиональный ИИ-анализ карьеры следующего поколения
    </Typography.Text>
  </header>
);
