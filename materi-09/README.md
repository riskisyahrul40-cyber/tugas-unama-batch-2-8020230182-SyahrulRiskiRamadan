
# Materi 09 · Prototype dan OOP

**Proyek — Peminjaman buku.** Buat program konsol dengan kelas dasar `Buku` dan dua turunannya, `BukuFisik` dan `BukuDigital`.

- Isi kode dan judul lewat constructor. Gunakan private field untuk status pinjam dan private method untuk validasi perubahan status. Sediakan method publik untuk meminjam dan mengembalikan buku.
- Tetapkan batas pinjam tujuh hari untuk buku fisik dan tiga hari untuk buku digital melalui method yang dioverride. Tampilkan ringkasan kedua jenis melalui pemanggilan method yang sama dari satu array.
- Buat static method untuk memvalidasi kode buku berformat `BK-001`. Tunjukkan di konsol bahwa dua instance dari kelas yang sama berbagi referensi method publik melalui prototype.
- Tolak peminjaman ganda dan pengembalian buku yang belum dipinjam. Tampilkan pesan status yang sesuai.

**Uji.** Peminjaman pertama sukses, peminjaman kedua atas buku yang sama ditolak, dan setelah pengembalian buku dapat dipinjam lagi. Kedua jenis buku menampilkan durasi yang sesuai.

## File yang dibuat

perpustakaan.js

## Panduan pengerjaan

1. Buat kelas dasar dengan constructor dan status privat.
2. Tambahkan jenis fisik serta digital, lalu override durasi pinjam.
3. Validasi kode lewat static method dan demonstrasikan referensi prototype.
4. Jalankan urutan pinjam, pinjam ulang, dan kembali.

## Cara menjalankan

Jalankan `node perpustakaan.js`.

Lihat [contoh output](contoh-output.txt) untuk membandingkan hasil.

## Skenario testing

| No. | Langkah | Hasil yang diharapkan | Hasil aktual |
| --- | --- | --- | --- |
| 1 | Kode BK-001 | valid; ABC → ditolak. | BK-001 valid dan ABC ditolak. |
| 2 | Kembalikan buku yang tersedia | ditolak. | Pengembalian ditolak karena buku belum dipinjam. |
| 3 | Pinjam buku dua kali | pertama sukses, kedua ditolak. | Peminjaman pertama berhasil dan peminjaman kedua ditolak. |
| 4 | Kembalikan lalu pinjam lagi | sukses. | Buku berhasil dikembalikan dan dapat dipinjam kembali. |
| 5 | Bandingkan method dua instance dari kelas sama | true. | Hasil perbandingan method adalah true. |

## Bukti pengumpulan

Simpan bukti aktual di `bukti/output.txt`. Catat minimal dua hasil uji aktual di README utama, lalu tautkan ke bukti tersebut.
