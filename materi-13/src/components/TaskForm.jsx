import React, { useState } from "react";

function TaskForm({ onTambahTugas, onTambahTigaContoh, inputRef }) {
    const [judul, setJudul] = useState("");
    const [error, setError] = useState("");

    const handleSubmit = (event) => {
        event.preventDefault();
        const nilaiBersih = judul.trim();

        if (!nilaiBersih) {
            setError("Judul tugas tidak boleh kosong atau hanya berisi spasi.");
            inputRef.current?.focus();
            return;
        }

        setError("");
        onTambahTugas(nilaiBersih);
        setJudul("");
        inputRef.current?.focus();
    };

    return (
        <section className="form-section">
            <form onSubmit={handleSubmit} className="task-form" noValidate>
                <input
                    ref={inputRef}
                    type="text"
                    value={judul}
                    onChange={(e) => {
                        setJudul(e.target.value);
                        if (error) setError("");
                    }}
                    placeholder="Tulis judul tugas belajar (misal: Latihan DOM)..."
                    aria-label="Judul tugas belajar"
                    className="task-input"
                />
                <button type="submit" className="btn btn-primary">
                    Tambah
                </button>
                <button
                    type="button"
                    onClick={onTambahTigaContoh}
                    className="btn btn-secondary"
                >
                    Tambah 3 contoh
                </button>
            </form>

            {error && (
                <p className="error-msg" role="alert">
                    {error}
                </p>
            )}
        </section>
    );
}

export default TaskForm;