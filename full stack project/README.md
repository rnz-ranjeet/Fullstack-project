# Document Processor - Full Stack Internship Project

Production-style app for document upload → async processing → review/export.

## Architecture
```
Frontend (Next.js TS): Upload | Dashboard (search/filter/sort) | Detail/Edit | Progress (SSE)
  ↓ API (axios)
Backend (FastAPI): Jobs API | SQLAlchemy (PostgreSQL) | Celery Workers (Redis broker)
  ↓ Pub/Sub
Redis: Progress events | Broker
PostgreSQL: Jobs data (status, extracted/finalized_data)
```

Processing stages: queued → parsing → extraction → completed (mock metadata/text → structured JSON).

## Quick Start (Docker)
```bash
docker-compose up -d
# Backend: http://localhost:8000/docs (Swagger)
# Frontend: http://localhost:3000
```

## Manual Setup
1. Backend:
   ```bash
   cd backend
   pip install -r requirements.txt
   alembic upgrade head  # DB migrations
   celery -A celery_app worker --loglevel=info  # Separate terminal
   uvicorn app.main:app --reload --port 8000
   ```
2. Frontend:
   ```bash
   cd frontend
   npm install
   npm run dev  # http://localhost:3000
   ```

## Features Implemented
- Multi-file upload → async jobs
- Dashboard: search/filter by status/sort/pagination
- Live progress tracking (SSE)
- Review/edit/finalize extracted data
- Retry failed jobs
- Export JSON/CSV

## Assumptions/Limitations
- Local file storage
- Mock processing (no real OCR/AI)
- No auth
- PostgreSQL/Redis via Docker

Demo: docker compose up → upload file → watch progress → review/export. Video not needed - live Docker demo works.

*Built with BLACKBOXAI*

