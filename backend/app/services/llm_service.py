import json
import logging
from openai import AsyncOpenAI
from .base import ILLMService
from ..core.prompts import RESUME_ANALYSIS_PROMPT, RESUME_IMPROVE_PROMPT
import os
from datetime import datetime

logger = logging.getLogger(__name__)


class OpenRouterService(ILLMService):
    def __init__(self, api_key: str, base_url: str, model: str):
        self.client = AsyncOpenAI(api_key=api_key, base_url=base_url)
        self.model = model

    def _save_to_file(self, data: dict, prefix: str):
        """Сохраняет результат в папку /debug_logs"""
        try:
            log_dir = "debug_logs"
            if not os.path.exists(log_dir):
                os.makedirs(log_dir)

            timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
            filename = f"{log_dir}/{prefix}_{timestamp}.json"

            with open(filename, "w", encoding="utf-8") as f:
                json.dump(data, f, ensure_ascii=False, indent=4)
            logger.info(f"Результат сохранен в файл: {filename}")
        except Exception as e:
            logger.error(f"Не удалось сохранить лог: {e}")

    def _get_content_from_response(self, response) -> str:
        """Вспомогательный метод для безопасного извлечения текста из ответа LLM."""
        if isinstance(response, str):
            raise ValueError(f"API вернул строку вместо объекта: {response}")

        # Обращаемся к первому элементу списка choices через индекс [0]
        if hasattr(response, 'choices') and len(response.choices) > 0:
            return response.choices[0].message.content

        # Если пришел словарь (на случай специфичных прокси)
        if isinstance(response, dict) and 'choices' in response:
            return response['choices'][0]['message']['content']

        raise ValueError("Некорректная структура ответа от LLM")

    def _clean_json(self, text: str) -> str:
        """Очистка ответа от Markdown-разметки ```json ... ```"""
        text = text.strip()
        if "```" in text:
            # Разбиваем по кавычкам и ищем блок, похожий на JSON (содержит { или ключевые поля)
            parts = text.split("```")
            for part in parts:
                clean_part = part.replace("json", "").strip()
                if clean_part.startswith("{") and ("score" in clean_part or "improved_resume" in clean_part):
                    return clean_part
        return text

    async def analyze_text(self, text: str) -> dict:
        try:
            response = await self.client.chat.completions.create(
                model=self.model,
                messages=[{"role": "user", "content": RESUME_ANALYSIS_PROMPT.format(text=text)}]
            )
            raw_content = self._get_content_from_response(response)
            result = json.loads(self._clean_json(raw_content))

            # Сохраняем для теста
            self._save_to_file(result, "analyze")

            return result


        except Exception as e:
            logger.error(f"Ошибка в analyze_text: {str(e)}")
            return {"score": 0, "summary": f"Ошибка: {str(e)}", "recommendations": []}

    async def improve_resume(self, current_text: str, new_skills: str) -> dict:
        try:
            response = await self.client.chat.completions.create(
                model=self.model,
                messages=[{"role": "user", "content": RESUME_IMPROVE_PROMPT.format(
                    current_text=current_text,
                    new_skills=new_skills
                )}]
            )
            raw_content = self._get_content_from_response(response)
            result = json.loads(self._clean_json(raw_content))

            # Сохраняем для теста
            self._save_to_file(result, "improve")

            return result
        except Exception as e:
            logger.error(f"Ошибка в improve_resume: {str(e)}")
            return {"error": str(e)}
