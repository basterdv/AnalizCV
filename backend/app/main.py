# app/main.py
from fastapi import FastAPI
from .api.v1.analyze import router as analyze_router
from .api.v1.generate import router as generate_router
app = FastAPI(title="Resume AI Analyzer")

app.include_router(generate_router, prefix="/api/v1")
app.include_router(analyze_router, prefix="/api/v1")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
