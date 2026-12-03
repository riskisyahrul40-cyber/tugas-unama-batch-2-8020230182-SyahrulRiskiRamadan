# Bukti pengerjaan

Simpan bukti aktual peserta sebagai `tampilan.png` di folder ini.

## Skenario testing

| No. | Langkah | Hasil yang diharapkan | Hasil aktual |
| --- | --- | --- | --- |
| 1 | Buka `index.html` di browser | Struktur HTML semantik (`header`, `main`, `section`, `footer`), tabel jadwal dengan `caption` dan `scope`, serta elemen media tampil lengkap. | Berhasil: Seluruh bagian halaman tampil terstruktur rapi dengan tabel jadwal 3 sesi, pemutar video, dan pemutar audio. |
| 2 | Uji pemutar video & audio | Kontrol media tampil dan dapat diputar dari folder `assets/` tanpa error tata letak. | Berhasil: Elemen `<video>` dan `<audio>` menampilkan kontrol pemutaran dengan proporsi bingkai yang rapi. |
| 3 | Submit form kosong / tidak valid | Browser memblokir pengiriman form karena atribut `required` pada input nama, email, kelas, tipe peserta, dan checkbox. | Berhasil: Validasi bawaan HTML5 aktif dan meminta pengguna melengkapi seluruh kolom wajib sebelum dikirim. |
| 4 | Isi form lengkap lalu klik Daftar Sekarang | Halaman berpindah ke `terima-kasih.html` dan menampilkan ringkasan data (Nama, Email, Kelas, Tipe Peserta) sesuai input. | Berhasil: Data pendaftaran terkirim via query string (`GET`) dan ditampilkan kembali secara akurat di kartu ringkasan halaman `terima-kasih.html`. |
| 5 | Uji tampilan mobile (375 px) | Tabel jadwal, grid media, kartu radio, dan form beradaptasi menjadi 1 kolom tanpa terpotong. | Berhasil: Seluruh elemen responsif menyesuaikan lebar layar mobile dengan rapi dan mudah diisi. |

### Materi 02 · HTML Semantik, Tabel, Media, & Form

- **Hasil Uji 1 (Struktur Semantik, Tabel Jadwal, & Media):** Halaman pendaftaran workshop (`Workshop Web Dasar — bersama Riski`) berhasil menerapkan elemen HTML5 semantik, tabel jadwal dengan `caption` dan atribut `scope`, serta komponen `<video>` dan `<audio>` dengan kontrol pemutaran.
- **Hasil Uji 2 (Validasi Form & Halaman Konfirmasi):** Formulir pendaftaran memvalidasi seluruh input wajib (`text`, `email`, `select`, `radio`, dan `checkbox`), lalu meneruskan data ke halaman `terima-kasih.html` untuk ditampilkan pada ringkasan pendaftaran.
- **Bukti Tampilan:** [Lihat Tampilan Halaman Workshop (`bukti/tampilan.png`)](02-html-semantik-form/bukti/tampilan.png)