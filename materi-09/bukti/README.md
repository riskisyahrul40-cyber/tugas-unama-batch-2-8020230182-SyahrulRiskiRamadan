# Bukti pengerjaan

Simpan bukti aktual peserta sebagai `output.txt` di folder ini.

## Skenario testing

| No. | Langkah | Hasil yang diharapkan | Hasil aktual |
| --- | --- | --- | --- |
| 1 | Kode BK-001 | valid; ABC → ditolak. | Berhasil: Static method `Buku.validasiKode()` menerima `BK-001` sebagai valid dan menolak kode `ABC` dengan pesan error. |
| 2 | Kembalikan buku yang tersedia | ditolak. | Berhasil: Pemanggilan `kembalikan()` pada buku yang belum dipinjam ditolak oleh private method validasi. |
| 3 | Pinjam buku dua kali | pertama sukses, kedua ditolak. | Berhasil: Peminjaman pertama mencetak `BK-001 berhasil dipinjam.`, sedangkan peminjaman kedua ditolak dengan pesan `BK-001 sudah dipinjam.`. |
| 4 | Kembalikan lalu pinjam lagi | sukses. | Berhasil: Buku berhasil dikembalikan (`BK-001 berhasil dikembalikan.`) dan dapat dipinjam kembali (`BK-001 berhasil dipinjam.`). |
| 5 | Bandingkan method dua instance dari kelas sama | true. | Berhasil: Perbandingan `buku1.pinjam === buku3.pinjam` menghasilkan `true` karena method publik dibagi lewat prototype. |

### Materi 09 · Prototype dan OOP (Peminjaman Buku)

- **Hasil Uji 1 (Encapsulation, Inheritance, & Polymorphism):** Kelas dasar `Buku` dengan private field `#dipinjam` dan private method validasi berhasil diturunkan menjadi `BukuFisik` (7 hari) dan `BukuDigital` (3 hari), menolak peminjaman ganda maupun pengembalian buku yang belum dipinjam.
- **Hasil Uji 2 (Static Validation & Prototype Sharing):** Static method `Buku.validasiKode()` memvalidasi format `BK-001` dan menolak `ABC`, serta perbandingan dua instance dari kelas yang sama membuktikan method publik dibagi melalui prototype (`true`).
- **Bukti Output:** [Lihat Hasil Output Program (`bukti/output.txt`)](materi-09/bukti/output.txt)