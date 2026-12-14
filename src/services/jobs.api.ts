import { api } from './apiClient';

export type Job = Record<string, any>;
export type Paginated<T> = {
    success: boolean;
    message?: string;
    data: T[];
    meta?: { current_page: number; last_page: number; per_page: number; total: number };
};

export const jobsApi = {
    categories: () => api.get<{ success: boolean; data: Array<{ id_job_category: number; name: string }> }>('/api/v1/company/job-categories', { auth: true }),
    myJobs: (query = '') => api.get<Paginated<Job>>(`/api/v1/company/jobs${query}`, { auth: true }),
    list: (query = '') => api.get<Paginated<Job>>(`/api/v1/student/jobs${query}`, { auth: true }),
    studentDetail: (id: string | number) => api.get<{ success: boolean; data: Job }>(`/api/v1/student/jobs/${id}`, { auth: true }),
    detail: (id: string | number) => api.get<{ success: boolean; data: Job }>(`/api/v1/company/jobs/${id}`, { auth: true }),
    create: (body: Record<string, any>) => api.post<{ success: boolean; data: Job; message?: string }>('/api/v1/company/jobs', body, { auth: true }),
    update: (id: string | number, body: Record<string, any>) => api.put<{ success: boolean; data: Job; message?: string }>(`/api/v1/company/jobs/${id}`, body, { auth: true }),
    updateStatus: (id: string | number, status: string) => api.patch<{ success: boolean; data: Job; message?: string }>(`/api/v1/company/jobs/${id}/status`, { status }, { auth: true }),
    remove: (id: string | number) => api.delete<{ success: boolean; message?: string }>(`/api/v1/company/jobs/${id}`, { auth: true }),
};
