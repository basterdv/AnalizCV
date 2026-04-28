from fastapi import APIRouter, UploadFile, File, Form, Depends
from ...dependencies.providers import get_llm_service, get_parser_service
from ...models.analysis import ImproveResponse
from ...services.base import ILLMService, IParserService

router = APIRouter()


@router.post("/improve", response_model=ImproveResponse)
async def improve_resume(
        file: UploadFile = File(None),  # Файл опционален, если создаем с нуля
        new_skills: str = Form(...),  # Новые навыки или описание желаемой роли
        llm: ILLMService = Depends(get_llm_service),
        parser: IParserService = Depends(get_parser_service)
):
    current_text = ""
    if file:
        content = await file.read()
        current_text = parser.parse_pdf(content)

    result = await llm.improve_resume(current_text, new_skills)

    return result
