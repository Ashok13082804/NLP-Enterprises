"""
NLPVerse — Universal NLP & LLM Platform
FastAPI Application Entry Point
325 NLP Sub-Website Modules | Local Ollama AI | JWT Auth
"""
import os
import sys
from contextlib import asynccontextmanager
from pathlib import Path

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.middleware.gzip import GZipMiddleware
from fastapi.staticfiles import StaticFiles
from loguru import logger

sys.path.insert(0, str(Path(__file__).parent))

from app.core.config import settings
from app.core.database import create_tables
from app.api.routes import auth, nlpverse, dashboard
from app.utils.seed import seed_database


# ─── Lifespan ────────────────────────────────────────────────────────────────
@asynccontextmanager
async def lifespan(app: FastAPI):
    logger.info("🚀 Starting NLPVerse — Universal NLP & LLM Platform...")

    # Create required directories
    for d in ["uploads", "logs", "data", "data/chroma_db", "data/faiss"]:
        Path(d).mkdir(parents=True, exist_ok=True)

    # Initialize database and seed data
    await create_tables()
    logger.info("✅ Database initialized")

    await seed_database()
    logger.info("✅ Demo users seeded")

    # Check Ollama connectivity
    from app.ai.ollama_client import ollama_client
    models = await ollama_client.list_models()
    if models:
        logger.info(f"✅ Ollama connected — {len(models)} model(s) available: {', '.join(models[:3])}")
    else:
        logger.warning("⚠️  Ollama not reachable. AI will use intelligent fallback responses.")
        logger.warning("   Run: ollama serve   (then: ollama pull llama3)")

    logger.info(f"✅ NLPVerse ready at http://localhost:{settings.PORT}")
    logger.info(f"✅ API Docs at http://localhost:{settings.PORT}/docs")
    logger.info(f"✅ 325 NLP sub-website modules active")

    yield

    logger.info("🛑 Shutting down NLPVerse...")


# ─── App Factory ──────────────────────────────────────────────────────────────
def create_app() -> FastAPI:
    app = FastAPI(
        title=settings.APP_NAME,
        version=settings.APP_VERSION,
        description=(
            "NLPVerse — Universal NLP & LLM Platform. "
            "325 sub-website modules spanning Text Classification, Sentiment Analysis, "
            "Summarization, Translation, QA, Chatbots, NER, RAG, LLM Apps, Healthcare, "
            "Legal, Finance, Education, and more — all powered by local Ollama AI."
        ),
        docs_url="/docs",
        redoc_url="/redoc",
        lifespan=lifespan,
    )

    # ── Middleware ─────────────────────────────────────────────────────────────
    app.add_middleware(GZipMiddleware, minimum_size=500)
    app.add_middleware(
        CORSMiddleware,
        allow_origins=[o.strip() for o in settings.ALLOWED_ORIGINS.split(",")],
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

    # ── Static Files ──────────────────────────────────────────────────────────
    Path("uploads").mkdir(exist_ok=True)
    app.mount("/uploads", StaticFiles(directory="uploads"), name="uploads")

    # ── API Routes ────────────────────────────────────────────────────────────
    prefix = "/api/v1"
    app.include_router(auth.router,      prefix=f"{prefix}/auth",      tags=["🔐 Authentication"])
    app.include_router(nlpverse.router,  prefix=f"{prefix}/nlp",       tags=["🧠 NLPVerse — 325 Modules"])
    app.include_router(dashboard.router, prefix=f"{prefix}/dashboard", tags=["📊 Dashboard"])

    # ── Health & Root ─────────────────────────────────────────────────────────
    @app.get("/health", tags=["⚙️ System"])
    async def health():
        from app.ai.ollama_client import ollama_client
        ollama_ok = await ollama_client.is_alive()
        return {
            "status": "healthy",
            "platform": settings.APP_NAME,
            "version": settings.APP_VERSION,
            "ollama": "online" if ollama_ok else "offline (fallback mode)",
            "modules": 325,
        }

    @app.get("/", tags=["⚙️ System"])
    async def root():
        return {
            "platform": "NLPVerse — Universal NLP & LLM Platform",
            "modules": 325,
            "docs": "/docs",
            "health": "/health",
            "api": "/api/v1/nlp/categories",
        }

    return app


app = create_app()


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(
        "main:app",
        host="0.0.0.0",
        port=settings.PORT,
        reload=settings.DEBUG,
        log_level="info",
    )
