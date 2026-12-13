# POLAR - Backend RESTful API

Backend RESTful API untuk platform **POLAR (Platform Kolaborasi Mahasiswa, Klien, dan Perusahaan)**. Platform ini memfasilitasi publikasi lowongan proyek dari perusahaan/klien, pencarian jasa/gig lepas mahasiswa, transaksi berbasis escrow dengan integrasi payment gateway Midtrans, komunikasi real-time, sistem ulasan/rating, pelaporan kendala, serta audit aktivitas.

Dibangun menggunakan **Node.js**, **Express.js 5**, dan database **PostgreSQL (Supabase)**.

---

## 🚀 Fitur & Modul Utama

1. **Autentikasi & Otorisasi Berbasis Peran (UC-01 & UC-12)**: Registrasi multi-peran (`student`, `client`, `company`, `admin`), wajib verifikasi OTP asli melalui email sebelum login (tanpa `otp_preview` di respons API), serta login JWT (Access Token & Refresh Token).
2. **Manajemen Lowongan & Lamaran (UC-02, UC-03, UC-04, UC-13)**: Publikasi lowongan kerja freelance/magang oleh perusahaan, filter pencarian terindeks, pengiriman lamaran berbasis berkas CV (PDF/DOCX), dan seleksi kandidat (`REVIEWING`, `ACCEPTED`, `REJECTED`).
3. **Verifikasi Perusahaan (UC-05)**: Unggah dokumen legalitas perusahaan dan proses verifikasi admin (`approve` / `reject` dengan catatan wajib).
4. **Jasa / Gig Mahasiswa & Portofolio (UC-06, UC-13)**: Pembuatan jasa mahasiswa, manajemen paket berjenjang (*tiers*), galeri portofolio karya, dan filter pencarian program studi/kategori.
5. **Chat Real-Time dengan SSE (UC-07)**: Percakapan interaktif antar pengguna dengan dukungan pengiriman lampiran berkas serta *real-time stream* berbasis Server-Sent Events (SSE).
6. **Penawaran Khusus / Custom Offer (UC-08)**: Pembuatan proposal penawaran khusus di dalam ruang percakapan (*direct offer*).
7. **Pesanan & Manajemen Progres (UC-08, UC-09)**: Alur status pesanan terstruktur (`PENDING`, `IN_PROGRESS`, `DELIVERED`, `REVISION`, `COMPLETED`, `CANCELLED`), pengiriman hasil pengerjaan (*deliveries*), permintaan revisi, dan pencatatan riwayat status (`status_histories`).
8. **Integrasi Pembayaran Midtrans & Escrow (UC-10)**:
   - **Snap API**: Pembuatan transaksi dan perolehan token Snap Midtrans.
   - **Webhook Callback**: Notifikasi status pembayaran otomatis dengan verifikasi keamanan *SHA-512 Signature Key*.
   - **Status API Rekonsiliasi (Alur E1)**: Pengecekan dan sinkronisasi status pembayaran langsung ke Midtrans saat webhook tertunda atau status lokal masih `PENDING`.
