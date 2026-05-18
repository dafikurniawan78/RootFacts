# 🌿 RootFacts AI - Smart Herbarium & AI Fun Facts

**RootFacts AI** adalah aplikasi web interaktif (*PWA-ready*) berbasis kecerdasan buatan (*Artificial Intelligence*) yang berjalan **100% lokal di browser pengguna**. Aplikasi ini mendeteksi 18 jenis sayuran, tanaman akar, bumbu, dan umbi secara *real-time* lewat kamera perangkat, lalu menyajikan fakta unik nutrisi, sejarah, atau lelucon menarik dengan gaya bahasa pilihan Anda!

Aplikasi ini dilengkapi dengan fitur gamifikasi **Buku Album Koleksi (Herbarium Virtual)** untuk mendorong pengguna menjelajahi dunia botani dan mengumpulkan semua spesimen tanaman.

---

## ✨ Fitur Utama

### 1. 🤖 AI Computer Vision Lokal (TensorFlow.js)
Mendeteksi objek sayuran secara instan dari tangkapan kamera perangkat menggunakan model klasifikasi gambar *deep learning* **TensorFlow.js**. Seluruh proses pemindaian berjalan offline dan lokal di perangkat Anda tanpa mengirim gambar ke server mana pun (*100% Privacy Secured*).

### 2. ✍️ AI Fun Facts Generator (Transformers.js)
Menghasilkan fakta unik tentang sayuran yang terdeteksi menggunakan model pemrosesan bahasa alami (NLP) **Transformers.js** langsung di browser. Anda dapat memilih 4 gaya bahasa (*Tone of Voice*):
- 😐 **Normal**: Fakta umum yang informatif dan bergizi.
- 😂 **Lucu (Funny)**: Ulasan dibalut lelucon segar dan analogi jenaka.
- 💼 **Profesional**: Fakta berfokus pada nutrisi ilmiah dan kesehatan tubuh.
- 💬 **Santai (Casual)**: Penyampaian kasual seperti berbincang dengan teman dekat.

### 📖 3. Buku Album Koleksi (Herbarium Virtual)
Sistem gamifikasi interaktif untuk mencatat kemajuan koleksi spesimen Anda:
- **Kemajuan Koleksi (Collection Progress)**: Indikator persentase dan progress bar neon estetik yang melacak kemajuan Anda membuka ke-18 jenis spesimen.
- **Kartu Terkunci (Locked Cards)**: Ditampilkan abu-abu redup dengan ikon gembok. Bila diklik, kartu akan bergetar (*wiggle animation*) dengan balon petunjuk interaktif.
- **Kartu Terbuka (Unlocked Cards)**: Menyala terang dengan gradien warna alami khas tanaman tersebut lengkap dengan lencana emas.
- **Modal Ensiklopedia Kaca (Encyclopedia Factsheet)**: Klik kartu terbuka untuk membaca kembali ulasan fakta unik AI yang tersimpan dalam kotak *glassmorphism* pegas yang cantik.
- **Toast Sukses Pemindaian**: Notifikasi meluncur otomatis di atas scanner saat Anda berhasil mendeteksi dan membuka spesimen sayuran baru.

### 📱 4. Desain Premium & Responsif
- **Frosted Glass Navbar**: Navigasi transparan estetik di halaman beranda.
- **Showcase Simulasi Interaktif**: Mencoba hasil deteksi secara instan lewat visualisasi smartphone interaktif tanpa perlu menyalakan kamera.
- **Dukungan Penuh Mobile & Tablet**: Layout adaptif yang mulus dan nyaman digunakan di segala jenis resolusi layar ponsel maupun tablet.

---

## 🥕 18 Spesimen Tanaman yang Didukung
Model AI RootFacts mengenali 18 klasifikasi sayuran, tanaman akar, bumbu, dan umbi berikut:
1. **Beetroot** (Bit)
2. **Paprika** (Paprika)
3. **Cabbage** (Kubis)
4. **Carrot** (Wortel)
5. **Cauliflower** (Kembang Kol)
6. **Chilli** (Cabai)
7. **Corn** (Jagung)
8. **Cucumber** (Mentimun)
9. **Eggplant** (Terong)
10. **Garlic** (Bawang Putih)
11. **Ginger** (Jahe)
12. **Lettuce** (Selada)
13. **Onion** (Bawang Merah)
14. **Peas** (Kacang Polong)
15. **Potato** (Kentang)
16. **Turnip** (Lobak)
17. **Soybean** (Kedelai)
18. **Spinach** (Bayam)

---

## 🛠️ Teknologi yang Digunakan

- **Core**: HTML5, Vanilla CSS3 (Custom Variables, Keyframe Animations, Glassmorphism), Modern JavaScript (ES6 Modules).
- **Kecerdasan Buatan**: TensorFlow.js (Klasifikasi Citra), Transformers.js (NLP).
- **Bundler & Tooling**: Webpack 5 (Asset loader, CSS Extraction, Dev Server, Service Worker compiler).
- **Library Ikon**: Lucide Icons (Terintegrasi dinamis lewat CDN).
- **Penyimpanan Lokal**: LocalStorage API (Untuk menyimpan data koleksi Herbarium secara persisten & offline).

---

## 🚀 Cara Menjalankan Proyek Secara Lokal

### Prasyarat
Pastikan Anda sudah menginstal **Node.js** (versi 18 ke atas disarankan) di komputer Anda.

### Langkah 1: Pasang Dependensi
Buka terminal pada direktori proyek ini, lalu jalankan perintah:
```bash
npm install
```

### Langkah 2: Jalankan Server Pengembangan (Dev Server)
Untuk menjalankan aplikasi secara lokal dengan fitur *Hot Module Replacement (HMR)*:
```bash
npm run start-dev
```
Buka browser Anda dan kunjungi alamat:
👉 **[http://localhost:8080](http://localhost:8080)**

### Langkah 3: Kompilasi untuk Produksi (Build Bundle)
Untuk mengompilasi dan mengoptimalkan aset proyek menjadi file produksi siap sebar (*production bundle*):
```bash
npm run build
```
Hasil kompilasi akan otomatis masuk ke dalam direktori `/dist` dan siap diunggah ke layanan seperti Netlify, Vercel, atau GitHub Pages.

---

## 📦 Informasi Git & Pengabaian File
Proyek ini sudah dilengkapi dengan berkas **`.gitignore`** untuk mengabaikan folder-folder berat atau konfigurasi pribadi agar tidak terunggah ke repositori Git Anda:
- `node_modules/` (Berisi ribuan library dependensi - akan diunduh otomatis via `npm install`).
- `dist/` atau `build/` (Hasil kompilasi produksi).
- Folder pengaturan editor (`.vscode/`, `.idea/`).

Selamat menjelajahi keunikan dunia tanaman dengan RootFacts AI! 🌱
