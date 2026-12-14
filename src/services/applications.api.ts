import { api } from './apiClient';

export type Application = Record<string, any>;

export const applicationsApi = {
    jobApplications: (jobId: string | number) =>
        api.get<{ success: boolean; data: Application[] }>(`/api/v1/company/jobs/${jobId}/applications`, { auth: true }),
    detail: (id: string | number) =>
        api.get<{ success: boolean; data: Application }>(`/api/v1/company/applications/${id}`, { auth: true }),
    updateStatus: (id: string | number, status: 'REVIEWING' | 'ACCEPTED' | 'REJECTED', note?: string) =>
        api.patch<{ success: boolean; data: Application }>(`/api/v1/company/applications/${id}/status`, { status, note }, { auth: true }),
};
