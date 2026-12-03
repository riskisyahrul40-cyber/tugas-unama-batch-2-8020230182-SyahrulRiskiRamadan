// ==========================================
// MATERI 09 · PROTOTYPE DAN OOP
// Proyek: Sistem Peminjaman Buku Perpustakaan
// ==========================================

class Buku {
    #dipinjam = false;

    constructor(kode, judul) {
        if (!Buku.validasiKode(kode)) {
            throw new Error(`Kode buku "${kode}" ditolak! Format harus BK-001.`);
        }
        this.kode = kode;
        this.judul = judul;
    }

    static validasiKode(kode) {
        return typeof kode === "string" && /^BK-\d{3}$/.test(kode);
    }

    #validasiPerubahanStatus(inginMeminjam) {
        if (inginMeminjam && this.#dipinjam) {
            return { valid: false, pesan: `${this.kode} sudah dipinjam.` };
        }
        if (!inginMeminjam && !this.#dipinjam) {
            return { valid: false, pesan: `${this.kode} belum dipinjam, tidak dapat dikembalikan.` };
        }
        return { valid: true };
    }

    pinjam() {
        const cek = this.#validasiPerubahanStatus(true);
        if (!cek.valid) {
            return cek.pesan;
        }
        this.#dipinjam = true;
        return `${this.kode} berhasil dipinjam.`;
    }

    kembalikan() {
        const cek = this.#validasiPerubahanStatus(false);
        if (!cek.valid) {
            return cek.pesan;
        }
        this.#dipinjam = false;
        return `${this.kode} berhasil dikembalikan.`;
    }

    getJenis() {
        return "Umum";
    }

    getBatasPinjam() {
        return 0;
    }

    ringkasan() {
        return `${this.kode} · ${this.judul} · ${this.getJenis()} · Maksimal ${this.getBatasPinjam()} hari`;
    }
}

class BukuFisik extends Buku {
    getJenis() {
        return "Fisik";
    }

    getBatasPinjam() {
        return 7;
    }
}

class BukuDigital extends Buku {
    getJenis() {
        return "Digital";
    }

    getBatasPinjam() {
        return 3;
    }
}

console.log("=== 1. VALIDASI KODE BUKU ===");
console.log(`Validasi BK-001: ${Buku.validasiKode("BK-001") ? "valid" : "ditolak"}`);
try {
    new BukuFisik("ABC", "Buku Invalid");
} catch (error) {
    console.log(`Validasi ABC: ${error.message}`);
}

console.log("\n=== 2. KATALOG & RINGKASAN BUKU ===");
const buku1 = new BukuFisik("BK-001", "Dasar HTML");
const buku2 = new BukuDigital("BK-002", "Dasar JavaScript");
const buku3 = new BukuFisik("BK-003", "Algoritma & Struktur Data");

const daftarBuku = [buku1, buku2, buku3];
for (const buku of daftarBuku) {
    console.log(buku.ringkasan());
}

console.log("\n=== 3. SIMULASI PEMINJAMAN & PENGEMBALIAN ===");
console.log(buku1.kembalikan());
console.log(buku1.pinjam());
console.log(buku1.pinjam());
console.log(buku1.kembalikan());
console.log(buku1.pinjam());

console.log("\n=== 4. PEMBUKTIAN PROTOTYPE ===");
const berbagiPrototype =
    buku1.pinjam === buku3.pinjam &&
    Object.getPrototypeOf(buku1) === BukuFisik.prototype;

console.log(`Method publik dibagi lewat prototype: ${berbagiPrototype}.`);