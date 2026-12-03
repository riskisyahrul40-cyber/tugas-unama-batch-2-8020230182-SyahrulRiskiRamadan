import React, { useState, useRef, useMemo, useCallback } from "react";
import TaskForm from "./components/TaskForm.jsx";
import SearchBar from "./components/SearchBar.jsx";
import TaskItem from "./components/TaskItem.jsx";

function buatIdUnik(urutan = 0) {
    if (typeof crypto !== "undefined" && crypto.randomUUID) {
        return crypto.randomUUID();
    }
    return `tugas-${Date.now()}-${urutan}-${Math.random().toString(36).slice(2, 7)}`;
}

function App() {
    const [daftarTugas, setDaftarTugas] = useState([]);
    const [kataKunci, setKataKunci] = useState("");
    const inputJudulRef = useRef(null);

    const handleTambahTugas = useCallback((judulBaru) => {
        const tugasBaru = {
            id: buatIdUnik(1),
            judul: judulBaru,
            selesai: false
        };
        setDaftarTugas((prev) => [...prev, tugasBaru]);
    }, []);

    const handleTambahTigaContoh = useCallback(() => {
        const contohSatu = { id: buatIdUnik(1), judul: "Latihan DOM", selesai: false };
        const contohDua = { id: buatIdUnik(2), judul: "Pelajari React Hooks", selesai: false };
        const contohTiga = { id: buatIdUnik(3), judul: "Uji Memo & Callback", selesai: false };

        setDaftarTugas((prev) => [...prev, contohSatu]);
        setDaftarTugas((prev) => [...prev, contohDua]);
        setDaftarTugas((prev) => [...prev, contohTiga]);
    }, []);

    const handleToggleSelesai = useCallback((idTarget) => {
        setDaftarTugas((prev) =>
            prev.map((item) =>
                item.id === idTarget ? { ...item, selesai: !item.selesai } : item
            )
        );
    }, []);

    const tugasTersaring = useMemo(() => {
        const query = kataKunci.trim().toLowerCase();
        if (!query) {
            return daftarTugas;
        }
        return daftarTugas.filter((item) =>
            item.judul.toLowerCase().includes(query)
        );
    }, [daftarTugas, kataKunci]);

    const daftarKosong = daftarTugas.length === 0;
    const pencarianKosong = !daftarKosong && tugasTersaring.length === 0;

    return (
        <main className="app-container">
            <header className="app-header">
                <span className="badge">MATERI 13 · REACT HOOKS &amp; RENDERING</span>
                <h1>
                    Pengelola <span>Tugas.</span>
                </h1>
                <p className="subtitle">
                    Kelola daftar tugas belajar dengan filter cepat dan optimasi rendering React.
                </p>
            </header>

            <TaskForm
                onTambahTugas={handleTambahTugas}
                onTambahTigaContoh={handleTambahTigaContoh}
                inputRef={inputJudulRef}
            />

            <SearchBar
                kataKunci={kataKunci}
                onUbahKataKunci={setKataKunci}
            />

            {daftarKosong ? (
                <div className="state-box empty-box">
                    Belum ada tugas belajar. Tambahkan tugas baru atau klik &ldquo;Tambah 3 contoh&rdquo;.
                </div>
            ) : pencarianKosong ? (
                <div className="state-box not-found-box">
                    Tidak ada tugas yang cocok.
                </div>
            ) : (
                <section aria-label="Daftar Tugas Belajar">
                    <ul className="task-list">
                        {tugasTersaring.map((tugas) => (
                            <TaskItem
                                key={tugas.id}
                                tugas={tugas}
                                onToggleSelesai={handleToggleSelesai}
                            />
                        ))}
                    </ul>

                    <p className="filter-summary">
                        {kataKunci.trim()
                            ? `Filter menampilkan ${tugasTersaring.length} hasil.`
                            : `Total ${daftarTugas.length} tugas terdaftar.`}
                    </p>
                </section>
            )}
        </main>
    );
}

export default App;