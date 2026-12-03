const fetch = require("./mock-fetch");

function demoCallback() {
    return new Promise((resolve) => {
        console.log("=== DEMO CALLBACK (setTimeout) ===");
        console.log("1. Mulai proses antrean");

        setTimeout(() => {
            console.log("3. Callback selesai dijalankan setelah 200ms");
            resolve();
        }, 200);

        console.log("2. Kode setelah setTimeout dieksekusi lebih dulu");
    });
}

function cekKoneksiPromise(berhasil) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (berhasil) {
                resolve("Server siap menerima request.");
            } else {
                reject(new Error("Timeout saat menghubungi server."));
            }
        }, 150);
    });
}

async function demoPromise() {
    console.log("\n=== DEMO PROMISE (.then / .catch / .finally) ===");

    await cekKoneksiPromise(true)
        .then((pesan) => console.log(`[Resolve] ${pesan}`))
        .catch((err) => console.log(`[Reject] ${err.message}`))
        .finally(() => console.log("[Finally] Pengecekan pertama selesai."));

    await cekKoneksiPromise(false)
        .then((pesan) => console.log(`[Resolve] ${pesan}`))
        .catch((err) => console.log(`[Reject] ${err.message}`))
        .finally(() => console.log("[Finally] Pengecekan kedua selesai."));
}

function validasiId(argumen) {
    if (!argumen || argumen.trim() === "") {
        return { valid: false, pesan: "Input ID tidak valid: ID wajib diisi." };
    }

    const angka = Number(argumen);
    if (!Number.isInteger(angka) || angka <= 0) {
        return { valid: false, pesan: `Input ID "${argumen}" tidak valid: gunakan bilangan bulat positif.` };
    }

    return { valid: true, id: angka };
}

async function cariPengguna(id, modeOffline = false) {
    console.log(`Memuat pengguna ${id}...`);

    try {
        const response = await fetch(`https://api.example.com/users/${id}`, {
            offline: modeOffline
        });

        if (!response.ok) {
            if (response.status === 404) {
                console.log("Pengguna tidak ditemukan.");
                return;
            }
            throw new Error(`HTTP Error status ${response.status}`);
        }

        const data = await response.json();
        console.log(`Nama: ${data.nama}`);
        console.log(`Email: ${data.email}`);
    } catch (error) {
        console.log(`Gangguan request: ${error.message}`);
    } finally {
        console.log("Pencarian selesai.");
    }
}

async function main() {
    const args = process.argv.slice(2);

    if (args.includes("--demo")) {
        await demoCallback();
        await demoPromise();
        return;
    }

    const modeOffline = args.includes("--offline");
    const argId = args.find((item) => !item.startsWith("--"));

    const hasilValidasi = validasiId(argId);
    if (!hasilValidasi.valid) {
        console.log(hasilValidasi.pesan);
        return;
    }

    await cariPengguna(hasilValidasi.id, modeOffline);
}

main();