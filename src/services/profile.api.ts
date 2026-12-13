import { api } from './apiClient';

export type UserAccount = { id: number; email: string; role: 'student' | 'client' | 'company' | 'admin'; is_active: boolean; email_verified_at: string | null; created_at: string; updated_at: string };
export type RoleProfile = Record<string, string | number | boolean | null | undefined>;
export type ApiEnvelope<T> = { success: boolean; message?: string; role?: string; data: T };

export const profileApi = {
    getAccount: () => api.get<ApiEnvelope<UserAccount>>('/me', { auth: true }),
    updateAccount: (body: { email?: string; oldPassword?: string; newPassword?: string }) => api.put<ApiEnvelope<null>>('/me', body, { auth: true }),
    getProfile: () => api.get<ApiEnvelope<RoleProfile | null>>('/me/profile', { auth: true }),
    updateProfile: (body: RoleProfile) => api.put<ApiEnvelope<RoleProfile>>('/me/profile', body, { auth: true }),
    uploadCompanyDocument: (form: FormData) => api.post<ApiEnvelope<RoleProfile>>('/companies/me/documents', form, { auth: true, timeoutMs: 120000 }),
    getMyGigs: () => api.get<ApiEnvelope<RoleProfile[]>>('/me/gigs', { auth: true }),
    registerDevice: (token: string, platform: string) => api.post<ApiEnvelope<RoleProfile>>('/me/devices', { token, platform }, { auth: true }),
    getDevices: () => api.get<ApiEnvelope<RoleProfile[]>>('/me/devices', { auth: true }),
    deleteDevices: (token?: string) => api.delete<ApiEnvelope<null>>(token ? `/me/devices?token=${encodeURIComponent(token)}` : '/me/devices', { auth: true }),
};
