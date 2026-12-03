const formChecklist = document.querySelector("#form-checklist");
const inputJudul = document.querySelector("#input-judul");
const pesanError = document.querySelector("#pesan-error");
const jumlahAktifEl = document.querySelector("#jumlah-aktif");
const pesanKosong = document.querySelector("#pesan-kosong");
const daftarChecklist = document.querySelector("#daftar-checklist");

function perbaruiRingkasan() {
    const semuaItem = daftarChecklist.querySelectorAll(".checklist-item");
    const itemSelesai = daftarChecklist.querySelectorAll(".checklist-item.selesai");
    const totalAktif = semuaItem.length - itemSelesai.length;

    jumlahAktifEl.textContent = `${totalAktif} item aktif`;
    pesanKosong.hidden = semuaItem.length > 0;
}

function buatElemenItem(judulTeks) {
    const li = document.createElement("li");
    li.className = "checklist-item";

    const infoWrap = document.createElement("div");
    infoWrap.className = "item-info";

    const ikonStatus = document.createElement("span");
    ikonStatus.className = "status-icon";
    ikonStatus.textContent = "○";

    const spanJudul = document.createElement("span");
    spanJudul.className = "item-title";
    spanJudul.textContent = judulTeks;

    infoWrap.append(ikonStatus, spanJudul);

    const grupTombol = document.createElement("div");
    grupTombol.className = "item-actions";

    const btnStatus = document.createElement("button");
    btnStatus.type = "button";
    btnStatus.className = "btn-aksi btn-status";
    btnStatus.textContent = "Selesai";
    btnStatus.setAttribute("aria-pressed", "false");

    btnStatus.addEventListener("click", () => {
        const sudahSelesai = li.classList.toggle("selesai");
        btnStatus.setAttribute("aria-pressed", String(sudahSelesai));
        btnStatus.textContent = sudahSelesai ? "Aktifkan" : "Selesai";
        ikonStatus.textContent = sudahSelesai ? "✓" : "○";
        perbaruiRingkasan();
    });

    const btnHapus = document.createElement("button");
    btnHapus.type = "button";
    btnHapus.className = "btn-aksi btn-hapus";
    btnHapus.textContent = "Hapus";

    btnHapus.addEventListener("click", () => {
        li.remove();
        perbaruiRingkasan();
    });

    grupTombol.append(btnStatus, btnHapus);
    li.append(infoWrap, grupTombol);

    return li;
}

formChecklist.addEventListener("submit", (event) => {
    event.preventDefault();

    const nilaiBersih = inputJudul.value.trim();

    if (nilaiBersih === "") {
        pesanError.hidden = false;
        inputJudul.value = "";
        inputJudul.focus();
        return;
    }

    pesanError.hidden = true;
    const itemBaru = buatElemenItem(nilaiBersih);
    daftarChecklist.appendChild(itemBaru);

    inputJudul.value = "";
    inputJudul.focus();
    perbaruiRingkasan();
});

perbaruiRingkasan();