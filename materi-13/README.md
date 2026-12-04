
# Materi 13 · React Hooks dan Rendering

**Proyek — Panel Pengelola Tugas Belajar**

Aplikasi ini dibuat menggunakan React untuk mengelola daftar tugas belajar. Pengguna dapat menambahkan tugas, mencari tugas, menandai tugas selesai, dan menambahkan tiga contoh tugas sekaligus.

## Fitur
- Menambahkan tugas belajar.
- Mencari tugas berdasarkan judul.
- Menandai tugas sebagai selesai atau aktif kembali.
- Menampilkan kondisi daftar kosong.
- Menampilkan pesan jika hasil pencarian tidak ditemukan.
- Menambahkan tiga contoh tugas sekaligus.
- Mengembalikan fokus ke input setelah tugas ditambahkan.

## Konsep React yang Digunakan
- `useState` untuk mengelola state.
- `useRef` untuk mengatur fokus input.
- `useMemo` untuk menghitung hasil pencarian.
- `useCallback` untuk membuat handler yang stabil.
- `React.memo` untuk mengoptimalkan rendering komponen.
- Conditional rendering untuk menampilkan kondisi daftar.
- Functional updater untuk memperbarui state berdasarkan data sebelumnya.

## Struktur Folder

```text
materi-13/
├── index.html
├── package.json
├── package-lock.json
├── contoh-output.md
├── README.md
├── src/
│   ├── App.jsx
│   ├── main.jsx
│   ├── index.css
│   └── components/
│       ├── TaskForm.jsx
│       ├── SearchBar.jsx
│       └── TaskItem.jsx
└── bukti/
    ├── README.md
    └── tampilan.png
```

## Cara Menjalankan

Buka terminal pada folder `materi-13`, lalu jalankan:

```bash
npm ci
npm run dev
```

Buka alamat lokal yang ditampilkan oleh Vite pada browser.

Untuk memeriksa hasil build, jalankan:

```bash
npm run build
```

## Skenario Pengujian

| No. | Langkah | Hasil yang Diharapkan | Hasil Aktual |
|---|---|---|---|
| 1 | Membuka aplikasi | Pesan belum ada tugas tampil | Berhasil: pesan daftar kosong tampil saat halaman pertama dibuka |
| 2 | Menambahkan satu tugas | Input kembali fokus | Berhasil: tugas masuk dan fokus kembali ke input |
| 3 | Klik Tambah 3 contoh | Tiga tugas baru ditambahkan dan tugas lama tetap ada | Berhasil: tiga tugas contoh ditambahkan dengan ID berbeda |
| 4 | Mencari DOM dan dom | Hasil pencarian sama | Berhasil: pencarian tidak membedakan huruf besar dan kecil |
| 5 | Mencari teks yang tidak cocok | Pesan tidak ada tugas yang cocok tampil | Berhasil: pesan hasil pencarian kosong tampil |
| 6 | Menandai satu tugas selesai | Hanya tugas yang dipilih berubah | Berhasil: hanya status tugas yang dipilih berubah |

## Bukti Pengerjaan

Screenshot aplikasi dapat dilihat pada:

[bukti/tampilan.png](bukti/tampilan.png)

## Kesimpulan

Aplikasi Panel Pengelola Tugas Belajar menerapkan React Hooks dan teknik optimasi rendering melalui useMemo, useCallback, dan React.memo. Aplikasi juga menerapkan conditional rendering, useRef, serta functional updater untuk mengelola daftar tugas.
