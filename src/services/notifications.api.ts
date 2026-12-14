import { api } from './apiClient';

export type Notification = Record<string, any>;

export const notificationsApi = {
    list: () => api.get<{ success: boolean; data: Notification[] }>('/api/v1/notifications', { auth: true }),
    unreadCount: () => api.get<{ success: boolean; data: { unread_count: number } }>('/api/v1/notifications/unread-count', { auth: true }),
    markRead: (id: string | number) => api.post<{ success: boolean }>(`/api/v1/notifications/${id}/read`, {}, { auth: true }),
    markAllRead: () => api.post<{ success: boolean }>('/api/v1/notifications/read-all', {}, { auth: true }),
};
