# Arfoxcode GitHub Pages

A lightweight, bilingual portfolio and project hub for **Arfoxcode**.

🌐 **Live site:** https://arfoxcode.github.io/  
💻 **Source code:** https://github.com/arfoxcode/arfoxcode.github.io

[![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-live-success?logo=github)](https://arfoxcode.github.io/)
[![Languages](https://img.shields.io/badge/languages-Indonesian%20%7C%20English-blue)](https://arfoxcode.github.io/)

---

## 🇮🇩 Bahasa Indonesia

### Tentang proyek

Website statis ini menjadi halaman profil dan pusat informasi proyek Arfoxcode. Isinya berfokus pada pengembangan Android, Kotlin, utilitas, eksperimen Termux, dan proyek open source.

Halaman dibuat dengan HTML, CSS, dan JavaScript murni. Tidak memerlukan framework, proses build, database, atau backend untuk dijalankan.

### Proyek yang ditampilkan

#### 1. Notif Logs
Aplikasi Android untuk merekam, mengelola, memfilter, dan mencari riwayat notifikasi.

Fokus fitur yang ditampilkan:
- Tampilan riwayat bergaya percakapan.
- Pencatatan dan pencarian notifikasi.
- Filter serta pengelolaan whitelist/blacklist.
- Dark mode dan halaman informasi aplikasi.

**Teknologi:** Android, Kotlin, Notification Listener.

#### 2. Novel Reader & Downloader
Konsep aplikasi pembaca dan pengunduh novel untuk sumber yang legal, dengan pendekatan server lokal atau aplikasi Android.

Fokus fitur yang ditampilkan:
- Membaca dan menyimpan chapter.
- Riwayat membaca.
- Backup dan restore.
- Ekspor EPUB.

**Teknologi:** Reader App, Flask, Termux.

> Catatan: bagian proyek di halaman ini merupakan ringkasan portofolio. Ketersediaan fitur dan status pengembangan masing-masing aplikasi dapat berubah.

### Fitur website

- Konten dalam Bahasa Indonesia dan English.
- Tombol **ID / EN** untuk mengganti bahasa.
- Preferensi bahasa disimpan di browser menggunakan `localStorage`.
- Bahasa awal mengikuti preferensi bahasa browser, dengan fallback ke English.
- Tahun footer diperbarui otomatis menggunakan JavaScript.
- Layout responsif untuk desktop dan perangkat seluler.
- Metadata SEO, Open Graph, Twitter Card, canonical URL, dan structured data JSON-LD.
- `robots.txt` dan `sitemap.xml` untuk membantu proses pengindeksan.

### Teknologi

| Teknologi | Penggunaan |
| --- | --- |
| HTML5 | Struktur halaman |
| CSS3 | Layout, tema, dan responsivitas |
| JavaScript | Penggantian bahasa dan tahun footer |
| GitHub Pages | Hosting website statis |

### Struktur repository

```text
.
├── index.html          # Konten dan metadata halaman
├── style.css           # Tema dan responsive layout
├── script.js           # Terjemahan ID/EN dan interaksi
├── robots.txt          # Aturan crawler
├── sitemap.xml         # Sitemap website
└── assets/
    ├── favicon.svg     # Ikon website
    └── og-cover.svg    # Gambar preview Open Graph
```

### Menjalankan secara lokal

Tidak ada dependency yang perlu diinstal. Clone repository, lalu buka `index.html` di browser.

```bash
git clone https://github.com/arfoxcode/arfoxcode.github.io.git
cd arfoxcode.github.io
```

Opsional, jalankan server lokal sederhana dari direktori proyek:

```bash
python3 -m http.server 8000
```

Kemudian buka http://localhost:8000/.

### Deploy ke GitHub Pages

Repository ini menggunakan pola penamaan GitHub Pages untuk situs pengguna:

`arfoxcode.github.io`

1. Push perubahan ke branch `main`.
2. Buka **Settings → Pages** pada repository.
3. Pada **Build and deployment**, pilih **Deploy from a branch**.
4. Pilih branch `main` dan folder `/(root)`.
5. Simpan pengaturan dan tunggu proses deployment selesai.

Website akan tersedia di:

https://arfoxcode.github.io/

Contoh alur update:

```bash
git add .
git commit -m "Update Arfoxcode website"
git push origin main
```

### SEO dan pemeliharaan

Jika alamat website atau struktur halaman berubah, periksa dan perbarui:
- canonical URL dan metadata Open Graph/Twitter di `index.html`;
- URL website di structured data JSON-LD;
- alamat sitemap pada `robots.txt`;
- URL dan tanggal `lastmod` pada `sitemap.xml`.

---

## 🇬🇧 English

### About

This static website is Arfoxcode's profile and project hub. It highlights Android development, Kotlin utilities, Termux experiments, and open-source work.

The site uses plain HTML, CSS, and JavaScript. No framework, build process, database, or backend is required.

### Featured projects

- **Notif Logs:** An Android notification-history app concept focused on recording, filtering, managing, and searching notifications.  
  **Technologies:** Android, Kotlin, Notification Listener.
- **Novel Reader & Downloader:** A reader/downloader project concept for legally available novels, with local-server or Android-app approaches. Planned areas include chapter saving, reading history, backup/restore, and EPUB export.  
  **Technologies:** Reader App, Flask, Termux.

Project descriptions are portfolio summaries. Features and development status may change over time.

### Website features

- Indonesian and English content.
- ID / EN language switcher.
- Language preference stored in browser `localStorage`.
- Initial language selected from the browser preference, falling back to English.
- Automatically updated footer year.
- Responsive desktop and mobile layout.
- SEO metadata, Open Graph, Twitter Card, canonical URL, and JSON-LD structured data.
- Crawler guidance and sitemap.

### Local development

No dependencies are required.

```bash
git clone https://github.com/arfoxcode/arfoxcode.github.io.git
cd arfoxcode.github.io
python3 -m http.server 8000
```

Open http://localhost:8000/ in your browser. You can also open `index.html` directly.

### Deployment

The repository is configured for GitHub Pages. Push to `main`, then verify **Settings → Pages → Deploy from a branch → main → /(root)**.

Live website: https://arfoxcode.github.io/

### Repository layout

See the structure listed in the Indonesian section above.

---

## Contact

- GitHub: https://github.com/arfoxcode
- Instagram: https://instagram.com/arfoxcode
- Website: https://arfoxcode.github.io/

---

Built with plain HTML, CSS, and JavaScript. Small, direct, and easy to maintain.
