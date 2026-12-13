# Audit Integrasi API Frontend

Tanggal audit: 13 Desember 2026

Dokumen ini merangkum hasil audit implementasi API pada frontend React Native Polar. Audit mencakup konfigurasi base URL, pemanggilan layanan, sesi autentikasi, penggunaan pada layar, dan pemeriksaan langsung endpoint publik pada backend aktif.

## Ringkasan Eksekutif

- Backend aktif: `https://backend-polar.vercel.app`
- Base URL dikonfigurasi melalui `API_BASE_URL` atau `POLAR_API_BASE_URL`; bila tidak tersedia, frontend memakai fallback produksi.
- Seluruh permintaan HTTP terpusat pada `src/services/apiClient.ts`.
- Data publik dan banyak fitur login, profil, lowongan, lamaran, gig, pesanan, pembayaran, chat, notifikasi, laporan, dan admin sudah memiliki wrapper API.
- Autentikasi memakai Bearer access token, refresh token otomatis untuk respons 401, dan penyimpanan sesi aman menggunakan React Native Keychain.
- Pengujian live mengonfirmasi beberapa endpoint publik aktif, tetapi `/gigs/talents` mengembalikan HTTP 500 dan perlu diperbaiki di backend atau routing frontend.
- Beberapa layanan berstatus “wrapper tersedia” tetapi belum terverifikasi dengan kredensial nyata pada sesi audit ini.

## Arsitektur API

### Base URL

Konfigurasi berada pada:

- `src/config/env.ts`
- `.env.example`
- `.env`

Urutan konfigurasi:

1. `API_BASE_URL`
2. `POLAR_API_BASE_URL`
3. Fallback `https://backend-polar.vercel.app`

### HTTP Client

Implementasi utama berada pada `src/services/apiClient.ts`.

Fitur yang tersedia:

- `GET`, `POST`, `PUT`, `PATCH`, dan `DELETE`
- Header `Accept: application/json`
- Header `Authorization: Bearer <accessToken>` untuk permintaan terautentikasi
- JSON body otomatis dan dukungan `FormData`
- Timeout default 15 detik
- Timeout khusus untuk unggah file dan pengiriman pesan
- Refresh access token otomatis sekali saat respons 401
- Pembersihan sesi ketika refresh gagal
- Konversi respons dan error HTTP menjadi `ApiError`
- Pesan error berdasarkan status HTTP

### Penyimpanan Sesi

Implementasi autentikasi berada pada:

- `src/auth/sessionStorage.ts`
- `src/auth/AuthContext.tsx`
- `src/services/authService.ts`

Sesi disimpan melalui React Native Keychain dengan data:

- `accessToken`
- `refreshToken`
- `user.id`
- `user.email`
- `user.role`

Peran yang didukung:

- `student`
- `client`
- `company`
- `admin`

## Status Integrasi Layanan

