# Bukti pengerjaan

Simpan bukti aktual peserta sebagai `tampilan.png` di folder ini.

## Skenario testing

| No. | Langkah | Hasil yang diharapkan | Hasil aktual |
| --- | --- | --- | --- |
| 1 | Tanpa class dark | mode terang. | Berhasil: Halaman tampil dalam mode terang dengan latar putih/mist dan teks hijau arang yang kontras. |
| 2 | Dengan class dark | mode gelap pada label, latar, dan input. | Berhasil: Ketika class `dark` ditambahkan pada `<html>` (baik manual maupun lewat tombol pengalih), latar, kartu, label, dan input beralih ke tema gelap dengan keterbacaan tinggi. |
| 3 | Tekan Tab | ring fokus terlihat. | Berhasil: Ring fokus (`focus-visible:ring-3`) terlihat jelas pada setiap input, dropdown, checkbox, dan tombol saat navigasi menggunakan tombol Tab. |
| 4 | Isi andi@ | input email memakai gaya invalid. | Berhasil: Input email otomatis menampilkan bingkai dan teks berwarna merah (`invalid:border-coral`) serta pesan bantuan berubah warna. |
| 5 | Pilih kelas penuh | pilihan tidak bisa diaktifkan. | Berhasil: Opsi `Kelas React · 120 menit (Penuh)` memiliki atribut `disabled` sehingga tidak dapat dipilih. |

### Materi 06 · Tailwind CSS Lanjutan

- **Hasil Uji 1 (Tema Terang & Gelap `@custom-variant dark`):** Penambahan dan penghapusan class `dark` pada elemen `<html>` berhasil mengubah seluruh permukaan latar, teks, kartu, dan bidang form `@tailwindcss/forms` secara konsisten.
- **Hasil Uji 2 (State Variants `focus-visible:`, `invalid:`, & `disabled:`):** Ring fokus terlihat jelas saat menekan `Tab`, input email `andi@` langsung memicu gaya `invalid:`, dan opsi `Kelas React (Penuh)` tidak dapat dipilih (`disabled`).
- **Bukti Tampilan:** [Lihat Tampilan Form Pendaftaran (`bukti/tampilan.png`)](materi-06/bukti/tampilan.png)