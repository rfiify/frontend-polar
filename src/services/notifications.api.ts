import { api } from './apiClient';

export type Notification = Record<string, string | number | boolean | null | undefined>;

export const notificationsApi = {
    list: (isRead?: boolean) => api.get<{ success: boolean; page: number; limit: number; total: number; totalPages: number; data: Notification[] }>(`/notifications${isRead === undefined ? '' : `?is_read=${isRead}`}`, { auth: true }),
    unreadCount: () => api.get<{ success: boolean; unread_count: number }>('/notifications/unread-count', { auth: true }),
    markRead: (id: string | number) => api.post<{ success: boolean; data: Notification }>(`/notifications/${id}/read`, {}, { auth: true }),
    markAllRead: () => api.post<{ success: boolean; updated_count: number }>('/notifications/read-all', {}, { auth: true }),
};
