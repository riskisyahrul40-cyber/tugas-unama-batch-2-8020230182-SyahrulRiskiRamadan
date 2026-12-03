# Bukti pengerjaan

Simpan bukti aktual peserta sebagai `output.txt` di folder ini.

## Cara menjalankan

Gunakan Node.js 18+ lalu jalankan perintah berikut dari folder `materi-10`:

- **Pencarian data valid:** `node pengguna.js 1`
- **Pencarian data tidak ditemukan (404):** `node pengguna.js 9999`
- **Validasi input tidak valid:** `node pengguna.js abc`
- **Mode gagal mock / simulasi offline:** `node pengguna.js 1 --offline` (atau set `MOCK_OFFLINE=1`)
- **Demo callback & Promise:** `node pengguna.js --demo`

## Skenario testing

| No. | Langkah | Hasil yang diharapkan | Hasil aktual |
| --- | --- | --- | --- |
| 1 | node pengguna.js 1 | nama dan email. | Berhasil: Menampilkan `Nama: Andi Pratama`, `Email: andi@example.com`, dan diakhiri `Pencarian selesai.`. |
| 2 | node pengguna.js 9999 | 404 dan pesan pengguna tidak ditemukan. | Berhasil: Mock mengembalikan status 404 (`response.ok === false`), mencetak `Pengguna tidak ditemukan.` dan `Pencarian selesai.`. |
| 3 | node pengguna.js abc | input ditolak sebelum fetch. | Berhasil: Validasi ID menolak `"abc"` sebelum request dijalankan dengan pesan `Input ID "abc" tidak valid: gunakan bilangan bulat positif.`. |
| 4 | Jalankan mode gagal mock atau putus jaringan | pesan gangguan dan pesan selesai. | Berhasil: Perintah `node pengguna.js 1 --offline` memicu reject pada mock fetch, tertangkap blok `catch` dengan pesan `Gangguan request: Koneksi jaringan terputus (simulasi offline).`, dan tetap mencetak `Pencarian selesai.`. |

### Materi 10 · JavaScript Asynchronous (Pencarian Pengguna)

- **Hasil Uji 1 (Pencarian Async/Await & Validasi Input):** Menjalankan `node pengguna.js 1` berhasil menampilkan nama dan email pengguna, sedangkan input non-angka (`node pengguna.js abc`) langsung ditolak sebelum pemanggilan fetch dijalankan.
- **Hasil Uji 2 (Penanganan 404, Gangguan Request, & Demo Async):** ID `9999` ditangani sebagai 404 (`Pengguna tidak ditemukan.`), mode gagal (`node pengguna.js 1 --offline`) mencetak pesan gangguan di blok `catch` dan tetap mengeksekusi `finally` (`Pencarian selesai.`), serta demo callback dan Promise berjalan sesuai urutan eksekusi.
- **Bukti Output:** [Lihat Hasil Output Program (`bukti/output.txt`)](materi-10/bukti/output.txt)