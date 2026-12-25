import { useState } from "react";
import cobranzasImg from "../assets/cobranzas-preview.jpg";
import matriculasImg from "../assets/matriculas-preview.jpg";
import cinevaultImg from "../assets/cinevault-preview.jpg";
import ministockImg from "../assets/ministock-preview.png";
import mekaturnImg from "../assets/mekaturn-preview.jpg";
import sporthubImg from "../assets/sporthub-preview.jpg";
import expenseflowImg from "../assets/expenseflow-preview.jpg";
import documindImg from "../assets/documind-preview.jpg";
import nutrilensImg from "../assets/nutrilens-preview.jpg";

function Proyectos() {
  const [activeVideo, setActiveVideo] = useState(null);
  const [activeFilter, setActiveFilter] = useState("todos");

  const proyectos = [
    {
      numero: "01",
      tipo: "PASANTÍA · FULL STACK & OCR",
      categorias: ["fullstack", "ia"],
      titulo: "CMC Cobranzas — Plataforma Financiera (ClearMinds)",
      descripcion:
        "Plataforma empresarial de cartera, conciliación multibanco (Ecuador), facturación documental SRI y bitácora de auditoría. Implementa arquitectura hexagonal, control RBAC con JWT/cookies httpOnly y motor OCR propio con Tesseract.js + analizador heurístico en TypeScript para privacidad bancaria.",
      tecnologias: [
        "React",
        "NestJS",
        "TypeScript",
        "Prisma",
        "PostgreSQL",
        "Tesseract.js",
        "JWT · RBAC",
        "Docker",
      ],
      repositorio: "https://github.com/HancelE93/CMC-Cobranzas",
      demo: "https://cmc-cobranzas.vercel.app/",
      imagen: cobranzasImg,
      credencialesDemo: [
        { rol: "Admin", usuario: "admin", clave: "Admin123*" },
        { rol: "Cobranzas", usuario: "espin", clave: "Admin123*" },
      ],
      arte: "cobranzas-ocr",
    },
    {
      numero: "02",
      tipo: "WEB & MÓVIL · PAGOS STRIPE",
      categorias: ["fullstack", "movil"],
      titulo: "SportHub — Reservas & Pagos con Stripe",
      descripcion:
        "Monorepo Full-Stack (Web + App Móvil Expo con Deep Linking) conectado a PostgreSQL en Supabase. Incluye cálculo de precios en servidor, transacciones atómicas anti-doble reserva, Stripe Checkout, Webhooks firmados e idempotentes y reembolsos automáticos.",
      tecnologias: [
        "React",
        "React Native",
        "TypeScript",
        "Node.js",
        "Express",
        "Prisma",
        "PostgreSQL",
        "Supabase",
        "Stripe",
      ],
      repositorio: "https://github.com/HancelE93/reservas-stripe",
      demo: "https://sporthub-web-drab.vercel.app/",
      videoDemo: "/videos/sporthub-mobile.mp4",
      imagen: sporthubImg,
      credencialesDemo: [
        { rol: "Demo 1-Clic", usuario: "demo@sporthub.dev", clave: "Demo1234!" },
      ],
      arte: "enrollment",
    },
    {
      numero: "03",
      tipo: "FULL STACK · ERP EMPRESARIAL",
      categorias: ["fullstack"],
      titulo: "ExpenseFlow ERP — Gastos y Presupuestos",
      descripcion:
        "Sistema empresarial de control de gastos corporativos, viáticos, comprobantes digitales (imagen/PDF), presupuestos por departamento en tiempo real, flujo de aprobaciones RBAC (Empleado, Gerente, Admin), auditoría y exportación corporativa en Excel (.xlsx) y PDF.",
      tecnologias: [
        "Angular 19",
        "C# / .NET 8",
        "TypeScript",
        "EF Core 8",
        "SQL Server",
        "JWT · RBAC",
        "ExcelJS",
        "jsPDF",
      ],
      repositorio: "https://github.com/HancelE93/Control_Inteligente_De_Gastos",
      demo: "https://expenseflow-erp.vercel.app/login",
      imagen: expenseflowImg,
      credencialesDemo: [
        { rol: "Empleado", usuario: "employee@expenseflow.dev", clave: "Demo1234!" },
        { rol: "Gerente", usuario: "manager@expenseflow.dev", clave: "Demo1234!" },
        { rol: "Admin", usuario: "admin@expenseflow.dev", clave: "Admin1234!" },
      ],
      arte: "enrollment",
    },
    {
      numero: "04",
      tipo: "IA GENERATIVA · RAG & GUARDRAILS",
      categorias: ["fullstack", "ia"],
      titulo: "DocuMind AI — Chat RAG con PDFs & Seguridad",
      descripcion:
        "Aplicación Full-Stack de IA Generativa con Next.js 15, Supabase (pgvector) y Gemini API. Integra openloops-secret-guards en el servidor para bloquear API keys, llaves PEM, IBANs e intentos de Prompt Injection con 0 tokens consumidos antes de llamar al LLM, más modo dual Demo/Live y simulador de ataques.",
      tecnologias: [
        "Next.js 15",
        "React 19",
        "TypeScript",
        "Supabase pgvector",
        "Gemini API",
        "openloops-secret-guards",
        "Tailwind CSS",
      ],
      repositorio: "https://github.com/HancelE93/documind-rag",
      demo: "https://documind-rag-three.vercel.app/",
      imagen: documindImg,
      arte: "documind-rag",
    },
    {
      numero: "05",
      tipo: "IA MULTIMODAL · PWA",
      categorias: ["fullstack", "ia", "movil"],
      titulo: "NutriLens-AI — Escáner Fit & SmartPantry",
      descripcion:
        "Aplicación Web y PWA instalable con Service Worker y Gemini Vision para escanear etiquetas nutricionales (Fit Score 0–100, semáforo y alertas de ingredientes ocultos) o fotos de la nevera para generar recetas Fit con macros exactos. Incluye calculadora Mifflin-St Jeor, comparador lado a lado, seguimiento de agua/proteína y pruebas con node:test.",
      tecnologias: [
        "Next.js",
        "React",
        "TypeScript",
        "Gemini Vision",
        "PWA · Service Worker",
        "node:test",
      ],
      repositorio: "https://github.com/HancelE93/nutrilens-ai",
      demo: "https://nutrilens-ai-jade.vercel.app/",
      videoDemo: "/videos/nutrilens-mobile.mp4",
      imagen: nutrilensImg,
      arte: "nutrilens-ai",
    },
    {
      numero: "06",
      tipo: "OPEN SOURCE · PAQUETE NPM & IA",
      categorias: ["ia"],
      titulo: "openloops-secret-guards — Seguridad para Agentes IA",
      descripcion:
        "Librería open source en TypeScript publicada en npm para proteger agentes de IA (openloops) bloqueando API keys filtradas, claves privadas PEM, IBANs (validados con ISO 13616 mod-97) y prompt injection antes del LLM. Incluye createPatternGuard con allowlist, empaquetado dual CJS/ESM, tests con Vitest y CI/CD con npm Provenance.",
      tecnologias: [
        "TypeScript",
        "AI Agents",
        "Openloops",
        "Vitest",
        "tsup",
        "GitHub Actions",
        "npm Provenance",
      ],
      repositorio: "https://github.com/HancelE93/openloops-secret-guards",
      npm: "https://www.npmjs.com/package/openloops-secret-guards",
      arte: "npm-guard",
    },
    {
      numero: "07",
      tipo: "FULL STACK · TIEMPO REAL",
      categorias: ["fullstack"],
      titulo: "MekaTurn — Gestión de Turnos Automotriz",
      descripcion:
        "Plataforma full-stack en tiempo real para taller mecánico con portal público mobile-first, seguimiento de turnos vía WebSockets (Socket.IO), toma atómica anti-concurrencia con transacciones Prisma, diagnósticos múltiples, seguridad JWT/RBAC + Zod y panel de auditoría.",
      tecnologias: [
        "React",
        "TypeScript",
        "Node.js",
        "Express",
        "Prisma",
        "PostgreSQL",
        "Socket.IO",
        "Tailwind CSS",
      ],
      repositorio: "https://github.com/HancelE93/MercaTurn",
      demo: "https://merca-turn.vercel.app/",
      imagen: mekaturnImg,
      credencialesDemo: [
        { rol: "Superadmin", usuario: "1100000000", clave: "admin123" },
        { rol: "Mecánico", usuario: "1100000001", clave: "123456" },
      ],
      arte: "enrollment",
    },
    {
      numero: "08",
      tipo: "WEB FULL STACK",
      categorias: ["fullstack"],
      titulo: "Sistema Integral de Matrículas y Colecturía",
      descripcion:
        "Plataforma SaaS de gestión académica con validación de cédula ecuatoriana (10 dígitos), colecturía con recibos secuenciales, carnet estudiantil PVC con QR en tiempo real, dashboard ejecutivo, paleta de comandos (Ctrl+K) y arquitectura híbrida resiliente para demo en Vercel.",
      tecnologias: ["React", "Java", "Spring Boot", "Tailwind CSS", "API REST"],
      repositorio: "https://github.com/HancelE93/sistema-matriculas",
      demo: "https://sistema-matriculas-pgek-woad.vercel.app/",
      imagen: matriculasImg,
      credencialesDemo: [
        { rol: "Administrador", usuario: "admin", clave: "1234" },
      ],
      arte: "enrollment",
    },
    {
      numero: "09",
      tipo: "WEB EN TIEMPO REAL",
      categorias: ["fullstack"],
      titulo: "MiniStock — Inventario en Tiempo Real",
      descripcion:
        "Aplicación web para gestión de inventario con operaciones CRUD completas, consultas compuestas con índices en Cloud Firestore, alertas de stock bajo y sincronización automática en tiempo real mediante onSnapshot().",
      tecnologias: ["React", "TypeScript", "Vite", "Firebase", "Cloud Firestore"],
      repositorio: "https://github.com/HancelE93/ministock",
      demo: "https://ministock-silk.vercel.app/",
      imagen: ministockImg,
      arte: "enrollment",
    },
    {
      numero: "10",
      tipo: "WEB FULL STACK",
      categorias: ["fullstack"],
      titulo: "Gestor de Películas — Spring Boot",
      descripcion:
        "Aplicación web para administrar películas con operaciones CRUD, autenticación JWT e imágenes almacenadas en la base de datos.",
      tecnologias: ["React", "Java", "Spring Boot", "PostgreSQL", "Axios"],
      repositorio: "https://github.com/HancelE93/TallerJWTPeliculas",
      demo: "https://cinevault-peliculas.vercel.app/login",
      imagen: cinevaultImg,
      arte: "spring",
    },
    {
      numero: "11",
      tipo: "APLICACIÓN MÓVIL",
      categorias: ["movil"],
      titulo: "GymPro",
      descripcion:
        "Aplicación móvil para gestionar rutinas de ejercicio y guardar datos localmente mediante SQLite.",
      tecnologias: ["React Native", "Expo", "TypeScript", "SQLite"],
      repositorio: "https://github.com/HancelE93/GymPro",
      arte: "mobile",
    },
    {
      numero: "12",
      tipo: "APLICACIÓN MÓVIL",
      categorias: ["movil"],
      titulo: "Cazador de Sabores",
      descripcion:
        "Aplicación móvil para registrar experiencias gastronómicas, añadir calificaciones, comentarios y fotografías.",
      tecnologias: ["React Native", "Expo", "TypeScript", "SQLite"],
      repositorio: "https://github.com/HancelE93/Cazador-de-SaboresApp",
      arte: "food",
    },
  ];

  function IlustracionProyecto({ arte }) {
    if (arte === "nutrilens-ai") {
      return (
        <div className="project-art ocr-art">
          <div className="ocr-scanner-beam" />
          <div className="ocr-document">
            <div className="ocr-doc-header">
              <span className="ocr-tag">GEMINI VISION · PWA</span>
              <span className="ocr-badge-status">FIT SCORE 92/100</span>
            </div>
            <div className="ocr-data-rows">
              <div className="ocr-row">
                <span className="ocr-label">ESCÁNER:</span>
                <span className="ocr-value">Etiquetas & SmartPantry</span>
              </div>
              <div className="ocr-row">
                <span className="ocr-label">MACROS:</span>
                <span className="ocr-value highlight">Mifflin-St Jeor · 0.5×–2×</span>
              </div>
              <div className="ocr-row">
                <span className="ocr-label">ALERTAS:</span>
                <span className="ocr-value verified">AZÚCARES OCULTOS ✓</span>
              </div>
            </div>
            <div className="ocr-doc-footer">
              <span className="ocr-confidence">Next.js · Service Worker · PWA</span>
            </div>
          </div>
        </div>
      );
    }

    if (arte === "documind-rag") {
      return (
        <div className="project-art ocr-art">
          <div className="ocr-scanner-beam" />
          <div className="ocr-document">
            <div className="ocr-doc-header">
              <span className="ocr-tag">RAG · PGVECTOR · GEMINI</span>
              <span className="ocr-badge-status">GUARDRAILS ON</span>
            </div>
            <div className="ocr-data-rows">
              <div className="ocr-row">
                <span className="ocr-label">PDF CHUNKS:</span>
                <span className="ocr-value">768d · Cosine Similarity</span>
              </div>
              <div className="ocr-row">
                <span className="ocr-label">SEGURIDAD:</span>
                <span className="ocr-value highlight">openloops-secret-guards</span>
              </div>
              <div className="ocr-row">
                <span className="ocr-label">ESTADO:</span>
                <span className="ocr-value verified">DEMO & LIVE RAG ✓</span>
              </div>
            </div>
            <div className="ocr-doc-footer">
              <span className="ocr-confidence">Next.js 15 · 0 Tokens on Block</span>
            </div>
          </div>
        </div>
      );
    }

    if (arte === "npm-guard") {
      return (
        <div className="project-art ocr-art">
          <div className="ocr-scanner-beam" />
          <div className="ocr-document">
            <div className="ocr-doc-header">
              <span className="ocr-tag">NPM · AI GUARDRAILS</span>
              <span className="ocr-badge-status">MOD-97 · ZERO LLM</span>
            </div>
            <div className="ocr-data-rows">
              <div className="ocr-row">
                <span className="ocr-label">PAQUETE:</span>
                <span className="ocr-value">openloops-secret-guards</span>
              </div>
              <div className="ocr-row">
                <span className="ocr-label">FILTRO:</span>
                <span className="ocr-value highlight">API Keys · PEM · IBAN</span>
              </div>
              <div className="ocr-row">
                <span className="ocr-label">ACCIÓN:</span>
                <span className="ocr-value verified">BLOCKED BEFORE LLM ✓</span>
              </div>
            </div>
            <div className="ocr-doc-footer">
              <span className="ocr-confidence">CJS / ESM · npm Provenance</span>
            </div>
          </div>
        </div>
      );
    }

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

        <div className="project-filters" role="tablist" aria-label="Filtrar proyectos">
          {[
            { id: "todos", label: `Todos (${proyectos.length})` },
            { id: "fullstack", label: "Full Stack" },
            { id: "ia", label: "IA & Open Source" },
            { id: "movil", label: "Móvil" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeFilter === tab.id}
              className={`filter-pill ${activeFilter === tab.id ? "active" : ""}`}
              onClick={() => setActiveFilter(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {proyectos
            .filter(
              (p) =>
                activeFilter === "todos" ||
                p.categorias.includes(activeFilter),
            )
            .map((proyecto) => (
            <article className="project-card" key={proyecto.numero}>
              <div className="project-top">
                <span className="project-index">
                  {proyecto.numero} / {proyecto.tipo}
                </span>
                <span className="project-symbol">{"</>"}</span>
              </div>

              {proyecto.imagen ? (
                <div className="project-image-wrapper">
                  <img
                    src={proyecto.imagen}
                    alt={`Vista previa de ${proyecto.titulo}`}
                    className="project-image-preview"
                    loading="lazy"
                  />
                  <div className="project-image-badge">
                    <span>Vercel Demo</span>
                  </div>
                </div>
              ) : (
                <IlustracionProyecto arte={proyecto.arte} />
              )}

              <div className="project-body">
                <h2>{proyecto.titulo}</h2>

                <p>{proyecto.descripcion}</p>

                <div className="project-tags">
                  {proyecto.tecnologias.map((tecnologia) => (
                    <span key={tecnologia}>{tecnologia}</span>
                  ))}
                </div>

                <div className="project-actions">
                  {proyecto.demo && (
                    <a
                      className="project-btn project-btn-demo"
                      href={proyecto.demo}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Demo en vivo <span>🚀</span>
                    </a>
                  )}

                  {proyecto.npm && (
                    <a
                      className="project-btn project-btn-demo"
                      href={proyecto.npm}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Paquete npm <span>📦</span>
                    </a>
                  )}

                  {proyecto.videoDemo && (
                    <button
                      type="button"
                      className="project-btn project-btn-video"
                      onClick={() =>
                        setActiveVideo({
                          titulo: proyecto.titulo,
                          src: proyecto.videoDemo,
                        })
                      }
                    >
                      Demo Móvil <span>📱</span>
                    </button>
                  )}

                  <a
                    className="project-btn project-btn-repo"
                    href={proyecto.repositorio}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Repositorio <span>↗</span>
                  </a>
                </div>

                {proyecto.credencialesDemo && (
                  <div className="project-credentials">
                    <div className="credentials-header">
                      <span className="credentials-badge">🔑 ACCESO DEMO</span>
                      <small>Credenciales para probar el sistema:</small>
                    </div>
                    <div className="credentials-list">
                      {proyecto.credencialesDemo.map((cred) => (
                        <div className="credential-item" key={cred.rol}>
                          <span className="credential-role">{cred.rol}:</span>
                          <code>user: <strong>{cred.usuario}</strong></code>
                          <code>pass: <strong>{cred.clave}</strong></code>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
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

      {activeVideo && (
        <div
          className="video-modal-overlay"
          onClick={() => setActiveVideo(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`Video demo de ${activeVideo.titulo}`}
        >
          <div
            className="video-modal-card"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="video-modal-header">
              <div>
                <span className="video-modal-kicker">APP MÓVIL · EXPO</span>
                <h3>{activeVideo.titulo}</h3>
              </div>

              <button
                type="button"
                className="video-modal-close"
                onClick={() => setActiveVideo(null)}
                aria-label="Cerrar video"
              >
                ✕
              </button>
            </div>

            <video
              className="video-modal-player"
              src={activeVideo.src}
              controls
              autoPlay
              playsInline
            />
          </div>
        </div>
      )}
    </main>
  );
}

export default Proyectos;