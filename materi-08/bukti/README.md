
# Bukti Pengerjaan Materi 08

Bukti pengerjaan program Function, Scope, Hoisting, Closure, dan `this`.

## 1. Bukti Output Program

File `output.txt` berisi hasil eksekusi program `tiket.js` menggunakan Node.js.

[Lihat Hasil Output Program](output.txt)

## 2. Bukti Tampilan

Screenshot berikut merupakan dokumentasi pengerjaan program.

![Bukti Pengerjaan](lampiran.png)

## 3. Skenario Pengujian

| No. | Langkah Pengujian | Hasil yang Diharapkan | Hasil Aktual |
|---|---|---|---|
| 1 | Buat Sesi A=5 dan B=3, pesan 2 tiket A | A=3, B=3 | Berhasil |
| 2 | Pesan 4 tiket A | Ditolak, A tetap 3 | Berhasil |
| 3 | Pesan 0 atau 1.5 tiket | Ditolak | Berhasil |
| 4 | Panggil function declaration sebelum definisi | Berhasil, function expression menghasilkan ReferenceError yang tertangani | Berhasil |

## 4. Kesimpulan

Program berhasil menjalankan function declaration, function expression, arrow function, scope, closure, penggunaan `this`, dan hoisting sesuai instruksi Materi 08.
