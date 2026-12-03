import React, { Component } from "react";

class Greeting extends Component {
    render() {
        const { namaPeserta = "peserta" } = this.props;
        return (
            <div className="greeting-banner">
                <span className="badge">MATERI 12 · REACT DASAR &amp; LIFECYCLE</span>
                <h1>
                    Panel <span>Sesi Belajar.</span>
                </h1>
                <p className="greeting-text">Halo, {namaPeserta}!</p>
            </div>
        );
    }
}

export default Greeting;