import type { ResumePayload } from '../types/analysis';

// Добавляем экспорт типа
export type ResumeMode = 'analyze' | 'rewrite';

export const ResumeProcessor = {
  preparePayload(payload: ResumePayload, mode: ResumeMode, extraSkills?: string): ResumePayload {
    if (mode === 'rewrite' && extraSkills) {
      return {
        ...payload,
        raw_text: `[MODE: REWRITE]\nCONTEXT: ${extraSkills}\n\nCONTENT:\n${payload.raw_text}`
      };
    }
    return payload;
  }
};
