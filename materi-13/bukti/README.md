# Bukti pengerjaan

Simpan bukti aktual peserta sebagai `tampilan.png` di folder ini.

## Skenario testing

| No. | Langkah | Hasil yang diharapkan | Hasil aktual |
| --- | --- | --- | --- |
| 1 | Daftar baru | pesan belum ada tugas. | Berhasil: Saat halaman pertama kali dimuat, tampil kotak pesan daftar kosong (`Belum ada tugas belajar...`). |
| 2 | Tambah satu tugas | input kembali fokus. | Berhasil: Tugas baru masuk ke daftar dan kursor otomatis kembali fokus ke input judul melalui `useRef`. |
| 3 | Klik Tambah 3 contoh | jumlah menjadi 4 dan tugas pertama tetap ada. | Berhasil: Pemanggilan updater fungsional tiga kali menambahkan tepat 3 contoh tugas baru dengan ID unik tanpa menimpa tugas pertama (total 4 tugas). |
| 4 | Cari DOM dan dom | hasil sama. | Berhasil: Pencarian dengan `useMemo` bersifat case-insensitive sehingga kata kunci `DOM` dan `dom` sama-sama menampilkan `Latihan DOM` (`Filter menampilkan 1 hasil.`). |
| 5 | Cari teks yang tidak cocok | pesan hasil tidak ditemukan. | Berhasil: Ketika kata kunci tidak cocok, tampil pesan `Tidak ada tugas yang cocok.`. |
| 6 | Tandai satu tugas | hanya status baris itu berubah. | Berhasil: Klik tombol `Selesai` mengubah status baris terkait saja melalui callback stabil `useCallback` dan baris teroptimasi `React.memo`. |

### Materi 13 · React Hooks dan Rendering (Pengelola Tugas Belajar)

- **Hasil Uji 1 (Conditional Rendering, `useRef`, & Functional Updater):** Aplikasi menampilkan 3 kondisi tampilan secara dinamis (daftar kosong, filter kosong, daftar berisi item), mengembalikan fokus ke input via `useRef`, serta menambah 3 contoh tugas sekaligus menggunakan 3 pemanggilan functional updater dengan ID unik.
- **Hasil Uji 2 (Filter `useMemo` & Optimasi `useCallback` + `React.memo`):** Pencarian bekerja secara case-insensitive (`DOM` dan `dom` menghasilkan output identik) dan perubahan status selesai hanya memperbarui baris tugas yang diklik.
- **Bukti Tampilan:** [Lihat Tampilan Pengelola Tugas (`bukti/tampilan.png`)](materi-13/bukti/tampilan.png)