9. **Rating & Ulasan (UC-11)**: Pemberian rating (1-5) dan ulasan testimoni setelah pesanan selesai (`COMPLETED`), serta kalkulasi rata-rata rating mahasiswa & gig.
10. **Notifikasi Pengguna (UC-14)**: Notifikasi aktivitas terpusat (pesanan, lamaran, pembayaran, laporan kendala) dengan fitur penandaan dibaca (`read` / `read-all`).
11. **Pelaporan Kendala / Issue Report (UC-15)**: Pelaporan masalah sistem oleh pengguna dan tindak lanjut status oleh Admin (`PENDING`, `IN_PROGRESS`, `RESOLVED`).
12. **Referensi & Pengunggahan Berkas Umum**: Pengambilan master kategori & program studi, serta upload berkas umum hingga 50 MB.
13. **Audit Log Sistem (SKPL-NF-009)**: Pencatatan dan audit log aktivitas sistem khusus Admin.
14. **Layanan Email & Retry Mechanism (UC-01, UC-05)**: Pengiriman otomatis kode OTP pendaftaran & verifikasi hasil perusahaan (`APPROVED` / `REJECTED`) menggunakan **Nodemailer + Gmail SMTP**. Dilengkapi mekanisme retry otomatis 3x dengan *exponential backoff* dan pencatatan alur kesalahan ke `audit_logs` jika pengiriman gagal sesuai kebutuhan teknis SKPL.
15. **Penyimpanan Berkas Terstruktur**: Penanganan unggah berkas dengan direktori terisolasi, batas ukuran (*file size limits*), serta validasi tipe berkas (CV mahasiswa, portofolio karya, dokumen legalitas perusahaan, lampiran chat interaktif, berkas hasil pengerjaan proyek, dan berkas umum).
16. **Push Notification FCM (Firebase Cloud Messaging - Opsional)**: Notifikasi push langsung ke aplikasi mobile mahasiswa melalui pendaftaran token perangkat (`POST /me/devices`), query token aktif, pembersihan token saat logout, dan *mock/dev fallback* otomatis bila kredensial belum diisi.
17. **Peta Lokasi Profil Gratis & Direct Google Maps Redirect**: Penyimpanan titik lokasi profil (`address`, `latitude`, `longitude`) untuk semua peran (`student`, `client`, `company`) menggunakan **OpenStreetMap & Nominatim API (100% gratis tanpa API Key)** untuk tampilan peta/pencarian alamat, serta menghasilkan tautan & endpoint **Redirect 302 langsung ke Google Maps** saat peta ditekan.

---

## 🛠️ Tech Stack & Dependencies

- **Runtime**: Node.js (v20+ / v22+)
- **Framework**: Express.js `v5.3.0`
- **Database**: PostgreSQL (Supabase Connection Pooler IPv4)
- **Database Driver**: `pg` (node-postgres) `v8.23.1`
- **Autentikasi & Keamanan**:
  - `jsonwebtoken`: Access Token (15m) & Refresh Token (7d)
  - `bcryptjs`: Password hashing dengan salt
- **File Upload Handler**: `multer` `v2.5.0` (CV, portofolio, dokumen legalitas perusahaan, lampiran chat, berkas pengerjaan, berkas umum)
- **Payment Gateway**: Midtrans Snap API & Status API (`https://app.sandbox.midtrans.com` / `https://app.midtrans.com`)
- **Email Service**: `nodemailer` via Gmail SMTP (SSL Port 465) dengan retry otomatis & error logger
- **Push Notification Service**: Firebase Cloud Messaging (FCM) via `services/fcm.service.js` dengan fallback dev mode
- **Map & Geocoding Service**: OpenStreetMap Tiles, Nominatim API (Gratis tanpa API Key), & Google Maps Universal Redirect URLs (`services/map.service.js`)
- **Cloud File Storage & Serverless Deployment**: Supabase Storage (`services/storage.service.js`) & Konfigurasi Vercel (`api/index.js`, `vercel.json`)

---

## 📁 Struktur Direktori

```text
backend-polar/
├── api/
│   └── index.js              # Entry point Vercel Serverless Functions
├── middleware/
│   ├── auth.js               # Middleware JWT verification & role authorization
│   └── upload.js             # Konfigurasi multer (memoryStorage di Vercel/Supabase & diskStorage di lokal)
├── routes/
│   ├── admin.routes.js       # Verifikasi perusahaan & audit log
│   ├── application.routes.js # Lamaran pekerjaan mahasiswa
│   ├── auth.routes.js        # Register, verify OTP, login, logout, refresh token
│   ├── chat.routes.js        # Percakapan, pesan, lampiran & SSE stream
│   ├── gig.routes.js         # Jasa mahasiswa, paket, & portofolio
│   ├── job.routes.js         # Lowongan pekerjaan
│   ├── notification.routes.js# Notifikasi pengguna
│   ├── offer.routes.js       # Penawaran khusus (direct offer)
│   ├── order.routes.js       # Siklus hidup pesanan, delivery & revisi
│   ├── payment.routes.js     # Midtrans Snap, Webhook, & Rekonsiliasi Status API
│   ├── profile.routes.js     # Informasi akun, profil mahasiswa/klien/perusahaan, & registrasi token device
│   ├── reference.routes.js   # Master kategori, program studi & unggah berkas
│   ├── report.routes.js      # Pelaporan kendala & penanganan admin
│   └── review.routes.js      # Rating & ulasan pesanan
├── services/
│   ├── email.service.js      # Layanan email OTP & verifikasi dengan retry
│   ├── fcm.service.js        # Layanan push notification FCM (Android/iOS)
│   ├── map.service.js        # Layanan peta OSM Nominatim gratis & generator URL Google Maps
│   └── storage.service.js    # Integrasi Supabase Storage permanen & Signed Upload URL (dengan fallback lokal)
├── uploads/                  # Folder aset statis lokal (/uploads)
│   ├── chat/
│   ├── company_documents/
│   ├── cv/
│   ├── deliveries/
│   ├── general/
│   └── portfolio/
├── db.js                     # Inisialisasi pool koneksi PostgreSQL
├── server.js                 # Aplikasi Express & katalog endpoint (exportable untuk Vercel)
├── vercel.json               # Konfigurasi routing Vercel Serverless
├── .vercelignore             # Daftar file pengecualian build Vercel
├── polar_schema_full.sql     # Skema DDL & DML lengkap database PostgreSQL
├── .env.example              # Template variabel lingkungan
└── package.json
```

