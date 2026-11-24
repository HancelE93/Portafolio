
import { useState } from "react";

const gruposTecnologias = [
  {
    numero: "01",
    titulo: "Frontend",
    descripcion: "Interfaces web y experiencias de usuario",
    tecnologias: [
      { nombre: "HTML5", icono: "html5", color: "#E34F26" },
      { nombre: "CSS3", icono: "css3", color: "#1572B6" },
      { nombre: "JavaScript", icono: "javascript", color: "#F7DF1E" },
      { nombre: "React", icono: "react", color: "#61DAFB" },
      { nombre: "TypeScript", icono: "typescript", color: "#3178C6" },
    ],
  },
  {
    numero: "02",
    titulo: "Backend",
    descripcion: "Lógica de negocio, arquitecturas y APIs REST",
    tecnologias: [
      { nombre: "NestJS", icono: "nestjs", color: "#E0234E" },
      { nombre: "Node.js", icono: "nodedotjs", color: "#5FA04E" },
      { nombre: "Express", icono: "express", color: "#FFFFFF" },
      { nombre: "Java", icono: "openjdk", color: "#ED8B00" },
      { nombre: "Spring Boot", icono: "springboot", color: "#6DB33F" },
    ],
  },
  {
    numero: "03",
    titulo: "Bases de datos y ORM",
    descripcion: "Persistencia y gestión de información",
    tecnologias: [
      { nombre: "PostgreSQL", icono: "postgresql", color: "#4169E1" },
      { nombre: "SQLite", icono: "sqlite", color: "#44A7D8" },
      { nombre: "Prisma", icono: "prisma", color: "#A8B4FF" },
    ],
  },
  {
    numero: "04",
    titulo: "Desarrollo móvil",
    descripcion: "Aplicaciones para dispositivos móviles",
    tecnologias: [
      { nombre: "React Native", icono: "react", color: "#61DAFB" },
      { nombre: "Expo", icono: "expo", color: "#FFFFFF" },
      { nombre: "TypeScript", icono: "typescript", color: "#3178C6" },
    ],
  },
  {
    numero: "05",
    titulo: "Autenticación y seguridad",
    descripcion: "Control de acceso, políticas IAM y protección",
    tecnologias: [
      { nombre: "JWT", icono: "jsonwebtokens", color: "#FB015B" },
      { nombre: "AWS IAM", customSvg: "aws-iam", color: "#FF9900" },
    ],
  },
  {
    numero: "06",
    titulo: "Integración de APIs",
    descripcion: "Comunicación entre aplicaciones y servicios",
    tecnologias: [
      { nombre: "Axios", icono: "axios", color: "#854CDB" },
    ],
  },
  {
    numero: "07",
    titulo: "Cloud, DevOps y herramientas",
    descripcion: "Infraestructura Cloud, contenedores y despliegue",
    tecnologias: [
      { nombre: "AWS", icono: "amazonwebservices", color: "#FF9900" },
      { nombre: "Docker", icono: "docker", color: "#2496ED" },
      { nombre: "Git", icono: "git", color: "#F05032" },
      { nombre: "GitHub", icono: "github", color: "#FFFFFF" },
      { nombre: "Vercel", icono: "vercel", color: "#FFFFFF" },
      { nombre: "Render", icono: "render", color: "#46E3B7" },
    ],
  },
  {
    numero: "08",
    titulo: "IA y automatización",
    descripcion: "OCR inteligente, flujos de trabajo y agentes",
    tecnologias: [
      { nombre: "AWS Textract", customSvg: "aws-textract", color: "#38BDF8" },
      { nombre: "n8n", icono: "n8n", color: "#FF6D5A" },
    ],
  },
];

function IconoTecnologia({ tecnologia }) {
  const [error, setError] = useState(false);
  const { nombre, icono, color, customSvg } = tecnologia;

  if (customSvg === "aws-textract") {
    return (
      <div className="devstack-icon">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke={color}
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ width: "24px", height: "24px" }}
          aria-hidden="true"
        >
          <path d="M4 7V4h3" />
          <path d="M20 7V4h-3" />
          <path d="M4 17v3h3" />
          <path d="M20 17v3h-3" />
          <rect x="7" y="7" width="10" height="10" rx="1.5" />
          <path d="M9 10h6" />
          <path d="M9 12h4" />
          <path d="M9 14h5" />
        </svg>
      </div>
    );
  }

  if (customSvg === "aws-iam") {
    return (
      <div className="devstack-icon">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke={color}
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ width: "24px", height: "24px" }}
          aria-hidden="true"
        >
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <circle cx="12" cy="10.5" r="2.2" />
          <path d="M12 12.7v3.3" />
          <path d="M10.5 15h3" />
        </svg>
      </div>
    );
  }

  return (
    <div className="devstack-icon">
      {!error ? (
        <img
          src={`https://cdn.simpleicons.org/${icono}`}
          alt={`Logo de ${nombre}`}
          loading="lazy"
          onError={() => setError(true)}
        />
      ) : (
        <span className="devstack-fallback" style={{ color }}>
          {nombre.slice(0, 2).toUpperCase()}
        </span>
      )}
    </div>
  );
}

function Tecnologias() {
  return (
    <main className="devstack-page section-container" id="tecnologias">
      <header className="devstack-header">
        <span className="section-kicker">02 / STACK TECNOLÓGICO</span>

        <h1 className="section-title">
          Las herramientas detrás de <span>mis proyectos.</span>
        </h1>

        <p className="section-description">
          Tecnologías que he utilizado para construir aplicaciones web,
          soluciones móviles, APIs y automatizaciones.
        </p>
      </header>

      <div className="devstack-groups">
        {gruposTecnologias.map((grupo) => (
          <section className="devstack-group" key={grupo.numero}>
            <div className="devstack-group-heading">
              <span className="devstack-number">{grupo.numero}</span>

              <div>
                <h2>{grupo.titulo}</h2>
                <p>{grupo.descripcion}</p>
              </div>

              <span className="devstack-count">
                {String(grupo.tecnologias.length).padStart(2, "0")}
              </span>
            </div>

            <div className="devstack-grid">
              {grupo.tecnologias.map((tecnologia) => (
                <article
                  className="devstack-card"
                  key={tecnologia.nombre}
                  style={{ "--tech-color": tecnologia.color }}
                >
                  <IconoTecnologia tecnologia={tecnologia} />

                  <h3>{tecnologia.nombre}</h3>

                  <span className="devstack-card-indicator">
                    TECNOLOGÍA
                  </span>
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}

export default Tecnologias;
