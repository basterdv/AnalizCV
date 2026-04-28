# backend/app/dependencies/providers.py
from ..core.config import settings
from ..services.llm_service import OpenRouterService
from ..services.parser_service import PDFParserService

def get_llm_service() -> OpenRouterService:
    return OpenRouterService(
        api_key=settings.OPENROUTER_API_KEY,
        base_url=settings.OPENROUTER_BASE_URL,
        model=settings.MODEL_NAME
    )

def get_parser_service() -> PDFParserService:
    return PDFParserService()
