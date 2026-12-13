import { api } from './apiClient';

export type Payment = Record<string, string | number | boolean | null | undefined>;

export const paymentsApi = {
    create: (orderId: string | number) => api.post<{ success: boolean; data: Payment }>(`/orders/${orderId}/payments`, {}, { auth: true }),
    detail: (id: string | number) => api.get<{ success: boolean; data: Payment }>(`/payments/${id}`, { auth: true }),
    transactions: () => api.get<{ success: boolean; data: Payment[] }>('/me/transactions', { auth: true }),
    reconcile: (id: string | number) => api.post<{ success: boolean; data: Payment }>(`/payments/${id}/reconcile`, {}, { auth: true }),
    checkStatus: (id: string | number) => api.get<{ success: boolean; data: Payment }>(`/payments/${id}/check-status`, { auth: true }),
};
