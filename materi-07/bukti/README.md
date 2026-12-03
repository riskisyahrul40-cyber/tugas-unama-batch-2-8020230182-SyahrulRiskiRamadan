# Bukti pengerjaan

Simpan bukti aktual peserta sebagai `output.txt` di folder ini.

## Skenario testing

| No. | Langkah | Hasil yang diharapkan | Hasil aktual |
| --- | --- | --- | --- |
| 1 | Anggota, roti 2 dan susu 1 | subtotal 55000 dan total 49500. | Berhasil: Subtotal tercatat Rp55.000, diskon 10% (Rp5.500), dan total akhir Rp49.500. |
| 2 | Nonanggota dengan keranjang sama | total 55000. | Berhasil: Subtotal Rp55.000 dengan diskon Rp0 dan total akhir Rp55.000. |
| 3 | Hapus susu | total 40000 tanpa diskon. | Berhasil: Susu dihapus dengan `splice()`, total akhir menjadi Rp40.000 tanpa diskon. |
| 4 | Coba kosong, abc, 0, -1 dan 1.5 | semua ditolak sebelum dihitung. | Berhasil: Seluruh input tidak valid ditolak sebelum perhitungan dilakukan. |

### Materi 07 · JavaScript Dasar (Kasir Kantin)

- **Hasil Uji 1 (Perhitungan & Diskon Anggota):** Keranjang dengan Roti (`"2"`) dan Susu (`"1"`) menghasilkan subtotal `Rp55.000`, total `Rp49.500` untuk anggota (diskon 10%), dan `Rp55.000` untuk nonanggota.
- **Hasil Uji 2 (Manipulasi Array & Validasi Input):** Penghapusan item dengan `splice()` menghasilkan total `Rp40.000` tanpa diskon, serta input invalid (`""`, `"abc"`, `0`, `-1`, `1.5`) berhasil ditolak.
- **Bukti Output:** [Lihat Hasil Output Program (`bukti/output.txt`)](materi-07/bukti/output.txt)