| Layanan | File | Koneksi endpoint | Status audit |
|---|---|---|---|
| Autentikasi | `src/services/auth.api.ts`, `src/services/authService.ts` | Register, OTP, login, refresh, logout, lupa password, reset password | Terhubung pada kode; login/live perlu kredensial |
| Profil akun | `src/services/profile.api.ts` | `/me`, `/me/profile`, perangkat, gig milik pengguna | Wrapper tersedia; endpoint autentikasi perlu kredensial |
| Lowongan | `src/services/jobs.api.ts` | `/jobs`, detail, CRUD, status, lowongan perusahaan | `/jobs` live HTTP 200 |
| Lamaran | `src/services/applications.api.ts` | Lamar, lamaran saya, detail, status, pelamar lowongan | Wrapper tersedia; harus diuji dengan autentikasi |
| Gig/talenta | `src/services/gigs.api.ts` | Daftar gig, talenta, detail, paket, portofolio | `/gigs` live HTTP 200; `/gigs/talents` live HTTP 500 |
| Pesanan | `src/services/orders.api.ts` | Buat, daftar, detail, konfirmasi, delivery, revisi, batal | Wrapper tersedia; harus diuji dengan autentikasi |
| Penawaran | `src/services/offers.api.ts` | Buat penawaran, terima penawaran | Wrapper tersedia |
| Pembayaran | `src/services/payments.api.ts` | Buat pembayaran, status, transaksi, reconcile | Wrapper tersedia |
| Chat | `src/services/chat.api.ts` | Percakapan, pesan, kirim, tandai dibaca | Digunakan pada beberapa layar peran |
| Notifikasi | `src/services/notifications.api.ts` | Daftar, jumlah belum dibaca, tandai dibaca | Digunakan pada layar mahasiswa |
| Ulasan | `src/services/reviews.api.ts` | Buat ulasan, ulasan gig, ulasan mahasiswa | Wrapper tersedia; belum terlihat pada penggunaan layar utama |
| Laporan | `src/services/reports.api.ts` | Buat, daftar milik pengguna, detail, admin | Digunakan pada layar klien |
| Referensi | `src/services/references.api.ts` | Kategori, program studi, unggah file | `/categories` dan `/study-programs` live HTTP 200 |
| Admin | `src/services/admin.api.ts` | Perusahaan, approval, reconcile, audit log | Wrapper tersedia; memerlukan peran admin |

## Integrasi Berdasarkan Layar

### Mahasiswa

- Registrasi: `src/mahasiswa/RegisterMahasiswaScreen.tsx`
- Verifikasi OTP registrasi: `src/mahasiswa/VerifikasiOTPMahasiswa.tsx`
- Lupa password dan verifikasi OTP: `src/mahasiswa/VerifikasiOTPLupaPasswordMahasiswa.tsx`
- Beranda lowongan dan lamaran: `src/mahasiswa/BerandaMahasiswaScreen.tsx`
- Daftar lowongan: `src/mahasiswa/LowonganMahasiswaScreen.tsx`
- Status lamaran: `src/mahasiswa/StatusLamaranMahasiswaScreen.tsx`
- Profil, akun akademik, dan gig: layar profil serta portofolio mahasiswa yang memakai `profileApi` dan `gigsApi`
- Notifikasi: `src/mahasiswa/NotifikasiMahasiswaScreen.tsx`
- Riwayat transaksi: `src/mahasiswa/RiwayatTransaksiMahasiswaScreen.tsx`
- Percakapan: `src/mahasiswa/PesanMahasiswaScreen.tsx`, `DetailChatMahasiswaScreen.tsx`, dan `ChatProyekMahasiswaScreen.tsx`

### Klien

- Registrasi: `src/klien/RegistrasiKlienScreen.tsx` dan `VerifikasiOTPRegistrasiKlien.tsx`
- Lupa password: `src/klien/VerifikasiOTPLupaPasswordKlien.tsx`
- Dashboard dan pencarian talenta: `src/klien/DashboardKlien.tsx`, `KlienTalentaScreen.tsx`, dan `KlienDetailTalentaScreen.tsx`
- Tawarkan proyek/pemesanan: `src/klien/TawarkanProyekScreen.tsx`
- Chat: `src/klien/KlienChatScreen.tsx`
- Laporan kendala: `src/klien/KlienLaporanScreen.tsx`

### Perusahaan

- OTP reset password: `src/perusahaan/VerifikasiOTPPerusahaan.tsx`
- Dashboard: `src/perusahaan/DashboardPerusahaan.tsx`
- Lowongan: `src/perusahaan/LowonganPerusahaanScreen.tsx` dan `TambahLowonganScreen.tsx`
- Pelamar: `src/perusahaan/ReviewPelamarScreen.tsx`
- Talenta: `src/perusahaan/Talenta.tsx`
- Percakapan: `src/perusahaan/ChatScreen.tsx` dan `ChatDetailScreen.tsx`

## Hasil Pengujian Endpoint Langsung