---

## ⚙️ Panduan Instalasi & Menjalankan

### 1. Prasyarat
- Node.js versi 20.x atau lebih baru
- NPM atau PNPM
- Akun / Database PostgreSQL (Supabase)
- Akun Merchant Midtrans (untuk mode Sandbox/Production)

### 2. Kloning Repository
```bash
git clone https://github.com/excelalfarisi/backend-polar.git
cd backend-polar
```

### 3. Instalasi Dependensi
```bash
npm install
```

### 4. Konfigurasi Variabel Lingkungan (`.env`)
Salin file `.env.example` menjadi `.env`, lalu sesuaikan kredensial Anda:
```bash
cp .env.example .env
```

Isi konfigurasi dalam file `.env`:
```env
PORT=5000
DATABASE_URL=postgresql://postgres.<project-ref>:<password>@aws-0-ap-northeast-1.pooler.supabase.com:5432/postgres
JWT_SECRET=polar_jwt_secret_super_secure_key_2026
JWT_REFRESH_SECRET=polar_jwt_refresh_secret_super_secure_key_2026

# Midtrans Payment Gateway
MIDTRANS_SERVER_KEY=SB-Mid-server-xxxxxxxxxxxxxxxxx
MIDTRANS_CLIENT_KEY=SB-Mid-client-xxxxxxxxxxxxxxxxx
MIDTRANS_IS_PRODUCTION=false

# Layanan Email (Nodemailer + Gmail SMTP)
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_gmail_16char_app_password

# Push Notification FCM (Firebase Cloud Messaging - Opsional)
FCM_SERVER_KEY=

# Supabase Storage Permanen (Wajib saat deploy ke Vercel)
SUPABASE_URL=https://your-project-ref.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
SUPABASE_STORAGE_BUCKET=polar-uploads
```

### 5. Jalankan Server
```bash
# Menjalankan server aplikasi
npm start
```
Server akan aktif di: `http://localhost:5000`

---

## 🧪 Menjalankan Pengujian Otomatis

Seluruh modul dilengkapi dengan rangkaian skrip pengujian integrasi otomatis:

```bash
# Jalankan seluruh rangkaian test suite
npm run test:all

# Atau jalankan per modul:
npm run test                   # Test Auth & Profil
npm run test:jobs              # Test Lowongan & Lamaran
npm run test:admin-gigs        # Test Verifikasi Perusahaan & Gig
npm run test:packages-portfolio# Test Paket & Portofolio Gig
npm run test:chat              # Test Chat & SSE Real-time
npm run test:offers-orders     # Test Penawaran Khusus & Siklus Pesanan
npm run test:payments-reviews  # Test Pembayaran & Ulasan
npm run test:notifications-reports # Test Notifikasi, Pelaporan Kendala, Referensi & Audit
npm run test:references-audit  # Test Referensi, Berkas & Audit
npm run test:midtrans-reconciliation # Test Snap API, Webhook, & Rekonsiliasi Midtrans
npm run test:email             # Test Layanan Email (OTP & Verifikasi) & Retry Flow
npm run test:devices-storage   # Test Pendaftaran Token Perangkat FCM & Unggah Dokumen Perusahaan
npm run test:forgot-password   # Test Alur Lupa Kata Sandi, Resend OTP & Reset Password Baru
npm run test:profile-map       # Test Peta Profil (OSM Nominatim Gratis & Redirect Google Maps)
npm run test:vercel-storage    # Test Kesiapan Vercel Serverless, Supabase Storage & Chat Polling
```

