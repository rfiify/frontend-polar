import { Activity, ChatThread, KlienProject, Talent } from './types';

export const demoProfile = {
    name: 'PT. Solusi Digital Nusantara',
    email: 'klien@demo.com',
    phone: '0812-3456-7890',
    location: 'Bandar Lampung, Lampung',
    type: 'Klien UMKM',
};

export const projects: KlienProject[] = [
    { id: 'PRJ-001', title: 'Pengembangan Landing Page UMKM', category: 'Web Development', description: 'Membangun landing page responsif untuk memperkenalkan produk UMKM, menampilkan katalog, dan menerima form pemesanan.', budget: 'Rp 3.500.000', deadline: '15 Desember 2026', status: 'Aktif', applicants: 4, skills: ['React', 'TypeScript', 'UI/UX'] },
    { id: 'PRJ-002', title: 'Desain Konten Media Sosial', category: 'Design', description: 'Rancang 12 konten visual bulanan dengan identitas visual yang konsisten untuk Instagram dan TikTok.', budget: 'Rp 1.800.000', deadline: '20 Desember 2026', status: 'Pencarian', applicants: 7, skills: ['Figma', 'Canva', 'Social Media'] },
    { id: 'PRJ-003', title: 'Aplikasi Inventori Sederhana', category: 'Mobile Development', description: 'Aplikasi Android untuk pencatatan barang masuk, stok minimum, dan ringkasan laporan penjualan.', budget: 'Rp 5.000.000', deadline: '10 Januari 2027', status: 'Ditinjau', applicants: 2, skills: ['React Native', 'REST API', 'SQLite'] },
    { id: 'PRJ-004', title: 'Analisis Data Penjualan', category: 'Data & AI', description: 'Bersihkan dan analisis data penjualan empat bulan untuk menghasilkan laporan tren dan rekomendasi.', budget: 'Rp 2.400.000', deadline: 'Selesai 20 November 2026', status: 'Selesai', applicants: 5, skills: ['Python', 'Excel', 'Analisis Data'] },
];

export const talents: Talent[] = [
    { id: 'TL-001', name: 'Bagus Pratama', major: 'Teknik Informatika', semester: 7, skills: ['React Native', 'UI/UX', 'Firebase'], rating: 4.9, completedProjects: 12, available: true, university: 'Politeknik Negeri Lampung', location: 'Bandar Lampung', education: 'D4 Rekayasa Perangkat Lunak', experience: 'Pengembangan aplikasi mobile dan website UMKM', bio: 'Mahasiswa Teknik Informatika yang berpengalaman membangun aplikasi mobile, antarmuka pengguna, dan integrasi REST API.', portfolio: ['Aplikasi E-Commerce UMKM', 'Dashboard Inventori Mobile', 'Sistem Absensi Berbasis QR'] },
    { id: 'TL-002', name: 'Nanda Putri Lestari', major: 'Sistem Informasi', semester: 6, skills: ['Figma', 'Branding', 'Content Design'], rating: 4.8, completedProjects: 9, available: true, university: 'Politeknik Negeri Lampung', location: 'Lampung Selatan', education: 'D4 Manajemen Informatika', experience: 'Desain konten media sosial dan identitas visual', bio: 'Mahasiswa Sistem Informasi dengan ketertarikan pada branding, content design, dan pengalaman pengguna.', portfolio: ['Identitas Visual UMKM', 'Konten Kampanye Digital', 'Prototipe Aplikasi Layanan'] },
    { id: 'TL-003', name: 'Dimas Arya Saputra', major: 'Teknik Informatika', semester: 7, skills: ['Python', 'Data Analisis', 'Machine Learning'], rating: 4.7, completedProjects: 8, available: false, university: 'Politeknik Negeri Lampung', location: 'Bandar Lampung', education: 'D4 Rekayasa Perangkat Lunak', experience: 'Analisis data dan pengembangan model machine learning', bio: 'Mahasiswa Teknik Informatika yang berpengalaman mengolah data, membuat dashboard, dan membangun model prediktif.', portfolio: ['Dashboard Analisis Penjualan', 'Model Prediksi Permintaan', 'Visualisasi Data Produksi'] },
    { id: 'TL-004', name: 'Siti Rahmawati', major: 'Sistem Informasi', semester: 5, skills: ['React', 'WordPress', 'SEO'], rating: 4.6, completedProjects: 6, available: true, university: 'Politeknik Negeri Lampung', location: 'Pringsewu', education: 'D4 Manajemen Informatika', experience: 'Pengembangan website dan optimasi pencarian', bio: 'Mahasiswa Sistem Informasi yang menguasai pengembangan website responsif, WordPress, dan optimasi SEO.', portfolio: ['Website Company Profile', 'Landing Page Produk', 'Portal Informasi Kampus'] },
];

export const activities: Activity[] = [
    { id: 'ACT-1', title: 'Lamaran baru diterima', description: 'Bagus Pratama melamar proyek Landing Page UMKM.', time: '12 menit lalu', unread: true },
    { id: 'ACT-2', title: 'Pesan baru', description: 'Nanda mengirim pembaruan desain konten.', time: '1 jam lalu', unread: true },
    { id: 'ACT-3', title: 'Proyek selesai', description: 'Analisis Data Penjualan telah ditandai selesai.', time: 'Kemarin' },
];

export const chats: ChatThread[] = [
    { id: 'CH-1', talentId: 'TL-001', name: 'Bagus Pratama', message: 'Saya sudah mengirimkan progres halaman awal.', time: '09:42', unread: 2 },
    { id: 'CH-2', talentId: 'TL-002', name: 'Nanda Putri Lestari', message: 'Draft desain pertama sudah tersedia.', time: 'Kemarin', unread: 0 },
];