| Endpoint | Metode | Hasil | Catatan |
|---|---|---|---|
| `/jobs` | GET | HTTP 200 | Berhasil mengembalikan 19 lowongan pada saat audit |
| `/gigs` | GET | HTTP 200 | Berhasil mengembalikan 40 gig pada saat audit |
| `/gigs/talents` | GET | HTTP 500 | Backend memproses `talents` sebagai parameter integer gig; perlu perbaikan routing/backend |
| `/categories` | GET | HTTP 200 | Berhasil mengembalikan 26 kategori |
| `/study-programs` | GET | HTTP 200 | Berhasil mengembalikan 10 program studi |
| `/me` | GET | HTTP 401 | Tidak ada token; respons ini sesuai untuk endpoint terlindungi |
| `/auth/login` | GET | HTTP 404 | Diuji dengan metode GET; endpoint seharusnya dipanggil dengan POST |

Pengujian endpoint terproteksi tidak dapat menyatakan berhasil penuh tanpa akun uji dan token autentikasi yang sah.

## Temuan dan Rekomendasi

### 1. Perbaikan `/gigs/talents`

Prioritas: Tinggi.

Respons live HTTP 500 menandakan routing backend masih salah atau frontend memanggil urutan endpoint yang tidak sesuai. Periksa urutan route agar route statis `/gigs/talents` tidak tertangkap sebagai `/gigs/:id`.

Respons backend saat audit:

```text
Gagal mengambil detail jasa/gig.
invalid input syntax for type integer: "talents"
```

### 2. Dual Implementasi Autentikasi

Ada dua implementasi wrapper autentikasi: `auth.api.ts` dan `authService.ts`. Keduanya memanggil endpoint yang sama, tetapi hanya `authService.ts` yang mengelola penyimpanan sesi Keychain secara lengkap.

Rekomendasi:

- Jadikan `authService.ts` sebagai implementasi utama.
- Gunakan `authApi` sebagai wrapper tipis atau hapus duplikasi agar perilaku konsisten.

### 3. Pemakaian Error Handler Belum Konsisten

`src/api/errorHandler.ts` tersedia, tetapi belum digunakan secara luas pada layar yang memakai API langsung.

Rekomendasi:

- Gunakan `getApiErrorMessage(error)` pada semua `catch` API.
- Tampilkan pesan fallback yang jelas pada layar dan hindari hanya `console.error`.

### 4. Konfirmasi Pernyataan API pada Layar

Tidak semua layar dengan wrapper API diuji end-to-end. Wrapper hanya membuktikan bahwa frontend memiliki panggilan yang benar secara implementasi, bukan bahwa backend mengizinkan setiap alur berdasarkan role dan data.

Alur yang wajib diuji dengan akun uji:

1. Register dan OTP untuk semua role.
2. Login, refresh token, dan logout.
3. Lupa/reset password.
4. Lowongan: create, publish, close, dan daftar pelamar.
5. Lamaran: apply, reviewing, accepted, dan rejected.
6. Gig: create, update, package, dan portfolio.
7. Pesanan: create, confirm, delivery, revision, approve, dan cancel.
8. Pembayaran dan status transaksi.
9. Chat dan penawaran.
10. Laporan dan moderasi admin.

### 5. Deduplikasi Kontrak Tipe

Beberapa model API masih menggunakan `Record<string, ...>` sehingga tipe TypeScript tidak menangkap struktur data backend secara ketat.

Rekomendasi:

- Buat tipe domain untuk Job, Gig, Order, Payment, Application, Conversation, dan Notification.
- Tambahkan validasi respons saat penerimaan data dari backend.

## Cara Menjalankan Audit Ulang

```sh
cp .env.example .env
npm install
npm start
npm run android
```

Periksa atau ubah base URL pada `.env` bila backend lokal digunakan:

```text
API_BASE_URL=http://10.0.2.2:3000
```