---

## 📖 Dokumentasi Lengkap Endpoint API

### 1. Autentikasi (UC-01)
| Method | Endpoint | Aktor | Keterangan |
| :--- | :--- | :--- | :--- |
| `POST` | `/auth/register` | Publik | Registrasi akun baru (`student`, `client`, `company`, `admin`) & kirim OTP 6-digit langsung ke email (tanpa `otp_preview`) |
| `POST` | `/auth/verify-otp` | Publik | Verifikasi kode OTP 6-digit dari email untuk aktivasi akun (maks 5x percobaan, kedaluwarsa 10 menit) |
| `POST` | `/auth/resend-otp` | Publik | Mengirimkan ulang kode OTP baru ke email & menonaktifkan OTP lama |
| `POST` | `/auth/login` | Publik | Login pengguna (ditolak `403` jika email belum diverifikasi), menghasilkan Access Token & Refresh Token |
| `POST` | `/auth/refresh` | Terotentikasi | Memperbarui Access Token menggunakan Refresh Token |
| `POST` | `/auth/logout` | Terotentikasi | Logout dan menghapus sesi Refresh Token |
| `POST` | `/auth/forgot-password` | Publik | **Request Lupa Sandi**: Menghasilkan & mengirimkan kode OTP 6-digit ke email |
| `POST` | `/auth/resend-reset-otp` | Publik | **Kirim Ulang OTP Reset**: Menghasilkan & mengirimkan ulang kode OTP reset baru ke email |
| `POST` | `/auth/verify-reset-otp` | Publik | **Validasi OTP Reset**: Memverifikasi keabsahan kode OTP reset sebelum memasukkan password baru |
| `POST` | `/auth/reset-password` | Publik | **Update Password Baru**: Memvalidasi OTP dan memperbarui password baru akun di database |

### 2. Profil Pengguna (UC-12)
| Method | Endpoint | Aktor | Keterangan |
| :--- | :--- | :--- | :--- |
| `GET` | `/me` | Terotentikasi | Informasi akun dasar (`id`, `email`, `role`, `status`) |
| `PUT` | `/me` | Terotentikasi | Memperbarui email atau kata sandi akun |
| `GET` | `/me/profile` | Terotentikasi | Mengambil profil spesifik sesuai peran beserta objek metadata peta (`map`) |
| `PUT` | `/me/profile` | Terotentikasi | Memperbarui biodata profil & opsi lokasi (`address`, `latitude`, `longitude`) |
| `PUT` | `/me/profile/location` | Terotentikasi | Mengatur titik koordinat/alamat peta profil (otomatis geocode/reverse-geocode gratis) |
| `GET` | `/me/profile/map` | Terotentikasi | Mengambil metadata peta OSM gratis & URL Google Maps milik akun login |
| `GET` | `/me/profile/map/redirect` | Terotentikasi | **Direct Redirect (302)** langsung ke Google Maps (tambah `?mode=directions` untuk rute) |
| `GET` | `/profiles/:userId/map` | Publik | Mengambil data peta profil publik milik pengguna lain (perusahaan/mahasiswa/klien) |
| `GET` | `/profiles/:userId/map/redirect` | Publik | **Klik Peta -> Direct Redirect (302)** langsung membuka aplikasi/halaman Google Maps |
| `GET` | `/maps/search?q=...` | Publik | Pencarian alamat gratis ke koordinat via OpenStreetMap Nominatim |
| `GET` | `/maps/reverse?lat=...&lng=...` | Publik | Konversi koordinat menjadi alamat lengkap gratis via OpenStreetMap Nominatim |
| `POST` | `/companies/me/documents` | Perusahaan | Mengunggah dokumen legalitas (`multipart/form-data` field `document` maks 25MB atau JSON `file_url`) |
| `GET` | `/me/gigs` | Mahasiswa | Mengambil seluruh daftar jasa milik mahasiswa login |

