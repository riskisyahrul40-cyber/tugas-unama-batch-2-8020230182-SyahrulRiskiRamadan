
# Materi 05 · Tailwind CSS Dasar

## Proyek: Katalog Kelas

Membuat halaman katalog kelas pengembangan web menggunakan Tailwind CSS v4. Website menampilkan hero section dan enam kartu kelas yang berisi judul, deskripsi, durasi, level, serta tautan informasi pendaftaran.

## Teknologi dan konsep yang digunakan

- Tailwind CSS v4.
- Utility spacing dan sizing.
- Typography dan background.
- Border, radius, dan shadow.
- Flexbox untuk metadata kartu.
- CSS Grid untuk katalog kelas.
- Responsive design dengan pendekatan mobile-first.
- Breakpoint sm dan lg.
- Custom theme menggunakan @theme.
- Build CSS menggunakan Tailwind CLI.

## Struktur folder

```text
materi-05/
├── README.md
├── package.json
├── package-lock.json
├── contoh-output.md
├── src/
│   ├── index.html
│   ├── input.css
│   └── output.css
└── bukti/
    ├── README.md
    ├── tampilan.png
    ├── tampilan-beranda.png
    └── tampilan-pendaftaran.png
```

## Cara menjalankan

1. Buka terminal pada folder materi-05.
2. Jalankan perintah npm ci.
3. Jalankan npm start untuk mengaktifkan Tailwind watcher.
4. Buka src/index.html menggunakan browser.
5. Untuk build CSS akhir, jalankan npm run build.

## Skenario testing

| No. | Langkah Pengujian | Hasil yang Diharapkan | Hasil Aktual |
|---|---|---|---|
| 1 | Buka pada ukuran 375 px | Enam kartu tampil dalam 1 kolom | Berhasil, sesuai hasil pengujian |
| 2 | Buka pada ukuran 768 px | Enam kartu tampil dalam 2 kolom | Berhasil, sesuai hasil pengujian |
| 3 | Buka pada ukuran 1280 px | Enam kartu tampil dalam 3 kolom | Berhasil, sesuai hasil pengujian |
| 4 | Ubah utility warna latar dan simpan | CSS diperbarui oleh watcher | Berhasil, sesuai hasil pengujian |
| 5 | Klik tombol Daftar Kelas | Halaman menuju bagian pendaftaran | Berhasil, sesuai hasil pengujian |

## Bukti pengumpulan

Bukti pengerjaan terdapat di folder bukti.

- [Screenshot utama katalog](bukti/tampilan.png)
- [Screenshot beranda](bukti/tampilan-beranda.png)
- [Screenshot pendaftaran](bukti/tampilan-pendaftaran.png)

## Kesimpulan

Website Katalog Kelas berhasil dibuat menggunakan Tailwind CSS v4 dengan menerapkan utility-first, Flexbox, CSS Grid, dan responsive design. Halaman menampilkan enam kartu kelas dan bagian informasi pendaftaran.
