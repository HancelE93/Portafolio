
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
      { nombre: "Next.js", icono: "nextdotjs/FFFFFF", color: "#FFFFFF" },
      { nombre: "Angular", icono: "angular/DD0031", color: "#DD0031" },
      { nombre: "TypeScript", icono: "typescript", color: "#3178C6" },
      { nombre: "Tailwind CSS", icono: "tailwindcss", color: "#06B6D4" },
      { nombre: "Vite", icono: "vite", color: "#646CFF" },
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
      { nombre: "Python", icono: "python", color: "#3776AB" },
      { nombre: "C#", customSvg: "csharp", color: "#9B4993" },
      { nombre: ".NET 8", icono: "dotnet", color: "#512BD4" },
    ],
  },
  {
    numero: "03",
    titulo: "Bases de datos y ORM",
    descripcion: "Persistencia SQL, NoSQL en tiempo real y ORM",
    tecnologias: [
      { nombre: "PostgreSQL", icono: "postgresql", color: "#4169E1" },
      { nombre: "SQL Server", customSvg: "sqlserver", color: "#CC2927" },
      { nombre: "Supabase", icono: "supabase", color: "#3ECF8E" },
      { nombre: "SQLite", icono: "sqlite", color: "#44A7D8" },
      { nombre: "Prisma", icono: "prisma", color: "#A8B4FF" },
      { nombre: "Firebase", icono: "firebase", color: "#FFCA28" },
      { nombre: "Cloud Firestore", customSvg: "firestore", color: "#FFA000" },
    ],
  },
  {
    numero: "04",
    titulo: "Desarrollo móvil y PWA",
    descripcion: "Aplicaciones móviles multiplataforma y PWAs instalables",
    tecnologias: [
      { nombre: "React Native", icono: "react", color: "#61DAFB" },
      { nombre: "Expo", icono: "expo", color: "#FFFFFF" },
      { nombre: "PWA", customSvg: "pwa", color: "#5A0FC8" },
      { nombre: "TypeScript", icono: "typescript", color: "#3178C6" },
    ],
  },
  {
    numero: "05",
    titulo: "Autenticación, validación y seguridad",
    descripcion: "Control de acceso, esquemas, políticas IAM y protección",
    tecnologias: [
      { nombre: "JWT", icono: "jsonwebtokens", color: "#FB015B" },
      { nombre: "RBAC", customSvg: "rbac", color: "#38BDF8" },
      { nombre: "Zod", icono: "zod", color: "#3E67B1" },
      { nombre: "AWS IAM", customSvg: "aws-iam", color: "#FF9900" },
    ],
  },
  {
    numero: "06",
    titulo: "APIs y tiempo real",
    descripcion: "Comunicación REST, WebSockets y documentación OpenAPI",
    tecnologias: [
      { nombre: "Axios", icono: "axios", color: "#854CDB" },
      { nombre: "Socket.IO", icono: "socketdotio/FFFFFF", color: "#FFFFFF" },
      { nombre: "Stripe", icono: "stripe", color: "#635BFF" },
      { nombre: "Swagger / OpenAPI", icono: "swagger", color: "#85EA2D" },
    ],
  },
  {
    numero: "07",
    titulo: "Cloud, DevOps y testing",
    descripcion: "Infraestructura Cloud, contenedores, despliegue y pruebas",
    tecnologias: [
      { nombre: "AWS", icono: "amazonwebservices", color: "#FF9900" },
      { nombre: "Docker", icono: "docker", color: "#2496ED" },
      { nombre: "Git", icono: "git", color: "#F05032" },
      { nombre: "GitHub", icono: "github", color: "#FFFFFF" },
      { nombre: "GitHub Actions", icono: "githubactions", color: "#2088FF" },
      { nombre: "npm", icono: "npm", color: "#CB3837" },
      { nombre: "Vercel", icono: "vercel", color: "#FFFFFF" },
      { nombre: "Render", icono: "render", color: "#46E3B7" },
      { nombre: "Vitest", icono: "vitest", color: "#6E9F18" },
    ],
  },
  {
    numero: "08",
    titulo: "IA y automatización",
    descripcion: "OCR inteligente, flujos de trabajo y agentes",
    tecnologias: [
      { nombre: "Gemini API", icono: "googlegemini", color: "#4285F4" },
      { nombre: "Tesseract.js", customSvg: "tesseract", color: "#38BDF8" },
      { nombre: "AWS Textract", customSvg: "aws-textract", color: "#38BDF8" },
      { nombre: "n8n", icono: "n8n", color: "#FF6D5A" },
    ],
  },
];

const customSvgs = {
  "aws-textract": (
    <>
      <path d="M4 7V4h3" />
      <path d="M20 7V4h-3" />
      <path d="M4 17v3h3" />
      <path d="M20 17v3h-3" />
      <rect x="7" y="7" width="10" height="10" rx="1.5" />
      <path d="M9 10h6" />
      <path d="M9 12h4" />
      <path d="M9 14h5" />
    </>
  ),
  "aws-iam": (
    <>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <circle cx="12" cy="10.5" r="2.2" />
      <path d="M12 12.7v3.3" />
      <path d="M10.5 15h3" />
    </>
  ),
  firestore: (
    <>
      <ellipse cx="12" cy="6" rx="7" ry="2.8" />
      <path d="M5 6v6c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8V6" />
      <path d="M5 12v6c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8v-6" />
    </>
  ),
  rbac: (
    <>
      <rect x="4" y="11" width="16" height="9" rx="2" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
      <circle cx="12" cy="15.5" r="1.2" />
    </>
  ),
  tesseract: (
    <>
      <path d="M4 7V4h3M20 7V4h-3M4 17v3h3M20 17v3h-3" />
      <path d="M8 9h8M12 9v7" />
    </>
  ),
  csharp: (
    <>
      <path d="M10.5 7.5a5 5 0 1 0 0 9" />
      <path d="M14.5 9.5v5M17.5 9.5v5M13 11h6M13 13.5h6" />
    </>
  ),
  sqlserver: (
    <>
      <ellipse cx="12" cy="6" rx="7" ry="2.8" />
      <path d="M5 6v6c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8V6" />
      <path d="M5 12v6c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8v-6" />
      <path d="M9 11.2h6" />
    </>
  ),
  pwa: (
    <>
      <rect x="6" y="2" width="12" height="20" rx="2.5" />
      <path d="M10 18h4" />
      <path d="M9.5 9.5 12 7l2.5 2.5M12 7v6" />
    </>
  ),
};

function IconoTecnologia({ tecnologia }) {
  const [error, setError] = useState(false);
  const { nombre, icono, color, customSvg } = tecnologia;

  if (customSvg && customSvgs[customSvg]) {
    return (
      <div className="devstack-icon">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke={color}
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ width: "28px", height: "28px" }}
          aria-hidden="true"
        >
          {customSvgs[customSvg]}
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