### 3. Lowongan Pekerjaan (UC-02, UC-13)
| Method | Endpoint | Aktor | Keterangan |
| :--- | :--- | :--- | :--- |
| `POST` | `/jobs` | Perusahaan | Membuat lowongan proyek baru |
| `GET` | `/jobs` | Semua | Daftar lowongan aktif (filter: `search`, `category`, `budget`, `deadline`, `difficulty`) |
| `GET` | `/jobs/:id` | Semua | Rincian lengkap lowongan pekerjaan |
| `PUT` | `/jobs/:id` | Perusahaan Pemilik | Mengubah data lowongan |
| `PATCH` | `/jobs/:id/status` | Perusahaan Pemilik | Memperbarui status lowongan (`OPEN`, `CLOSED`, `CANCELLED`) |
| `GET` | `/companies/me/jobs` | Perusahaan | Daftar lowongan milik perusahaan sendiri |

### 4. Lamaran Pekerjaan (UC-03, UC-04)
| Method | Endpoint | Aktor | Keterangan |
| :--- | :--- | :--- | :--- |
| `POST` | `/jobs/:id/applications` | Mahasiswa | Mengajukan lamaran dengan berkas CV (`multipart/form-data`) |
| `GET` | `/me/applications` | Mahasiswa | Riwayat seluruh lamaran yang diajukan oleh mahasiswa |
| `GET` | `/applications/:id` | Pelamar / Perusahaan | Rincian satu lamaran pekerjaan |
| `GET` | `/jobs/:id/applications`| Perusahaan Pemilik | Daftar seluruh kandidat pelamar pada suatu lowongan |
| `PATCH` | `/applications/:id/status` | Perusahaan Pemilik | Seleksi pelamar (`REVIEWING`, `ACCEPTED`, `REJECTED`) |

### 5. Verifikasi Perusahaan (UC-05)
| Method | Endpoint | Aktor | Keterangan |
| :--- | :--- | :--- | :--- |
| `GET` | `/admin/companies?status=PENDING` | Admin | Daftar pengajuan verifikasi perusahaan yang belum diproses |
| `GET` | `/admin/companies/:id` | Admin | Detail informasi dan berkas legalitas perusahaan |
| `POST` | `/admin/companies/:id/approve` | Admin | Menyetujui verifikasi perusahaan |
| `POST` | `/admin/companies/:id/reject` | Admin | Menolak verifikasi perusahaan (wajib menyertakan `reason`) |

### 6. Jasa & Portofolio Mahasiswa (UC-06, UC-13)
| Method | Endpoint | Aktor | Keterangan |
| :--- | :--- | :--- | :--- |
| `POST` | `/gigs` | Mahasiswa | Membuat etalase jasa / gig baru |
| `GET` | `/gigs` | Semua | Pencarian jasa (filter: `search`, `category`, `min_price`, `max_price`, `rating`, `major`) |
| `GET` | `/gigs/:id` | Semua | Rincian informasi jasa |
| `PUT` | `/gigs/:id` | Mahasiswa Pemilik | Mengubah data jasa |
| `DELETE` | `/gigs/:id` | Mahasiswa Pemilik | Menghapus jasa |
| `GET` | `/gigs/:id/packages` | Semua | Melihat paket berjenjang (*tiers*) suatu jasa |
| `POST` | `/gigs/:id/packages` | Mahasiswa Pemilik | Menambah paket harga jasa |
| `PUT` | `/gigs/:id/packages/:packageId` | Mahasiswa Pemilik | Mengubah paket harga jasa |
| `DELETE` | `/gigs/:id/packages/:packageId` | Mahasiswa Pemilik | Menghapus paket harga jasa |
| `GET` | `/gigs/:id/portfolio` | Semua | Galeri portofolio karya pada suatu jasa |
| `POST` | `/gigs/:id/portfolio` | Mahasiswa Pemilik | Mengunggah gambar/dokumen portofolio baru |
| `DELETE` | `/gigs/:id/portfolio/:portfolioId`| Mahasiswa Pemilik | Menghapus item portofolio |

