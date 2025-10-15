import React from "react";
import "./PortalEstudiantes.css";

export default function PortalEstudiantes() {
  return (
    <section id="portal-estudiantes" className="portal">
      <h2>Portal del Estudiante</h2>
      <div className="portal-grid">
        <div className="curso">
          <h3>Fundamentos de Ciberseguridad</h3>
          <p>Aprende los conceptos básicos de seguridad informática y protección de datos.</p>
          <div className="progress-bar">
            <div className="progress" style={{ width: "45%", backgroundColor: "#22c55e" }}></div>
          </div>
          <p className="progress-text">Progreso: 45%</p>
        </div>

        <div className="curso">
          <h3>Hacking Ético</h3>
          <p>Explora técnicas de penetración y pruebas de seguridad de forma ética y legal.</p>
          <div className="progress-bar">
            <div className="progress" style={{ width: "70%", backgroundColor: "#3b82f6" }}></div>
          </div>
          <p className="progress-text">Progreso: 70%</p>
        </div>

        <div className="curso">
          <h3>Defensa y Monitoreo de Redes</h3>
          <p>Aprende a proteger y monitorear redes empresariales frente a amenazas.</p>
          <div className="progress-bar">
            <div className="progress" style={{ width: "30%", backgroundColor: "#eab308" }}></div>
          </div>
          <p className="progress-text">Progreso: 30%</p>
        </div>
      </div>
    </section>
  );
}
