# Bukti pengerjaan

Simpan bukti aktual peserta sebagai `tampilan.png` di folder ini.

## Skenario testing

| No. | Langkah | Hasil yang diharapkan | Hasil aktual |
| --- | --- | --- | --- |
| 1 | Buka `index.html` di browser | Seluruh bagian portofolio (Hero, Tentang, Keahlian, Proyek, Pendidikan, Favorit, Kontak) tampil lengkap dengan struktur HTML yang rapi. | Berhasil: Halaman portofolio tampil utuh dengan tipografi yang jelas, foto profil (`assets/fotoriski.jpeg`) termuat proporsional, serta elemen `<strong>`, `<em>`, `<ul>`, dan `<ol>` tampil sesuai format. |
| 2 | Klik menu navigasi & tombol internal | Halaman menggulir secara mulus (*smooth scroll*) menuju bagian yang dituju (`#about`, `#skills`, `#projects`, `#kontak`). | Berhasil: Setiap tautan navigasi dan tombol internal mengarahkan layar langsung ke bagian yang sesuai tanpa error. |
| 3 | Klik tautan eksternal (GitHub & Email) | Tautan GitHub membuka tab baru dengan aman (`rel="noopener noreferrer"`) dan tombol Kirim Email memicu aplikasi email (`mailto:`). | Berhasil: Tautan eksternal terbuka di tab baru dan alamat email tujuan (`riskisyahrul40@gmail.com`) berfungsi dengan benar. |
| 4 | Putar Video & Audio Favorit | Pemutar `<video>` dan `<audio>` menampilkan kontrol pemutaran dan media dapat dijalankan dari folder `media/`. | Berhasil: Kedua pemutar media berfungsi normal dengan tombol play/pause dan pengaturan volume. |
| 5 | Uji tampilan mobile (375 px) | Layout multi-kolom beradaptasi menjadi 1 kolom vertikal dan menu hamburger navbar dapat dibuka/ditutup. | Berhasil: Tampilan responsif menyesuaikan layar mobile dengan rapi dan tombol menu navigasi berfungsi normal. |

### Materi 01 · HTML Dasar & Halaman Portofolio

- **Hasil Uji 1 (Struktur Dokumen, Teks, Daftar, & Gambar):** Halaman portofolio pribadi (`Syahrul Riski Ramadan | Portfolio`) berhasil menerapkan struktur HTML lengkap mencakup teks format (`<strong>`, `<em>`), daftar tidak berurutan (`<ul>`) pada bagian keahlian, daftar berurutan (`<ol>`) pada target belajar, serta gambar profil dengan jalur relatif (`img/fotoriski.jpeg`).
- **Hasil Uji 2 (Navigasi Internal, Tautan Eksternal, & Media):** Seluruh tautan navigasi internal (`#kontak`, `#projects`, dll.), tautan eksternal GitHub, dan pemutar `<video>` serta `<audio>` berfungsi dengan baik di desktop maupun layar mobile (375 px).
- **Bukti Tampilan:** [Lihat Tampilan Halaman Portofolio (`bukti/tampilan.png`)](01-html-dasar/bukti/tampilan.png)