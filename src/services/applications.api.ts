import { api } from './apiClient';

export type Application = Record<string, any>;

export const applicationsApi = {
    apply: (jobId: string | number, body: { cover_letter?: string }, cv?: FormData) =>
        cv ? api.post<{ success: boolean; data: Application }>(`/api/v1/student/jobs/${jobId}/apply`, cv, { auth: true, timeoutMs: 120000 })
            : api.post<{ success: boolean; data: Application }>(`/api/v1/student/jobs/${jobId}/apply`, body, { auth: true }),
    myApplications: () =>
        api.get<{ success: boolean; total?: number; data: Application[] }>('/api/v1/student/applications', { auth: true }),
    studentDetail: (id: string | number) =>
        api.get<{ success: boolean; data: Application }>(`/api/v1/student/applications/${id}`, { auth: true }),
    jobApplications: (jobId: string | number) =>
        api.get<{ success: boolean; data: Application[] }>(`/api/v1/company/jobs/${jobId}/applications`, { auth: true }),
    detail: (id: string | number) =>
        api.get<{ success: boolean; data: Application }>(`/api/v1/company/applications/${id}`, { auth: true }),
    updateStatus: (id: string | number, status: 'REVIEWING' | 'ACCEPTED' | 'REJECTED', note?: string) =>
        api.patch<{ success: boolean; data: Application }>(`/api/v1/company/applications/${id}/status`, { status, note }, { auth: true }),
};
