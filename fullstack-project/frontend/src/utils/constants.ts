export const API_BASE_URL = 
  (import.meta.env.VITE_API_URL as string) || 'http://localhost:8000/api/v1';

export const TASK_ENDPOINTS = {
  LIST: '/tasks',
  CREATE: '/tasks',
  DETAIL: (id: number) => `/tasks/${id}`,
  UPDATE: (id: number) => `/tasks/${id}`,
  DELETE: (id: number) => `/tasks/${id}`,
};

export const HEALTH_ENDPOINT = '/health';
