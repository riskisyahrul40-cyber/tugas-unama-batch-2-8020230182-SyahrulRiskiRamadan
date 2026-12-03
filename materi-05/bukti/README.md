# Bukti pengerjaan

Simpan bukti aktual peserta sebagai `tampilan.png` di folder ini.

## Skenario testing

| No. | Langkah | Hasil yang diharapkan | Hasil aktual |
| --- | --- | --- | --- |
| 1 | 375 px | 1 kolom. | Berhasil: Katalog kelas tampil dalam 1 kolom vertikal berisi enam kartu kelas tanpa terpotong. |
| 2 | 768 px | 2 kolom. | Berhasil: Katalog kelas beradaptasi menjadi 2 kolom sejajar (`sm:grid-cols-2`) untuk seluruh enam kartu. |
| 3 | 1280 px | 3 kolom. | Berhasil: Katalog kelas tampil penuh dalam 3 kolom sejajar (`lg:grid-cols-3`) secara proporsional. |
| 4 | Ubah utility latar lalu simpan | gaya berubah setelah build mendeteksi perubahan. | Berhasil: Watcher Tailwind CSS v4 (`npm start`) otomatis memperbarui `src/output.css` dan tampilan langsung berubah saat halaman dimuat ulang. |
| 5 | Klik tautan pendaftaran | bagian tujuan tampil. | Berhasil: Klik tombol "Daftar Kelas" pada kartu menggulir halaman menuju bagian `#pendaftaran`. |

### Materi 05 · Tailwind CSS Dasar

- **Hasil Uji 1 (Build Tailwind CSS v4 & Responsivitas Grid):** Proses kompilasi `src/input.css` ke `src/output.css` berjalan lancar dan tata letak katalog enam kelas beradaptasi responsif dari 1 kolom (375 px), 2 kolom (768 px), hingga 3 kolom (1280 px).
- **Hasil Uji 2 (Utility Styling, Flexbox Metadata, & Navigasi Pendaftaran):** Seluruh kartu menerapkan utility spacing, border, shadow, dan Flexbox pada metadata durasi/level, serta tautan pendaftaran mengarah tepat ke bagian `#pendaftaran`.
- **Bukti Tampilan:** [Lihat Tampilan Katalog Kelas (`bukti/tampilan.png`)](materi-05/bukti/tampilan.png)