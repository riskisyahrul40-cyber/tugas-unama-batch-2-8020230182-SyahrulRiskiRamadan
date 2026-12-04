
# Materi 07 · JavaScript Dasar

## Proyek: Program Kasir Kantin

Membuat program kasir kantin menggunakan JavaScript dan Node.js. Program digunakan untuk menghitung transaksi pembelian, memberikan diskon anggota, mengelola keranjang belanja, serta melakukan validasi kuantitas produk.

## Teknologi dan konsep yang digunakan

- JavaScript dasar.
- Node.js.
- Array dan Object.
- Const dan let.
- Function.
- Percabangan if.
- Operator logika.
- Konversi tipe data Number().
- Validasi input.
- Array push() dan splice().
- Array map(), filter(), dan reduce().
- Loop for...of.
- Perhitungan subtotal, diskon, dan total pembayaran.

## Struktur folder

```text
materi-07/
├── README.md
├── kasir.js
├── contoh-output.txt
└── bukti/
    ├── README.md
    ├── output.txt
    └── tampilan.png
```

## Cara menjalankan

1. Pastikan Node.js sudah terpasang.
2. Buka terminal pada folder materi-07.
3. Jalankan perintah:

node kasir.js

4. Perhatikan hasil katalog produk dan struk transaksi.
5. Bandingkan hasil dengan file contoh-output.txt.

## Skenario testing

| No. | Langkah Pengujian | Hasil yang Diharapkan | Hasil Aktual |
|---|---|---|---|
| 1 | Anggota membeli roti 2 dan susu 1 | Subtotal Rp55.000, diskon Rp5.500, total Rp49.500 | Berhasil, total Rp49.500 |
| 2 | Nonanggota membeli roti 2 dan susu 1 | Total Rp55.000 tanpa diskon | Berhasil, total Rp55.000 |
| 3 | Hapus produk susu | Subtotal dan total Rp40.000 | Berhasil, total Rp40.000 |
| 4 | Masukkan kuantitas kosong, abc, 0, -1, dan 1.5 | Semua input ditolak | Berhasil, seluruh input ditolak |

## Bukti pengumpulan

Bukti aktual program tersedia di folder bukti.

- [Lihat hasil output program](bukti/output.txt)
- [Lihat screenshot pengerjaan](bukti/tampilan.png)

## Kesimpulan

Program Kasir Kantin berhasil dibuat menggunakan JavaScript dan Node.js. Program dapat mengelola produk, menghitung transaksi, memberikan diskon anggota sebesar 10% jika subtotal minimal Rp50.000, menghapus produk, serta menolak input kuantitas yang tidak valid.
