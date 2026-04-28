import { Input, Typography } from 'antd';

interface Props {
  value: string;
  onChange: (val: string) => void;
}

export const RewriteField = ({ value, onChange }: Props) => (
  <div style={{ marginBottom: 20 }}>
    <Typography.Text strong>Какие навыки или опыт добавим?</Typography.Text>
    <Input.TextArea
      placeholder="Например: Python, Docker, руководство командой из 5 человек..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
      rows={4}
      style={{ marginTop: 8 }}
    />
  </div>
);
