
// Mengambil elemen HTML menggunakan querySelector
const formChecklist = document.querySelector("#form-checklist");
const inputJudul = document.querySelector("#input-judul");
const pesanError = document.querySelector("#pesan-error");
const jumlahAktifEl = document.querySelector("#jumlah-aktif");
const pesanKosong = document.querySelector("#pesan-kosong");
const daftarChecklist = document.querySelector("#daftar-checklist");

// Memperbarui jumlah item aktif dan pesan daftar kosong
function perbaruiRingkasan() {
    const semuaItem = daftarChecklist.querySelectorAll(".checklist-item");
    const itemSelesai = daftarChecklist.querySelectorAll(
        ".checklist-item.selesai"
    );

    const totalAktif = semuaItem.length - itemSelesai.length;

    jumlahAktifEl.textContent = `${totalAktif} item aktif`;

    // Menampilkan pesan jika daftar belum memiliki item
    pesanKosong.hidden = semuaItem.length > 0;
}

// Membuat elemen checklist baru
function buatElemenItem(judulTeks) {
    const li = document.createElement("li");
    li.className = "checklist-item";

    // Bagian informasi item
    const infoWrap = document.createElement("div");
    infoWrap.className = "item-info";

    const ikonStatus = document.createElement("span");
    ikonStatus.className = "status-icon";
    ikonStatus.textContent = "○";
    ikonStatus.setAttribute("aria-hidden", "true");

    const spanJudul = document.createElement("span");
    spanJudul.className = "item-title";
    spanJudul.textContent = judulTeks;

    infoWrap.append(ikonStatus, spanJudul);

    // Bagian tombol aksi
    const grupTombol = document.createElement("div");
    grupTombol.className = "item-actions";

    // Tombol mengubah status item
    const btnStatus = document.createElement("button");
    btnStatus.type = "button";
    btnStatus.className = "btn-aksi btn-status";
    btnStatus.textContent = "Selesai";
    btnStatus.setAttribute("aria-pressed", "false");

    btnStatus.addEventListener("click", () => {
        const sudahSelesai = li.classList.toggle("selesai");

        btnStatus.setAttribute(
            "aria-pressed",
            String(sudahSelesai)
        );

        btnStatus.textContent = sudahSelesai
            ? "Aktifkan"
            : "Selesai";

        ikonStatus.textContent = sudahSelesai ? "✓" : "○";

        perbaruiRingkasan();
    });

    // Tombol menghapus item
    const btnHapus = document.createElement("button");
    btnHapus.type = "button";
    btnHapus.className = "btn-aksi btn-hapus";
    btnHapus.textContent = "Hapus";

    btnHapus.addEventListener("click", () => {
        li.remove();
        perbaruiRingkasan();
    });

    // Menggabungkan seluruh elemen
    grupTombol.append(btnStatus, btnHapus);
    li.append(infoWrap, grupTombol);

    return li;
}

// Event ketika form dikirim
formChecklist.addEventListener("submit", (event) => {
    // Mencegah halaman melakukan reload
    event.preventDefault();

    // Menghapus spasi di awal dan akhir input
    const nilaiBersih = inputJudul.value.trim();

    // Validasi input kosong
    if (nilaiBersih === "") {
        pesanError.hidden = false;
        inputJudul.value = "";
        inputJudul.focus();
        return;
    }

    // Menyembunyikan pesan kesalahan
    pesanError.hidden = true;

    // Membuat dan menambahkan item baru
    const itemBaru = buatElemenItem(nilaiBersih);
    daftarChecklist.appendChild(itemBaru);

    // Mengosongkan input setelah berhasil
    inputJudul.value = "";
    inputJudul.focus();

    // Memperbarui penghitung
    perbaruiRingkasan();
});

// Menampilkan kondisi awal halaman
perbaruiRingkasan();
