// frontend/src/hooks/useResumeAction.ts
import { useState } from 'react';

export const useResumeAction = <T, P>(apiMethod: (payload: P) => Promise<T>) => {
  const [data, setData] = useState<T | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const execute = async (payload: P) => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await apiMethod(payload);
      setData(result);
    } catch (e) {
      setError('Ошибка при обработке резюме');
    } finally {
      setIsLoading(false);
    }
  };

  return { data, isLoading, error, execute };
};
