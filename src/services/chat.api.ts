import { api } from './apiClient';

export type Conversation = Record<string, any>;
export type ChatMessage = Record<string, any>;

export const chatApi = {
    conversations: () => api.get<{ success: boolean; data: Conversation[] }>('/api/v1/chat/conversations', { auth: true }),
    createConversation: (payload: number | string | { recipient_id?: number | string; student_id?: number | string; context_type?: string; context_id?: number; context_label?: string }) => {
        const body = typeof payload === 'object' ? payload : { recipient_id: Number(payload) };
        return api.post<{ success: boolean; data: { id_conversation: number; is_new: boolean; partner?: any } }>('/api/v1/chat/conversations', body, { auth: true });
    },
    messages: (conversationId: string | number) => api.get<{ success: boolean; data: ChatMessage[] }>(`/api/v1/chat/conversations/${conversationId}/messages`, { auth: true }),
    send: (conversationId: string | number, body: { message?: string } | FormData) =>
        api.post<{ success: boolean; data: ChatMessage }>(`/api/v1/chat/conversations/${conversationId}/messages`, body, { auth: true, timeoutMs: 120000 }),
    markRead: (conversationId: string | number) => api.post<{ success: boolean }>(`/api/v1/chat/conversations/${conversationId}/read`, {}, { auth: true }),
    unreadCount: () => api.get<{ success: boolean; data: { unread_count: number } }>('/api/v1/chat/unread-count', { auth: true }),
};
