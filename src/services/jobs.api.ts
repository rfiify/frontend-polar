import { api } from './apiClient';

export type Job = Record<string, string | number | boolean | null | undefined>;
export type Paginated<T> = { success: boolean; page: number; limit: number; total: number; totalPages: number; data: T[] };

export const jobsApi = {
    list: (query = '') => api.get<Paginated<Job>>(`/student/jobs${query}`, { auth: true }),
    detail: (id: string | number) => api.get<{ success: boolean; data: Job }>(`/student/jobs/${id}`, { auth: true }),
    create: (body: Record<string, string | number | string[]>) => api.post<{ success: boolean; data: Job }>('/company/jobs', body, { auth: true }),
    update: (id: string | number, body: Record<string, string | number | string[]>) => api.put<{ success: boolean; data: Job }>(`/company/jobs/${id}`, body, { auth: true }),
    updateStatus: (id: string | number, status: 'draft' | 'published' | 'closed') => api.patch<{ success: boolean; data: Job }>(`/company/jobs/${id}/status`, { status: status.toUpperCase() }, { auth: true }),
    myJobs: () => api.get<Paginated<Job>>('/company/jobs', { auth: true }),
};
