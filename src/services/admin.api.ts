import { api } from './apiClient';

export type AdminRecord = Record<string, string | number | boolean | null | undefined>;

export const adminApi = {
    companies: (status?: 'PENDING' | 'APPROVED' | 'REJECTED') => api.get<{ success: boolean; total: number; data: AdminRecord[] }>(`/admin/companies${status ? `?status=${status}` : ''}`, { auth: true }),
    companyDetail: (id: string | number) => api.get<{ success: boolean; data: AdminRecord }>(`/admin/companies/${id}`, { auth: true }),
    approveCompany: (id: string | number) => api.post<{ success: boolean }>(`/admin/companies/${id}/approve`, {}, { auth: true }),
    rejectCompany: (id: string | number, reason: string) => api.post<{ success: boolean }>(`/admin/companies/${id}/reject`, { reason }, { auth: true }),
    reconcilePending: () => api.post<{ success: boolean }>('/admin/payments/reconcile-pending', {}, { auth: true }),
    auditLogs: () => api.get<{ success: boolean; data: AdminRecord[] }>('/admin/audit-logs', { auth: true }),
};
