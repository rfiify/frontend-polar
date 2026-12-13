import { api } from './apiClient';

export type Gig = Record<string, string | number | boolean | null | undefined>;
export type PaginatedGig = { success: boolean; page: number; limit: number; total: number; totalPages: number; data: Gig[] };

export const gigsApi = {
    talents: (query = '') => api.get<{ success: boolean; total: number; data: Gig[] }>(`/gigs/talents${query}`, { auth: false }),
    talentDetail: (id: string | number) => api.get<{ success: boolean; data: Gig }>(`/gigs/talents/${id}`, { auth: false }),
    list: (query = '') => api.get<PaginatedGig>(`/gigs${query}`, { auth: false }),
    detail: (id: string | number) => api.get<{ success: boolean; data: Gig }>(`/gigs/${id}`, { auth: false }),
    create: (body: Record<string, string | number>) => api.post<{ success: boolean; data: Gig }>('/gigs', body, { auth: true }),
    update: (id: string | number, body: Record<string, string | number>) => api.put<{ success: boolean; data: Gig }>(`/gigs/${id}`, body, { auth: true }),
    remove: (id: string | number) => api.delete<{ success: boolean }>(`/gigs/${id}`, { auth: true }),
    packages: (gigId: string | number) => api.get<{ success: boolean; data: Gig[] }>(`/gigs/${gigId}/packages`, { auth: false }),
    createPackage: (gigId: string | number, body: Record<string, string | number>) => api.post<{ success: boolean; data: Gig }>(`/gigs/${gigId}/packages`, body, { auth: true }),
    updatePackage: (gigId: string | number, packageId: string | number, body: Record<string, string | number>) => api.put<{ success: boolean; data: Gig }>(`/gigs/${gigId}/packages/${packageId}`, body, { auth: true }),
    deletePackage: (gigId: string | number, packageId: string | number) => api.delete<{ success: boolean }>(`/gigs/${gigId}/packages/${packageId}`, { auth: true }),
    portfolio: (gigId: string | number) => api.get<{ success: boolean; data: Gig[] }>(`/gigs/${gigId}/portfolio`, { auth: false }),
    uploadPortfolio: (gigId: string | number, form: FormData) => api.post<{ success: boolean; data: Gig }>(`/gigs/${gigId}/portfolio`, form, { auth: true, timeoutMs: 120000 }),
    deletePortfolio: (gigId: string | number, portfolioId: string | number) => api.delete<{ success: boolean }>(`/gigs/${gigId}/portfolio/${portfolioId}`, { auth: true }),
    uploadGeneralFile: (form: FormData) => api.post<{ success: boolean; data: Gig }>('/files', form, { auth: true, timeoutMs: 120000 }),
};