### 7. Chat & Komunikasi Real-Time (UC-07)
| Method | Endpoint | Aktor | Keterangan |
| :--- | :--- | :--- | :--- |
| `GET` | `/conversations` | Terotentikasi | Mengambil daftar ruang percakapan pengguna |
| `POST` | `/conversations` | Terotentikasi | Memulai atau membuka ruang percakapan dengan pengguna lain |
| `GET` | `/conversations/:id/messages` | Anggota Chat | Mengambil riwayat pesan (mendukung paginasi `limit`, `offset`, serta polling `?since_id=` & `?after=`) |
| `POST` | `/conversations/:id/messages` | Anggota Chat | Mengirim pesan (teks & opsi unggah lampiran berkas) |
| `PATCH` | `/conversations/:id/read` | Anggota Chat | Menandai pesan dalam percakapan sebagai telah dibaca |
| `GET` | `/conversations/:id/stream` | Anggota Chat | **SSE Real-time Endpoint**: Menerima pesan baru secara langsung tanpa polling |

### 8. Penawaran Khusus / Custom Offer (UC-08)
| Method | Endpoint | Aktor | Keterangan |
| :--- | :--- | :--- | :--- |
| `POST` | `/conversations/:id/offers` | Mahasiswa / Klien | Mengajukan proposal penawaran khusus dalam chat |
| `POST` | `/offers/:id/accept` | Penerima Penawaran | Menerima penawaran khusus dan otomatis membuat pesanan (`orders`) |

### 9. Pesanan & Manajemen Pengerjaan (UC-08, UC-09)
| Method | Endpoint | Aktor | Keterangan |
| :--- | :--- | :--- | :--- |
| `POST` | `/orders` | Klien | Membuat pesanan baru berdasarkan jasa |
| `GET` | `/orders` | Klien / Mahasiswa | Mengambil seluruh pesanan milik pengguna |
| `GET` | `/orders/:id` | Klien / Mahasiswa | Mengambil detail lengkap pesanan |
| `POST` | `/orders/:id/confirm` | Mahasiswa | Mahasiswa mengonfirmasi kesediaan pengerjaan pesanan |
| `POST` | `/orders/:id/decline` | Mahasiswa | Mahasiswa menolak pesanan |
| `POST` | `/orders/:id/deliveries` | Mahasiswa | Mengirimkan berkas hasil pengerjaan proyek |
| `POST` | `/orders/:id/approve` | Klien | Menyetujui hasil pengerjaan dan menyelesaikan pesanan (`COMPLETED`) |
| `POST` | `/orders/:id/revision` | Klien | Meminta perbaikan/revisi pengerjaan |
| `POST` | `/orders/:id/cancel` | Klien / Mahasiswa | Membatalkan pesanan |
| `GET` | `/orders/:id/status-history`| Klien / Mahasiswa | Menampilkan kronologi riwayat status pesanan |

### 10. Pembayaran Midtrans (UC-10)
| Method | Endpoint | Aktor | Keterangan |
| :--- | :--- | :--- | :--- |
| `POST` | `/orders/:id/payments` | Klien | **Snap API**: Membuat invoice dan token pembayaran Snap Midtrans |
| `GET` | `/payments/:id` | Klien / Mahasiswa | Mengambil detail status pembayaran dan snap token |
| `GET` | `/me/transactions` | Klien / Mahasiswa | Riwayat mutasi keuangan transaksi (`IN` / `OUT`) |
| `POST` | `/webhooks/midtrans` | Midtrans Server | **Webhook Handler**: Menerima callback status dengan verifikasi signature SHA-512 |
| `POST` | `/payments/:id/reconcile` | Klien / Mahasiswa | **Status API Rekonsiliasi (Alur E1)**: Memeriksa dan memperbarui status pembayaran langsung dari Midtrans |
| `GET` | `/payments/:id/check-status`| Klien / Mahasiswa | Pengecekan real-time status pembayaran ke Midtrans |
| `POST` | `/admin/payments/reconcile-pending` | Admin | Rekonsiliasi massal seluruh pembayaran yang masih berstatus `PENDING` |

