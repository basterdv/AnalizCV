import {clientApi} from "./clientApi";
import type {ResumePayload, AnalysisResult, ImprovedResume} from "../types/analysis";

export const resumeApi = {
    /**
     * Эндпоинт: /analyze
     * Используется для получения оценки и рекомендаций (режим 'analyze')
     */
    fetchAnaliz: async (payload: ResumePayload): Promise<AnalysisResult> => {
        const formData = new FormData();
        if (payload.file) formData.append('file', payload.file);
        if (payload.raw_text) formData.append('raw_text', payload.raw_text);

        const {data} = await clientApi.post<AnalysisResult>('/analyze', formData);
        return data;
    },

    /**
     * Эндпоинт: /improve
     * Используется для перезаписи резюме с новыми навыками (режим 'rewrite')
     * Возвращает улучшенный текст и список добавленных ключевых слов
     */
    fetchImprove: async (payload: ResumePayload, extraSkills: string): Promise<ImprovedResume> => {
        const formData = new FormData();

        // 1. Файл (опционален по коду бэкенда)
        if (payload.file) {
            formData.append('file', payload.file);
        }

        // 2. Новые навыки (ОБЯЗАТЕЛЬНОЕ поле new_skills в Python)
        // Передаем именно то, что пользователь ввел в RewriteField
        formData.append('new_skills', extraSkills);

        const {data} = await clientApi.post<ImprovedResume>('/improve', formData);
        return data;
    }
};
