# app/api/v1/analyze.py
from typing import Optional
import logging
from fastapi import APIRouter, UploadFile, Depends, HTTPException, File, Form  # Добавили Form и File

from backend.app.dependencies.providers import get_llm_service, get_parser_service
from backend.app.models.analysis import AnalysisResponse
from backend.app.services.base import ILLMService, IParserService

logger = logging.getLogger(__name__)
router = APIRouter()


@router.post("/analyze", response_model=AnalysisResponse)
async def analyze_resume(
        file: Optional[UploadFile] = File(None),  # Сделали необязательным
        raw_text: Optional[str] = Form(None),  # Добавили прием текста из формы
        llm: ILLMService = Depends(get_llm_service),
        parser: IParserService = Depends(get_parser_service)
):

    # Логика выбора источника текста
    if file:
        logger.info(f"File: {file}")
        if not file.filename.endswith('.pdf'):
            logger.warning(f"File {file.filename} is not a PDF")
            raise HTTPException(status_code=400, detail="Only PDF allowed")
        content = await file.read()
        text = parser.parse_pdf(content)
    elif raw_text:
        logger.info(f"Raw text: {raw_text}")
        text = raw_text
    else:
        logger.warning("No file provided")
        raise HTTPException(status_code=400, detail="Provide file or text")

    result = await llm.analyze_text(text)
    return result