### 11. Rating & Ulasan (UC-11)
| Method | Endpoint | Aktor | Keterangan |
| :--- | :--- | :--- | :--- |
| `POST` | `/orders/:id/review` | Klien | Memberikan rating (1-5) & ulasan (hanya untuk pesanan `COMPLETED`) |
| `GET` | `/gigs/:id/reviews` | Semua | Daftar ulasan dan rata-rata rating pada jasa tertentu |
| `GET` | `/students/:id/reviews`| Semua | Riwayat seluruh ulasan dan rating pada profil mahasiswa |

### 12. Notifikasi Pengguna (UC-14)
| Method | Endpoint | Aktor | Keterangan |
| :--- | :--- | :--- | :--- |
| `GET` | `/notifications` | Terotentikasi | Mengambil daftar notifikasi pengguna (filter `is_read`, paginasi) |
| `GET` | `/notifications/unread-count`| Terotentikasi | Menghitung total notifikasi yang belum dibaca |
| `PATCH`| `/notifications/:id/read` | Terotentikasi | Menandai satu notifikasi telah dibaca |
| `PATCH`| `/notifications/read-all` | Terotentikasi | Menandai seluruh notifikasi telah dibaca |

### 13. Pelaporan Kendala (UC-15)
| Method | Endpoint | Aktor | Keterangan |
| :--- | :--- | :--- | :--- |
| `POST` | `/reports` | Terotentikasi | Mengajukan laporan kendala sistem/layanan |
| `GET` | `/me/reports` | Terotentikasi | Melihat riwayat laporan kendala milik akun sendiri |
| `GET` | `/reports/:id` | Pelapor / Admin | Detail kendala dan histori status penanganan |
| `GET` | `/admin/reports` | Admin | Memantau seluruh tiket kendala pengguna |
| `PATCH`| `/admin/reports/:id/status` | Admin | Memperbarui status kendala (`IN_PROGRESS`, `RESOLVED`) & memberi notifikasi ke pelapor |

### 14. Referensi, Berkas & Audit Log
| Method | Endpoint | Aktor | Keterangan |
| :--- | :--- | :--- | :--- |
| `GET` | `/categories` | Semua | Daftar kategori lowongan dan keahlian jasa |
| `GET` | `/study-programs` | Semua | Daftar program studi mahasiswa |
| `POST` | `/files` | Terotentikasi | Mengunggah berkas umum ke Supabase Storage (atau fallback lokal `/uploads/general/`) |
| `POST` | `/files/signed-upload` | Terotentikasi | Membuat **Signed Upload URL** Supabase Storage (solusi file besar >4.5MB di Vercel) |
| `GET` | `/storage/status` | Publik | Memeriksa mode penyimpanan aktif (`SUPABASE_STORAGE` / `LOCAL_DISK`) |
| `GET` | `/admin/audit-logs` | Admin | **Audit Log (SKPL-NF-009)**: Melihat catatan audit aktivitas sistem |

### 15. Perangkat & Push Notification FCM (Mobile Mahasiswa)
| Method | Endpoint | Aktor | Keterangan |
| :--- | :--- | :--- | :--- |
| `POST` | `/me/devices` | Terotentikasi | Mendaftarkan / memperbarui token perangkat FCM (`fcm_token`, `device_type`, `device_name`) |
| `GET` | `/me/devices` | Terotentikasi | Mengambil daftar seluruh perangkat mobile aktif milik pengguna |
| `DELETE` | `/me/devices` | Terotentikasi | Menghapus token perangkat (kirim body `{ fcm_token }` untuk spesifik, atau kosongkan body untuk logout seluruh perangkat) |

---

## 📂 Spesifikasi Batas & Direktori Penyimpanan Berkas

Sistem menerapkan isolasi direktori dan batas ukuran berkas pada setiap modul:

