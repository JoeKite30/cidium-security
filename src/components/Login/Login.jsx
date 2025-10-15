import React from "react";
import "./Login.css";

export default function Login({ onShowSection }) {
  return (
    <section className="login-section">
      <div className="login-container">
        <h2>Iniciar Sesión</h2>
        <form className="login-form">
          <div>
            <label>Correo electrónico</label>
            <input type="email" placeholder="ejemplo@correo.com" required />
          </div>
          <div>
            <label>Contraseña</label>
            <input type="password" placeholder="********" required />
          </div>
          <button type="submit">Ingresar</button>
        </form>
        <p className="text">
          ¿No tienes cuenta?
          <button onClick={() => onShowSection("register")} className="link">
            Regístrate aquí
          </button>
        </p>
      </div>
    </section>
  );
}
