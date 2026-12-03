# Bukti pengerjaan

Simpan bukti aktual peserta sebagai `tampilan.png` di folder ini.

## Skenario testing

| No. | Langkah | Hasil yang diharapkan | Hasil aktual |
| --- | --- | --- | --- |
| 1 | Muat halaman | 0 aktif dan pesan kosong. | Berhasil: Penghitung menampilkan `0 item aktif` dan blok pesan daftar kosong tampil. |
| 2 | Submit spasi saja | jumlah tetap 0. | Berhasil: Input spasi ditolak setelah di-`trim()`, pesan peringatan muncul, dan penghitung tetap `0 item aktif`. |
| 3 | Tambah Siapkan laptop dan Cek proyektor | 2 aktif. | Berhasil: Kedua item dibuat via `createElement` dan `textContent`, pesan kosong tersembunyi, dan penghitung berubah menjadi `2 item aktif`. |
| 4 | Tandai satu selesai lalu aktifkan kembali | jumlah 1 lalu 2 dan aria-pressed berubah. | Berhasil: Menandai item selesai menambahkan class `.selesai`, mengubah `aria-pressed="true"`, dan menurunkan penghitung menjadi `1 item aktif`; saat diaktifkan kembali menjadi `aria-pressed="false"` dan `2 item aktif`. |
| 5 | Hapus keduanya | pesan kosong muncul. | Berhasil: Setelah kedua item dihapus, penghitung kembali ke `0 item aktif` dan pesan daftar kosong muncul kembali. |

### Materi 11 · DOM dan Event (Checklist Persiapan Workshop)

- **Hasil Uji 1 (Manipulasi DOM Dinamis & Validasi Form):** Penambahan item menggunakan `querySelector`, `addEventListener`, `createElement`, dan `textContent` berhasil memvalidasi input kosong/spasi serta menyembunyikan pesan daftar kosong secara otomatis.
- **Hasil Uji 2 (Perubahan Status `aria-pressed`, Penghapusan, & Counter Aktif):** Perubahan status selesai/aktif berhasil memperbarui class `.selesai`, atribut `aria-pressed`, dan penghitung `item aktif` secara real-time hingga kembali menampilkan pesan kosong saat seluruh item dihapus.
- **Bukti Tampilan:** [Lihat Tampilan Checklist Workshop (`bukti/tampilan.png`)](materi-11/bukti/tampilan.png)