import { api } from './apiClient';

export type UserAccount = {
    id_user?: number;
    id?: number;
    full_name?: string;
    email: string;
    phone?: string | null;
    role: string;
    account_status?: string;
    profile?: Record<string, any> | null;
};
export type RoleProfile = Record<string, any>;
export type ApiEnvelope<T> = { success: boolean; message?: string; role?: string; data: T };

export const profileApi = {
    getAccount: () => api.get<ApiEnvelope<UserAccount>>('/api/v1/auth/me', { auth: true }),
    updateAccount: (body: { full_name?: string; phone?: string; current_password?: string; password?: string; password_confirmation?: string }) => {
        if (body.current_password && body.password) {
            return api.put<ApiEnvelope<null>>('/api/v1/profile/password', {
                current_password: body.current_password,
                password: body.password,
                password_confirmation: body.password_confirmation || body.password,
            }, { auth: true });
        }
        return api.patch<ApiEnvelope<UserAccount>>('/api/v1/profile', body, { auth: true });
    },
    getProfile: () => api.get<ApiEnvelope<RoleProfile | null>>('/api/v1/company/profile', { auth: true }),
    updateProfile: (body: RoleProfile) => api.patch<ApiEnvelope<RoleProfile>>('/api/v1/company/profile', body, { auth: true }),
    uploadAvatar: (form: FormData) => api.post<ApiEnvelope<{ url: string }>>('/api/v1/profile/avatar', form, { auth: true, timeoutMs: 120000 }),
    uploadCompanyDocument: (form: FormData) => api.post<ApiEnvelope<RoleProfile>>('/api/v1/company/documents', form, { auth: true, timeoutMs: 120000 }),
    getDashboard: () => api.get<ApiEnvelope<{ profile: RoleProfile; statistics: Record<string, any> }>>('/api/v1/company/dashboard', { auth: true }),
    getStudentDashboard: () => api.get<ApiEnvelope<{ profile: RoleProfile; statistics: Record<string, any> }>>('/api/v1/student/dashboard', { auth: true }),
    getStudentProfile: () => api.get<ApiEnvelope<RoleProfile>>('/api/v1/student/profile', { auth: true }),
    updateStudentProfile: (body: RoleProfile) => api.patch<ApiEnvelope<RoleProfile>>('/api/v1/student/profile', body, { auth: true }),
    getStudentPortfolios: () => api.get<ApiEnvelope<RoleProfile[]>>('/api/v1/student/portfolios', { auth: true }),
    createStudentPortfolio: (body: RoleProfile) => api.post<ApiEnvelope<RoleProfile>>('/api/v1/student/portfolios', body, { auth: true }),
    getStudentOffers: () => api.get<ApiEnvelope<RoleProfile[]>>('/api/v1/student/offers', { auth: true }),
    respondStudentOffer: (offerId: string | number, status: 'ACCEPTED' | 'DECLINED') =>
        api.post<ApiEnvelope<{ status: string }>>(`/api/v1/student/offers/${offerId}/respond`, { status }, { auth: true }),
    uploadStudentCv: (form: FormData) => api.post<ApiEnvelope<{ path: string }>>('/api/v1/student/cv', form, { auth: true, timeoutMs: 120000 }),
    getMyGigs: () => api.get<ApiEnvelope<RoleProfile[]>>('/api/v1/student/services', { auth: true }),
    registerDevice: (token: string, platform: string) => api.post<ApiEnvelope<RoleProfile>>('/api/v1/me/devices', { token, platform }, { auth: true }),
    getDevices: () => api.get<ApiEnvelope<RoleProfile[]>>('/api/v1/me/devices', { auth: true }),
    deleteDevices: (token?: string) => api.delete<ApiEnvelope<null>>(token ? `/api/v1/me/devices?token=${encodeURIComponent(token)}` : '/api/v1/me/devices', { auth: true }),
};
