// ==========================================
// MATERI 07 · JAVASCRIPT DASAR
// Proyek: Program Kasir Kantin
// ==========================================

const KATALOG_PRODUK = [
    { id: "P01", nama: "Roti", harga: 20000, tersedia: true },
    { id: "P02", nama: "Susu", harga: 15000, tersedia: true },
    { id: "P03", nama: "Kopi", harga: 12000, tersedia: true },
    { id: "P04", nama: "Nasi Goreng", harga: 25000, tersedia: false },
    { id: "P05", nama: "Air Mineral", harga: 5000, tersedia: true }
];

function formatRupiah(nominal) {
    return "Rp" + nominal.toLocaleString("id-ID");
}

function validasiKuantitas(input) {
    if (input === null || input === undefined) {
        return { valid: false, pesan: "Kuantitas tidak boleh kosong." };
    }

    const teks = String(input).trim();
    if (teks === "") {
        return { valid: false, pesan: "Kuantitas tidak boleh kosong." };
    }

    const angka = Number(teks);

    if (Number.isNaN(angka)) {
        return { valid: false, pesan: `Input "${input}" bukan angka yang valid.` };
    }

    if (!Number.isInteger(angka)) {
        return { valid: false, pesan: `Input "${input}" ditolak karena berupa bilangan pecahan.` };
    }

    if (angka <= 0) {
        return { valid: false, pesan: `Input "${input}" ditolak karena nol atau negatif.` };
    }

    return { valid: true, nilai: angka };
}

function tambahKeKeranjang(keranjang, namaProduk, qtyInput) {
    const cekQty = validasiKuantitas(qtyInput);
    if (!cekQty.valid) {
        console.log(`[DITOLAK] ${namaProduk}: ${cekQty.pesan}`);
        return false;
    }

    const produkTersedia = KATALOG_PRODUK.filter((item) => item.tersedia);
    const produk = produkTersedia.find(
        (item) => item.nama.toLowerCase() === namaProduk.toLowerCase()
    );

    if (!produk) {
        console.log(`[DITOLAK] Produk "${namaProduk}" tidak ditemukan atau stok habis.`);
        return false;
    }

    keranjang.push({
        nama: produk.nama,
        harga: produk.harga,
        qty: cekQty.nilai
    });

    return true;
}

function prosesTransaksi(judulSkenario, keranjang, isMember) {
    console.log(`\n=== ${judulSkenario} ===`);

    const rincianItem = keranjang.map((item) => ({
        nama: item.nama,
        qty: item.qty,
        totalBaris: item.harga * item.qty
    }));

    const subtotal = rincianItem.reduce((akumulator, item) => akumulator + item.totalBaris, 0);

    let diskon = 0;
    if (isMember && subtotal >= 50000) {
        diskon = subtotal * 0.1;
    }

    const totalAkhir = subtotal - diskon;

    console.log("STRUK KANTIN");
    for (const baris of rincianItem) {
        const labelItem = `${baris.nama} x${baris.qty}`.padEnd(13, " ");
        console.log(`${labelItem}${formatRupiah(baris.totalBaris)}`);
    }
    console.log(`${"Subtotal".padEnd(13, " ")}${formatRupiah(subtotal)}`);
    console.log(`${"Diskon".padEnd(13, " ")}${formatRupiah(diskon)}`);
    console.log(`${"Total".padEnd(13, " ")}${formatRupiah(totalAkhir)}`);
}

const daftarTersedia = KATALOG_PRODUK.filter((p) => p.tersedia);
console.log("KATALOG PRODUK TERSEDIA:");
for (const p of daftarTersedia) {
    console.log(`- ${p.nama} (${formatRupiah(p.harga)})`);
}

let keranjangBelanja = [];
let statusAnggota = true;

tambahKeKeranjang(keranjangBelanja, "Roti", "2");
tambahKeKeranjang(keranjangBelanja, "Susu", "1");

statusAnggota = true;
prosesTransaksi("SKENARIO 1: ANGGOTA (ROTI 2, SUSU 1)", keranjangBelanja, statusAnggota);

statusAnggota = false;
prosesTransaksi("SKENARIO 2: NONANGGOTA (ROTI 2, SUSU 1)", keranjangBelanja, statusAnggota);

const indeksSusu = keranjangBelanja.findIndex((item) => item.nama === "Susu");
if (indeksSusu !== -1) {
    keranjangBelanja.splice(indeksSusu, 1);
}
statusAnggota = true;
prosesTransaksi("SKENARIO 3: HAPUS SUSU (SISA ROTI 2)", keranjangBelanja, statusAnggota);

console.log("\n=== SKENARIO 4: UJI VALIDASI KUANTITAS INVALID ===");
const daftarInputInvalid = ["", "abc", 0, -1, 1.5];
for (const inputUji of daftarInputInvalid) {
    tambahKeKeranjang(keranjangBelanja, "Kopi", inputUji);
}