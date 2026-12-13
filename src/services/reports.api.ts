import { api } from './apiClient';

export type IssueReport = Record<string, string | number | boolean | null | undefined>;

export const reportsApi = {
    create: (title: string, description: string) => api.post<{ success: boolean; data: IssueReport }>('/reports', { title, description }, { auth: true }),
    mine: () => api.get<{ success: boolean; total: number; data: IssueReport[] }>('/me/reports', { auth: true }),
    detail: (id: string | number) => api.get<{ success: boolean; data: IssueReport }>(`/reports/${id}`, { auth: true }),
    adminList: () => api.get<{ success: boolean; data: IssueReport[] }>('/admin/reports', { auth: true }),
    adminUpdateStatus: (id: string | number, status: 'PENDING' | 'IN_PROGRESS' | 'RESOLVED' | 'CLOSED', resolution?: string) => api.patch<{ success: boolean; data: IssueReport }>(`/admin/reports/${id}/status`, { status, resolution }, { auth: true }),
};
