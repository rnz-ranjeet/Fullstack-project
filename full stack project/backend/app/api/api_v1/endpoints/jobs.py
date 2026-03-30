from fastapi import APIRouter, Depends, HTTPException, Query, UploadFile, File
from sqlalchemy.orm import Session
from typing import List, Optional
from ....crud.job import create_job, get_jobs, get_job, update_job
from ....schemas.job import JobCreate, JobOut, JobListResponse, FinalizeData, JobStatus
from ....db.session import get_db
from ....celery_app import process_document
from fastapi.responses import FileResponse
import os
import json
import csv
from io import StringIO

router = APIRouter()

@router.post("/", response_model=JobOut)
def create_new_job(
    file: UploadFile = File(...),
    db: Session = Depends(get_db)
):
    # Save file
    filepath = f"uploads/{file.filename}"
    with open(filepath, "wb") as f:
        f.write(file.file.read())
    
    job_create = JobCreate(filename=file.filename, file_path=filepath)
    job = create_job(db, job_create)
    
    # Queue celery
    process_document.delay(job.id)
    
    return job

@router.get("/", response_model=JobListResponse)
def read_jobs(
    skip: int = 0,
    limit: int = Query(20, le=100),
    status: Optional[List[JobStatus]] = Query(None),
    search: Optional[str] = None,
    db: Session = Depends(get_db)
):
    jobs = get_jobs(db, skip, limit, status, search)
    total = db.query(Job).count()
    return JobListResponse(jobs=[JobOut.from_orm(j) for j in jobs], total=total)

@router.get("/{job_id}", response_model=JobOut)
def read_job(job_id: int, db: Session = Depends(get_db)):
    job = get_job(db, job_id)
    if not job:
        raise HTTPException(404, "Job not found")
    return JobOut.from_orm(job)

@router.post("/{job_id}/retry")
def retry_job(job_id: int, db: Session = Depends(get_db)):
    job = get_job(db, job_id)
    if not job:
        raise HTTPException(404, "Job not found")
    process_document.delay(job_id)
    return {"message": "Job retried"}

@router.put("/{job_id}/finalize", response_model=JobOut)
def finalize_job(job_id: int, data: FinalizeData, db: Session = Depends(get_db)):
    job = get_job(db, job_id)
    if not job:
        raise HTTPException(404, "Job not found")
    job_update = {"status": "finalized", "finalized_data": json.dumps(data.finalized_data)}
    updated_job = update_job(db, job_id, job_update)
    return JobOut.from_orm(updated_job)

@router.get("/{job_id}/export/{file_format}")
def export_job(job_id: int, file_format: str, db: Session = Depends(get_db)):
    job = get_job(db, job_id)
    if not job or not job.finalized_data:
        raise HTTPException(404, "No finalized data")
    
    data = json.loads(job.finalized_data)
    
    if file_format == "json":
        return Response(content=json.dumps(data, indent=2), media_type="application/json")
    
    if file_format == "csv":
        si = StringIO()
        cw = csv.DictWriter(si, fieldnames=data.keys())
        cw.writeheader()
        cw.writerow(data)
        return Response(content=si.getvalue(), media_type="text/csv")
    
    raise HTTPException(400, "Invalid format")

