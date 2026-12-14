import { api } from './apiClient';

export type PolarRole = 'student' | 'client' | 'company' | 'admin';
export type RegisterPayload = {
    email: string;
    password: string;
    password_confirmation?: string;
    role: PolarRole;
    name?: string;
    full_name?: string;
    student_number?: string;
    company_name?: string;
    address?: string;
    phone?: string;
    terms?: boolean;
};
export type AuthEnvelope = { success: boolean; message: string; data: Record<string, unknown> };

export const authApi = {
    register: (payload: RegisterPayload) =>
        api.post<AuthEnvelope>('/api/v1/auth/register', {
            ...payload,
            role: payload.role.toUpperCase(),
            full_name: payload.full_name || payload.name || payload.company_name || 'Pengguna POLAR',
            password_confirmation: payload.password_confirmation || payload.password,
            address: payload.address || (payload.role === 'company' ? 'Belum diisi' : undefined),
            terms: payload.terms ?? true,
        }, { auth: false }),
    login: (email: string, password: string) =>
        api.post<AuthEnvelope>('/api/v1/auth/login', { email, password, device_name: 'polar-mobile' }, { auth: false }),
    me: () => api.get<AuthEnvelope>('/api/v1/auth/me', { auth: true }),
    logout: () => api.post<AuthEnvelope>('/api/v1/auth/logout', {}, { auth: true }),
    verifyOtp: (email: string, otp: string) => api.post<AuthEnvelope>('/api/v1/auth/verify-otp', { email, otp }, { auth: false }),
    resendOtp: (email: string) => api.post<AuthEnvelope>('/api/v1/auth/resend-otp', { email }, { auth: false }),
    forgotPassword: (email: string) => api.post<AuthEnvelope>('/api/v1/auth/forgot-password', { email }, { auth: false }),
    resendResetOtp: (email: string) => api.post<AuthEnvelope>('/api/v1/auth/resend-reset-otp', { email }, { auth: false }),
    verifyResetOtp: (email: string, otp: string) => api.post<AuthEnvelope>('/api/v1/auth/verify-reset-otp', { email, otp }, { auth: false }),
    resetPassword: (email: string, otp: string, new_password: string) => api.post<AuthEnvelope>('/api/v1/auth/reset-password', { email, otp, new_password }, { auth: false }),
};
