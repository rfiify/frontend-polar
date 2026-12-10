import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from 'react';

const avaBagusPratama = require('../assets/kandidat/avaBagusPratama.png');
const iconVerifikasiMBKM = require('../assets/perusahaan/iconVerifikasiMBKM.png');
const iconStatusLowongan = require('../assets/perusahaan/iconStatusLowongan.png');

export type FilterKey = 'all' | 'pelamar' | 'mbkm';
export type NotificationCategory = 'pelamar' | 'mbkm' | 'lowongan';
export type NotificationSection = 'today' | 'yesterday';

export interface NotificationItem {
  id: string;
  category: NotificationCategory;
  section: NotificationSection;
  unread: boolean;
  tag: string;
  time: string;
  title: string;
  description: string;
  avatar?: any;
  icon?: any;
  targetScreen?: string;
  hasStatisticLink?: boolean;
}

const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-1',
    category: 'pelamar',
    section: 'today',
    unread: true,
    tag: 'Pelamar Baru • D4 TRPL',
    time: '10 menit lalu',
    title: 'Bagus Pratama melamar posisi\nFrontend Web Developer',
    description:
      'IPK 3.82 • Portofolio Terverifikasi\nKemitraan Polinela. Berkas lamaran dan\nportofolio proyek siap ditinjau oleh tim\nHRD.',
    avatar: avaBagusPratama,
    targetScreen: 'DetailPelamar',
  },
  {
    id: 'notif-2',
    category: 'mbkm',
    section: 'today',
    unread: true,
    tag: 'Verifikasi MBKM Polinela',
    time: '2 jam lalu',
    title: 'Dosen Pembimbing (DPL)\nmenyetujui konversi 20 SKS',
    description:
      'Dr. Hendra, S.Kom., M.T. telah\nmemvalidasi silabus magang mahasiswa\nuntuk posisi Frontend Dev angkatan\ngenap.',
    icon: iconVerifikasiMBKM,
  },
  {
    id: 'notif-3',
    category: 'lowongan',
    section: 'yesterday',
    unread: true,
    tag: 'Status Lowongan',
    time: 'Kemarin, 14:30\nWIB',
    title: "Lowongan 'Frontend Web\nDeveloper' telah ditutup di portal\nmahasiswa",
    description:
      '14 mahasiswa vokasi telah melihat rincian\nlowongan kerja Anda dalam 24 jam\npertama.',
    icon: iconStatusLowongan,
    hasStatisticLink: true,
  },
  {
    id: 'notif-4',
    category: 'pelamar',
    section: 'yesterday',
    unread: true,
    tag: 'Pelamar Baru • D3 MI',
    time: 'Kemarin, 09:15\nWIB',
    title: 'Berkas lamaran baru masuk untuk\nposisi UI/UX Designer',
    description:
      'Kandidat telah melengkapi CV dan\ntautan portofolio magang MBKM\nPolinela.',
    icon: iconStatusLowongan,
    targetScreen: 'DetailPelamar',
  },
];

interface NotificationContextValue {
  notifications: NotificationItem[];
  setNotifications: React.Dispatch<React.SetStateAction<NotificationItem[]>>;
  unreadCount: number;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
}

const NotificationContext = createContext<NotificationContextValue | undefined>(
  undefined,
);

export const NotificationProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [notifications, setNotifications] = useState<NotificationItem[]>(
    INITIAL_NOTIFICATIONS,
  );

  const unreadCount = useMemo(
    () => notifications.filter((item) => item.unread).length,
    [notifications],
  );

  const markAsRead = useCallback((id: string) => {
    setNotifications((prev) =>
      prev.map((notif) =>
        notif.id === id ? { ...notif, unread: false } : notif,
      ),
    );
  }, []);

  const markAllAsRead = useCallback(() => {
    setNotifications((prev) => prev.map((item) => ({ ...item, unread: false })));
  }, []);

  const value = useMemo(
    () => ({
      notifications,
      setNotifications,
      unreadCount,
      markAsRead,
      markAllAsRead,
    }),
    [notifications, unreadCount, markAsRead, markAllAsRead],
  );

  return (
    <NotificationContext.Provider value={value}>
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotifications = () => {
  const ctx = useContext(NotificationContext);
  if (!ctx) {
    throw new Error(
      'useNotifications harus dipakai di dalam NotificationProvider',
    );
  }
  return ctx;
};