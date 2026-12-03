import React from "react";
import { useTheme } from "../context/ThemeContext.jsx";

function ContactList({ contacts, loading, error, onRetry, onEdit, onDelete, editingId }) {
    const { theme } = useTheme();
    const isDark = theme === "dark";

    return (
        <section
            className={`list-section ${isDark ? "list-dark" : "list-light"}`}
            aria-label="Daftar Kontak"
        >
            <div className="list-header">
                <h2>Daftar Tersimpan</h2>
                <span className="count-pill">{contacts.length} kontak</span>
            </div>

            {loading ? (
                <div className="state-box loading-box" role="status">
                    Memuat data kontak...
                </div>
            ) : error ? (
                <div className="state-box error-box" role="alert">
                    <p>Gagal memuat kontak.</p>
                    <button type="button" onClick={onRetry} className="btn btn-retry">
                        Coba lagi
                    </button>
                </div>
            ) : contacts.length === 0 ? (
                <div className="state-box empty-box">
                    Belum ada kontak.
                </div>
            ) : (
                <ul className="contact-list">
                    {contacts.map((contact) => (
                        <li
                            key={contact.id}
                            className={`contact-item ${editingId === contact.id ? "item-editing" : ""}`.trim()}
                        >
                            <div className="contact-info">
                                <span className="contact-main">
                                    <strong>{contact.nama}</strong> · {contact.email} ·{" "}
                                    <span className="category-tag">{contact.kategori}</span>
                                </span>
                                <small className="contact-id">ID: {contact.id}</small>
                            </div>

                            <div className="contact-actions">
                                <button
                                    type="button"
                                    onClick={() => onEdit(contact)}
                                    className="btn-action btn-edit"
                                >
                                    Edit
                                </button>
                                <button
                                    type="button"
                                    onClick={() => onDelete(contact.id)}
                                    className="btn-action btn-delete"
                                >
                                    Hapus
                                </button>
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </section>
    );
}

export default ContactList;