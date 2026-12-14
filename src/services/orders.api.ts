import { api } from './apiClient';

export type Order = Record<string, string | number | boolean | null | undefined>;

export const ordersApi = {
    create: (body: { gig_id?: number; service_id?: number; package_id?: number; offer_id?: number; requirements?: string; brief?: string; deadline?: string }) =>
        api.post<{ success: boolean; data: Order }>('/api/v1/client/marketplace/orders', {
            service_id: body.service_id ?? body.gig_id,
            brief: body.brief ?? body.requirements ?? 'Pesanan layanan mahasiswa POLAR',
            deadline: body.deadline,
        }, { auth: true }),
    list: (status?: string) => api.get<{ success: boolean; page: number; limit: number; total: number; totalPages: number; data: Order[] }>(`/api/v1/marketplace/orders${status ? `?status=${encodeURIComponent(status)}` : ''}`, { auth: true }),
    detail: (id: string | number) => api.get<{ success: boolean; data: Order }>(`/api/v1/marketplace/orders/${id}`, { auth: true }),
    confirm: (id: string | number) => api.post<{ success: boolean; data: Order }>(`/api/v1/marketplace/orders/${id}/approve`, {}, { auth: true }),
    decline: (id: string | number, reason?: string) => api.post<{ success: boolean }>(`/api/v1/marketplace/orders/${id}/cancel`, { reason }, { auth: true }),
    delivery: (id: string | number, form: FormData) => api.post<{ success: boolean; data: Order }>(`/api/v1/marketplace/orders/${id}/deliveries`, form, { auth: true, timeoutMs: 180000 }),
    approve: (id: string | number) => api.post<{ success: boolean; data: Order }>(`/api/v1/marketplace/orders/${id}/approve`, {}, { auth: true }),
    revision: (id: string | number, note: string) => api.post<{ success: boolean }>(`/api/v1/marketplace/orders/${id}/revision`, { note }, { auth: true }),
    cancel: (id: string | number, reason: string) => api.post<{ success: boolean }>(`/api/v1/marketplace/orders/${id}/cancel`, { reason }, { auth: true }),
    statusHistory: (id: string | number) => api.get<{ success: boolean; data: Order[] }>(`/api/v1/marketplace/orders/${id}`, { auth: true }),
};
