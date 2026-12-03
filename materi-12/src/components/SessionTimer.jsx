import React, { useState, useEffect } from "react";
import CustomButton from "./CustomButton.jsx";

function formatWaktu(totalDetik) {
    const menit = String(Math.floor(totalDetik / 60)).padStart(2, "0");
    const detik = String(totalDetik % 60).padStart(2, "0");
    return `${menit}:${detik}`;
}

function SessionTimer() {
    const [detik, setDetik] = useState(0);
    const [aktif, setAktif] = useState(false);

    useEffect(() => {
        if (!aktif) {
            return;
        }

        const intervalId = setInterval(() => {
            setDetik((prevDetik) => prevDetik + 1);
        }, 1000);

        return () => {
            clearInterval(intervalId);
        };
    }, [aktif]);

    const handleMulai = () => {
        setAktif(true);
    };

    const handleJeda = () => {
        setAktif(false);
    };

    const handleReset = () => {
        setAktif(false);
        setDetik(0);
    };

    return (
        <section className="timer-box" aria-label="Penghitung Waktu Sesi">
            <div className="timer-info">
                <span className="timer-label">Waktu sesi</span>
                <strong className="timer-display">{formatWaktu(detik)}</strong>
                <span className={`timer-status ${aktif ? "status-aktif" : "status-jeda"}`}>
                    {aktif ? "● Berjalan" : "○ Berhenti"}
                </span>
            </div>

            <div className="timer-controls">
                <CustomButton
                    variant="primary"
                    onClick={handleMulai}
                    disabled={aktif}
                >
                    Mulai
                </CustomButton>

                <CustomButton
                    variant="secondary"
                    onClick={handleJeda}
                    disabled={!aktif}
                >
                    Jeda
                </CustomButton>

                <CustomButton
                    variant="danger"
                    onClick={handleReset}
                    disabled={detik === 0 && !aktif}
                >
                    Reset
                </CustomButton>
            </div>
        </section>
    );
}

export default SessionTimer;