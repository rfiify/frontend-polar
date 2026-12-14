import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { authService, PolarRole } from '../services/authService';
import { setOnAuthExpired } from '../services/apiClient';
import { AuthSession, AuthUser, clearAuthSession, getAuthSession } from './sessionStorage';

export type AuthContextValue = {
    initializing: boolean;
    session: AuthSession | null;
    user: AuthUser | null;
    login: (email: string, password: string, expectedRole?: PolarRole) => Promise<AuthUser>;
    logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [initializing, setInitializing] = useState(true);
    const [session, setSession] = useState<AuthSession | null>(null);

    useEffect(() => {
        let mounted = true;
        setOnAuthExpired(() => {
            if (mounted) setSession(null);
        });
        getAuthSession()
            .then(savedSession => {
                if (mounted) setSession(savedSession);
            })
            .catch(() => {
                if (mounted) setSession(null);
            })
            .finally(() => {
                if (mounted) setInitializing(false);
            });
        return () => {
            mounted = false;
            setOnAuthExpired(null);
        };
    }, []);

    const value = useMemo<AuthContextValue>(() => ({
        initializing,
        session,
        user: session?.user || null,
        login: async (email, password, expectedRole) => {
            const result = await authService.login(email, password);
            if (expectedRole && result.user.role !== expectedRole) {
                await clearAuthSession();
                throw new Error(`Akun ini tidak terdaftar sebagai ${expectedRole}.`);
            }
            setSession(result.session);
            return result.user;
        },
        logout: async () => {
            try {
                await authService.logout();
            } catch {
                // Logout lokal tetap berhasil meskipun endpoint logout tidak dapat dijangkau.
            } finally {
                await clearAuthSession();
                await Promise.all([
                    AsyncStorage.removeItem('accessToken'),
                    AsyncStorage.removeItem('refreshToken'),
                ]);
                setSession(null);
            }
        },
    }), [initializing, session]);

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
    const context = useContext(AuthContext);
    if (!context) throw new Error('useAuth harus digunakan di dalam AuthProvider.');
    return context;
}

export function getDashboardRoute(role: PolarRole): string {
    if (role === 'student') return 'BerandaMahasiswa';
    if (role === 'client') return 'DashboardKlien';
    if (role === 'company') return 'DashboardPerusahaan';
    return 'RoleSelection';
}