| Kategori Berkas | Direktori Penyimpanan | Batas Ukuran Maks | Format / Ekstensi yang Diizinkan | Endpoint Terkait |
| :--- | :--- | :--- | :--- | :--- |
| **CV Mahasiswa** | `uploads/cv/` | **10 MB** | `.pdf`, `.doc`, `.docx` | `POST /jobs/:id/applications` |
| **Portofolio Jasa** | `uploads/portfolio/` | **15 MB** | `.jpg`, `.jpeg`, `.png`, `.webp`, `.pdf`, `.gif` | `POST /gigs/:id/portfolio` |
| **Dokumen Perusahaan** | `uploads/company_documents/` | **25 MB** | `.pdf`, `.jpg`, `.jpeg`, `.png`, `.doc`, `.docx` | `POST /companies/me/documents` |
| **Lampiran Chat** | `uploads/chat/` | **20 MB** | Semua jenis berkas (dokumen, gambar, zip, dll.) | `POST /conversations/:id/messages` |
| **Hasil Pengerjaan (Deliveries)** | `uploads/deliveries/` | **50 MB** | Semua jenis berkas (arsip proyek, zip, dokumen, dll.) | `POST /orders/:id/deliveries` |
| **Berkas Umum** | `uploads/general/` | **50 MB** | Semua jenis berkas umum | `POST /files` |

---

## 📱 Layanan Push Notification (FCM Service)

Layanan push notification (`services/fcm.service.js`) digunakan untuk mengirim pemberitahuan langsung ke ponsel mahasiswa (pembaruan pesanan, penawaran baru, pesan chat, atau hasil lamaran):
- **Otomatis Fallback ke Dev Mode**: Jika `FCM_SERVER_KEY` di `.env` masih kosong, fungsi `sendPushNotification` tetap berjalan sukses dalam mode simulasi (*mocked*) dan mencetak ringkasan ke konsol log tanpa memblokir alur aplikasi.
- **Auto-Deactivate Token Invalid**: Jika gateway Google FCM merespons dengan `NotRegistered` atau `InvalidRegistration`, token perangkat secara otomatis dinonaktifkan (`is_active = FALSE`) di database Supabase agar tidak membebani pengiriman berikutnya.

---

## 🗺️ Layanan Peta Profil Gratis & Redirect Google Maps

Layanan peta profil (`services/map.service.js`) berjalan **100% gratis tanpa API Key dan tanpa kartu kredit**:
- **Tampilan & Geocoding Gratis (OpenStreetMap + Nominatim)**: Mengembalikan `osm_embed_url` (untuk WebView/iframe), `tile_url_template` (untuk Leaflet / `flutter_map`), serta fitur pencarian/reverse-geocoding gratis via endpoint `/maps/search` dan `/maps/reverse`.
- **Langsung Dilarikan ke Google Maps Saat Ditekan**: Setiap respons profil dan peta menyertakan `google_maps_url` (`https://www.google.com/maps/search/?api=1&query=lat,lng`), `google_maps_directions_url`, serta endpoint HTTP `302` (`GET /profiles/:userId/map/redirect`) sehingga ketika pengguna menekan peta di Web atau Mobile, perangkat otomatis membuka aplikasi/halaman Google Maps.

---

## ☁️ Deployment ke Vercel & Supabase Storage Permanen

Backend ini telah disesuaikan untuk berjalan di **Vercel Serverless Functions** (`api/index.js` & `vercel.json`):
1. **Penyimpanan Berkas Permanen (`SUPABASE_STORAGE`)**:
   - Buat bucket publik baru bernama **`polar-uploads`** di **Supabase Dashboard → Storage**.
   - Ambil `Project URL` dan `service_role` key dari **Supabase Dashboard → Project Settings → API**, lalu isi ke Environment Variables Vercel (`SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `SUPABASE_STORAGE_BUCKET=polar-uploads`).
   - Untuk berkas **≤ 4.5 MB**, endpoint upload eksisting otomatis menyimpan file ke Supabase Storage. Untuk berkas besar **> 4.5 MB**, gunakan `POST /files/signed-upload` lalu upload langsung ke `signed_upload_url`.
2. **Chat Real-Time Tanpa Timeout**:
   - Karena Vercel membatasi koneksi SSE panjang (10–60 detik), endpoint `GET /conversations/:id/messages` mendukung polling ringan dengan parameter `?since_id=<last_message_id>` atau `?after=<iso_timestamp>`.

---

## 🔒 Lisensi
Didistribusikan di bawah lisensi ISC. Dikembangkan untuk Platform Kolaborasi POLAR.
