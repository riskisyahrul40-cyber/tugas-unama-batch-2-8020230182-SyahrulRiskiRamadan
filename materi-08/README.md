
# Materi 08 · Function, scope, hoisting, closure, dan this

**Proyek — Penghitung tiket workshop.**

Buat program konsol yang mengelola kuota dua sesi secara independen. Program menggunakan function, scope, closure, dan this untuk mengatur pemesanan tiket workshop.

## Instruksi Pengerjaan

- Gunakan function declaration untuk membuat sesi. Simpan kuota di scope fungsi dan kembalikan method `pesan(jumlah)` serta `lihatSisa()` yang mengakses kuota melalui closure. Tolak jumlah yang bukan bilangan bulat positif atau melebihi sisa kuota.
- Gunakan function expression untuk memvalidasi jumlah dan arrow function untuk memformat ringkasan.
- Simpan nama sesi pada object. Buat method biasa yang menggunakan `this` untuk membaca nama sesi.
- Buat demo hoisting terpisah yang menunjukkan hasil memanggil function declaration sebelum deklarasi, lalu membandingkannya dengan function expression yang disimpan dalam `const`. Tangani error agar demo bisa selesai.

## Uji Program

Sesi A berkuota 5 dan sesi B berkuota 3. Setelah memesan 2 tiket A, sisanya 3 untuk A dan 3 untuk B. Pemesanan 4 tiket A ditolak dan sisa tetap 3.

## File yang Dibuat

- `tiket.js`

## Panduan Pengerjaan

1. Buat fungsi pembentuk sesi dan letakkan kuota dalam scope lokal.
2. Validasi jumlah sebelum mengurangi kuota; panggil sesi sebagai object agar `this` merujuk sesi yang benar.
3. Letakkan demo hoisting dalam blok terpisah dan tangani `ReferenceError`.

## Cara Menjalankan

Jalankan perintah berikut melalui terminal:

```bash
node tiket.js
```

Lihat [contoh output](contoh-output.txt) untuk membandingkan hasil program.

## Skenario Testing

| No. | Langkah | Hasil yang Diharapkan | Hasil Aktual |
|---|---|---|---|
| 1 | Buat A=5 dan B=3, pesan 2 tiket A | A=3, B=3. | Berhasil, sisa A=3 dan B=3. |
| 2 | Pesan 4 tiket A | Ditolak, A tetap 3. | Berhasil, pemesanan ditolak dan sisa A tetap 3. |
| 3 | Pesan 0 atau 1.5 | Ditolak. | Berhasil, kedua jumlah ditolak karena tidak valid. |
| 4 | Panggil declaration sebelum definisi | Berhasil; function expression const menghasilkan ReferenceError tertangani. | Berhasil, declaration dapat dipanggil dan ReferenceError berhasil ditangani. |

## Bukti Pengumpulan

Simpan bukti aktual pengerjaan di folder `bukti/`.

File bukti yang digunakan:

- `bukti/output.txt` — hasil eksekusi program.
- `bukti/lampiran.png` — dokumentasi tampilan pengerjaan.
- `bukti/README.md` — penjelasan dan skenario pengujian.

Catat minimal dua hasil pengujian aktual di README utama, lalu tautkan ke bukti tersebut.

## Kesimpulan

Program penghitung tiket workshop berhasil menerapkan function declaration, function expression, arrow function, scope, closure, penggunaan `this`, dan hoisting sesuai instruksi Materi 08.
