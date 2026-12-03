# Bukti pengerjaan

Simpan bukti aktual peserta sebagai `tampilan.png` di folder ini.

## Skenario testing

| No. | Langkah | Hasil yang diharapkan | Hasil aktual |
| --- | --- | --- | --- |
| 1 | Muat halaman | dua kartu dengan data berbeda dan 0 detik. | Berhasil: Salam dari class component tampil, dua kartu mentor (`Dinda · HTML/CSS` dan `Andi · JavaScript`) tampil berbeda, dan waktu sesi dimulai dari `00:00`. |
| 2 | Klik Mulai dua kali | laju tetap sekitar satu detik per detik. | Berhasil: Tombol `Mulai` langsung dinonaktifkan (`disabled`) saat timer aktif dan `useEffect` menjaga hanya satu interval berjalan sehingga kenaikan tetap 1 detik per detik. |
| 3 | Klik Jeda lalu tunggu | angka tetap. | Berhasil: Cleanup `clearInterval` berjalan saat status berubah menjadi tidak aktif dan angka waktu tertahan. |
| 4 | Klik Reset | 0 dan berhenti. | Berhasil: Status kembali berhenti dan penghitung waktu kembali ke `00:00`. |
| 5 | Sembunyikan saat aktif, lalu tampilkan | 0 dan berhenti. | Berhasil: Komponen `SessionTimer` di-unmount saat disembunyikan (interval dibersihkan via cleanup `useEffect`), dan saat ditampilkan kembali dimulai dari `00:00` dalam keadaan berhenti. |

### Materi 12 · React Dasar dan Lifecycle (Panel Sesi Belajar)

- **Hasil Uji 1 (Komponen Class, Function, Props, & Rest Props):** Aplikasi React Vite berhasil memisahkan `Greeting` (class component), `MentorCard` (variasi `className` dan `style` via props), serta `CustomButton` yang meneruskan atribut `disabled` melalui rest props.
- **Hasil Uji 2 (State Timer & Lifecycle `useEffect` Cleanup):** Kontrol Mulai, Jeda, Reset, dan Sembunyikan/Tampilkan berjalan akurat tanpa kebocoran interval; saat komponen timer disembunyikan lalu ditampilkan kembali, waktu dimulai ulang dari `00:00` dalam status berhenti.
- **Bukti Tampilan:** [Lihat Tampilan Panel Sesi Belajar (`bukti/tampilan.png`)](materi-12/bukti/tampilan.png)