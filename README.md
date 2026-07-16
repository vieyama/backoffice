# Backoffice Employee Management

Aplikasi backoffice berbasis Angular 22 untuk mengelola data employee. Proyek ini menggunakan data dummy lokal dan tidak memerlukan backend untuk dijalankan.

## Prasyarat

- Node.js 20 atau lebih baru
- npm 11 atau lebih baru

## Menjalankan proyek

1. Clone repository, lalu masuk ke folder proyek.

2. Install dependency.

   ```bash
   npm install
   ```

3. Jalankan development server.

   ```bash
   npm start
   ```

4. Buka aplikasi pada [http://localhost:4200](http://localhost:4200).

## Akun demo

Gunakan kredensial berikut untuk masuk.

| Email | Password |
| --- | --- |
| `admin@backoffice.test` | `admin123` |

## Fitur

- Login dengan autentikasi dummy dan protected route.
- Dashboard Employee Management.
- Employee table dengan search, sorting, pagination, serta action view, edit, dan delete.
- Form tambah dan update employee dengan validasi field wajib.
- Validasi format email, angka untuk basic salary, dan batas maksimal birth date hari ini.
- Dropdown group dengan pencarian di dalam dropdown.
- Komponen reusable: button, input, select, dan header.

## Data dummy

Data awal disajikan sebagai static asset pada folder berikut.

| Data | Lokasi |
| --- | --- |
| User login | `public/dummy/users.json` |
| Employee | `public/dummy/employees.json` |
| Group employee | `public/dummy/groups.json` |

Perubahan employee melalui form disimpan di memori browser selama aplikasi berjalan. Data akan kembali ke kondisi dummy awal setelah halaman direfresh.

## Rute aplikasi

| Rute | Keterangan |
| --- | --- |
| `/login` | Halaman login |
| `/dashboard` | Daftar employee, membutuhkan login |
| `/employees/new` | Form tambah employee |
| `/employees/:username` | Detail employee |
| `/employees/:username/edit` | Form update employee |

## Build produksi

```bash
npm run build
```

Hasil build tersedia di folder `dist/backoffice`.

## Test

```bash
npm test
```
