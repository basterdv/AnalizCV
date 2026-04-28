// frontend/src/hooks/useResumeForm.ts
import { Form, message } from 'antd';
import type { ResumePayload } from '../types/analysis';

export const useResumeForm = (onFinish: (v: ResumePayload) => void) => {
  const [form] = Form.useForm();

  // Следим за состоянием полей
  const rawTextValue = Form.useWatch('raw_text', form);
  const fileValue = Form.useWatch('file', form);

  // ИСПРАВЛЕННАЯ ЛОГИКА ПРОВЕРКИ:
  // Для текста: проверяем наличие строки
  const hasText = !!(rawTextValue && rawTextValue.trim().length > 0);

  // ДЛЯ ФАЙЛА (Важно): так как мы используем valuePropName="fileList",
  // fileValue — это массив. Проверяем его длину.
  const hasFile = !!(Array.isArray(fileValue) && fileValue.length > 0);

  const handleSubmit = (values: any) => {
    // Извлекаем файл из первого элемента массива fileList
    const fileObj = values.file?.[0]?.originFileObj;
    const text = values.raw_text?.trim();

    if (!fileObj && !text) {
      message.warning('Пожалуйста, предоставьте текст ИЛИ файл');
      return;
    }

    onFinish({
      raw_text: text || '',
      file: fileObj || undefined
    });
  };

  const handleReset = () => {
    form.resetFields(); // Очищает состояние в Ant Design
    message.success('Форма очищена');
  };

  return {
    form,
    handleSubmit,
    handleReset,
    hasText,
    hasFile
  };
};
