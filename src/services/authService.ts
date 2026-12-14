import { AuthSession, AuthUser, saveAuthSession } from '../auth/sessionStorage';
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

export const authService = {
    register: (payload: RegisterPayload) =>
        api.post('/api/v1/auth/register', {
            ...payload,
            role: payload.role.toUpperCase(),
            full_name: payload.full_name || payload.name || payload.company_name || 'Pengguna POLAR',
            password_confirmation: payload.password_confirmation || payload.password,
            terms: payload.terms ?? true,
        }, { auth: false }),

    login: async (email: string, password: string): Promise<{ user: AuthUser; session: AuthSession; profile?: any }> => {
        const result = await api.post<any>('/api/v1/auth/login', {
            email,
            password,
            device_name: 'polar-mobile',
        }, { auth: false });
        const data = result?.data;
        const accessToken = data?.token || data?.accessToken;
        const profilePayload = data?.profile || data?.user;
        const userId = profilePayload?.id_user ?? profilePayload?.id;
        const rawRole = String(profilePayload?.role || '').toLowerCase();

        if (!accessToken || !userId || !rawRole) {
            const backendMessage = typeof result?.message === 'string' ? result.message : '';
            if (backendMessage) throw new Error(backendMessage);
            throw new Error('Respons login tidak memuat token atau data pengguna yang diperlukan.');
        }

        const normalizedUser: AuthUser = {
            id: userId,
            email: profilePayload.email || email,
            role: rawRole as PolarRole,
        };
        const session: AuthSession = { accessToken, user: normalizedUser };
        await saveAuthSession(session);
        return { user: normalizedUser, session, profile: profilePayload };
    },

    me: () => api.get<any>('/api/v1/auth/me', { auth: true }),

    verifyOtp: (email: string, otp: string) =>
        api.post('/api/v1/auth/verify-otp', { email, otp }, { auth: false }),

    resendOtp: (email: string) =>
        api.post('/api/v1/auth/resend-otp', { email }, { auth: false }),

    forgotPassword: (email: string) =>
        api.post('/api/v1/auth/forgot-password', { email }, { auth: false }),

    resendResetOtp: (email: string) =>
        api.post('/api/v1/auth/resend-reset-otp', { email }, { auth: false }),

    verifyResetOtp: (email: string, otp: string) =>
        api.post('/api/v1/auth/verify-reset-otp', { email, otp }, { auth: false }),

    resetPassword: (email: string, otp: string, new_password: string) =>
        api.post('/api/v1/auth/reset-password', { email, otp, new_password }, { auth: false }),

    logout: async () => {
        try {
            await api.post('/api/v1/auth/logout', undefined, { auth: true });
        } finally {
            const { clearAuthSession } = await import('../auth/sessionStorage');
            await clearAuthSession();
        }
    },
};
