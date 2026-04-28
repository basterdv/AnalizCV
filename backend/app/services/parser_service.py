# app/services/parser_service.py
from io import BytesIO
from pypdf import PdfReader
from .base import IParserService

class PDFParserService(IParserService):
    def parse_pdf(self, content: bytes) -> str:
        reader = PdfReader(BytesIO(content))
        text = ""
        for page in reader.pages:
            text += page.extract_text() + "\n"
        return text.strip()
