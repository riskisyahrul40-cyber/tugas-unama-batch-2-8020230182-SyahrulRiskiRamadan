import React, { useState } from "react";
import Greeting from "./components/Greeting.jsx";
import MentorCard from "./components/MentorCard.jsx";
import CustomButton from "./components/CustomButton.jsx";
import SessionTimer from "./components/SessionTimer.jsx";

const DAFTAR_MENTOR = [
    {
        id: 1,
        nama: "Dinda",
        keahlian: "HTML/CSS",
        sesi: "SESI 01 · FRONTEND DASAR",
        pengalaman: "Membimbing struktur semantik HTML5, tata letak responsif Flexbox/Grid, dan sistem desain.",
        isUnggulan: true,
        accentColor: "#4A826B"
    },
    {
        id: 2,
        nama: "Andi",
        keahlian: "JavaScript",
        sesi: "SESI 02 · LOGIKA & DOM",
        pengalaman: "Fokus pada manipulasi array, asynchronous fetch, serta pengelolaan state komponen.",
        isUnggulan: false,
        accentColor: "#1E2E28"
    }
];

function App() {
    const [tampilkanTimer, setTampilkanTimer] = useState(true);

    return (
        <main className="app-container">
            <Greeting namaPeserta="peserta" />

            <section className="mentor-grid" aria-label="Profil Mentor">
                {DAFTAR_MENTOR.map((mentor) => (
                    <MentorCard
                        key={mentor.id}
                        nama={mentor.nama}
                        keahlian={mentor.keahlian}
                        sesi={mentor.sesi}
                        pengalaman={mentor.pengalaman}
                        isUnggulan={mentor.isUnggulan}
                        accentColor={mentor.accentColor}
                    />
                ))}
            </section>

            <div className="visibility-bar">
                <span className="visibility-hint">
                    Kontrol visibilitas komponen timer (unmount akan mereset waktu ke 00:00):
                </span>
                <CustomButton
                    variant="outline"
                    onClick={() => setTampilkanTimer((prev) => !prev)}
                >
                    {tampilkanTimer ? "Sembunyikan" : "Tampilkan"}
                </CustomButton>
            </div>

            {tampilkanTimer && <SessionTimer />}
        </main>
    );
}

export default App;