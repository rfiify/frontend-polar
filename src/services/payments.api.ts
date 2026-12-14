import { api } from './apiClient';

export type Payment = Record<string, string | number | boolean | null | undefined>;

export const paymentsApi = {
    create: (orderId: string | number) => api.post<{ success: boolean; data: Payment }>(`/api/v1/client/marketplace/orders/${orderId}/checkout`, {}, { auth: true }),
    detail: (id: string | number) => api.get<{ success: boolean; data: Payment }>(`/api/v1/marketplace/orders/${id}/payment-status`, { auth: true }),
    transactions: () => api.get<{ success: boolean; data: Payment[] }>('/api/v1/marketplace/transactions', { auth: true }),
    reconcile: (id: string | number) => api.get<{ success: boolean; data: Payment }>(`/api/v1/marketplace/orders/${id}/payment-status`, { auth: true }),
    checkStatus: (id: string | number) => api.get<{ success: boolean; data: Payment }>(`/api/v1/marketplace/orders/${id}/payment-status`, { auth: true }),
};
