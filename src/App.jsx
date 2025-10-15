import React, { useState } from "react";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import PortalEstudiantes from "./components/PortalEstudiantes/PortalEstudiantes";
import Login from "./components/Login/Login";
import Register from "./components/Register/Register";
import "./App.css";

export default function App() {
  const [section, setSection] = useState("hero");

  return (
    <div className="app">
      <Navbar onShowSection={setSection} />
      {section === "hero" && <Hero />}
      {section === "portal" && <PortalEstudiantes />}
      {section === "login" && <Login onShowSection={setSection} />}
      {section === "register" && <Register onShowSection={setSection} />}
    </div>
  );
}
