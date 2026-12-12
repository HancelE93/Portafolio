
import { Link } from "react-router-dom";
import "../App.css";
import fotoPerfil from "../assets/perfil.jpg";

function Inicio() {
  return (
    <>
      <section className="hero section-container" id="inicio">
        <div className="hero-content">
          <div className="availability">
            <span className="status-dot"></span>
            DISPONIBLE PARA OPORTUNIDADES
          </div>

          <p className="eyebrow">HOLA, SOY</p>

          <h1>Hancel Espin</h1>

          <h2>
            Desarrollador <span>Full Stack</span> | Cloud & AI
          </h2>

          <p className="hero-description">
            Desarrollo aplicaciones web, móviles y servicios backend con React,
            Next.js, Angular, NestJS, .NET 8, Spring Boot, PostgreSQL, SQL Server
            y soluciones Cloud & IA (RAG / OCR). Pasante de desarrollo en
            ClearMinds.
          </p>

          <div className="hero-actions">
            <Link className="button button-primary" to="/proyectos">
              Explorar proyectos <span>↗</span>
            </Link>

            <a
              className="button button-secondary"
              href="/CVHancelERR.pdf"
              download="CVHancelERR.pdf"
              target="_blank"
              rel="noreferrer"
            >
              Descargar CV 📄
            </a>

            <a
              className="button button-secondary"
              href="https://github.com/HancelE93"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>

            <a
              className="button button-secondary"
              href="https://www.linkedin.com/in/hancel-espin-1b708a388/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>
          </div>

          <div className="hero-footer">
            <span>⌖ Quito, Ecuador</span>
            <span>Web · Mobile · Cloud & AI</span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-glow"></div>

          <div className="photo-frame">
            <img
              className="photo-image"
              src={fotoPerfil}
              alt="Hancel Espin - Desarrollador Full Stack"
            />
          </div>

          <div className="floating-card code-card">
            <span className="code-icon">{"</>"}</span>
            <div>
              <strong>Clean code</strong>
              <small>Aprender · Crear · Mejorar</small>
            </div>
          </div>

          <div className="floating-card tech-card">
            <span className="tech-dot"></span>
            <span>TypeScript · Cloud · AI</span>
          </div>

          <div className="orbit orbit-one"></div>
          <div className="orbit orbit-two"></div>
        </div>
      </section>
    </>
  );
}

export default Inicio;
