
# Materi 11 · DOM dan Event

**Proyek — Checklist Persiapan Workshop**

Buat halaman checklist yang dapat menambah, menandai, dan menghapus item persiapan workshop.

## Tujuan Pengerjaan

1. Memilih elemen menggunakan `querySelector`.
2. Mendaftarkan event submit menggunakan `addEventListener`.
3. Mencegah halaman reload menggunakan `preventDefault()`.
4. Membersihkan input menggunakan `trim()` dan menolak judul kosong.
5. Membuat elemen baru menggunakan `createElement()` dan `textContent`.
6. Menggunakan class untuk memberikan tanda pada item yang selesai.
7. Menggunakan atribut `aria-pressed` pada tombol perubahan status.
8. Menampilkan jumlah item aktif dan pesan ketika daftar kosong.

## File yang Dibuat

- `index.html` — Struktur halaman checklist.
- `style.css` — Tampilan dan desain halaman.
- `script.js` — Fungsi tambah, tandai, hapus, dan penghitung item.
- `contoh-output.md` — Contoh hasil tampilan.
- `bukti/` — Dokumentasi hasil pengerjaan.

## Cara Menjalankan

1. Buka folder `materi-11`.
2. Jalankan file `index.html` menggunakan browser.
3. Masukkan judul persiapan workshop.
4. Klik tombol Tambah.
5. Gunakan tombol Selesai untuk mengubah status item.
6. Gunakan tombol Hapus untuk menghapus item.

## Skenario Pengujian

| No. | Langkah Pengujian | Hasil yang Diharapkan | Hasil Aktual |
|---|---|---|---|
| 1 | Membuka halaman | Menampilkan 0 item aktif dan pesan kosong. | Isi setelah pengujian |
| 2 | Memasukkan spasi saja | Input ditolak dan muncul pesan peringatan. | Isi setelah pengujian |
| 3 | Menambahkan dua item | Kedua item tampil dan jumlah menjadi 2 item aktif. | Isi setelah pengujian |
| 4 | Menandai satu item selesai | Jumlah aktif menjadi 1 dan aria-pressed berubah menjadi true. | Isi setelah pengujian |
| 5 | Mengaktifkan kembali item | Jumlah aktif kembali menjadi 2 dan aria-pressed menjadi false. | Isi setelah pengujian |
| 6 | Menghapus seluruh item | Jumlah menjadi 0 dan pesan kosong muncul kembali. | Isi setelah pengujian |

## Bukti Pengerjaan

Screenshot hasil pengerjaan dapat dilihat pada folder bukti.

- [Screenshot Tampilan Checklist](bukti/tampilan.png)
- [Screenshot Tambahan](bukti/lampiran1.png)

## Kesimpulan

Program Checklist Persiapan Workshop dibuat menggunakan JavaScript DOM dan Event. Program dapat menambahkan item secara dinamis, mengubah status item menjadi selesai atau aktif kembali, menghapus item, melakukan validasi input, serta memperbarui jumlah item aktif secara otomatis.
