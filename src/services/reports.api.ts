import { api } from './apiClient';

export type IssueReport = Record<string, string | number | boolean | null | undefined>;

export const reportsApi = {
    create: (title: string, description: string) => api.post<{ success: boolean; data: IssueReport }>('/api/v1/reports', { title, description }, { auth: true }),
    mine: () => api.get<{ success: boolean; total: number; data: IssueReport[] }>('/api/v1/me/reports', { auth: true }),
    detail: (id: string | number) => api.get<{ success: boolean; data: IssueReport }>(`/api/v1/reports/${id}`, { auth: true }),
    cancel: (id: string | number) => api.patch<{ success: boolean; message?: string }>(`/api/v1/reports/${id}/cancel`, {}, { auth: true }),
    adminList: () => api.get<{ success: boolean; data: IssueReport[] }>('/api/v1/admin/reports', { auth: true }),
    adminUpdateStatus: (id: string | number, status: 'PENDING' | 'IN_PROGRESS' | 'RESOLVED' | 'CLOSED', resolution?: string) => api.patch<{ success: boolean; data: IssueReport }>(`/api/v1/admin/reports/${id}/status`, { status, resolution }, { auth: true }),
};
