import {
    clearAuthSession,
    getAuthSession,
    saveAuthSession,
} from '../auth/sessionStorage';
import { API_BASE_URL } from '../config/env';

export type ApiErrorPayload = {
    status: number;
    message: string;
    data?: unknown;
};

export class ApiError extends Error {
    status: number;
    data?: unknown;

    constructor(payload: ApiErrorPayload) {
        super(payload.message);
        this.name = 'ApiError';
        this.status = payload.status;
        this.data = payload.data;
    }
}

export type ApiOptions = {
    method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
    body?: unknown;
    headers?: Record<string, string>;
    auth?: boolean;
    retryOnUnauthorized?: boolean;
    timeoutMs?: number;
};

let refreshPromise: Promise<string | null> | null = null;
let authExpiredListener: (() => void) | null = null;

export function setAuthExpiredListener(listener: (() => void) | null) {
    authExpiredListener = listener;
}

async function notifyAuthExpired() {
    await clearAuthSession();
    authExpiredListener?.();
}

async function refreshAccessToken(): Promise<string | null> {
    if (!refreshPromise) {
        refreshPromise = (async () => {
            const session = await getAuthSession();
            if (!session?.refreshToken) return null;

            try {
                const response = await fetch(`${API_BASE_URL}/auth/refresh`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        refreshToken: session.refreshToken,
                        refresh_token: session.refreshToken,
                    }),
                });
                const result = await parseResponse(response);
                if (!response.ok) throw new Error(result?.message || 'Refresh token ditolak.');

                const accessToken =
                    (result as any)?.data?.accessToken ||
                    (result as any)?.data?.access_token ||
                    (result as any)?.accessToken ||
                    (result as any)?.access_token;
                if (!accessToken) throw new Error('Respons refresh tidak memuat access token.');

                const nextRefreshToken =
                    (result as any)?.data?.refreshToken ||
                    (result as any)?.data?.refresh_token ||
                    (result as any)?.refreshToken ||
                    (result as any)?.refresh_token ||
                    session.refreshToken;

                await saveAuthSession({
                    ...session,
                    accessToken,
                    refreshToken: nextRefreshToken,
                });
                return accessToken;
            } catch {
                await notifyAuthExpired();
                return null;
            } finally {
                refreshPromise = null;
            }
        })();
    }
    return refreshPromise;
}

async function parseResponse(response: Response): Promise<any> {
    const text = await response.text();
    if (!text) return null;

    try {
        return JSON.parse(text);
    } catch {
        return { success: false, message: text };
    }
}

function statusMessage(status: number): string {
    if (status === 401) return 'Sesi telah kedaluwarsa atau autentikasi diperlukan.';
    if (status === 403) return 'Anda tidak memiliki akses untuk tindakan ini.';
    if (status === 404) return 'Data atau endpoint tidak ditemukan.';
    if (status === 422) return 'Data yang dikirim tidak valid.';
    if (status >= 500) return 'Terjadi gangguan pada server.';
    return 'Permintaan gagal diproses.';
}

export async function apiRequest<T = unknown>(
    path: string,
    options: ApiOptions = {},
): Promise<T> {
    const controller = new AbortController();
    const timeoutMs = options.timeoutMs ?? 15000;
    const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

    const performRequest = async (accessToken?: string): Promise<Response> => {
        const headers: Record<string, string> = {
            Accept: 'application/json',
            ...options.headers,
        };

        if (accessToken) headers.Authorization = `Bearer ${accessToken}`;

        let body: unknown;
        if (options.body instanceof FormData) {
            body = options.body;
        } else if (options.body !== undefined) {
            headers['Content-Type'] = headers['Content-Type'] || 'application/json';
            body = JSON.stringify(options.body);
        }

        return fetch(`${API_BASE_URL}${path}`, {
            method: options.method || 'GET',
            headers,
            body: body as never,
            signal: controller.signal,
        });
    };

    try {
        const session = options.auth !== false ? await getAuthSession() : null;
        let response = await performRequest(session?.accessToken);

        if (
            response.status === 401 &&
            options.auth !== false &&
            options.retryOnUnauthorized !== false
        ) {
            const newAccessToken = await refreshAccessToken();
            if (newAccessToken) response = await performRequest(newAccessToken);
            else await notifyAuthExpired();
        }

        const result = await parseResponse(response);
        if (!response.ok) {
            const message =
                typeof result === 'object' && result !== null && 'message' in result
                    ? String((result as { message: unknown }).message)
                    : statusMessage(response.status);
            throw new ApiError({ status: response.status, message, data: result });
        }

        return result as T;
    } catch (error) {
        if (error instanceof ApiError) throw error;
        if (controller.signal.aborted) {
            throw new ApiError({ status: 408, message: 'Permintaan telah melewati batas waktu.' });
        }
        throw new ApiError({
            status: 0,
            message: 'Tidak dapat terhubung ke backend. Periksa koneksi atau konfigurasi API.',
            data: error,
        });
    } finally {
        clearTimeout(timeoutId);
    }
}

export const api = {
    get: <T = any>(path: string, options: Omit<ApiOptions, 'method' | 'body'> = {}) =>
        apiRequest<T>(path, { ...options, method: 'GET' }),
    post: <T = any>(path: string, body?: unknown, options: Omit<ApiOptions, 'method' | 'body'> = {}) =>
        apiRequest<T>(path, { ...options, method: 'POST', body }),
    put: <T = any>(path: string, body?: unknown, options: Omit<ApiOptions, 'method' | 'body'> = {}) =>
        apiRequest<T>(path, { ...options, method: 'PUT', body }),
    patch: <T = any>(path: string, body?: unknown, options: Omit<ApiOptions, 'method' | 'body'> = {}) =>
        apiRequest<T>(path, { ...options, method: 'PATCH', body }),
    delete: <T = any>(path: string, options: Omit<ApiOptions, 'method' | 'body'> = {}) =>
        apiRequest<T>(path, { ...options, method: 'DELETE' }),
};
