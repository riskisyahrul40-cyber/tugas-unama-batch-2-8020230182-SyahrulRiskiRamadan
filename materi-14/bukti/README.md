# Bukti pengerjaan

Simpan bukti aktual peserta sebagai `tampilan.png` di folder ini.

## Simulasi Kondisi Pengujian

- **Simulasi Daftar Kosong:** Ubah isi `public/contacts.json` menjadi `[]` lalu muat ulang halaman di browser untuk menampilkan pesan `Belum ada kontak.`.
- **Simulasi Request Gagal & Retry:** Buka DevTools browser (`F12`) → tab **Network**, klik kanan pada request `contacts.json` lalu pilih **Block request URL** dan reload halaman untuk memunculkan pesan `Gagal memuat kontak.` beserta tombol `Coba lagi`. Buka blokir (*Unblock*) lalu klik `Coba lagi` untuk memuat data kembali.

## Skenario testing

| No. | Langkah | Hasil yang diharapkan | Hasil aktual |
| --- | --- | --- | --- |
| 1 | Network throttling dan reload | loading terlihat. | Berhasil: Dengan pengaturan throttling Slow 3G/4G di DevTools, indikator `Memuat data kontak...` tampil sebelum daftar dimuat. |
| 2 | Blokir URL contacts.json lalu reload | pesan error; buka blokir dan klik Coba lagi → daftar tampil. | Berhasil: Muncul pesan `Gagal memuat kontak.` dan tombol `Coba lagi`; setelah blokir dibuka dan tombol diklik, daftar kontak kembali tampil. |
| 3 | Ubah fixture menjadi [] dan reload | kondisi kosong muncul. | Berhasil: Ketika `public/contacts.json` diisi `[]`, aplikasi menampilkan pesan `Belum ada kontak.`. |
| 4 | Submit nama kosong atau email andi@ | pesan validasi. | Berhasil: Form menolak pengiriman dan menampilkan pesan error di bawah input nama maupun email. |
| 5 | Tambah lalu edit kontak | jumlah tetap saat edit dan ID stabil. | Berhasil: Kontak baru bertambah ke daftar, dan saat diedit jumlah total kontak tetap serta `ID` kontak tidak berubah. |
| 6 | Hapus kontak terakhir | daftar kosong. | Berhasil: Setelah seluruh kontak dihapus lewat tombol `Hapus`, tampilan otomatis berganti ke `Belum ada kontak.`. |
| 7 | Ubah tema | header dan daftar mengikuti. | Berhasil: Tombol `Mode gelap` / `Mode terang` mengubah tema pada komponen `Header` dan `ContactList` secara serentak melalui `ThemeContext`. |

### Materi 14 · React Pengelolaan Data dan State (Buku Kontak Interaktif)

- **Hasil Uji 1 (Custom Hook `useContacts` & Siklus Request):** Pemuatan fixture `public/contacts.json` menggunakan `fetch`, `useEffect`, dan `useReducer` berhasil menangani status loading, kegagalan jaringan beserta tombol `Coba lagi`, serta kondisi daftar kosong.
- **Hasil Uji 2 (CRUD Reducer, Validasi Form, & `ThemeContext`):** Controlled form berhasil memvalidasi nama kosong/email invalid, menambah kontak baru, mengedit kontak tanpa mengubah ID, menghapus hingga daftar kosong, serta menyinkronkan tema terang/gelap pada header dan daftar kontak lewat `useContext`.
- **Bukti Tampilan:** [Lihat Tampilan Buku Kontak Interaktif (`bukti/tampilan.png`)](materi-14/bukti/tampilan.png)