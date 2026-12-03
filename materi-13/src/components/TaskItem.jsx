import React, { memo } from "react";

const TaskItem = memo(function TaskItem({ tugas, onToggleSelesai }) {
    return (
        <li className={`task-item ${tugas.selesai ? "task-done" : ""}`.trim()}>
            <div className="task-content">
                <span className="task-symbol" aria-hidden="true">
                    {tugas.selesai ? "✓" : "○"}
                </span>
                <span className="task-title">{tugas.judul}</span>
            </div>

            <button
                type="button"
                onClick={() => onToggleSelesai(tugas.id)}
                aria-pressed={tugas.selesai}
                className={`btn-status ${tugas.selesai ? "btn-active-state" : ""}`.trim()}
            >
                {tugas.selesai ? "Aktifkan" : "Selesai"}
            </button>
        </li>
    );
});

export default TaskItem;