
# Bukti Pengerjaan

Simpan bukti aktual pengerjaan dengan nama `tampilan.png` di folder ini.

## Skenario Testing

| No. | Langkah | Hasil yang Diharapkan | Hasil Aktual |
|---|---|---|---|
| 1 | Buka `index.html` di desktop | Kartu profil tampil 2 kolom (foto di kiri, konten profil di kanan) dengan rapi dan proporsional. | Berhasil: Kartu profil mentor tampil dalam tata letak 2 kolom tanpa elemen bertumpuk. |
| 2 | Uji responsif mobile (375 px) | Kartu profil berubah menjadi 1 kolom vertikal dan semua tombol mudah digunakan. | Berhasil: Pada lebar 375 px, kartu profil beradaptasi menjadi 1 kolom vertikal, teks terbaca jelas, dan tombol tampil penuh tanpa scroll horizontal. |
| 3 | Scroll bagian Tentang Mentor | Kotak biografi dapat digulir (`overflow: auto`) tanpa merusak tinggi kartu utama. | Berhasil: Konten biografi dapat digulir secara vertikal di dalam kotak dengan tinggi tetap. |
| 4 | Arahkan pointer dan tekan Tab | Efek hover berjalan halus serta fokus keyboard terlihat jelas. | Berhasil: Efek hover dan transisi berjalan, serta garis fokus terlihat saat berpindah menggunakan keyboard. |
| 5 | Cek gambar profil | Foto profil tampil proporsional menggunakan `object-fit: cover` dan tidak terdistorsi. | Berhasil: Foto profil tampil dengan proporsi yang sesuai dan tidak terlihat gepeng. |

## Materi 03 · CSS Dasar, Box Model, dan Kartu Profil

### Hasil Pengujian

- **Hasil Uji 1 (Tata Letak dan Box Model):** Halaman profil mentor berhasil menerapkan box model, tipografi, warna, dan tata letak 2 kolom pada desktop yang menyesuaikan menjadi 1 kolom pada layar mobile.
- **Hasil Uji 2 (Foto dan Overflow):** Foto profil ditampilkan secara proporsional dan area deskripsi biografi mendukung scroll internal menggunakan `overflow: auto`.
- **Hasil Uji 3 (Interaksi):** Efek hover dan fokus keyboard dapat digunakan untuk membantu interaksi pengguna.

## Bukti Tampilan

Berikut merupakan screenshot hasil pengerjaan halaman kartu profil mentor.

![Tampilan Kartu Profil](tampilan.png)

[Klik di sini untuk melihat screenshot Kartu Profil](tampilan.png)
