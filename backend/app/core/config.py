# app/core/config.py
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    # Pydantic сам подтянет эти значения из .env (регистр не важен)
    OPENROUTER_API_KEY: str
    OPENROUTER_BASE_URL: str = "https://openrouter.ai/api/v1"
    MODEL_NAME: str = "openai/gpt-oss-120b:free"

    # Настройка для поиска .env файла
    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8")


# Создаем синглтон настроек
settings = Settings()
