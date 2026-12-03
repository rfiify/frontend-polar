import { api } from './apiClient';

export type Application = Record<string, string | number | boolean | null | undefined>;

export const applicationsApi = {
    apply: (jobId: string | number, body: { cover_letter?: string }, cv?: FormData) =>
        cv ? api.post<{ success: boolean; data: Application }>(`/jobs/${jobId}/applications`, cv, { auth: true, timeoutMs: 120000 })
            : api.post<{ success: boolean; data: Application }>(`/jobs/${jobId}/applications`, body, { auth: true }),
    myApplications: () => api.get<{ success: boolean; total: number; data: Application[] }>('/me/applications', { auth: true }),
    detail: (id: string | number) => api.get<{ success: boolean; data: Application }>(`/applications/${id}`, { auth: true }),
    updateStatus: (id: string | number, status: 'REVIEWING' | 'ACCEPTED' | 'REJECTED', note?: string) =>
        api.patch<{ success: boolean; data: Application }>(`/applications/${id}/status`, { status, note }, { auth: true }),
    jobApplications: (jobId: string | number) => api.get<{ success: boolean; total: number; data: Application[] }>(`/jobs/${jobId}/applications`, { auth: true }),
};
