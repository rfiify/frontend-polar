import AsyncStorage from '@react-native-async-storage/async-storage';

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
    user: KlienUser;
    demoMode?: boolean;
};

const SESSION_KEY = '@polar:klien_session';

export const DEMO_KLIEN = {
    email: 'klien@demo.com',
    password: 'klien123',
};

export const loginDemoKlien = async (
    email: string,
    password: string,
): Promise<KlienSession> => {
    await new Promise<void>(resolve => setTimeout(() => resolve(), 700));

    if (email.trim().toLowerCase() !== DEMO_KLIEN.email || password !== DEMO_KLIEN.password) {
        throw new Error('Email atau kata sandi demo tidak sesuai.');
    }

    const session: KlienSession = {
        token: 'demo-klien-token',
        demoMode: true,
        user: {
            id: 'demo-klien-1',
            name: 'PT. Solusi Digital Nusantara',
            email: DEMO_KLIEN.email,
            role: 'klien',
        },
    };

    await saveKlienSession(session.token, session.user, true);
    return session;
};

export const saveKlienSession = async (
    token: string,
    user: KlienUser,
    demoMode = false,
): Promise<void> => {
    await AsyncStorage.setItem(SESSION_KEY, JSON.stringify({ token, user, demoMode }));
};

export const getKlienSession = async (): Promise<KlienSession | null> => {
    const stored = await AsyncStorage.getItem(SESSION_KEY);
    if (!stored) return null;

    try {
        return JSON.parse(stored) as KlienSession;
    } catch {
        await AsyncStorage.removeItem(SESSION_KEY);
        return null;
    }
};

export const clearKlienSession = async (): Promise<void> => {
    await AsyncStorage.removeItem(SESSION_KEY);
};
