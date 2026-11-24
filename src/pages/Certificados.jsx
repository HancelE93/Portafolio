
import "../styles/Certificados.css";

const certificaciones = [
  {
    id: "01",
    titulo: "Módulo 1: Programando con JavaScript",
    institucion: "KRAKEDEV & Clear Minds",
    horas: "125 Horas",
    periodo: "12 Sep 2025 – 25 Oct 2025",
    descripcion:
      "Fundamentos esenciales de programación, estructuras de control, algoritmos, manipulación del DOM y desarrollo web moderno con JavaScript.",
    tags: ["JavaScript", "ES6+", "Lógica de Programación", "Frontend"],
    archivo: "/certificados/cert-01-javascript.pdf",
  },
  {
    id: "02",
    titulo: "Módulo 2: Bases de Datos y POO",
    institucion: "KRAKEDEV & Clear Minds",
    horas: "105 Horas",
    periodo: "28 Oct 2025 – 20 Dic 2025",
    descripcion:
      "Modelado relacional, consultas SQL, diseño y gestión de bases de datos, y principios de Programación Orientada a Objetos para desarrollo web.",
    tags: ["Bases de Datos", "SQL", "POO", "Modelado ER"],
    archivo: "/certificados/cert-02-bases-de-datos-poo.pdf",
  },
  {
    id: "03",
    titulo: "Módulo 3: REST Web Services y Móviles",
    institucion: "KRAKEDEV & Clear Minds",
    horas: "125 Horas",
    periodo: "05 Ene 2026 – 07 Mar 2026",
    descripcion:
      "Diseño y consumo de servicios web RESTful, integración de APIs y desarrollo de aplicaciones para dispositivos móviles.",
    tags: ["REST Web Services", "APIs", "Mobile", "React Native"],
    archivo: "/certificados/cert-03-rest-movil.pdf",
  },
  {
    id: "04",
    titulo: "Módulo 4: Análisis de Datos con Python",
    institucion: "KRAKEDEV & Clear Minds",
    horas: "55 Horas",
    periodo: "16 Mar 2026 – 17 Abr 2026",
    descripcion:
      "Tratamiento, análisis y automatización de datos estructurados utilizando el lenguaje Python para soluciones digitales.",
    tags: ["Python", "Análisis de Datos", "Automatización", "Scripts"],
    archivo: "/certificados/cert-04-python-datos.pdf",
  },
  {
    id: "05",
    titulo: "Módulo 5: Backend con Node.js",
    institucion: "KRAKEDEV & Clear Minds",
    horas: "125 Horas",
    periodo: "29 Abr 2026 – 23 May 2026",
    descripcion:
      "Desarrollo de servicios backend, arquitectura de servidores, gestión de APIs y conexión con persistencia de datos.",
    tags: ["Node.js", "Express", "Backend", "APIs REST"],
    archivo: "/certificados/cert-05-backend-nodejs.pdf",
  },
  {
    id: "06",
    titulo: "Inmersión Agentes de IA en la Práctica",
    institucion: "Daxus LATAM",
    horas: "8 Horas",
    periodo: "27 de Agosto de 2026",
    descripcion:
      "Formación especializada e inmersión práctica en el diseño, orquestación y despliegue de agentes inteligentes de Inteligencia Artificial.",
    tags: ["Agentes de IA", "Inteligencia Artificial", "Workflows", "LLMs"],
    archivo: "/certificados/cert-06-agentes-ia.pdf",
  },
];

function Certificados() {
  return (
    <main className="certificates-page section-container" id="certificados">
      <header className="certificates-header">
        <span className="section-kicker">05 / CERTIFICACIONES</span>

        <h1 className="section-title">
          Formación técnica y <span>respaldo académico.</span>
        </h1>

        <p className="section-description">
          Certificaciones avaladas por <strong>KrakeDev</strong>,{" "}
          <strong>Clear Minds</strong> y <strong>Daxus LATAM</strong> que
          acreditan más de 540 horas de estudio riguroso en programación,
          arquitectura backend, bases de datos y agentes de IA.
        </p>

        <div className="certificates-stats">
          <div className="cert-stat-badge">
            <strong>+540</strong>
            <span>Horas de Formación Académica</span>
          </div>

          <div className="cert-stat-badge">
            <strong>6</strong>
            <span>Certificaciones Oficiales</span>
          </div>

          <div className="cert-stat-badge">
            <strong>Clear Minds & KrakeDev</strong>
            <span>Aval Empresarial</span>
          </div>
        </div>
      </header>

      <div className="certificates-grid">
        {certificaciones.map((cert) => (
          <article className="cert-card" key={cert.id}>
            <div>
              <div className="cert-card-top">
                <span className="cert-org-badge">
                  🏢 {cert.institucion}
                </span>

                <span className="cert-hours-pill">
                  ⏱ {cert.horas}
                </span>
              </div>

              <h2>{cert.titulo}</h2>
              <p className="cert-period">📅 {cert.periodo}</p>
              <p className="cert-description">{cert.descripcion}</p>

              <div className="cert-tags">
                {cert.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </div>

            <a
              className="cert-action-btn"
              href={cert.archivo}
              target="_blank"
              rel="noreferrer"
            >
              Ver certificado original <span>↗</span>
            </a>
          </article>
        ))}
      </div>
    </main>
  );
}

export default Certificados;

