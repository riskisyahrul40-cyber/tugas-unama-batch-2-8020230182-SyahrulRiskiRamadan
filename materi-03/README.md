
# Materi 03 · CSS Dasar

## Proyek: Kartu Profil Mentor

Pada materi ini dibuat sebuah halaman profil mentor menggunakan HTML dan CSS. Halaman menampilkan foto, nama, keahlian, deskripsi profil, label mentor, serta dua tombol tindakan.

## Tujuan Pengerjaan

1. Menggunakan stylesheet eksternal untuk mengatur tampilan halaman.
2. Menerapkan selector elemen, class, dan descendant.
3. Mengatur tipografi, warna, latar belakang, border, radius, padding, dan margin.
4. Menggunakan Flexbox untuk mengatur posisi tombol.
5. Menggunakan position relative dan absolute untuk menempatkan label mentor.
6. Menggunakan overflow agar teks bio yang panjang dapat digulir.
7. Menerapkan box-sizing agar ukuran elemen tetap terkontrol.

## File yang Dibuat

- `index.html` — struktur halaman profil mentor.
- `style.css` — pengaturan tampilan menggunakan CSS.
- `assets/` — folder penyimpanan gambar profil.

## Cara Menjalankan

1. Buka folder `materi-03`.
2. Pastikan file `index.html` dan `style.css` tersedia.
3. Pastikan gambar profil tersedia di dalam folder `assets`.
4. Buka file `index.html` menggunakan browser.
5. Periksa tampilan kartu profil mentor.

## Skenario Testing

| No. | Langkah Pengujian | Hasil yang Diharapkan | Hasil Aktual |
|---|---|---|---|
| 1 | Mengisi bio dengan beberapa paragraf | Area bio memiliki scroll ketika teks melebihi tinggi yang tersedia. | Isi bio menggunakan beberapa paragraf dan area bio menyediakan scroll karena menggunakan `overflow: auto`. |
| 2 | Mengubah nilai padding dan border kartu | Ukuran kartu tetap terkontrol dan tidak keluar dari kontainer. | Kartu menggunakan `box-sizing: border-box` sehingga padding dan border diperhitungkan dalam ukuran elemen. |
| 3 | Mengubah ukuran browser menjadi 375 px | Tampilan kartu menyesuaikan layar, label tetap berada di pojok kartu, dan tombol tetap terbaca. | CSS menyediakan media query untuk ukuran layar kecil sehingga susunan kartu berubah menjadi satu kolom. |

## Bukti Pengumpulan

Simpan screenshot hasil tampilan website dengan nama:

`bukti/tampilan.png`

Screenshot harus menunjukkan hasil halaman profil mentor yang benar-benar dijalankan di browser.

![Tampilan Kartu Profil Mentor](bukti/tampilan.png)

## Kesimpulan

Berdasarkan pengerjaan materi 03, halaman kartu profil mentor dibuat menggunakan HTML dan CSS eksternal. Beberapa konsep CSS yang diterapkan meliputi selector, Flexbox, position, overflow, box-sizing, serta responsive design. Dengan penerapan tersebut, halaman profil dapat menampilkan informasi mentor dengan susunan yang teratur dan menyesuaikan ukuran layar.
