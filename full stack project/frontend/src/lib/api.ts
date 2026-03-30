import axios from 'axios';
import type { Job, JobStatusType } from './types';

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000',
  headers: {
    'Content-Type': 'application/json',
  },
});

export const jobsApi = {
  createJob: async (file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    const response = await api.post('/jobs/', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
  },

  getJobs: (params?: {
    skip?: number;
    limit?: number;
    status?: JobStatusType[] | string;
    search?: string;
  }) => {
    return api.get('/jobs/', { params });
  },

  getJob: (id: number) => {
    return api.get(`/jobs/${id}`);
  },

  retryJob: (id: number) => {
    return api.post(`/jobs/${id}/retry`);
  },

  finalizeJob: (id: number, data: { finalized_data: Record<string, any> }) => {
    return api.put(`/jobs/${id}/finalize`, data);
  },

  exportJob: (id: number, format: 'json' | 'csv') => {
    return api.get(`/jobs/${id}/export/${format}`, {
      responseType: 'blob',
    });
  },
};

export default api;

