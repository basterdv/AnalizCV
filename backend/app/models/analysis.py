# app/models/analysis.py
from pydantic import BaseModel

class AnalysisResponse(BaseModel):
    score: int
    summary: str
    recommendations: list[str]

class ImproveResponse(BaseModel):
    improved_resume: str
    changes_made: list[str]
    career_advice: str
