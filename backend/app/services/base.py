# app/services/base.py
from abc import ABC, abstractmethod


class IParserService(ABC):
    @abstractmethod
    def parse_pdf(self, content: bytes) -> str:
        pass


class ILLMService(ABC):
    @abstractmethod
    async def analyze_text(self, text: str) -> dict: pass

    @abstractmethod
    async def improve_resume(self, current_text: str, new_skills: str) -> dict: pass
