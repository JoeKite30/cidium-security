import React from "react";
import "./Navbar.css";

export default function Navbar({ onShowSection }) {
  return (
    <nav className="navbar">
      <div className="navbar-left">
        <a href="#hero" onClick={() => onShowSection("hero")} className="logo">
          <div className="logo-dot"></div>
          <h1>Cidium Security</h1>
        </a>
      </div>
      <div className="navbar-center">
        <button onClick={() => onShowSection("productos")}>Productos</button>
        <button onClick={() => onShowSection("portal")}>Portal del Estudiante</button>
      </div>
      <div className="navbar-right">
        <button className="login" onClick={() => onShowSection("login")}>Iniciar Sesión</button>
        <button className="register" onClick={() => onShowSection("register")}>Registrarse</button>
      </div>
    </nav>
  );
}
