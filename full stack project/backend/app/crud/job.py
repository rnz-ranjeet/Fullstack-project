from sqlalchemy.orm import Session
from sqlalchemy import or_, and_
from typing import List, Optional
from ..db.models.job import Job
from ..schemas.job import JobCreate, JobUpdate, JobStatus
from ..db.session import get_db

def get_jobs(db: Session, skip: int = 0, limit: int = 100, status: Optional[List[JobStatus]] = None, search: Optional[str] = None) -> List[Job]:
    query = db.query(Job)
    if status:
        query = query.filter(Job.status.in_(status))
    if search:
        query = query.filter(or_(Job.filename.ilike(f"%{search}%")))
    return query.offset(skip).limit(limit).all()

def get_job(db: Session, job_id: int) -> Optional[Job]:
    return db.query(Job).filter(Job.id == job_id).first()

def create_job(db: Session, job: JobCreate) -> Job:
    db_job = Job(**job.dict())
    db.add(db_job)
    db.commit()
    db.refresh(db_job)
    return db_job

def update_job(db: Session, job_id: int, job_update: JobUpdate) -> Optional[Job]:
    db_job = db.query(Job).filter(Job.id == job_id).first()
    if db_job:
        update_data = job_update.dict(exclude_unset=True)
        for field, value in update_data.items():
            setattr(db_job, field, value)
        db.commit()
        db.refresh(db_job)
    return db_job

def delete_job(db: Session, job_id: int) -> bool:
    db_job = db.query(Job).filter(Job.id == job_id).first()
    if db_job:
        db.delete(db_job)
        db.commit()
        return True
    return False

