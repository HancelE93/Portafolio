import "../styles/Contacto.css";

function Contacto() {
  return (
    <main className="contact-page section-container" id="contacto">
      <header className="contact-header">
        <span className="section-kicker">06 / CONTACTO</span>

        <h1 className="section-title">
          ¿Hablamos de tu <span>próximo proyecto?</span>
        </h1>

        <p className="section-description">
          Estoy disponible para incorporarme a equipos de desarrollo en roles
          Junior Full Stack, servicios backend, soluciones Cloud o proyectos
          freelance. ¡Elige el medio que prefieras y conversemos!
        </p>
      </header>

      <div className="contact-cards-grid">
        {/* TARJETA WHATSAPP */}
        <article className="contact-interactive-card featured-whatsapp">
          <div>
            <div className="contact-card-top">
              <div className="contact-icon-wrapper whatsapp-icon-bg">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ width: "24px", height: "24px" }}
                >
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                </svg>
              </div>

              <span className="contact-badge-pill green-badge">
                RESPUESTA RÁPIDA
              </span>
            </div>

            <div className="contact-card-body">
              <h3>WhatsApp Directo</h3>
              <p className="contact-card-value">+593 0983372494</p>
              <p className="contact-card-note">
                Chatea conmigo directamente en WhatsApp para una respuesta más
                inmediata.
              </p>
            </div>
          </div>

          <a
            className="contact-card-action whatsapp-action"
            href="https://wa.me/593983372494?text=Hola%20Hancel,%20vi%20tu%20portafolio%20y%20me%20gustar%C3%ADa%20conversar%20contigo."
            target="_blank"
            rel="noreferrer"
          >
            Escribir por WhatsApp ↗
          </a>
        </article>

        {/* TARJETA CORREO */}
        <article className="contact-interactive-card">
          <div>
            <div className="contact-card-top">
              <div className="contact-icon-wrapper">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ width: "24px", height: "24px" }}
                >
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
              </div>

              <span className="contact-badge-pill">CORREO PROFESIONAL</span>
            </div>

            <div className="contact-card-body">
              <h3>Correo Electrónico</h3>
              <p className="contact-card-value">hancelxyz@gmail.com</p>
              <p className="contact-card-note">
                Ideal para propuestas formales, ofertas de empleo o detalles de
                requerimientos técnicos.
              </p>
            </div>
          </div>

          <a
            className="contact-card-action"
            href="mailto:hancelxyz@gmail.com?subject=Contacto%20desde%20Portafolio%20-%20Hancel%20Espin"
          >
            Enviar correo ↗
          </a>
        </article>

        {/* TARJETA GITHUB */}
        <article className="contact-interactive-card">
          <div>
            <div className="contact-card-top">
              <div className="contact-icon-wrapper">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ width: "24px", height: "24px" }}
                >
                  <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                </svg>
              </div>

              <span className="contact-badge-pill">CÓDIGO & REPOS</span>
            </div>

            <div className="contact-card-body">
              <h3>GitHub</h3>
              <p className="contact-card-value">github.com/HancelE93</p>
              <p className="contact-card-note">
                Revisa los repositorios, código fuente y colaboraciones de mis
                proyectos.
              </p>
            </div>
          </div>

          <a
            className="contact-card-action"
            href="https://github.com/HancelE93"
            target="_blank"
            rel="noreferrer"
          >
            Ver repositorios en GitHub ↗
          </a>
        </article>

        {/* TARJETA LINKEDIN */}
        <article className="contact-interactive-card">
          <div>
            <div className="contact-card-top">
              <div className="contact-icon-wrapper">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ width: "24px", height: "24px" }}
                >
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect x="2" y="9" width="4" height="12" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </div>

              <span className="contact-badge-pill">RED PROFESIONAL</span>
            </div>

            <div className="contact-card-body">
              <h3>LinkedIn</h3>
              <p className="contact-card-value">Hancel Espin</p>
              <p className="contact-card-note">
                Conecta conmigo para revisar mi trayectoria, experiencia y
                oportunidades laborales.
              </p>
            </div>
          </div>

          <a
            className="contact-card-action"
            href="https://www.linkedin.com/in/hancel-espin-1b708a388/"
            target="_blank"
            rel="noreferrer"
          >
            Ver perfil en LinkedIn ↗
          </a>
        </article>

        {/* TARJETA DISPONIBILIDAD */}
        <article className="contact-interactive-card">
          <div>
            <div className="contact-card-top">
              <div className="contact-icon-wrapper">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ width: "24px", height: "24px" }}
                >
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </div>

              <span className="contact-badge-pill green-badge">
                DISPONIBLE
              </span>
            </div>

            <div className="contact-card-body">
              <h3>Ubicación & Modalidad</h3>
              <p className="contact-card-value">Quito, Ecuador</p>
              <p className="contact-card-note">
                Modalidad: Remoto, Híbrido o Presencial en Quito. Abierto a
                relocalización u oportunidades internacionales.
              </p>
            </div>
          </div>

          <div
            className="contact-card-action"
            style={{
              background: "rgba(15, 23, 42, 0.6)",
              borderColor: "rgba(120, 160, 220, 0.16)",
              cursor: "default",
            }}
          >
            Zona horaria: UTC-5 (Ecuador)
          </div>
        </article>
      </div>
    </main>
  );
}

export default Contacto;
