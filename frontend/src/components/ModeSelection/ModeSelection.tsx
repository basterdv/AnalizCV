import { Card, Space, Typography } from 'antd';
import { AuditOutlined, RocketOutlined } from '@ant-design/icons';
import type { ResumeMode } from '../../services/resumeProcessor';

interface Props {
  onSelect: (mode: ResumeMode) => void;
}

export const ModeSelection = ({ onSelect }: Props) => (
  <Space size="large" style={{ justifyContent: 'center', width: '100%' }}>
    <Card hoverable onClick={() => onSelect('analyze')} style={{ width: 300, textAlign: 'center' }}>
      <AuditOutlined style={{ fontSize: 32, marginBottom: 16, color: '#13c2c2' }} />
      <Typography.Title level={4}>Анализ</Typography.Title>
      <Typography.Text type="secondary">Оценить текущее резюме</Typography.Text>
    </Card>
    <Card hoverable onClick={() => onSelect('rewrite')} style={{ width: 300, textAlign: 'center' }}>
      <RocketOutlined style={{ fontSize: 32, marginBottom: 16, color: '#722ed1' }} />
      <Typography.Title level={4}>Улучшение</Typography.Title>
      <Typography.Text type="secondary">Интегрировать новые навыки</Typography.Text>
    </Card>
  </Space>
);
