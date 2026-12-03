import React from "react";
import { useTheme } from "../context/ThemeContext.jsx";

function Header() {
    const { theme, toggleTheme } = useTheme();
    const isDark = theme === "dark";

    return (
        <header className={`app-header ${isDark ? "header-dark" : "header-light"}`}>
            <div>
                <span className="badge">MATERI 14 · STATE &amp; DATA REACT</span>
                <h1>
                    Buku <span>Kontak.</span>
                </h1>
            </div>

            <button
                type="button"
                onClick={toggleTheme}
                className="btn-theme"
                aria-pressed={isDark}
            >
                {isDark ? "Mode terang" : "Mode gelap"}
            </button>
        </header>
    );
}

export default Header;