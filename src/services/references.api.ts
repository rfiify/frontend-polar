import { api } from './apiClient';

export type Reference = Record<string, string | number | boolean | null | undefined>;

export const referencesApi = {
    categories: () => api.get<{ success: boolean; data: Reference[] }>('/categories', { auth: false }),
    studyPrograms: () => api.get<{ success: boolean; data: Reference[] }>('/study-programs', { auth: false }),
    uploadFile: (form: FormData) => api.post<{ success: boolean; data: Reference }>('/files', form, { auth: true, timeoutMs: 120000 }),
};
