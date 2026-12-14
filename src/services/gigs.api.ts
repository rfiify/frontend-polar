import { api } from './apiClient';

export type Talent = Record<string, any>;

export const gigsApi = {
    talents: (query = '') => api.get<{ success: boolean; data: Talent[] }>(`/api/v1/company/talents${query}`, { auth: true }),
    talentDetail: (id: string | number) => api.get<{ success: boolean; data: Talent }>(`/api/v1/company/talents/${id}`, { auth: true }),
    toggleSaveTalent: (id: string | number) => api.post<{ success: boolean; data: { is_saved: boolean }; message?: string }>(`/api/v1/company/talents/${id}/toggle-save`, {}, { auth: true }),
    sendTalentOffer: (id: string | number, body: Record<string, any>) => api.post<{ success: boolean; data: { id_offer: number; offer_code: string }; message?: string }>(`/api/v1/company/talents/${id}/offer`, body, { auth: true }),
    list: (query = '') => api.get<{ success: boolean; data: Talent[] }>(`/api/v1/marketplace/services${query}`, { auth: true }),
    detail: (id: string | number) => api.get<{ success: boolean; data: Talent }>(`/api/v1/marketplace/services/${id}`, { auth: true }),
};
