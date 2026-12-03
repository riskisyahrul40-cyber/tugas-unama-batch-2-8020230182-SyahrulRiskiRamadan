# Bukti pengerjaan

Simpan bukti aktual peserta sebagai `tampilan.png` di folder ini.

## Skenario testing

| No. | Langkah | Hasil yang diharapkan | Hasil aktual |
| --- | --- | --- | --- |
| 1 | 375 px | 1 kolom, enam kartu. | Berhasil: Galeri tampil dalam 1 kolom vertikal berisi enam kartu proyek tanpa terpotong. |
| 2 | 768 px | 2 kolom, enam kartu. | Berhasil: Galeri menyesuaikan menjadi 2 kolom sejajar untuk seluruh enam kartu proyek. |
| 3 | 1280 px | 3 kolom, enam kartu. | Berhasil: Galeri tampil penuh dalam 3 kolom sejajar dengan lebar kontainer proporsional. |
| 4 | Tekan Tab | fokus jelas pada tautan. | Berhasil: Garis outline fokus terlihat jelas pada setiap tautan navigasi dan tombol kartu saat menekan tombol Tab. |
| 5 | Arahkan pointer | transisi berjalan, gambar tidak gepeng dan tidak ada scroll horizontal. | Berhasil: Efek hover, transisi, dan garis aksen berjalan mulus; rasio gambar seragam (tidak gepeng) dan tidak muncul scroll horizontal. |

### Materi 04 · CSS Layout dan Responsif

- **Hasil Uji 1 (Responsivitas Grid 375 px, 768 px, & 1280 px):** Tata letak galeri proyek berhasil beradaptasi secara responsif dari 1 kolom pada layar mobile (375 px), 2 kolom pada tablet (768 px), hingga 3 kolom pada desktop (1280 px) tanpa scroll horizontal.
- **Hasil Uji 2 (Proporsi Gambar, Interaksi & Aksesibilitas):** Seluruh gambar kartu memiliki rasio yang seragam (`aspect-ratio` & `object-fit`), animasi transisi hover berjalan halus, serta indikator fokus keyboard (`Tab`) terlihat jelas.
- **Bukti Tampilan:** [Lihat Tampilan Aplikasi (`bukti/tampilan.png`)](04-css-layout-responsif/bukti/tampilan.png)
