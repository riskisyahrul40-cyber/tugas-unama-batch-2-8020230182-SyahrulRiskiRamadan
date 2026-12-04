
# Bukti Pengerjaan

Simpan bukti aktual pengerjaan peserta dengan nama `tampilan.png` di folder ini.

## Skenario Testing

| No. | Langkah Pengujian | Hasil yang Diharapkan | Hasil Aktual |
|---|---|---|---|
| 1 | Buka `index.html` di browser | Struktur HTML semantik (`header`, `main`, `section`, `footer`), tabel jadwal dengan `caption` dan `scope`, serta elemen media tampil lengkap. | Berhasil: Seluruh bagian halaman tampil terstruktur dengan rapi. Tabel jadwal menampilkan 3 sesi, serta tersedia pemutar video dan audio. |
| 2 | Uji pemutar video dan audio | Kontrol media tampil dan dapat diputar dari folder `assets/` tanpa mengalami kesalahan tampilan. | Berhasil: Elemen `<video>` dan `<audio>` menampilkan kontrol pemutaran dengan tampilan yang rapi. |
| 3 | Submit form kosong atau tidak valid | Browser memblokir pengiriman formulir karena atribut `required` pada kolom wajib. | Berhasil: Validasi bawaan HTML5 aktif dan meminta pengguna melengkapi seluruh kolom wajib sebelum formulir dikirim. |
| 4 | Isi formulir lengkap lalu klik Daftar Sekarang | Halaman berpindah ke `terima-kasih.html` dan menampilkan ringkasan data (Nama, Email, Kelas, dan Tipe Peserta) sesuai input. | Berhasil: Data pendaftaran dikirim melalui query string (`GET`) dan ditampilkan kembali pada kartu ringkasan di halaman `terima-kasih.html`. |
| 5 | Uji tampilan mobile (375 px) | Tabel jadwal, grid media, kartu radio, dan formulir menyesuaikan ukuran layar tanpa terpotong. | Berhasil: Seluruh elemen menyesuaikan lebar layar mobile dengan rapi dan mudah digunakan. |

## Hasil Pengujian Materi 02

**Materi 02 - HTML Semantik, Tabel, Media, dan Form**

- **Hasil Uji 1 (Struktur Semantik, Tabel Jadwal, dan Media):** Halaman pendaftaran workshop `Workshop Web Dasar — bersama Riski` berhasil menerapkan elemen HTML5 semantik, tabel jadwal dengan `caption` dan atribut `scope`, serta komponen `<video>` dan `<audio>` yang dilengkapi kontrol pemutaran.

- **Hasil Uji 2 (Validasi Form dan Halaman Konfirmasi):** Formulir pendaftaran memiliki validasi untuk seluruh input wajib, yaitu `text`, `email`, `select`, `radio`, dan `checkbox`. Setelah data diisi dengan benar, formulir akan mengarahkan pengguna ke halaman `terima-kasih.html` untuk menampilkan ringkasan pendaftaran.

## Bukti Tampilan

Berikut adalah screenshot hasil pengerjaan halaman workshop:

![Tampilan Halaman Workshop](tampilan.png)

[Klik di sini untuk melihat screenshot tampilan website](tampilan.png)
