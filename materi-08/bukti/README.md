# Bukti pengerjaan

Simpan bukti aktual peserta sebagai `output.txt` di folder ini.

## Skenario testing

| No. | Langkah | Hasil yang diharapkan | Hasil aktual |
| --- | --- | --- | --- |
| 1 | Buat A=5 dan B=3, pesan 2 tiket A | A=3, B=3. | Berhasil: Sisa kuota Sesi A berkurang menjadi 3 dan Sesi B tetap independen dengan sisa 3. |
| 2 | Pesan 4 tiket A | ditolak, A tetap 3. | Berhasil: Pemesanan 4 tiket pada Sesi A ditolak karena melebihi sisa kuota, dan sisa kuota tetap 3. |
| 3 | Pesan 0 atau 1.5 | ditolak. | Berhasil: Input 0 dan 1.5 ditolak oleh function expression validasi dan sisa kuota tidak berubah. |
| 4 | Panggil declaration sebelum definisi | berhasil; function expression const → ReferenceError tertangani. | Berhasil: Pemanggilan function declaration sebelum definisi berjalan normal, sedangkan function expression `const` memicu `ReferenceError` yang tertangani blok `try...catch`. |

### Materi 08 · Function, Scope, Hoisting, Closure, dan `this`

- **Hasil Uji 1 (Closure Kuota Independen & Validasi):** Pemesanan 2 tiket pada Sesi A (kuota awal 5) menyisakan 3 tiket tanpa memengaruhi Sesi B (tetap 3), serta menolak pemesanan melebihi kuota (4 tiket) maupun input non-bilangan bulat positif (`0` dan `1.5`).
- **Hasil Uji 2 (Konteks `this` & Demo Hoisting):** Method object membaca nama sesi secara dinamis melalui `this`, sementara blok demo hoisting membuktikan function declaration berhasil dipanggil sebelum definisi dan function expression `const` memunculkan `ReferenceError` yang tertangani dengan baik.
- **Bukti Output:** [Lihat Hasil Output Program (`bukti/output.txt`)](materi-08/bukti/output.txt)