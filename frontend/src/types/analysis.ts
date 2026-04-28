export interface ResumePayload {
  file?: File;
  raw_text?: string;
}

/**
 * AnalysisResult полностью соответствует
 * Python-модели AnalysisResponse (app/models/analysis.py)
 */
export interface AnalysisResult {
  score: number;
  summary: string;
  recommendations: string[]; // Список рекомендаций
}

export interface ImprovedResume {
  improved_resume: string;
  changes_made: string[];
  career_advice: string;
}
