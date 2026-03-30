from sqlalchemy import Column, Integer, String, Text, Float, DateTime, Enum
from sqlalchemy.sql import func
from ...db.base import BaseDB
from enum import Enum as PyEnum

class JobStatus(PyEnum):
    PENDING = "pending"
    PROCESSING = "processing"
    PARSED = "parsed"
    EXTRACTED = "extracted"
    COMPLETED = "completed"
    FAILED = "failed"
    FINALIZED = "finalized"

class Job(BaseDB):
    __tablename__ = "jobs"

    filename = Column(String, nullable=False)
    file_path = Column(String)
    status = Column(Enum(JobStatus), default=JobStatus.PENDING, nullable=False)
    progress = Column(Float, default=0.0)
    error_message = Column(Text)
    raw_content = Column(Text)
    extracted_data = Column(Text)  # JSON string
    finalized_data = Column(Text)  # JSON string
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())

