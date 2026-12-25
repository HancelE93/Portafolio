
import { Link } from "react-router-dom";
import "../App.css";
import fotoPerfil from "../assets/perfil.jpg";
import cobranzasImg from "../assets/cobranzas-preview.jpg";
import sporthubImg from "../assets/sporthub-preview.jpg";
import expenseflowImg from "../assets/expenseflow-preview.jpg";
import documindImg from "../assets/documind-preview.jpg";

const destacados = [
  {
    numero: "01",
    tag: "PASANTÍA · NESTJS & OCR",
    titulo: "CMC Cobranzas — ClearMinds",
    descripcion:
      "Plataforma financiera de cartera, conciliación multibanco, facturación SRI y motor OCR local con Tesseract.js.",
    imagen: cobranzasImg,
    demo: "https://cmc-cobranzas.vercel.app/",
    techs: ["React", "NestJS", "Prisma", "PostgreSQL"],
  },
  {
    numero: "02",
    tag: "WEB & MÓVIL · STRIPE",
    titulo: "SportHub — Reservas & Pagos",
    descripcion:
      "Monorepo Web + Expo con Stripe Checkout, Webhooks firmados, reembolsos automáticos y PostgreSQL en Supabase.",
    imagen: sporthubImg,
    demo: "https://sporthub-web-drab.vercel.app/",
    techs: ["React", "React Native", "Stripe", "Supabase"],
  },
  {
    numero: "03",
    tag: "ERP CORPORATIVO · .NET 8",
    titulo: "ExpenseFlow ERP — Gastos y Presupuestos",
    descripcion:
      "Sistema empresarial de control de gastos corporativos, viáticos, presupuestos por área, aprobaciones RBAC y reportes Excel/PDF.",
    imagen: expenseflowImg,
    demo: "https://expenseflow-erp.vercel.app/login",
    techs: ["Angular 19", "C# / .NET 8", "EF Core 8", "SQL Server"],
  },
  {
    numero: "04",
    tag: "IA GENERATIVA · RAG & NPM",
    titulo: "DocuMind AI — Chat RAG Seguro",
    descripcion:
      "Chat RAG con PDFs (Next.js 15 + pgvector + Gemini) protegido por mi librería npm openloops-secret-guards.",
    imagen: documindImg,
    demo: "https://documind-rag-three.vercel.app/",
    techs: ["Next.js 15", "pgvector", "Gemini API", "npm"],
  },
];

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

      <section className="featured-home section-container">
        <div className="featured-home-header">
          <div>
            <span className="section-kicker">DESTACADOS EN PRODUCCIÓN</span>
            <h2 className="featured-home-title">
              Proyectos <span>estrella.</span>
            </h2>
          </div>

          <Link className="button button-secondary" to="/proyectos">
            Ver los 12 proyectos <span>→</span>
          </Link>
        </div>

        <div className="featured-home-grid">
          {destacados.map((item) => (
            <article className="featured-card" key={item.numero}>
              <div className="featured-card-media">
                <img
                  src={item.imagen}
                  alt={`Vista previa de ${item.titulo}`}
                  loading="lazy"
                />
                <span className="featured-card-badge">{item.tag}</span>
              </div>

              <div className="featured-card-body">
                <h3>{item.titulo}</h3>
                <p>{item.descripcion}</p>

                <div className="featured-card-tags">
                  {item.techs.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>

                <div className="featured-card-actions">
                  <a
                    href={item.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="project-btn project-btn-demo"
                  >
                    Demo en vivo <span>🚀</span>
                  </a>
                  <Link
                    to="/proyectos"
                    className="project-btn project-btn-repo"
                  >
                    Detalles <span>↗</span>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

export default Inicio;
