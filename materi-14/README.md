
# Materi 14 · React Pengelolaan Data dan State

**Proyek — Buku Kontak Interaktif**

Buat aplikasi yang membaca kontak awal dan mendukung tambah, edit, serta hapus kontak secara lokal.

## Fitur yang Diterapkan

- Menggunakan custom hook `useContacts` untuk memuat data dengan `useEffect` dan `fetch`.
- Menampilkan loading, error beserta tombol coba lagi, daftar kosong, dan daftar berisi kontak.
- Menggunakan fixture JSON lokal agar dapat didemokan tanpa API publik.
- Menggunakan `.map()` dengan ID stabil sebagai `key`.
- Membuat controlled form untuk nama, email, dan kategori.
- Menampilkan error untuk nama kosong dan email tidak valid.
- Menggunakan `useReducer` dengan action pemuatan, tambah, edit, dan hapus.
- Menggunakan `useContext` melalui provider untuk tema terang dan gelap.
- Perubahan kontak disimpan selama aplikasi aktif.

## File yang Dibuat

```text
materi-14/
├── bukti/
│   ├── README.md
│   ├── tampilan.png
│   ├── tampilan1.png
│   └── tampilan2.png
├── public/
│   └── contacts.json
├── src/
│   ├── components/
│   ├── context/
│   ├── hooks/
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── contoh-output.md
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

## Cara Menjalankan

Dari folder `materi-14`, jalankan:

```bash
npm ci
npm run dev
```

Buka alamat lokal yang dicetak Vite.

Untuk memeriksa build aplikasi:

```bash
npm run build
```

## Skenario Testing

| No. | Langkah | Hasil yang Diharapkan | Hasil Aktual |
|---|---|---|---|
| 1 | Network throttling dan reload | Loading terlihat. | Berhasil, indikator loading muncul sebelum data ditampilkan. |
| 2 | Blokir URL contacts.json lalu reload | Pesan error; buka blokir dan klik Coba lagi, daftar tampil. | Berhasil, pesan error muncul dan data dapat dimuat kembali setelah retry. |
| 3 | Ubah fixture menjadi [] dan reload | Kondisi kosong muncul. | Berhasil, pesan Belum ada kontak ditampilkan. |
| 4 | Submit nama kosong atau email tidak valid | Pesan validasi muncul. | Berhasil, form menolak input yang tidak sesuai. |
| 5 | Tambah lalu edit kontak | Jumlah tetap saat edit dan ID stabil. | Berhasil, kontak diperbarui tanpa menambah data baru dan ID tetap. |
| 6 | Hapus kontak terakhir | Daftar kosong. | Berhasil, pesan Belum ada kontak ditampilkan. |
| 7 | Ubah tema | Header dan daftar mengikuti perubahan tema. | Berhasil, kedua komponen mengikuti tema yang dipilih. |

## Bukti Pengumpulan

Screenshot hasil pengerjaan disimpan di folder `bukti`.

- [Lihat Screenshot Tampilan Aplikasi](bukti/tampilan.png)
- [Lihat Dokumentasi Pengujian](bukti/README.md)

## Kesimpulan

Aplikasi Buku Kontak Interaktif menerapkan pengelolaan data dan state menggunakan React. Fitur pemuatan data, loading, error, retry, tambah, edit, hapus, validasi form, serta pergantian tema telah didokumentasikan sesuai skenario pengujian.
