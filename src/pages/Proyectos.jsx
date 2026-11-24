function Proyectos() {
  const proyectos = [
    {
      numero: "01",
      tipo: "PASANTÍA · BACKEND & CLOUD OCR",
      titulo: "Sistema de Cobranzas y Conciliación Documental — ClearMinds",
      descripcion:
        "Módulo backend para la extracción y validación inteligente de datos en facturas electrónicas (SRI) y comprobantes de transferencias bancarias mediante Amazon Textract (FORMS y TABLES). Incluye conciliación multibanco, cruce contra base de datos multiempresa, flujo de auditoría e idempotencia con hashes SHA-256.",
      tecnologias: [
        "NestJS",
        "TypeScript",
        "AWS Textract",
        "AWS IAM",
        "PostgreSQL",
        "Arquitectura Hexagonal",
        "SHA-256",
      ],
      repositorio: "https://github.com/HancelE93/CMC-Cobranzas",
      arte: "cobranzas-ocr",
    },
    {
      numero: "02",
      tipo: "WEB FULL STACK",
      titulo: "Sistema de Matrículas",
      descripcion:
        "Aplicación web para gestionar estudiantes, matrículas y pagos. Incluye operaciones CRUD, validaciones, autenticación y comunicación entre frontend y backend.",
      tecnologias: ["React", "Spring Boot", "PostgreSQL", "JWT", "Docker"],
      repositorio: "https://github.com/HancelE93/sistema-matriculas",
      arte: "enrollment",
    },
    {
      numero: "03",
      tipo: "BACKEND Y API",
      titulo: "Gestor de Películas — Node.js",
      descripcion:
        "Backend para un catálogo de películas, con endpoints REST, operaciones CRUD e integración con PostgreSQL.",
      tecnologias: ["Node.js", "Express", "TypeScript", "Prisma", "PostgreSQL"],
      repositorio: "https://github.com/HancelE93/Peliculas_NodeConFronted",
      arte: "movies",
    },
    {
      numero: "04",
      tipo: "WEB FULL STACK",
      titulo: "Gestor de Películas — Spring Boot",
      descripcion:
        "Aplicación web para administrar películas con operaciones CRUD, autenticación JWT e imágenes almacenadas en la base de datos.",
      tecnologias: ["React", "Java", "Spring Boot", "PostgreSQL", "Axios"],
      repositorio: "https://github.com/HancelE93/TallerJWTPeliculas",
      arte: "spring",
    },
    {
      numero: "05",
      tipo: "APLICACIÓN MÓVIL",
      titulo: "GymPro",
      descripcion:
        "Aplicación móvil para gestionar rutinas de ejercicio y guardar datos localmente mediante SQLite.",
      tecnologias: ["React Native", "Expo", "TypeScript", "SQLite"],
      repositorio: "https://github.com/HancelE93/GymPro",
      arte: "mobile",
    },
    {
      numero: "06",
      tipo: "APLICACIÓN MÓVIL",
      titulo: "Cazador de Sabores",
      descripcion:
        "Aplicación móvil para registrar experiencias gastronómicas, añadir calificaciones, comentarios y fotografías.",
      tecnologias: ["React Native", "Expo", "TypeScript", "SQLite"],
      repositorio: "https://github.com/HancelE93/Cazador-de-SaboresApp",
      arte: "food",
    },
  ];

  function IlustracionProyecto({ arte }) {
    if (arte === "cobranzas-ocr") {
      return (
        <div className="project-art ocr-art">
          <div className="ocr-scanner-beam" />
          <div className="ocr-document">
            <div className="ocr-doc-header">
              <span className="ocr-tag">SRI FACTURA · BANCARIO</span>
              <span className="ocr-badge-status">VALIDADO SHA-256</span>
            </div>
            <div className="ocr-data-rows">
              <div className="ocr-row">
                <span className="ocr-label">RUC / ID:</span>
                <span className="ocr-value">1792837492001</span>
              </div>
              <div className="ocr-row">
                <span className="ocr-label">MONTO:</span>
                <span className="ocr-value highlight">$ 1,450.00</span>
              </div>
              <div className="ocr-row">
                <span className="ocr-label">ESTADO:</span>
                <span className="ocr-value verified">CONCILIADO ✓</span>
              </div>
            </div>
            <div className="ocr-doc-footer">
              <span className="ocr-confidence">AWS Textract · 99.4% Confianza</span>
            </div>
          </div>
        </div>
      );
    }

    if (arte === "enrollment") {
      return (
        <div className="project-art enrollment-art">
          <div className="mock-window">
            <div className="mock-window-bar">
              <span />
              <span />
              <span />
            </div>
            <div className="mock-dashboard">
              <div className="mock-sidebar" />
              <div className="mock-content">
                <div className="mock-line wide" />
                <div className="mock-line" />
                <div className="mock-stats">
                  <span />
                  <span />
                  <span />
                </div>
                <div className="mock-line short" />
                <div className="mock-line" />
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (arte === "movies") {
      return (
        <div className="project-art movies-art">
          <div className="movie-poster poster-one">CINEMA</div>
          <div className="movie-poster poster-two">MOVIES</div>
          <div className="movie-poster poster-three">PREMIUM</div>
          <div className="movie-interface">
            <div />
            <div />
            <div />
            <span>CATÁLOGO</span>
          </div>
        </div>
      );
    }

    if (arte === "spring") {
      return (
        <div className="project-art spring-art">
          <div className="spring-window">
            <span className="spring-label">MOVIE MANAGER</span>
            <div className="spring-row" />
            <div className="spring-row" />
            <div className="spring-row" />
            <span className="spring-lock">JWT AUTH</span>
          </div>
        </div>
      );
    }

    if (arte === "mobile") {
      return (
        <div className="project-art mobile-art">
          <div className="phone-mockup">
            <div className="phone-notch" />
            <span className="phone-greeting">GYMPRO</span>
            <div className="phone-banner">TU RUTINA</div>
            <div className="phone-item" />
            <div className="phone-item" />
            <div className="phone-item" />
            <div className="phone-tabbar">
              <span />
              <span />
              <span />
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="project-art food-art">
        <div className="food-card">
          <span>01</span>
          <div />
          <small>DESCUBRIR</small>
        </div>
        <div className="food-card food-two">
          <span>02</span>
          <div />
          <small>EXPLORAR</small>
        </div>
        <div className="food-center">SABORES</div>
      </div>
    );
  }

  return (
    <main className="projects-section" id="proyectos">
      <div className="section-container">
        <span className="section-kicker">03 / PORTAFOLIO</span>

        <h1 className="section-title">
          Proyectos <span>destacados.</span>
        </h1>

        <p className="section-description">
          Aplicaciones web y móviles desarrolladas para poner en práctica
          mis conocimientos y resolver necesidades concretas.
        </p>

        <div className="projects-grid">
          {proyectos.map((proyecto) => (
            <article className="project-card" key={proyecto.numero}>
              <div className="project-top">
                <span className="project-index">
                  {proyecto.numero} / {proyecto.tipo}
                </span>
                <span className="project-symbol">{"</>"}</span>
              </div>

              <IlustracionProyecto arte={proyecto.arte} />

              <div className="project-body">
                <h2>{proyecto.titulo}</h2>

                <p>{proyecto.descripcion}</p>

                <div className="project-tags">
                  {proyecto.tecnologias.map((tecnologia) => (
                    <span key={tecnologia}>{tecnologia}</span>
                  ))}
                </div>

                <a
                  className="project-link"
                  href={proyecto.repositorio}
                  target="_blank"
                  rel="noreferrer"
                >
                  Ver repositorio <span>↗</span>
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="all-projects">
          <a
            className="button button-secondary"
            href="https://github.com/HancelE93"
            target="_blank"
            rel="noreferrer"
          >
            Ver todos mis proyectos en GitHub ↗
          </a>
        </div>
      </div>
    </main>
  );
}

export default Proyectos;