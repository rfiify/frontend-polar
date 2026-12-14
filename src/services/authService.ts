import { AuthSession, AuthUser, saveAuthSession } from '../auth/sessionStorage';
import { api } from './apiClient';

export type PolarRole = 'student' | 'client' | 'company' | 'admin';

export type RegisterPayload = {
    email: string;
    password: string;
    role: PolarRole;
    name?: string;
    student_number?: string;
    company_name?: string;
};

export const authService = {
    register: (payload: RegisterPayload) =>
        api.post('/auth/register', payload, { auth: false }),

    verifyOtp: (email: string, otp: string) =>
        api.post('/auth/verify-otp', { email, otp }, { auth: false }),

    resendOtp: (email: string) =>
        api.post('/auth/resend-otp', { email }, { auth: false }),

    login: async (email: string, password: string): Promise<{ user: AuthUser; session: AuthSession }> => {
        const result = await api.post<any>('/auth/login', { email, password }, { auth: false });
        const data = result?.data;
        const accessToken = data?.accessToken || data?.token;
        const refreshToken = data?.refreshToken || accessToken;
        const rawUser = data?.user || data?.profile;
        const userId = rawUser?.id ?? rawUser?.id_user;
        const rawRole = String(rawUser?.role || '').toLowerCase();

        if (!accessToken || !userId || !rawRole) {
            throw new Error('Respons login tidak memuat token atau data pengguna yang diperlukan.');
        }

        const normalizedUser: AuthUser = {
            id: Number(userId),
            email: rawUser.email,
            role: rawRole as PolarRole,
        };
        const session: AuthSession = { accessToken, refreshToken, user: normalizedUser };
        await saveAuthSession(session);
        return { user: normalizedUser, session };
    },

    logout: async () => {
        try {
            await api.post('/auth/logout', undefined, { auth: true });
        } finally {
            const { clearAuthSession } = await import('../auth/sessionStorage');
            await clearAuthSession();
        }
    },

    forgotPassword: (email: string) =>
        api.post('/auth/forgot-password', { email }, { auth: false }),

    resendResetOtp: (email: string) =>
        api.post('/auth/resend-reset-otp', { email }, { auth: false }),

    verifyResetOtp: (email: string, otp: string) =>
        api.post('/auth/verify-reset-otp', { email, otp }, { auth: false }),

    resetPassword: (email: string, otp: string, new_password: string) =>
        api.post('/auth/reset-password', { email, otp, new_password }, { auth: false }),
};
