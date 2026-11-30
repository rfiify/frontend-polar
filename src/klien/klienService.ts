import { activities, chats, demoProfile, projects, talents } from './mockData';
import { KlienProject } from './types';

export const klienService = {
    getProfile: () => demoProfile,
    getProjects: () => projects,
    getProject: (id: string) => projects.find(item => item.id === id),
    getTalents: () => talents,
    getTalent: (id: string) => talents.find(item => item.id === id),
    getActivities: () => activities,
    getChats: () => chats,
    addProject: (project: Omit<KlienProject, 'id' | 'applicants' | 'status'>) => {
        const created: KlienProject = { ...project, id: `PRJ-${Date.now().toString().slice(-4)}`, applicants: 0, status: 'Pencarian' };
        projects.unshift(created);
        return created;
    },
};
