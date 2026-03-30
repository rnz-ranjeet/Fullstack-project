from pydantic import BaseModel, Field
from typing import Optional, Dict, Any, List
from enum import Enum
from datetime import datetime

class JobStatus(str, Enum):
    PENDING = "pending"
    PROCESSING = "processing"
    PARSED = "parsed"
    EXTRACTED = "extracted"
    COMPLETED = "completed"
    FAILED = "failed"
    FINALIZED = "finalized"

class JobBase(BaseModel):
    filename: str
    status: JobStatus = JobStatus.PENDING

class JobCreate(JobBase):
    pass

class JobUpdate(BaseModel):
    status: Optional[JobStatus] = None
    progress: Optional[float] = None
    error_message: Optional[str] = None

class JobOut(JobBase):
    id: int
    file_path: Optional[str]
    progress: float
    error_message: Optional[str] = None
    raw_content: Optional[str] = None
    extracted_data: Optional[Dict[str, Any]] = None
    finalized_data: Optional[Dict[str, Any]] = None
    created_at: datetime
    updated_at: Optional[datetime]

    class Config:
        from_attributes = True

class FinalizeData(BaseModel):
    finalized_data: Dict[str, Any]

class JobListResponse(BaseModel):
    jobs: List[JobOut]
    total: int

