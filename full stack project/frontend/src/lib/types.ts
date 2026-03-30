export interface JobStatus {
  PENDING: 'pending';
  PROCESSING: 'processing';
  PARSED: 'parsed';
  EXTRACTED: 'extracted';
  COMPLETED: 'completed';
  FAILED: 'failed';
  FINALIZED: 'finalized';
}

export type JobStatusType = keyof JobStatus;

export interface Job {
  id: number;
  filename: string;
  file_path: string;
  status: JobStatusType;
  progress: number;
  error_message?: string | null;
  raw_content?: string | null;
  extracted_data?: Record<string, any> | null;
  finalized_data?: Record<string, any> | null;
  created_at: string;
  updated_at: string;
}

export interface ProgressEvent {
  job_id: number;
  stage: string;
  message: string;
  timestamp: string;
}

export interface ExportFormat {
  JSON: 'json';
  CSV: 'csv';
}

export type ExportFormatType = keyof ExportFormat;

