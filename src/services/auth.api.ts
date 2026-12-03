import { api } from './apiClient';

export type PolarRole = 'student' | 'client' | 'company' | 'admin';
export type RegisterPayload = { email: string; password: string; role: PolarRole; name?: string; student_number?: string; company_name?: string };
export type AuthEnvelope = { success: boolean; message: string; data: Record<string, unknown> };

export const authApi = {
    register: (payload: RegisterPayload) => api.post<AuthEnvelope>('/auth/register', payload, { auth: false }),
    verifyOtp: (email: string, otp: string) => api.post<AuthEnvelope>('/auth/verify-otp', { email, otp }, { auth: false }),
    resendOtp: (email: string) => api.post<AuthEnvelope>('/auth/resend-otp', { email }, { auth: false }),
    login: (email: string, password: string) => api.post<AuthEnvelope>('/auth/login', { email, password }, { auth: false }),
    refresh: (refreshToken: string) => api.post<AuthEnvelope>('/auth/refresh', { refreshToken }, { auth: false }),
    logout: () => api.post<AuthEnvelope>('/auth/logout', {}, { auth: true }),
    forgotPassword: (email: string) => api.post<AuthEnvelope>('/auth/forgot-password', { email }, { auth: false }),
    resendResetOtp: (email: string) => api.post<AuthEnvelope>('/auth/resend-reset-otp', { email }, { auth: false }),
    verifyResetOtp: (email: string, otp: string) => api.post<AuthEnvelope>('/auth/verify-reset-otp', { email, otp }, { auth: false }),
    resetPassword: (email: string, otp: string, new_password: string) => api.post<AuthEnvelope>('/auth/reset-password', { email, otp, new_password }, { auth: false }),
};
