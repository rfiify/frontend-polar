import {
    clearAuthSession,
    getAuthSession,
    updateAccessToken,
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
let onAuthExpired: (() => void) | null = null;

export function setOnAuthExpired(callback: (() => void) | null) {
    onAuthExpired = callback;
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
                    body: JSON.stringify({ refreshToken: session.refreshToken }),
                });
                const result = await parseResponse(response);
                if (!response.ok) throw new Error(result?.message || 'Refresh token ditolak.');

                const accessToken =
                    (result as any)?.data?.accessToken ||
                    (result as any)?.accessToken;
                if (!accessToken) throw new Error('Respons refresh tidak memuat access token.');

                await updateAccessToken(accessToken);
                return accessToken;
            } catch {
                await clearAuthSession();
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
        const session = options.auth ? await getAuthSession() : null;
        let response = await performRequest(session?.accessToken);

        if (
            response.status === 401 &&
            options.auth !== false &&
            options.retryOnUnauthorized !== false
        ) {
            const newAccessToken = session?.refreshToken ? await refreshAccessToken() : null;
            if (newAccessToken) {
                response = await performRequest(newAccessToken);
            } else {
                await clearAuthSession();
                onAuthExpired?.();
            }
        }

        const result = await parseResponse(response);
        if (!response.ok) {
            let message =
                typeof result === 'object' && result !== null && 'message' in result
                    ? String((result as { message: unknown }).message)
                    : statusMessage(response.status);
            if (typeof result === 'object' && result !== null && 'errors' in result && result.errors && typeof result.errors === 'object') {
                const firstErrList = Object.values(result.errors as Record<string, unknown>)[0];
                if (Array.isArray(firstErrList) && firstErrList[0]) {
                    message = String(firstErrList[0]);
                }
            }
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
