export type ProjectStatus = 'Aktif' | 'Pencarian' | 'Selesai' | 'Ditinjau';

export type KlienProject = {
    id: string;
    title: string;
    category: string;
    description: string;
    budget: string;
    deadline: string;
    status: ProjectStatus;
    applicants: number;
    skills: string[];
};

export type Talent = {
    id: string;
    name: string;
    major: string;
    semester: number;
    skills: string[];
    rating: number;
    completedProjects: number;
    avatar?: any;
    available: boolean;
    university?: string;
    location?: string;
    bio?: string;
    education?: string;
    experience?: string;
    portfolio?: string[];
};

export type Activity = {
    id: string;
    title: string;
    description: string;
    time: string;
    unread?: boolean;
};

export type ChatThread = {
    id: string;
    talentId: string;
    name: string;
    message: string;
    time: string;
    unread: number;
};
