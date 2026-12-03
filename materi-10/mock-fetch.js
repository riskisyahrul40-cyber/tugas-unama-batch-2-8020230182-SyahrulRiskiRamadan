const DATA_PENGGUNA = [
    { id: 1, nama: "Andi Pratama", email: "andi@example.com" },
    { id: 2, nama: "Siti Rahma", email: "siti@example.com" },
    { id: 3, nama: "Budi Santoso", email: "budi@example.com" }
];

function mockFetch(url, options = {}) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (options.offline || process.env.MOCK_OFFLINE === "1") {
                reject(new Error("Koneksi jaringan terputus (simulasi offline)."));
                return;
            }

            const bagianUrl = url.split("/");
            const id = Number(bagianUrl[bagianUrl.length - 1]);
            const pengguna = DATA_PENGGUNA.find((item) => item.id === id);

            if (!pengguna) {
                resolve({
                    ok: false,
                    status: 404,
                    json: async () => ({ message: "Not Found" })
                });
                return;
            }

            resolve({
                ok: true,
                status: 200,
                json: async () => pengguna
            });
        }, 250);
    });
}

module.exports = mockFetch;