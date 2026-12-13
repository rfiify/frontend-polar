export const API_ENDPOINTS = {
    auth: {
        register: '/auth/register', login: '/auth/login', logout: '/auth/logout', refresh: '/auth/refresh',
    },
    me: '/me', profile: '/me/profile', gigs: '/me/gigs',
    jobs: '/jobs', applications: '/me/applications', conversations: '/conversations',
    orders: '/orders', notifications: '/notifications', reports: '/reports',
    categories: '/categories', studyPrograms: '/study-programs',
    admin: { companies: '/admin/companies', reports: '/admin/reports', auditLogs: '/admin/audit-logs' },
} as const;
