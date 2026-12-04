
# Bukti pengerjaan

Simpan bukti aktual peserta sebagai `output.txt` di folder ini.

## Cara menjalankan

Gunakan Node.js 18+ lalu jalankan perintah berikut dari folder `materi-10`:

- **Pencarian data valid:** `node pengguna.js 1`
- **Pencarian data tidak ditemukan (404):** `node pengguna.js 9999`
- **Validasi input tidak valid:** `node pengguna.js abc`
- **Mode gagal mock / simulasi offline:** `node pengguna.js 1 --offline`
- **Demo callback & Promise:** `node pengguna.js --demo`

## Skenario testing

| No. | Langkah | Hasil yang diharapkan | Hasil aktual |
| --- | --- | --- | --- |
| 1 | node pengguna.js 1 | nama dan email. | Berhasil menampilkan Nama: Andi Pratama dan Email: andi@example.com. |
| 2 | node pengguna.js 9999 | 404 dan pesan pengguna tidak ditemukan. | Berhasil menampilkan Pengguna tidak ditemukan dan Pencarian selesai. |
| 3 | node pengguna.js abc | input ditolak sebelum fetch. | Berhasil menampilkan pesan input ID tidak valid sebelum request dijalankan. |
| 4 | node pengguna.js 1 --offline | pesan gangguan dan pesan selesai. | Berhasil menampilkan Gangguan request dan Pencarian selesai. |

## Bukti Output

File `output.txt` berisi hasil pengujian program, termasuk demo callback, Promise, pencarian pengguna, validasi ID, dan simulasi offline.

[Lihat Hasil Output Program](output.txt)
