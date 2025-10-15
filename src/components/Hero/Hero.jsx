import React from "react";
import "./Hero.css";

export default function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="hero-overlay">
        <h1 className="fade-slide-down">Asegura Tu Mundo Digital</h1>
        <p className="fade-in delay-1">
          Cidium proporciona formación y soluciones de ciberseguridad de élite para proteger tus activos más valiosos.
        </p>
        <div className="hero-buttons fade-in delay-2">
          <button className="primary">Explorar Productos →</button>
          <button className="secondary">Iniciar Prueba Gratuita</button>
        </div>
      </div>
    </section>
  );
}
