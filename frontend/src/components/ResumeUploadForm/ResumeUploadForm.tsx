import { Form, Button, Upload, Input, Card, Divider, Space } from 'antd';
import { UploadOutlined, FileTextOutlined, RobotOutlined } from '@ant-design/icons'; // Добавил иконку робота
import { useResumeForm } from '../../hooks/useResumeForm';
import type { ResumePayload } from '../../types/analysis';

export const ResumeUploadForm = ({ onFinish, loading }: { onFinish: (v: ResumePayload) => void, loading: boolean }) => {
  const { form, handleSubmit, handleReset, hasText, hasFile } = useResumeForm(onFinish);

  return (
    <Card
      title={<Space><FileTextOutlined /><span>Источник данных</span></Space>}
      variant="borderless"
      style={{ background: 'transparent' }}
    >
      <Form form={form} layout="vertical" onFinish={handleSubmit}>
        <Form.Item label="Способ 1: Текст резюме" name="raw_text">
          <Input.TextArea
            rows={6}
            placeholder="Вставьте текст..."
            disabled={hasFile}
          />
        </Form.Item>

        <Divider plain style={{ color: '#434343' }}>ИЛИ</Divider>

        {/* ИСПРАВЛЕНО: Добавлены пропсы для корректной работы Upload внутри Form.Item */}
        <Form.Item
          label="Способ 2: Загрузка файла"
          name="file"
          valuePropName="fileList" // Сообщает форме, что данные лежат в fileList
          getValueFromEvent={(e) => {
            // Гарантирует правильную передачу объекта события в состояние формы
            if (Array.isArray(e)) return e;
            return e?.fileList;
          }}
        >
          <Upload
            beforeUpload={() => false}
            maxCount={1}
            accept=".pdf,.doc,.docx"
            disabled={hasText}
          >
            <Button icon={<UploadOutlined />} block>Выбрать документ</Button>
          </Upload>
        </Form.Item>

        <Form.Item style={{ marginTop: 40 }}>
          <Button
            type="primary"
            htmlType="submit"
            icon={<RobotOutlined />}
            loading={loading}
            block
            size="large"
            style={{
              borderRadius: '12px',
              height: '50px',
              background: 'linear-gradient(90deg, #722ed1, #13c2c2)',
              border: 'none'
            }}
          >
            Проанализировать через ИИ
          </Button>
        </Form.Item>

        {(hasText || hasFile) && (
          <Button type="link" block onClick={handleReset} danger>
            Очистить выбор
          </Button>
        )}
      </Form>
    </Card>
  );
};
