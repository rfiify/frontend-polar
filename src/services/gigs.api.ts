import { api } from './apiClient';

export type Talent = Record<string, any>;

export const gigsApi = {
    talents: (query = '') => api.get<{ success: boolean; data: Talent[] }>(`/api/v1/company/talents${query}`, { auth: true }),
    talentDetail: (id: string | number) => api.get<{ success: boolean; data: Talent }>(`/api/v1/company/talents/${id}`, { auth: true }),
    toggleSaveTalent: (id: string | number) => api.post<{ success: boolean; data: { is_saved: boolean }; message?: string }>(`/api/v1/company/talents/${id}/toggle-save`, {}, { auth: true }),
    sendTalentOffer: (id: string | number, body: Record<string, any>) => api.post<{ success: boolean; data: { id_offer: number; offer_code: string }; message?: string }>(`/api/v1/company/talents/${id}/offer`, body, { auth: true }),
    list: (query = '') => api.get<{ success: boolean; data: Talent[] }>(`/api/v1/marketplace/services${query}`, { auth: true }),
    detail: (id: string | number) => api.get<{ success: boolean; data: Talent }>(`/api/v1/marketplace/services/${id}`, { auth: true }),
    create: (body: Record<string, any>) => api.post<{ success: boolean; data: Talent }>('/api/v1/student/services', body, { auth: true }),
    update: (id: string | number, body: Record<string, any>) => api.put<{ success: boolean; data: Talent }>(`/api/v1/student/services/${id}`, body, { auth: true }),
    remove: (id: string | number) => api.delete<{ success: boolean }>(`/api/v1/student/services/${id}`, { auth: true }),
    packages: (gigId: string | number) => api.get<{ success: boolean; data: Talent[] }>(`/api/v1/marketplace/services/${gigId}/packages`, { auth: true }),
    createPackage: (gigId: string | number, body: Record<string, any>) => api.post<{ success: boolean; data: Talent }>(`/api/v1/student/services/${gigId}/packages`, body, { auth: true }),
    updatePackage: (gigId: string | number, packageId: string | number, body: Record<string, any>) => api.put<{ success: boolean; data: Talent }>(`/api/v1/student/services/${gigId}/packages/${packageId}`, body, { auth: true }),
    deletePackage: (gigId: string | number, packageId: string | number) => api.delete<{ success: boolean }>(`/api/v1/student/services/${gigId}/packages/${packageId}`, { auth: true }),
    portfolio: (gigId: string | number) => api.get<{ success: boolean; data: Talent[] }>(`/api/v1/marketplace/services/${gigId}/portfolio`, { auth: true }),
    uploadPortfolio: (gigId: string | number, form: FormData) => api.post<{ success: boolean; data: Talent }>(`/api/v1/student/services/${gigId}/portfolio`, form, { auth: true, timeoutMs: 120000 }),
    deletePortfolio: (gigId: string | number, portfolioId: string | number) => api.delete<{ success: boolean }>(`/api/v1/student/services/${gigId}/portfolio/${portfolioId}`, { auth: true }),
    uploadGeneralFile: (form: FormData) => api.post<{ success: boolean; data: Talent }>('/api/v1/files', form, { auth: true, timeoutMs: 120000 }),
};