Gunakan alamat yang berbeda untuk perangkat fisik, misalnya alamat IP LAN backend:

```text
API_BASE_URL=http://192.168.x.x:3000
```

## Status Implementasi Role Mahasiswa

Tanggal implementasi: 13 Desember 2026

### Sudah Terhubung Dinamis

- Registrasi mahasiswa dan verifikasi OTP menggunakan `authService`.
- Login mahasiswa menyimpan access token, refresh token, dan profil role melalui Keychain.
- Lupa password mengirim OTP melalui `POST /auth/forgot-password`.
- Verifikasi OTP reset menggunakan `POST /auth/verify-reset-otp`.
- Reset password menggunakan `POST /auth/reset-password`.
- Daftar lowongan dan detail lowongan menggunakan `GET /jobs` serta `GET /jobs/:id`.
- Pengajuan lamaran menggunakan `POST /jobs/:id/applications`.
- Status lamaran menggunakan `GET /me/applications`.
- Profil akun dan profil mahasiswa menggunakan `GET /me` serta `GET /me/profile`.
- Update profil menggunakan `PUT /me` dan `PUT /me/profile` pada layar aktif yang dinamis.
- Daftar gig milik mahasiswa menggunakan `GET /me/gigs`.
- Unggah portofolio menggunakan `POST /gigs/:id/portfolio`.
- Pesanan mahasiswa menggunakan `GET /orders`.
- Pengiriman hasil pekerjaan menggunakan `POST /orders/:id/deliveries`.
- Riwayat transaksi menggunakan `GET /me/transactions`.
- Percakapan dan pesan menggunakan endpoint `/conversations`.
- Notifikasi menggunakan endpoint `/notifications`.

### Hasil Pengujian Live

| Pengujian | Hasil |
|---|---|
| Jest suite | 2 suite dan 2 test berhasil |
| `GET /jobs` | HTTP 200 |
| `GET /jobs/35` | HTTP 200 |
| `GET /gigs` | HTTP 200 |
| `GET /gigs/58` | HTTP 200 |
| `POST /auth/login` dengan kredensial tidak valid | HTTP 401 dengan pesan email/password salah |
| `GET /me/applications` tanpa token | HTTP 401 |
| `GET /orders` tanpa token | HTTP 401 |
| `GET /notifications/unread-count` tanpa token | HTTP 401 |
| `GET /me/transactions` tanpa token | HTTP 401 |

### Fitur yang Belum Dapat Diverifikasi Penuh

Pengujian mutasi membutuhkan akun mahasiswa aktif beserta OTP atau kredensial uji:

- Registrasi dan verifikasi OTP.
- Login dan refresh token.
- Forgot/verify/reset password.
- Pengajuan lamaran.
- Update profil akademik.
- Create/update/delete gig.
- Unggah/hapus portofolio.
- Konfirmasi atau tolak pesanan.
- Kirim delivery dan status pesanan.
- Chat, custom offer, dan notifikasi lintas pengguna.

Tanpa kredensial uji dan OTP yang dapat dibaca, pengujian hanya dapat memverifikasi kontrak login/otorisasi, endpoint publik, serta respons 401 untuk endpoint terlindungi.

## Checklist Validasi Lanjutan

- [ ] `/gigs/talents` diperbaiki dan mengembalikan HTTP 200
- [ ] Login diuji untuk role `student`, `client`, `company`, dan `admin`
- [ ] Refresh dan logout diuji saat access token kedaluwarsa
- [ ] CRUD lowongan diuji dari role company
- [ ] Lamaran diuji dari role student dan company
- [ ] Gig dan portfolio diuji dari role student
- [ ] Pemesanan dan pembayaran diuji dari role client
- [ ] Chat dan notifikasi diuji lintas role
- [ ] Endpoint admin diuji hanya dengan akun admin
- [ ] Semua layar menangani HTTP 401, 403, 404, 422, 408, dan 5xx secara konsisten
