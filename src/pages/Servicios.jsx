import { Link } from "react-router-dom";

const servicios = [
  {
    numero: "01",
    titulo: "Desarrollo web",
    descripcion:
      "Páginas web y aplicaciones responsivas con interfaces modernas, navegación intuitiva y una experiencia adaptada a cada dispositivo.",
    tecnologias: ["React", "Next.js", "Angular", "TypeScript", "Tailwind CSS"],
    icono: "web",
  },
  {
    numero: "02",
    titulo: "Aplicaciones móviles y PWA",
    descripcion:
      "Aplicaciones móviles y PWAs instalables con pantallas intuitivas, modo offline, cámara integrada y sincronización en la nube.",
    tecnologias: ["React Native", "Expo", "PWA", "SQLite"],
    icono: "mobile",
  },
  {
    numero: "03",
    titulo: "Backend y APIs",
    descripcion:
      "Desarrollo de servicios, lógica de negocio, endpoints REST, WebSockets en tiempo real y autenticación RBAC para conectar aplicaciones y datos.",
    tecnologias: ["NestJS", "Node.js", "Spring Boot", ".NET 8", "Socket.IO"],
    icono: "backend",
  },
  {
    numero: "04",
    titulo: "Bases de datos",
    descripcion:
      "Diseño e integración de bases de datos SQL y NoSQL en tiempo real para organizar, consultar y gestionar la información de tus aplicaciones.",
    tecnologias: ["PostgreSQL", "SQL Server", "Prisma", "Supabase", "Firebase"],
    icono: "database",
  },
  {
    numero: "05",
    titulo: "Automatización con IA & OCR",
    descripcion:
      "Apps RAG con Gemini API y pgvector, análisis multimodal con Gemini Vision, guardrails de seguridad para agentes, OCR con Tesseract.js y flujos con n8n.",
    tecnologias: ["Gemini Vision", "RAG · pgvector", "Guardrails IA", "Tesseract.js"],
    icono: "ai",
  },
];

function IconoServicio({ tipo }) {
  const iconos = {
    web: (
      <>
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <path d="M3 9h18M8 6.5h.01M6 6.5h.01M6 13h5M6 16h9" />
      </>
    ),
    mobile: (
      <>
        <rect x="6" y="2" width="12" height="20" rx="2" />
        <path d="M10 5h4M11 18h2" />
      </>
    ),
    backend: (
      <>
        <ellipse cx="12" cy="5" rx="8" ry="3" />
        <path d="M4 5v6c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 11v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6M9 9h.01M9 15h.01" />
      </>
    ),
    database: (
      <>
        <ellipse cx="12" cy="5" rx="8" ry="3" />
        <path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" />
      </>
    ),
    ai: (
      <>
        <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1m8.6 8.6 2.1 2.1m0-12.8-2.1 2.1m-8.6 8.6-2.1 2.1" />
        <rect x="8" y="8" width="8" height="8" rx="2" />
        <path d="M10 11h4M10 13h4" />
      </>
    ),
  };

  return (
    <svg
      className="service-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {iconos[tipo]}
    </svg>
  );
}

function Servicios() {
  return (
    <main className="services-page section-container" id="servicios">
      <header className="services-header">
        <span className="section-kicker">04 / SERVICIOS</span>

        <h1 className="section-title">
          Tecnología para{" "}
          <span>hacer crecer tus ideas.</span>
        </h1>

        <p className="section-description">
          Desarrollo soluciones digitales combinando diseño, programación
          y tecnología para transformar necesidades en proyectos funcionales.
        </p>
      </header>

      <div className="services-grid">
        {servicios.map((servicio) => (
          <article className="premium-service-card" key={servicio.numero}>
            <div className="service-card-top">
              <div className="service-icon-box">
                <IconoServicio tipo={servicio.icono} />
              </div>

              <span className="service-number">{servicio.numero}</span>
            </div>

            <h2>{servicio.titulo}</h2>

            <p className="service-description">
              {servicio.descripcion}
            </p>

            <div className="service-tech-list">
              {servicio.tecnologias.map((tecnologia) => (
                <span key={tecnologia}>{tecnologia}</span>
              ))}
            </div>

            <div className="service-card-line" />
          </article>
        ))}
      </div>

      <section className="services-cta">
        <div className="services-cta-decoration" aria-hidden="true">
          {"</>"}
        </div>

        <div className="services-cta-content">
          <span className="section-kicker">
            ¿TIENES UNA IDEA?
          </span>

          <h2>
            Hagamos algo <span>extraordinario.</span>
          </h2>

          <p>
            Cuéntame qué necesitas y conversemos sobre cómo convertir
            tu idea en una solución digital.
          </p>
        </div>

        <Link className="button button-primary" to="/contacto">
          Hablemos de tu proyecto <span>↗</span>
        </Link>
      </section>
    </main>
  );
}

export default Servicios;
