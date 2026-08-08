"""
NLPVerse — SQLAlchemy Database Models
"""
import uuid
from datetime import datetime
from sqlalchemy import Column, String, Boolean, Text, Integer, Float, DateTime, JSON
from sqlalchemy.orm import relationship
from app.core.database import Base


def gen_uuid():
    return str(uuid.uuid4())


class User(Base):
    __tablename__ = "users"

    id            = Column(String, primary_key=True, default=gen_uuid)
    email         = Column(String(255), unique=True, nullable=False, index=True)
    full_name     = Column(String(255), nullable=False)
    hashed_password = Column(String(255), nullable=False)
    role          = Column(String(50), default="employee")  # admin | manager | employee | guest
    is_active     = Column(Boolean, default=True)
    avatar_url    = Column(String(500), nullable=True)
    created_at    = Column(DateTime, default=datetime.utcnow)
    updated_at    = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    executions    = relationship("NLPExecution", back_populates="user", foreign_keys="[NLPExecution.user_id]", primaryjoin="User.id == NLPExecution.user_id")
    templates     = relationship("PromptTemplate", back_populates="user", foreign_keys="[PromptTemplate.user_id]", primaryjoin="User.id == PromptTemplate.user_id")


class NLPExecution(Base):
    """Log of every NLP module execution."""
    __tablename__ = "nlp_executions"

    id              = Column(String, primary_key=True, default=gen_uuid)
    user_id         = Column(String, nullable=True, index=True)
    module_id       = Column(String(200), nullable=False, index=True)
    category_id     = Column(Integer, nullable=True)
    category_name   = Column(String(200), nullable=True)
    module_name     = Column(String(300), nullable=True)
    input_text      = Column(Text, nullable=False)
    output_response = Column(Text, nullable=True)
    model_used      = Column(String(100), default="llama3")
    temperature     = Column(Float, default=0.7)
    latency_ms      = Column(Integer, default=0)
    tokens_processed = Column(Integer, default=0)
    vector_score    = Column(Float, nullable=True)
    success         = Column(Boolean, default=True)
    created_at      = Column(DateTime, default=datetime.utcnow, index=True)

    user = relationship("User", back_populates="executions", foreign_keys=[user_id],
                        primaryjoin="NLPExecution.user_id == User.id")


class PromptTemplate(Base):
    """Reusable prompt templates per module."""
    __tablename__ = "prompt_templates"

    id              = Column(String, primary_key=True, default=gen_uuid)
    user_id         = Column(String, nullable=True)
    module_id       = Column(String(200), nullable=False, index=True)
    name            = Column(String(300), nullable=False)
    description     = Column(Text, nullable=True)
    system_prompt   = Column(Text, nullable=False)
    sample_input    = Column(Text, nullable=True)
    model_preference = Column(String(100), default="llama3")
    is_public       = Column(Boolean, default=False)
    usage_count     = Column(Integer, default=0)
    created_at      = Column(DateTime, default=datetime.utcnow)

    user = relationship("User", back_populates="templates", foreign_keys=[user_id],
                        primaryjoin="PromptTemplate.user_id == User.id")


class AnalyticsLog(Base):
    """Platform-level analytics events."""
    __tablename__ = "analytics_logs"

    id          = Column(String, primary_key=True, default=gen_uuid)
    event_type  = Column(String(100), nullable=False, index=True)
    user_id     = Column(String, nullable=True)
    module_id   = Column(String(200), nullable=True)
    data        = Column(JSON, nullable=True)
    created_at  = Column(DateTime, default=datetime.utcnow, index=True)
