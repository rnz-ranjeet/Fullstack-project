import os
from celery import Celery
from backend.app.core.config import settings

celery_app = Celery(
    "document_processor",
    broker=settings.CELERY_BROKER_URL,
    backend=settings.CELERY_RESULT_BACKEND,
    include=["backend.tasks.process"]
)

celery_app.conf.update(
    task_serializer="json",
    accept_content=["json"],
    result_serializer="json",
    timezone="UTC",
    enable_utc=True,
)

@celery_app.task(bind=True)
def process_document(self, job_id: int):
    from backend.app.core.config import settings
    import redis
    import json
    import time
    from backend.app.crud.job import get_job, update_job
    from backend.app.db.session import SessionLocal
    redis_client = redis.Redis.from_url(settings.REDIS_URL)
    
    db = SessionLocal()
    job = get_job(db, job_id)
    if not job:
        redis_client.publish(f"job:{job_id}", json.dumps({"stage": "failed", "message": "Job not found"}))
        return
    
    try:
        update_job(db, job_id, {"status": "processing", "progress": 10})
        redis_client.publish(f"job:{job_id}", json.dumps({"stage": "processing", "message": "Processing started", "progress": 10}))
        
        # Stage 1: Parse
        time.sleep(2)
        update_job(db, job_id, {"status": "parsed", "progress": 30, "raw_content": "mock raw text from " + job.filename})
        redis_client.publish(f"job:{job_id}", json.dumps({"stage": "parsed", "message": "Document parsed", "progress": 30}))
        
        # Stage 2: Extract
        time.sleep(3)
        extracted = {
            "title": job.filename.split('.')[0].title(),
            "category": "document",
            "summary": "Mock summary from parsed content.",
            "keywords": ["mock", "keywords", "extracted"]
        }
        update_job(db, job_id, {"status": "extracted", "progress": 80, "extracted_data": json.dumps(extracted)})
        redis_client.publish(f"job:{job_id}", json.dumps({"stage": "extracted", "message": "Data extracted", "progress": 80}))
        
        # Complete
        time.sleep(1)
        update_job(db, job_id, {"status": "completed", "progress": 100})
        redis_client.publish(f"job:{job_id}", json.dumps({"stage": "completed", "message": "Processing complete", "progress": 100}))
        
    except Exception as e:
        update_job(db, job_id, {"status": "failed", "error_message": str(e)})
        redis_client.publish(f"job:{job_id}", json.dumps({"stage": "failed", "message": str(e)}))
    finally:
        db.close()

