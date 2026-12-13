import { api } from './apiClient';

export type Order = Record<string, string | number | boolean | null | undefined>;

export const ordersApi = {
    create: (body: { gig_id: number; package_id?: number; offer_id?: number; requirements?: string; deadline?: string }) => api.post<{ success: boolean; data: Order }>('/orders', body, { auth: true }),
    list: (status?: string) => api.get<{ success: boolean; page: number; limit: number; total: number; totalPages: number; data: Order[] }>(`/orders${status ? `?status=${encodeURIComponent(status)}` : ''}`, { auth: true }),
    detail: (id: string | number) => api.get<{ success: boolean; data: Order }>(`/orders/${id}`, { auth: true }),
    confirm: (id: string | number) => api.post<{ success: boolean; data: Order }>(`/orders/${id}/confirm`, {}, { auth: true }),
    decline: (id: string | number, reason?: string) => api.post<{ success: boolean }>(`/orders/${id}/decline`, { reason }, { auth: true }),
    delivery: (id: string | number, form: FormData) => api.post<{ success: boolean; data: Order }>(`/orders/${id}/deliveries`, form, { auth: true, timeoutMs: 180000 }),
    approve: (id: string | number) => api.post<{ success: boolean; data: Order }>(`/orders/${id}/approve`, {}, { auth: true }),
    revision: (id: string | number, note: string) => api.post<{ success: boolean }>(`/orders/${id}/revision`, { note }, { auth: true }),
    cancel: (id: string | number, reason: string) => api.post<{ success: boolean }>(`/orders/${id}/cancel`, { reason }, { auth: true }),
    statusHistory: (id: string | number) => api.get<{ success: boolean; data: Order[] }>(`/orders/${id}/status-history`, { auth: true }),
};
