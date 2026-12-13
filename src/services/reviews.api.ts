import { api } from './apiClient';

export type Review = Record<string, string | number | boolean | null | undefined>;

export const reviewsApi = {
    create: (orderId: string | number, rating: number, comment?: string) => api.post<{ success: boolean; data: Review }>(`/orders/${orderId}/review`, { rating, comment }, { auth: true }),
    gigReviews: (gigId: string | number) => api.get<{ success: boolean; data: Review[] }>(`/gigs/${gigId}/reviews`, { auth: false }),
    studentReviews: (studentId: string | number) => api.get<{ success: boolean; data: Review[] }>(`/students/${studentId}/reviews`, { auth: false }),
};
