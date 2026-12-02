
import "../styles/SobreMi.css";

function SobreMi() {
  return (
    <main className="section-container about-page">
      <section className="about-hero">
        <div className="about-content">
          <span className="section-kicker">
            01 / SOBRE MÍ
          </span>

          <h1 className="section-title">
            Desarrollo soluciones con{" "}
            <span>código y propósito.</span>
          </h1>

          <p className="section-description">
            Desarrollador de Software Full Stack en formación con experiencia
            práctica en desarrollo web, aplicaciones móviles e integración de
            soluciones Cloud. Actualmente me desempeño como pasante de desarrollo
            en <strong>ClearMinds</strong>, implementando servicios backend con
            NestJS, TypeScript y AWS (Textract, IAM) para automatización documental.
          </p>

          <p className="about-text">
            Mi enfoque combina arquitectura limpia, seguridad de datos y entrega
            de software orientado a resultados reales. Busco seguir creciendo como
            desarrollador, aportar alto valor a equipos de ingeniería y transformar
            desafíos complejos en soluciones digitales eficientes.
          </p>

          <div className="about-tags">
            <span>Desarrollo Full Stack</span>
            <span>Cloud & OCR (AWS)</span>
            <span>Backend & APIs</span>
            <span>Automatización con IA</span>
            <span>Aplicaciones móviles</span>
          </div>

          <a
            className="about-github"
            href="https://github.com/HancelE93"
            target="_blank"
            rel="noreferrer"
          >
            <span>Explorar mis proyectos en GitHub</span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>

        <aside className="about-card">
          <div className="about-card-glow"></div>

          <div className="about-code-icon" aria-hidden="true">
            {"</>"}
          </div>

          <span className="about-card-label">
            MI ENFOQUE
          </span>

          <h2>
            Aprender.
            <br />
            Construir.
            <br />
            <span>Mejorar.</span>
          </h2>

          <p>
            Transformar conocimientos en proyectos funcionales,
            aplicando código limpio y estándares de calidad en cada solución.
          </p>

          <div className="about-card-footer">
            <span className="about-status-dot"></span>
            <span>En constante aprendizaje</span>
          </div>
        </aside>
      </section>

      {/* EXPERIENCIA PROFESIONAL */}
      <section className="about-section experience-section">
        <div className="section-header-block">
          <span className="section-kicker">TRAYECTORIA</span>
          <h2 className="sub-title">
            Experiencia <span>Profesional.</span>
          </h2>
        </div>

        <article className="experience-card">
          <div className="experience-card-glow"></div>

          <div className="experience-header">
            <div className="experience-role-info">
              <span className="experience-badge">PASANTÍA EN CURSO</span>
              <h3 className="experience-title">Pasante de Desarrollo de Software</h3>
              <p className="experience-company">
                <strong>ClearMinds</strong> · Quito, Ecuador
              </p>
            </div>

            <div className="experience-status">
              <span className="status-indicator-dot"></span>
              <span>Noviembre 2026 – Actualidad</span>
            </div>
          </div>

          <ul className="experience-points">
            <li>
              <strong>Integración Cloud & OCR:</strong> Implementé la extracción
              automatizada de datos de facturas electrónicas (SRI) y comprobantes de
              transferencia bancaria mediante <em>Amazon Textract (FORMS y TABLES)</em>{" "}
              integrado en un backend NestJS / TypeScript.
            </li>
            <li>
              <strong>Seguridad e Infraestructura AWS:</strong> Configuré políticas
              de mínimo privilegio y usuarios técnicos en <em>AWS IAM</em>,
              gestionando credenciales seguras, restricciones regionales (us-east-1) y
              control de duplicados con hashes <em>SHA-256</em>.
            </li>
            <li>
              <strong>Lógica de Negocio y Validación:</strong> Diseñé flujos de
              conciliación multibanco y autocompletado contra base de datos
              multiempresa, incorporando umbrales de confianza y revisión humana
              previa a la persistencia.
            </li>
          </ul>

          <div className="experience-tech-chips">
            <span>React</span>
            <span>NestJS</span>
            <span>TypeScript</span>
            <span>Prisma</span>
            <span>PostgreSQL</span>
            <span>Tesseract.js</span>
            <span>AWS Textract</span>
            <span>AWS IAM</span>
            <span>Arquitectura Hexagonal</span>
          </div>
        </article>
      </section>

      {/* FORMACIÓN E IDIOMAS */}
      <section className="about-section education-language-section">
        <div className="about-grid-two">
          <article className="info-card">
            <div className="info-card-header">
              <span className="info-card-icon">🎓</span>
              <span className="info-card-label">EDUCACIÓN Y FORMACIÓN</span>
            </div>
            <h3 className="info-card-title">Desarrollo de Software</h3>
            <p className="info-card-institution">
              <strong>KrakDev</strong> – Instituto Superior Tecnológico Universitario Movilis
            </p>
            <p className="info-card-location">Quito, Ecuador</p>
            <div className="info-card-badge">
              <span className="about-status-dot"></span>
              <span>Septiembre 2025 – Actualidad (En curso)</span>
            </div>
          </article>

          <article className="info-card">
            <div className="info-card-header">
              <span className="info-card-icon">🌐</span>
              <span className="info-card-label">COMPETENCIA LINGÜÍSTICA</span>
            </div>
            <h3 className="info-card-title">Idiomas</h3>

            <div className="language-list">
              <div className="language-item">
                <div className="language-info">
                  <strong>Español</strong>
                  <span>Nativo</span>
                </div>
                <div className="language-dots" aria-label="Nivel 4 de 4">
                  <span className="dot filled"></span>
                  <span className="dot filled"></span>
                  <span className="dot filled"></span>
                  <span className="dot filled"></span>
                </div>
              </div>

              <div className="language-item">
                <div className="language-info">
                  <strong>Inglés</strong>
                  <span>Avanzado</span>
                </div>
                <div className="language-dots" aria-label="Nivel 3 de 4">
                  <span className="dot filled"></span>
                  <span className="dot filled"></span>
                  <span className="dot filled"></span>
                  <span className="dot"></span>
                </div>
              </div>
            </div>
          </article>
        </div>
      </section>
    </main>
  );
}

export default SobreMi;
