"""
NLPVerse — Database Seeder
Creates demo users with known credentials on first startup.
"""
from loguru import logger
from sqlalchemy import select
from app.core.database import AsyncSessionLocal
from app.core.security import hash_password
from app.models.models import User


DEMO_USERS = [
    {
        "email":     "admin@nlpverse.ai",
        "full_name": "NLPVerse Admin",
        "password":  "Admin@123",
        "role":      "admin",
    },
    {
        "email":     "manager@nlpverse.ai",
        "full_name": "NLP Manager",
        "password":  "Manager@123",
        "role":      "manager",
    },
    {
        "email":     "nlp@nlpverse.ai",
        "full_name": "NLP Engineer",
        "password":  "Nlp@12345",
        "role":      "employee",
    },
    {
        "email":     "guest@nlpverse.ai",
        "full_name": "Guest User",
        "password":  "Guest@123",
        "role":      "guest",
    },
]


async def seed_database():
    """Seed demo users if they don't exist."""
    async with AsyncSessionLocal() as session:
        for u in DEMO_USERS:
            result = await session.execute(select(User).where(User.email == u["email"]))
            existing = result.scalar_one_or_none()
            if not existing:
                user = User(
                    email=u["email"],
                    full_name=u["full_name"],
                    hashed_password=hash_password(u["password"]),
                    role=u["role"],
                )
                session.add(user)
                logger.info(f"  → Seeded user: {u['email']} ({u['role']})")
        await session.commit()
    logger.info("✅ Demo users ready")
