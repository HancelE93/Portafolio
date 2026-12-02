
import { useEffect } from "react";
import { BrowserRouter, Routes, Route, Link, useLocation } from "react-router-dom";

import "./App.css";

import Navbar from "./components/Navbar";

import Inicio from "./pages/Inicio";
import SobreMi from "./pages/SobreMi";
import Tecnologias from "./pages/Tecnologias";
import Proyectos from "./pages/Proyectos";
import Servicios from "./pages/Servicios";
import Certificados from "./pages/Certificados";
import Contacto from "./pages/Contacto";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  return null;
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="portfolio">
        <Navbar />

        <Routes>
          <Route path="/" element={<Inicio />} />

          <Route path="/sobre-mi" element={<SobreMi />} />

          <Route path="/tecnologias" element={<Tecnologias />} />

          <Route path="/proyectos" element={<Proyectos />} />

          <Route path="/servicios" element={<Servicios />} />

          <Route path="/certificados" element={<Certificados />} />

          <Route path="/contacto" element={<Contacto />} />

          <Route
            path="*"
            element={
              <main className="section-container">
                <h1>Página no encontrada</h1>
                <Link to="/">Volver al inicio</Link>
              </main>
            }
          />
        </Routes>

        <footer className="site-footer">
          <div className="section-container footer-inner">
            <Link className="logo" to="/">
              HANCEL<span>.DEV</span>
            </Link>

            <p>Diseñado y desarrollado con React.</p>

            <span>
              © {new Date().getFullYear()} Hancel Espin
            </span>
          </div>
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;
