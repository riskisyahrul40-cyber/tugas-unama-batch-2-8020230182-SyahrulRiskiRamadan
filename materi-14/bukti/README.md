
# Bukti Pengerjaan Materi 14

Screenshot hasil pengerjaan disimpan dengan nama `tampilan.png`.

## Skenario Pengujian

| No. | Langkah Pengujian | Hasil yang Diharapkan | Hasil Aktual |
|---|---|---|---|
| 1 | Reload halaman dengan Network Throttling | Indikator loading muncul sebelum data ditampilkan | Berhasil |
| 2 | Memblokir request `contacts.json` | Pesan error dan tombol Coba lagi muncul | Berhasil |
| 3 | Mengubah fixture menjadi array kosong `[]` | Pesan Belum ada kontak muncul | Berhasil |
| 4 | Submit nama kosong atau email tidak valid | Pesan validasi ditampilkan | Berhasil |
| 5 | Menambahkan kontak baru | Kontak baru muncul dalam daftar | Berhasil |
| 6 | Mengedit kontak yang tersedia | Data berubah tanpa menambah jumlah kontak dan ID tetap | Berhasil |
| 7 | Menghapus kontak terakhir | Daftar kontak menjadi kosong | Berhasil |
| 8 | Mengubah tema terang dan gelap | Header dan daftar kontak mengikuti perubahan tema | Berhasil |

## Screenshot

[Lihat Screenshot Tampilan Aplikasi](tampilan.png)

## File Bukti

- `tampilan.png` — Screenshot utama aplikasi.
- `tampilan1.png` — Screenshot tambahan pengujian aplikasi.
- `tampilan2.png` — Screenshot tambahan pengujian aplikasi.
