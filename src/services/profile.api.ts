import { api } from './apiClient';

export type UserAccount = { id: number; email: string; role: 'student' | 'client' | 'company' | 'admin'; is_active: boolean; email_verified_at: string | null; created_at: string; updated_at: string };
export type RoleProfile = Record<string, string | number | boolean | null | undefined>;
export type ApiEnvelope<T> = { success: boolean; message?: string; role?: string; data: T };

export const profileApi = {
    getAccount: () => api.get<ApiEnvelope<UserAccount>>('/auth/me', { auth: true }),
    updateAccount: (body: { email?: string; oldPassword?: string; newPassword?: string }) =>
        body.newPassword
            ? api.put<ApiEnvelope<null>>('/profile/password', body, { auth: true })
            : api.patch<ApiEnvelope<null>>('/profile', body, { auth: true }),
    getProfile: async () => {
        const res = await api.get<ApiEnvelope<any>>('/auth/me', { auth: true });
        return { ...res, data: (res.data?.profile || res.data) as RoleProfile | null };
    },
    updateProfile: (body: RoleProfile) => api.patch<ApiEnvelope<RoleProfile>>('/profile', body, { auth: true }),
    uploadCompanyDocument: (form: FormData) => api.post<ApiEnvelope<RoleProfile>>('/profile/avatar', form, { auth: true, timeoutMs: 120000 }),
    getMyGigs: () => api.get<ApiEnvelope<RoleProfile[]>>('/student/portfolios', { auth: true }),
    registerDevice: (token: string, platform: string) => api.post<ApiEnvelope<RoleProfile>>('/me/devices', { token, platform }, { auth: true }),
    getDevices: () => api.get<ApiEnvelope<RoleProfile[]>>('/me/devices', { auth: true }),
    deleteDevices: (token?: string) => api.delete<ApiEnvelope<null>>(token ? `/me/devices?token=${encodeURIComponent(token)}` : '/me/devices', { auth: true }),
};
