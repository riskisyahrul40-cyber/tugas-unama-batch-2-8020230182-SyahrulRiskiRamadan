
# Materi 06 · Tailwind CSS Lanjutan

## Proyek: Form Pendaftaran Tema Terang dan Gelap

Membuat halaman form pendaftaran kelas menggunakan Tailwind CSS v4 dengan dua pilihan tema, yaitu terang dan gelap.

Form terdiri dari:
- Nama lengkap.
- Alamat email.
- Pilihan kelas.
- Checkbox persetujuan.
- Tombol kirim pendaftaran.

## Teknologi dan konsep yang digunakan

- Tailwind CSS v4.
- Plugin @tailwindcss/forms.
- Custom color menggunakan @theme.
- Custom variant dark berbasis class.
- Hover variant.
- Focus-visible variant.
- Invalid variant.
- Disabled variant.
- Dark mode pada latar, teks, dan input.
- JavaScript untuk tombol pengalih tema.

## Struktur folder

```text
materi-06/
├── README.md
├── package.json
├── package-lock.json
├── contoh-output.md
├── src/
│   ├── index.html
│   ├── input.css
│   └── output.css
└── bukti/
    ├── README.md
    ├── tampilan.png
    ├── tampilan-dark.png
    └── tampilan-invalid.png
```

## Cara menjalankan

1. Buka terminal pada folder materi-06.
2. Jalankan perintah npm ci.
3. Jalankan npm start.
4. Biarkan proses Tailwind watcher berjalan.
5. Buka src/index.html menggunakan browser.
6. Uji mode terang dan mode gelap menggunakan tombol pengalih tema.

Untuk membuat build CSS akhir, jalankan:

npm run build

## Skenario testing

| No. | Langkah Pengujian | Hasil yang Diharapkan | Hasil Aktual |
|---|---|---|---|
| 1 | Buka tanpa class dark | Halaman menggunakan tema terang | Sesuai, mode terang tampil |
| 2 | Aktifkan class dark | Latar, teks, dan input berubah menjadi tema gelap | Sesuai, mode gelap tampil |
| 3 | Tekan tombol Tab | Ring fokus terlihat pada elemen form | Sesuai, ring fokus terlihat |
| 4 | Isi email dengan andi@ | Input email mendapatkan gaya invalid | Sesuai, input mendapatkan penanda invalid |
| 5 | Pilih kelas React penuh | Pilihan tidak dapat diaktifkan | Sesuai, pilihan dalam kondisi disabled |

## Bukti pengumpulan

Bukti pengerjaan tersedia di folder bukti.

- [Screenshot utama](bukti/tampilan.png)
- [Screenshot mode gelap](bukti/tampilan-dark.png)
- [Screenshot email invalid](bukti/tampilan-invalid.png)

## Kesimpulan

Form pendaftaran berhasil dibuat menggunakan Tailwind CSS v4 dengan menerapkan plugin forms, custom color, state variants, serta custom dark variant. Halaman menyediakan tema terang dan gelap serta validasi tampilan input.
