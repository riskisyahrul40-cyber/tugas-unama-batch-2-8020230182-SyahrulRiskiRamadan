// ==========================================
// MATERI 08 · FUNCTION, SCOPE, HOISTING, CLOSURE, DAN THIS
// Proyek: Penghitung Tiket Workshop
// ==========================================

const validasiJumlah = function (jumlah) {
    if (typeof jumlah !== "number" || Number.isNaN(jumlah)) {
        return false;
    }
    if (!Number.isInteger(jumlah) || jumlah <= 0) {
        return false;
    }
    return true;
};

const formatRingkasan = (namaSesi, statusPesan, sisa) =>
    `${namaSesi} — ${statusPesan} Sisa ${sisa}.`;

function buatSesi(namaSesi, kuotaAwal) {
    let sisaKuota = kuotaAwal;

    return {
        nama: namaSesi,

        pesan: function (jumlah) {
            if (!validasiJumlah(jumlah)) {
                return formatRingkasan(
                    this.nama,
                    `Pemesanan ${jumlah} tiket ditolak (jumlah tidak valid).`,
                    sisaKuota
                );
            }

            if (jumlah > sisaKuota) {
                return formatRingkasan(
                    this.nama,
                    `Pemesanan ${jumlah} tiket ditolak.`,
                    sisaKuota
                );
            }

            sisaKuota -= jumlah;
            return formatRingkasan(
                this.nama,
                `${jumlah} tiket dipesan.`,
                sisaKuota
            );
        },

        lihatSisa: function () {
            return `${this.nama} — Sisa ${sisaKuota}.`;
        }
    };
}

const sesiA = buatSesi("Sesi A", 5);
const sesiB = buatSesi("Sesi B", 3);

console.log(sesiA.pesan(2));
console.log(sesiB.lihatSisa());
console.log(sesiA.pesan(4));
console.log(sesiA.pesan(0));
console.log(sesiB.pesan(1.5));

{
    let hasilDeclaration = "";
    let hasilExpression = "";

    hasilDeclaration = cekHoistingDeclaration();

    try {
        hasilExpression = cekHoistingExpression();
    } catch (error) {
        if (error instanceof ReferenceError) {
            hasilExpression = "expression menghasilkan ReferenceError";
        } else {
            hasilExpression = `error lain: ${error.message}`;
        }
    }

    function cekHoistingDeclaration() {
        return "declaration berhasil";
    }

    const cekHoistingExpression = function () {
        return "expression berhasil";
    };

    console.log(`Hoisting — ${hasilDeclaration}; ${hasilExpression}.`);
}