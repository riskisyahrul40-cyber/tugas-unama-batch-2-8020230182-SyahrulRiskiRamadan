
# Materi 12 · React Dasar dan Lifecycle

**Proyek — Panel Sesi Belajar**

Aplikasi React menggunakan Vite dan JSX untuk menampilkan profil mentor serta penghitung waktu sesi belajar.

## Fitur
- Menampilkan salam menggunakan class component.
- Menampilkan dua kartu mentor menggunakan function component.
- Mengirimkan data mentor melalui props.
- Menggunakan className dan style untuk variasi tampilan kartu.
- Meneruskan atribut tombol menggunakan rest props.
- Menggunakan useState untuk mengatur waktu dan status timer.
- Menggunakan useEffect untuk menjalankan dan membersihkan interval.
- Menyediakan tombol Mulai, Jeda, Reset, dan Sembunyikan/Tampilkan.

## Struktur Folder

```text
materi-12/
├── index.html
├── package.json
├── package-lock.json
├── src/
│   ├── App.jsx
│   ├── main.jsx
│   ├── index.css
│   └── components/
│       ├── Greeting.jsx
│       ├── MentorCard.jsx
│       ├── CustomButton.jsx
│       └── SessionTimer.jsx
├── bukti/
│   ├── README.md
│   └── tampilan.png
└── README.md
```

## Cara Menjalankan

Buka terminal pada folder `materi-12`, kemudian jalankan:

```bash
npm ci
npm run dev
```

Buka alamat lokal yang ditampilkan oleh Vite di browser.

## Skenario Pengujian

| No. | Skenario Pengujian | Hasil yang Diharapkan | Hasil Aktual |
|---|---|---|---|
| 1 | Membuka halaman aplikasi | Dua kartu mentor tampil dan timer menunjukkan 00:00 | Isi setelah diuji |
| 2 | Menekan tombol Mulai | Timer bertambah setiap satu detik | Isi setelah diuji |
| 3 | Menekan tombol Jeda | Timer berhenti bertambah | Isi setelah diuji |
| 4 | Menekan tombol Reset | Timer kembali ke 00:00 dan berhenti | Isi setelah diuji |
| 5 | Menyembunyikan lalu menampilkan timer | Timer kembali ke 00:00 dan berhenti | Isi setelah diuji |

## Bukti Pengujian

Screenshot tampilan aplikasi:

[Lihat Bukti Tampilan](bukti/tampilan.png)

## Kesimpulan

Aplikasi Panel Sesi Belajar menerapkan konsep React dasar dan lifecycle, meliputi class component, function component, props, rest props, useState, serta useEffect dengan cleanup untuk mengelola interval timer.
