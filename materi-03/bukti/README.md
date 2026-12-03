# Bukti pengerjaan

Simpan bukti aktual peserta sebagai `tampilan.png` di folder ini.

## Skenario testing

| No. | Langkah | Hasil yang diharapkan | Hasil aktual |
| --- | --- | --- | --- |
| 1 | Buka `index.html` di desktop | Kartu profil tampil 2 kolom (foto di kiri, konten profil di kanan) dengan rapi dan proporsional. | Berhasil: Kartu profil mentor tampil simetris dalam tata letak 2 kolom (foto di kiri, detail profil dan keahlian di kanan) tanpa elemen bertumpuk. |
| 2 | Uji responsif mobile (375 px) | Kartu profil berubah menjadi 1 kolom vertikal dan semua tombol mudah ditekan. | Berhasil: Pada lebar 375 px, kartu profil beradaptasi menjadi 1 kolom vertikal, teks terbaca jelas, dan tombol aksi tampil penuh tanpa scroll horizontal. |
| 3 | Scroll bagian Tentang Mentor | Kotak biografi dapat digulir (*overflow auto*) tanpa merusak tinggi kartu utama. | Berhasil: Konten biografi mentor dapat digulir secara vertikal di dalam kotak berbatas tinggi tetap tanpa mengubah struktur kartu. |
| 4 | Arahkan pointer & tekan Tab | Efek hover pada kartu, keahlian, dan tombol berjalan halus serta fokus keyboard terlihat jelas. | Berhasil: Animasi hover dan transisi berjalan mulus; garis fokus terlihat jelas saat berpindah antar tautan dan tombol menggunakan keyboard. |
| 5 | Cek gambar & ikon | Foto profil (`assets/mentor.jpeg`) tampil proporsional dengan `object-fit: cover` dan tidak gepeng. | Berhasil: Foto profil tampil tajam dengan bingkai proporsional (`object-position: center top`) tanpa distorsi. |

### Materi 03 · CSS Dasar, Box Model, & Kartu Profil

- **Hasil Uji 1 (Tata Letak Kartu & Box Model):** Halaman profil mentor (`Syahrul Riski Ramadan`) berhasil menerapkan pengaturan *box model*, tipografi, warna, dan tata letak kartu 2 kolom pada desktop yang otomatis menyesuaikan menjadi 1 kolom pada layar mobile (375 px) tanpa *overflow* horizontal.
- **Hasil Uji 2 (Proporsi Foto, Overflow Konten, & Interaksi):** Foto profil tampil proporsional menggunakan `object-fit: cover`, area deskripsi biografi mendukung *scroll* internal (`overflow: auto`), serta efek *hover* dan fokus keyboard berfungsi dengan baik.
- **Bukti Tampilan:** [Lihat Tampilan Kartu Profil (`bukti/tampilan.png`)](03-kartu-profil-mentor/bukti/tampilan.png)