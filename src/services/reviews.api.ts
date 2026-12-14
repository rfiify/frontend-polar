import { api } from './apiClient';

export type Review = Record<string, string | number | boolean | null | undefined>;

export const reviewsApi = {
    create: (orderId: string | number, rating: number, comment?: string) => api.post<{ success: boolean; data: Review }>(`/api/v1/marketplace/orders/${orderId}/review`, { rating, comment }, { auth: true }),
    gigReviews: (gigId: string | number) => api.get<{ success: boolean; data: Review[] }>(`/api/v1/marketplace/services/${gigId}`, { auth: true }),
    studentReviews: (studentId: string | number) => api.get<{ success: boolean; data: Review[] }>(`/api/v1/client/talents?search=${encodeURIComponent(String(studentId))}`, { auth: true }),
};
