import React from "react";

function MentorCard({ nama, keahlian, pengalaman, sesi, isUnggulan = false, accentColor }) {
    const cardInlineStyle = {
        borderColor: accentColor,
        boxShadow: `5px 5px 0 ${accentColor}`
    };

    return (
        <article
            className={`mentor-card ${isUnggulan ? "mentor-card-featured" : ""}`.trim()}
            style={cardInlineStyle}
        >
            <div className="mentor-header">
                <span className="mentor-session">{sesi}</span>
                <span
                    className="mentor-dot"
                    style={{ backgroundColor: accentColor }}
                />
            </div>

            <h2 className="mentor-title">
                {nama} · <span>{keahlian}</span>
            </h2>

            <p className="mentor-desc">{pengalaman}</p>
        </article>
    );
}

export default MentorCard;