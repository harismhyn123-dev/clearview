# ClearView Kaca Film - Enterprise Business Website

Website resmi dan sistem konsultasi digital kelas atas (**Luxury & Enterprise Grade**) untuk **ClearView Kaca Film** — spesialis jasa pemasangan kaca film tolak panas, stiker sandblast artistik kantor, cutting sticker presisi, stiker one way vision, dan dekorasi kaca di wilayah Bekasi dan Jabodetabek.

---

## 💎 Identitas Bisnis & Kontak Resmi

- **Nama Brand**: ClearView Kaca Film
- **Tagline**: *Solusi Kaca Film, Sandblast & Sticker Profesional*
- **Slogan / Deskripsi**: Melayani pemasangan kaca film, sandblast, sticker & digital printing dan berbagai kebutuhan dekorasi kaca dengan hasil rapi, berkualitas, dan profesional.
- **WhatsApp Resmi**: `+62 821-2591-8011` (`082125918011`)
- **Email**: `clearviewtintsolutions@gmail.com`
- **Workshop**: Jl Pondok Timur Indah No. 141, Mustika Jaya Kota Bekasi
- **Wilayah Layanan**: Bekasi, Jakarta, Depok, Tangerang, Cikarang, Karawang & sekitarnya (Jabodetabek)

---

## 🚀 Fitur Unggulan Sistem

1. **Luxury Executive UI/UX**:
   - Palet warna eksekutif: Rich Dark Canvas (`#1A1615`), High-Contrast Gold Accent (`#D4AF37`), dan Warm Ivory Neutral (`#FAF8F5`).
   - Typography resmi: Google Font **Plus Jakarta Sans** dengan hierarki tipografi editorial kelas dunia.
   - Logo presisi SVG crystal facet dengan aksen pantulan emas dan badge typography tegas.

2. **Simulasi Kaca & Permintaan Survei Lokasi**:
   - Customer dapat memilih jenis layanan (Kaca Film, Sandblast, Cutting Logo, One Way Vision, Safety Film).
   - Input dimensi fleksibel: Panjang x Lebar x Jumlah Jendela ATAU Total m² langsung.
   - Ringkasan teknis instan (luas m², varian/kegelapan, estimasi waktu pengerjaan, jaminan survei & sampel gratis).
   - Tombol **1-Click WhatsApp Transfer** yang otomatis memformat rincian spesifikasi ke chat WhatsApp admin ClearView untuk survei langsung.

3. **Konsultan Digital AI Gemini (@google/genai)**:
   - Terhubung dengan endpoint backend Express `/api/recommendation`.
   - Menggunakan model `gemini-4-hydrogen` / Gemini 2.5 dengan `systemInstruction` dinamis dari `appConfig.js`.
   - Memberikan rekomendasi teknis arsitektur kaca, pemilihan kegelapan film (40%, 60%, 80%), motif sandblast, dan penjadwalan survei gratis.

4. **Galeri Portofolio Dual-View (HD & Onsite)**:
   - Pilihan visual resolusi ultra-tinggi arsitektur modern.
   - Dokumentasi proyek riil teknisi di lapangan (ruang meeting, gedung perkantoran, ruko, hunian).
   - Modal Lightbox preview interaktif dengan detail lokasi di Bekasi/Jabodetabek.

5. **Whitelabel Configuration-Driven (`appConfig.js`)**:
   - Seluruh data bisnis (kontak, alamat, daftar produk, harga perkiraan, galeri, FAQ, garansi) terpusat dalam 1 file yang dibaca bersama oleh Frontend React dan Backend Express.

---

## 📂 Struktur Direktori Proyek

```text
├── appConfig.js                 # Shared single-source-of-truth konfigurasi bisnis
├── app.js                       # Entry point produksi cPanel Node.js Selector
├── server.ts                    # Full-stack dev server (Express + Vite + Gemini AI)
├── server.js                    # Alias entry point cPanel
├── index.html                   # Entry point HTML dengan font Plus Jakarta Sans
├── package.json                 # Dependencies & scripts root
├── tsconfig.json                # Konfigurasi TypeScript
├── vite.config.ts               # Konfigurasi bundler Vite
├── client/                      # Folder aplikasi client monorepo (opsional untuk cPanel)
│   ├── package.json
│   ├── index.html
│   ├── tailwind.config.js
│   └── src/
│       ├── main.jsx
│       └── App.jsx
├── src/                         # Sumber kode utama React SPA
│   ├── main.tsx
│   ├── App.tsx
│   ├── index.css
│   └── components/
│       ├── BrandLogo.tsx        # Komponen logo SVG presisi tinggi
│       ├── Navbar.tsx           # Top navigation bar 3-zone contract
│       ├── Hero.tsx             # Hero section eksekutif & stats strip
│       ├── ServicesSection.tsx  # Grid katalog produk & detail modal
│       ├── GallerySection.tsx   # Galeri visual & lightbox
│       ├── WhyChooseUs.tsx      # 4 pilar keunggulan & alur kerja
│       ├── CalculatorSection.tsx# Kalkulator harga interaktif
│       ├── TestimonialsSection.tsx # Ulasan klien korporat & residensial
│       ├── FaqSection.tsx       # Akordeon tanya jawab bisnis
│       ├── Footer.tsx           # Footer lengkap kontak & Google Maps
│       ├── FloatingCta.tsx      # Tombol WhatsApp & AI mengambang
│       ├── AiConsultantModal.tsx# Modal konsultasi Gemini AI
│       └── SafeImage.tsx        # Komponen gambar aman dengan fallback
└── public/
    └── assets/aistudio/         # Aset foto dokumentasi asli ClearView
```

