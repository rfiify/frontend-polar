import { clearAuthSession, getAuthSession, saveAuthSession } from '../auth/sessionStorage';

export type KlienUser = {
    id?: string | number;
    name?: string;
    nama?: string;
    fullName?: string;
    email?: string;
    role?: string;
};

export type KlienSession = {
    token: string;
    refreshToken?: string;
    user: KlienUser;
};

export const saveKlienSession = async (
    token: string,
    user: KlienUser,
): Promise<void> => {
    const existing = await getAuthSession();
    await saveAuthSession({
        accessToken: token,
        refreshToken: existing?.refreshToken || token,
        user: {
            id: user.id || 0,
            email: user.email || '',
            role: (user.role as any) || 'client',
        },
    });
};

export const getKlienSession = async (): Promise<KlienSession | null> => {
    const session = await getAuthSession();
    if (!session) return null;
    return {
        token: session.accessToken,
        refreshToken: session.refreshToken,
        user: {
            id: session.user.id,
            email: session.user.email,
            role: session.user.role,
            name: session.user.email,
        },
    };
};

export const clearKlienSession = async (): Promise<void> => {
    await clearAuthSession();
};
