import { ApiError } from '../services/apiClient';

export function getApiErrorMessage(error: unknown, fallback = 'Permintaan gagal diproses.'):
    string {
    if (error instanceof ApiError) return error.message;
    if (error instanceof Error && error.message.trim()) return error.message;
    return fallback;
}