---

## 🛠️ Panduan Pengujian Lokal (Local Development)

### 1. Prasyarat
- Node.js versi 18.x, 20.x, atau 22.x
- NPM versi 9+

### 2. Instalasi Dependency
Buka terminal pada direktori root proyek dan jalankan:
```bash
npm install
```

### 3. Konfigurasi Environment Variable
Buat file `.env` di root direktori (atau gunakan `.env.example` sebagai acuan):
```env
PORT=3000
GEMINI_API_KEY="AIzaSy..." # Masukkan API key Google Gemini Anda
APP_URL="http://localhost:3000"
```

### 4. Menjalankan Server Development
```bash
npm run dev
```
Aplikasi akan aktif di `http://localhost:3000`.

### 5. Melakukan Build Production
```bash
npm run build
```
Hasil build akan terkompilasi ke folder `dist/`.

---

## 🌐 Panduan Lengkap Upload & Deployment di cPanel (Satelitweb / Shared Hosting)

Sistem ini dirancang khusus kompatibel 100% dengan **cPanel Setup Node.js App** (Node.js Selector):

### Langkah 1: Build Frontend di Komputer Lokal
Di komputer lokal Anda, jalankan:
```bash
npm run build
```
Pastikan folder `dist/` telah terbuat dan berisi `index.html` serta aset terkompresi.

### Langkah 2: Persiapkan File untuk Diunggah
Kompres file-file berikut menjadi format `.zip`:
- `app.js`
- `server.js`
- `appConfig.js`
- `package.json`
- `dist/` (beserta seluruh isinya)
- `public/` (beserta folder aset)
*(Catatan: Jangan sertakan folder `node_modules` dalam zip, karena dependensi akan di-install langsung di server cPanel).*

### Langkah 3: Konfigurasi di cPanel Satelitweb
1. Login ke **cPanel** akun hosting Anda.
2. Cari menu **Software** -> Klik **Setup Node.js App**.
3. Klik tombol **Create Application**:
   - **Node.js version**: Pilih versi **18.x, 20.x, atau 22.x** (disarankan LTS terbaru).
   - **Application mode**: Pilih **Production**.
   - **Application root**: Isi nama folder proyek (misalnya: `clearview` atau `public_html`).
   - **Application URL**: Pilih domain atau subdomain Anda (misalnya: `clearviewkacafilm.com`).
   - **Application startup file**: Isi persis: `app.js`.
4. Klik **Create** di pojok kanan atas.

### Langkah 4: Unggah File via File Manager cPanel
1. Buka menu **File Manager** di cPanel.
2. Masuk ke folder Application Root yang dibuat tadi (misal: `/clearview`).
3. Unggah file zip Anda dan lakukan **Extract**.
4. Pastikan file `app.js`, `appConfig.js`, `package.json`, dan folder `dist/` berada langsung di dalam folder root aplikasi tersebut.

### Langkah 5: Pasang Environment Variables di cPanel
Di halaman **Setup Node.js App**, scroll ke bagian **Environment Variables**:
- Tambahkan Name: `GEMINI_API_KEY` | Value: `(API Key Google Gemini Anda)`
- Tambahkan Name: `NODE_ENV` | Value: `production`
Klik **Save**.

### Langkah 6: Install NPM Dependencies & Restart
1. Pada halaman **Setup Node.js App**, klik tombol **Run NPM Install**.
2. Tunggu hingga proses instalasi paket selesai.
3. Klik tombol **Restart** di bagian atas menu Node.js App.
4. Buka domain Anda di browser — website **ClearView Kaca Film** siap melayani pengunjung dengan performa tinggi!

---

## 📞 Dukungan & Layanan Pelanggan

Untuk pemesanan jasa pemasangan kaca film atau survei lokasi:
- **WhatsApp**: [0821-2591-8011](https://wa.me/6282125918011)
- **Alamat**: Jl Pondok Timur Indah No. 141, Mustika Jaya Kota Bekasi
- **Email**: clearviewtintsolutions@gmail.com
