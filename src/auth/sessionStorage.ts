import Keychain from 'react-native-keychain';

export type AuthUser = {
    id: string | number;
    email: string;
    role: 'student' | 'client' | 'company' | 'admin';
};

export type AuthSession = {
    accessToken: string;
    refreshToken: string;
    user: AuthUser;
};

const SESSION_SERVICE = 'polar.auth.session';

export const saveAuthSession = async (session: AuthSession): Promise<void> => {
    await Keychain.setGenericPassword(
        'polar-session',
        JSON.stringify(session),
        { service: SESSION_SERVICE },
    );
};

export const getAuthSession = async (): Promise<AuthSession | null> => {
    const credentials = await Keychain.getGenericPassword({ service: SESSION_SERVICE });
    if (!credentials) return null;

    try {
        const session = JSON.parse(credentials.password) as AuthSession;
        if (
            !session.accessToken ||
            !session.refreshToken ||
            !session.user ||
            session.accessToken === 'demo-access-token' ||
            session.refreshToken === 'demo-refresh-token'
        ) {
            await clearAuthSession();
            return null;
        }
        return session;
    } catch {
        await clearAuthSession();
        return null;
    }
};

export const updateAccessToken = async (accessToken: string): Promise<void> => {
    const session = await getAuthSession();
    if (session) await saveAuthSession({ ...session, accessToken });
};

export const clearAuthSession = async (): Promise<void> => {
    await Keychain.resetGenericPassword({ service: SESSION_SERVICE });
};
