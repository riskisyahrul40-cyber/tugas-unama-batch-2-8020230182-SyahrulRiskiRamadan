import React from "react";

function SearchBar({ kataKunci, onUbahKataKunci }) {
    return (
        <div className="search-box">
            <label htmlFor="cari-tugas" className="search-label">
                Cari
            </label>
            <input
                id="cari-tugas"
                type="search"
                value={kataKunci}
                onChange={(e) => onUbahKataKunci(e.target.value)}
                placeholder="Ketik kata kunci (contoh: dom)..."
                className="search-input"
            />
        </div>
    );
}

export default SearchBar;