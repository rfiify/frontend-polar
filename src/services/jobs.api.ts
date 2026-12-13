import { api } from './apiClient';

export type Job = Record<string, string | number | boolean | null | undefined>;
export type Paginated<T> = { success: boolean; page: number; limit: number; total: number; totalPages: number; data: T[] };

export const jobsApi = {
    list: (query = '') => api.get<Paginated<Job>>(`/jobs${query}`, { auth: false }),
    detail: (id: string | number) => api.get<{ success: boolean; data: Job }>(`/jobs/${id}`, { auth: false }),
    create: (body: Record<string, string | number | string[]>) => api.post<{ success: boolean; data: Job }>('/jobs', body, { auth: true }),
    update: (id: string | number, body: Record<string, string | number | string[]>) => api.put<{ success: boolean; data: Job }>(`/jobs/${id}`, body, { auth: true }),
    updateStatus: (id: string | number, status: 'draft' | 'published' | 'closed') => api.patch<{ success: boolean; data: Job }>(`/jobs/${id}/status`, { status }, { auth: true }),
    remove: (id: string | number) => api.delete<{ success: boolean }>(`/jobs/${id}`, { auth: true }),
    myJobs: () => api.get<Paginated<Job>>('/companies/me/jobs', { auth: true }),
};
