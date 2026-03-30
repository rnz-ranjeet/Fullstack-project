# Document Processor Full-Stack App - Implementation TODO

Status: ✅ Plan approved by user. Proceeding step-by-step.

## Breakdown of Approved Plan (Logical Steps)

### Phase 1: Project Structure & Setup ✅
- [x] Create TODO.md (this file)
- [x] Create root .env.example, README.md skeleton
- [] Restructure: Move existing frontend files to `frontend/` dir
  - package.json → frontend/package.json
  - tailwind.config.js → frontend/
  - rc/types/* → frontend/src/lib/types.ts, api.ts
- [] Initialize backend/ dir with FastAPI skeleton

### Phase 2: Backend Implementation
- [] PostgreSQL models (SQLAlchemy: Job matching TS interface)
- [] FastAPI app: main.py, dependencies, CORS for frontend
- [] API endpoints: jobs CRUD + upload/retry/finalize/export
- [] Pydantic schemas (in/out)
- [] Celery setup: celery_app.py, worker entrypoint
- [] Redis config for broker/Pub/Sub
- [] Celery task: process_document (multi-stage w/ Pub/Sub progress)
- [] CRUD ops (SQLAlchemy repo pattern)
- [] Test: docker-compose up backend services, curl upload/job

### Phase 3: Frontend Completion (Next.js App Router)
- [] frontend/ setup: next.config.js, tsconfig.json, src/app layout/globals.css
- [] Components: UploadDropzone (react-dropzone), JobTable (Tanstack Table for search/filter/sort), JobDetail/EditForm (react-hook-form/zod), ProgressBar (live SSE)
- [] Pages: / (dashboard), /jobs/[id] (detail/export)
- [] Real-time: SSE hook for progress events
- [] Integrate api.ts (already good)

### Phase 4: Docker & Integration
- [] docker-compose.yml: postgres, redis, celery-worker, fastapi-server, frontend-dev
- [] File upload handling (multer equiv in FastAPI)
- [] Full test: Upload → async process → progress → edit/export
- [] Error handling/retry logic

### Phase 5: Polish & Complete
- [] README.md: Setup, architecture diagram (text), run commands, demo steps
- [] Sample data/files
- [] attempt_completion with demo command (docker-compose up) & repo summary

**Next Step:** After this TODO created successfully, execute Phase 1: Create .env.example & README.md, then restructure files.

