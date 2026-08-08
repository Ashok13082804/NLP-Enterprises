"""
NLPVerse — Dashboard API Routes
"""
from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, func
from app.core.database import get_db
from app.models.models import User, NLPExecution
from app.ai.ollama_client import ollama_client

router = APIRouter()


@router.get("/stats")
async def get_dashboard_stats(db: AsyncSession = Depends(get_db)):
    """Platform-level dashboard statistics."""
    # Total users
    users_result = await db.execute(select(func.count(User.id)))
    total_users = users_result.scalar() or 0

    # Total executions
    exec_result = await db.execute(select(func.count(NLPExecution.id)))
    total_executions = exec_result.scalar() or 0

    # Ollama status
    ollama_ok = await ollama_client.is_alive()
    available_models = await ollama_client.list_models() if ollama_ok else []

    return {
        "total_modules": 325,
        "total_categories": 31,
        "total_users": total_users,
        "total_executions": total_executions,
        "ollama_status": "online" if ollama_ok else "offline",
        "available_models": available_models or ["llama3", "mistral", "gemma", "phi3"],
        "platform": "NLPVerse Universal NLP & LLM Platform",
        "version": "1.0.0",
    }
