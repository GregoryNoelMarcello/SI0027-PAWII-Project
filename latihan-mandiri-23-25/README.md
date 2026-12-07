# Latihan Mandiri 23-25

## Identitas

- **Nama:** Gregory Noel Marcello
- **NPM:** 2327240045
- **Stack:** React (Vite) untuk frontend; Node.js, Express, dan MongoDB/Mongoose untuk backend.

## Repository

Repository GitHub: [GregoryNoelMarcello/SI0027-PAWII-Project](https://github.com/GregoryNoelMarcello/SI0027-PAWII-Project)

Folder latihan ini berisi:

```text
latihan-mandiri-23-25/
├── backend/
├── frontend/
├── postman/
└── Laporan-Singkat.md
```

Jangan unggah `node_modules/` atau berkas `.env`. Berkas `.env.example` hanya berisi template konfigurasi tanpa kredensial.

## Menjalankan Backend

Siapkan MongoDB lokal atau Atlas, lalu buka terminal pada folder `backend`:

```powershell
cd backend
npm install
Copy-Item .env.example .env
```

Isi `MONGODB_URI` dan `JWT_SECRET` di berkas `.env` lokal, lalu jalankan:

```powershell
npm start
```

Backend berjalan pada `http://localhost:3000`.

## Menjalankan Frontend

Buka terminal kedua dari folder `latihan-mandiri-23-25`:

```powershell
cd frontend
npm install
Copy-Item .env.example .env
```

Pastikan `VITE_API_BASE_URL=http://localhost:3000` pada `.env` lokal, lalu jalankan:

```powershell
npm run dev
```

Buka URL yang ditampilkan Vite. Akun untuk login dapat dibuat melalui `POST /auth/register`, misalnya memakai Postman.

## Pengujian Endpoint Prodi

Import [`postman/Prodi-API.postman_collection.json`](./postman/Prodi-API.postman_collection.json) ke Postman. Jalankan request setup **Register User** satu kali (lewati jika akun sudah ada), lalu **Login** untuk mengisi token. Request berikutnya mencakup skenario publik, autentikasi, validasi, CRUD, dan data tidak ditemukan.

## Laporan dan Bukti Fitur

Ringkasan fitur serta slot tangkapan layar tambah, edit, dan hapus tersedia di [`Laporan-Singkat.md`](./Laporan-Singkat.md). Lengkapi slot bukti dengan tangkapan layar aplikasi yang berjalan sebelum mengumpulkan lewat LMS.
