import { api } from './apiClient';

export type Conversation = Record<string, string | number | boolean | null | undefined>;
export type ChatMessage = Record<string, string | number | boolean | null | undefined>;

export const chatApi = {
    conversations: () => api.get<{ success: boolean; total: number; data: Conversation[] }>('/api/v1/chat/conversations', { auth: true }),
    createConversation: (recipientId: string | number) => api.post<{ success: boolean; conversation_id: number; is_new: boolean }>('/api/v1/chat/conversations', { recipient_id: recipientId }, { auth: true }),
    messages: (conversationId: string | number) => api.get<{ success: boolean; total: number; data: ChatMessage[] }>(`/api/v1/chat/conversations/${conversationId}/messages`, { auth: true }),
    send: (conversationId: string | number, body: { message?: string } | FormData) => api.post<{ success: boolean; data: ChatMessage }>(`/api/v1/chat/conversations/${conversationId}/messages`, body, { auth: true, timeoutMs: 120000 }),
    markRead: (conversationId: string | number) => api.post<{ success: boolean }>(`/api/v1/chat/conversations/${conversationId}/read`, {}, { auth: true }),
};
