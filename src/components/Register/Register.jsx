import React from "react";
import "./Register.css";

export default function Register({ onShowSection }) {
  return (
    <section className="register-section">
      <div className="register-container">
        <h2>Crear Cuenta</h2>
        <form className="register-form">
          <div>
            <label>Nombre completo</label>
            <input type="text" placeholder="Tu nombre completo" required />
          </div>
          <div>
            <label>Correo electrónico</label>
            <input type="email" placeholder="ejemplo@correo.com" required />
          </div>
          <div>
            <label>Contraseña</label>
            <input type="password" placeholder="********" required />
          </div>
          <button type="submit">Registrarse</button>
        </form>
        <p className="text">
          ¿Ya tienes una cuenta?
          <button onClick={() => onShowSection("login")} className="link">
            Inicia sesión
          </button>
        </p>
      </div>
    </section>
  );
}
