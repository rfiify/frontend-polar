import { api } from './apiClient';

export type Offer = Record<string, string | number | boolean | null | undefined>;

export const offersApi = {
    create: (conversationId: string | number, body: Record<string, string | number>) => api.post<{ success: boolean; data: Offer }>(`/conversations/${conversationId}/offers`, body, { auth: true }),
    accept: (offerId: string | number) => api.post<{ success: boolean; data: Offer }>(`/offers/${offerId}/accept`, {}, { auth: true }),
};
