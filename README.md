# Portofolio Hanif Roihan

Website portofolio personal untuk memperkenalkan latar belakang, proyek, sertifikat, pengalaman, toolkit, dan kanal kontak Hanif Roihan sebagai lulusan Ilmu Komputer.
![Hanif Roihan](public/images/hanif-roihan.png)

## Fitur

- Hero dengan foto profil, ringkasan, dan tombol menuju proyek, kontak, serta CV.
- Navigasi sticky dengan penanda section aktif saat halaman digulir.
- Showcase proyek dengan gambar, deskripsi, teknologi, hasil pengujian, dan tautan terkait.
- Daftar sertifikat dan pencapaian dengan tautan ke dokumen sumber.
- Toolkit yang dikelompokkan berdasarkan bidang.
- Tautan media sosial dan email.
- Layout responsif untuk desktop dan perangkat mobile.

## Proyek yang Ditampilkan

- **CAZHSECURE**: sistem verifikasi e-sertifikat berbasis tanda tangan digital RSA 2048-bit dan hashing SHA3-512.
- **Smart Trash Bin IoT**: prototipe pemilah sampah otomatis berbasis ESP32 dengan monitoring Blynk dan notifikasi Telegram.
- **SD Muhammadiyah Al Kautsar**: website sekolah dengan informasi profil, SPMB, berita, prestasi, dan karya siswa.
- **TitikJalan**: portal konten destinasi wisata dan kuliner.

## Teknologi

| Area                    | Teknologi                                |
| ----------------------- | ---------------------------------------- |
| UI                      | React 19.3.1                             |
| Build dan dev server    | Vite 8.4.0                               |
| Styling                 | Tailwind CSS 4.3.5                       |
| Integrasi Tailwind      | `@tailwindcss/vite` 4.3.5                |
| Plugin React untuk Vite | `@vitejs/plugin-react` 6.3.0             |
| Ikon antarmuka          | `lucide-react` 1.84.0                    |
| Ikon brand              | `@icons-pack/react-simple-icons` 13.16.0 |
| Bahasa source           | JavaScript dengan JSX, ES modules        |

Versi di atas adalah versi dependency yang tercatat pada lockfile saat README ini diperbarui.

## Library dan Tool Pengembangan

- **Lucide React** menyediakan ikon antarmuka untuk toolkit dan kontak.
- **React Simple Icons** menyediakan logo brand seperti GitHub, Instagram, dan Facebook.
- **ESLint** memeriksa kualitas dan konsistensi kode. Konfigurasi menggunakan `eslint-plugin-react-hooks` dan `eslint-plugin-react-refresh`.
- **Vite React plugin** mengaktifkan transformasi JSX dan React Fast Refresh selama pengembangan.

## Menjalankan Secara Lokal

Pastikan Node.js dan npm sudah terpasang, lalu jalankan:

```bash
npm install
npm run dev
```

Buka alamat lokal yang dicetak oleh Vite di terminal.

## Perintah Tersedia

| Perintah          | Kegunaan                                          |
| ----------------- | ------------------------------------------------- |
| `npm run dev`     | Menjalankan development server dengan hot reload. |
| `npm run build`   | Membuat build production ke folder `dist/`.       |
| `npm run preview` | Menjalankan preview lokal dari hasil build.       |
| `npm run lint`    | Menjalankan ESLint pada project.                  |

## Struktur Utama

```text
public/
	CV_Hanif_Roihan.pdf
	images/                 Foto profil dan gambar proyek
src/
	App.jsx                 Konten, data proyek, sertifikat, toolkit, dan sosial
	index.css               Theme Tailwind dan token warna
	main.jsx                Entry point React
vite.config.js            Konfigurasi Vite, React, dan Tailwind
```

## Memperbarui Konten

- Data proyek, sertifikat, toolkit, dan tautan sosial berada di `src/App.jsx`.
- Foto dan gambar proyek disimpan di `public/images/`.
- File CV berada di `public/CV_Hanif_Roihan.pdf`; ganti file tersebut jika CV diperbarui.
- Warna dan font utama didefinisikan sebagai theme di `src/index.css`.

## Pemilik

**Hanif Roihan** · Ilmu Komputer · Indonesia

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
