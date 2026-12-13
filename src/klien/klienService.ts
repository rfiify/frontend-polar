import { Activity, ChatThread, KlienProject, Talent } from './types';

export const klienService = {
    getProfile: () => ({ name: '', email: '', phone: '', address: '' }),
    getProjects: (): KlienProject[] => [],
    getProject: (_id: string): KlienProject | undefined => undefined,
    getTalents: (): Talent[] => [],
    getTalent: (_id: string): Talent | undefined => undefined,
    getActivities: (): Activity[] => [],
    getChats: (): ChatThread[] => [],
    addProject: (_project: Omit<KlienProject, 'id' | 'applicants' | 'status'>) => {
        throw new Error('Pembuatan proyek khusus belum tersedia sebagai endpoint backend. Gunakan alur penawaran melalui percakapan.');
    },
};
