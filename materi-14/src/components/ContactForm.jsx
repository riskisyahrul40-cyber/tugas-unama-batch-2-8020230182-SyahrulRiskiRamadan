import React, { useState, useEffect } from "react";

const KATEGORI_OPTIONS = ["Teman", "Kampus", "Kerja", "Keluarga"];

function ContactForm({ onSave, editingContact, onCancelEdit }) {
    const [nama, setNama] = useState("");
    const [email, setEmail] = useState("");
    const [kategori, setKategori] = useState("Teman");
    const [errors, setErrors] = useState({});

    useEffect(() => {
        if (editingContact) {
            setNama(editingContact.nama);
            setEmail(editingContact.email);
            setKategori(editingContact.kategori);
            setErrors({});
        } else {
            setNama("");
            setEmail("");
            setKategori("Teman");
            setErrors({});
        }
    }, [editingContact]);

    const validate = () => {
        const nextErrors = {};
        const trimmedNama = nama.trim();
        const trimmedEmail = email.trim();

        if (!trimmedNama) {
            nextErrors.nama = "Nama wajib diisi dan tidak boleh hanya spasi.";
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!trimmedEmail || !emailPattern.test(trimmedEmail)) {
            nextErrors.email = "Format email tidak valid (contoh: nama@example.com).";
        }

        setErrors(nextErrors);
        return Object.keys(nextErrors).length === 0;
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        if (!validate()) {
            return;
        }

        onSave({
            id: editingContact ? editingContact.id : null,
            nama: nama.trim(),
            email: email.trim(),
            kategori
        });

        if (!editingContact) {
            setNama("");
            setEmail("");
            setKategori("Teman");
        }
        setErrors({});
    };

    return (
        <section className="form-card" aria-label="Form Kontak">
            <div className="form-card-header">
                <span className="form-label-tag">
                    {editingContact
                        ? `Edit Kontak (ID: ${editingContact.id})`
                        : "Form • Tambah Kontak Baru"}
                </span>
            </div>

            <form onSubmit={handleSubmit} className="contact-form" noValidate>
                <div className="form-grid">
                    <div className="field-group">
                        <label htmlFor="contact-nama">Nama</label>
                        <input
                            id="contact-nama"
                            type="text"
                            value={nama}
                            onChange={(e) => setNama(e.target.value)}
                            placeholder="Andi Pratama"
                            className={errors.nama ? "input-invalid" : ""}
                        />
                        {errors.nama && <span className="field-error">{errors.nama}</span>}
                    </div>

                    <div className="field-group">
                        <label htmlFor="contact-email">Email</label>
                        <input
                            id="contact-email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="andi@example.com"
                            className={errors.email ? "input-invalid" : ""}
                        />
                        {errors.email && <span className="field-error">{errors.email}</span>}
                    </div>

                    <div className="field-group">
                        <label htmlFor="contact-kategori">Kategori</label>
                        <select
                            id="contact-kategori"
                            value={kategori}
                            onChange={(e) => setKategori(e.target.value)}
                        >
                            {KATEGORI_OPTIONS.map((kat) => (
                                <option key={kat} value={kat}>
                                    {kat}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>

                <div className="form-actions">
                    <button type="submit" className="btn btn-primary">
                        {editingContact ? "Simpan Perubahan" : "Simpan"}
                    </button>

                    {editingContact && (
                        <button
                            type="button"
                            onClick={onCancelEdit}
                            className="btn btn-secondary"
                        >
                            Batal
                        </button>
                    )}
                </div>
            </form>
        </section>
    );
}

export default ContactForm;