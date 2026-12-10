<div align="center">

# `HANCEL.DEV` — Portafolio Profesional

**Desarrollador Full Stack Jr. | Cloud, Tiempo Real & Automatización OCR**

[![Demo en Vivo](https://img.shields.io/badge/Vercel-Demo%20en%20Vivo-0284c7?style=for-the-badge&logo=vercel&logoColor=white)](https://portafolio-alpha-eight-48.vercel.app/)
[![React](https://img.shields.io/badge/React-19-38bdf8?style=for-the-badge&logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![React Router](https://img.shields.io/badge/React%20Router-7-CA4245?style=for-the-badge&logo=reactrouter&logoColor=white)](https://reactrouter.com/)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Hancel%20Espin-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/hancel-espin-1b708a388/)

🌐 **[Explorar Portafolio en Vivo → portafolio-alpha-eight-48.vercel.app](https://portafolio-alpha-eight-48.vercel.app/)**

</div>

---

## 01. Resumen Ejecutivo

Aplicación web SPA diseñada y desarrollada como vitrina técnica profesional para presentar experiencia laboral, arquitectura de proyectos, stack tecnológico, certificaciones y canales de contacto directo.

El proyecto está construido con **React 19**, **React Router 7** y **Vite 8**, optimizado para despliegue continuo en **Vercel** con soporte de enrutamiento SPA (`vercel.json`) y experiencia completamente responsiva en escritorio y dispositivos móviles.

---

## 02. Características Principales

- **Sistema de Diseño "Azul Noche & Cian Eléctrico":** Paleta sobria de alto contraste (`#070f1e`, `#0284c7`, `#38bdf8`) con tipografía moderna (*Space Grotesk* + *Inter*), tarjetas con bordes reactivos y microinteracciones sutiles.
- **Vitrina de Demos en Vivo:** 5 aplicaciones web desplegadas en Vercel con capturas reales, enlaces directos y credenciales de prueba visibles para evaluación inmediata sin fricción.
- **Navegación SPA Optimizada:** Enrutamiento multi-vista (`/`, `/sobre-mi`, `/tecnologias`, `/proyectos`, `/servicios`, `/certificados`, `/contacto`) con restauración automática de scroll (`ScrollToTop`) y menú hamburguesa adaptable para móviles (`<= 720px`).
- **Documentación Descargable:** Descarga directa de CV actualizado en PDF y acceso a certificados verificables.
- **Contacto Directo:** Integración inmediata con WhatsApp, Correo Electrónico, GitHub y LinkedIn.

---

## 03. Proyectos Destacados en el Portafolio

| # | Proyecto | Stack Principal | Demo en Vivo | Repositorio |
| :-: | :--- | :--- | :---: | :---: |
| **01** | **CMC Cobranzas — ClearMinds** *(Pasantía)* | React · NestJS · TypeScript · Prisma · PostgreSQL · Tesseract.js · RBAC | [Vercel](https://cmc-cobranzas.vercel.app/) | [GitHub](https://github.com/HancelE93/CMC-Cobranzas) |
| **02** | **SportHub — Reservas & Pagos Stripe** *(Web + Móvil)* | React · React Native · TypeScript · Express · Prisma · Supabase · Stripe | [Vercel](https://sporthub-web-drab.vercel.app/) | [GitHub](https://github.com/HancelE93/reservas-stripe) |
| **03** | **ExpenseFlow ERP — Gastos Corporativos** | Angular 19 · C# / .NET 8 · EF Core 8 · SQL Server · ExcelJS · jsPDF | [Vercel](https://expenseflow-erp.vercel.app/login) | [GitHub](https://github.com/HancelE93/Control_Inteligente_De_Gastos) |
| **04** | **DocuMind AI — Chat RAG con PDFs** | Next.js 15 · React 19 · Supabase pgvector · Gemini API · `openloops-secret-guards` | [Vercel](https://documind-rag-three.vercel.app/) | [GitHub](https://github.com/HancelE93/documind-rag) |
| **05** | **openloops-secret-guards** *(Paquete npm)* | TypeScript · AI Agents · Vitest · tsup · GitHub Actions · npm Provenance | [npm](https://www.npmjs.com/package/openloops-secret-guards) | [GitHub](https://github.com/HancelE93/openloops-secret-guards) |
| **06** | **MekaTurn — Turnos en Tiempo Real** | React · TypeScript · Node.js · Express · Prisma · PostgreSQL · Socket.IO | [Vercel](https://merca-turn.vercel.app/) | [GitHub](https://github.com/HancelE93/MercaTurn) |
| **07** | **Sistema Integral de Matrículas** | React · Java · Spring Boot · Tailwind CSS · API REST | [Vercel](https://sistema-matriculas-pgek-woad.vercel.app/) | [GitHub](https://github.com/HancelE93/sistema-matriculas) |
| **08** | **MiniStock — Inventario en Tiempo Real** | React · TypeScript · Vite · Firebase · Cloud Firestore | [Vercel](https://ministock-silk.vercel.app/) | [GitHub](https://github.com/HancelE93/ministock) |
| **09** | **CineVault — Gestor de Películas** | React · Java · Spring Boot · PostgreSQL · Axios | [Vercel](https://cinevault-peliculas.vercel.app/login) | [GitHub](https://github.com/HancelE93/TallerJWTPeliculas) |
| **10** | **GymPro** *(App Móvil)* | React Native · Expo · TypeScript · SQLite | — | [GitHub](https://github.com/HancelE93/GymPro) |
| **11** | **Cazador de Sabores** *(App Móvil)* | React Native · Expo · TypeScript · SQLite | — | [GitHub](https://github.com/HancelE93/Cazador-de-SaboresApp) |

---

## 04. Estructura del Proyecto

```text
mi-portafolio/
├── public/
│   ├── certificados/             # Certificados en formato PDF
│   ├── cv-hancel-espin.pdf       # Currículum Vitae descargable
│   └── favicon.svg
├── src/
│   ├── assets/                   # Capturas de demos y foto de perfil
│   ├── components/
│   │   └── Navbar.jsx            # Barra de navegación con menú móvil
│   ├── pages/
│   │   ├── Inicio.jsx            # Hero principal y accesos directos
│   │   ├── SobreMi.jsx           # Perfil, experiencia ClearMinds, educación e idiomas
│   │   ├── Tecnologias.jsx       # Stack agrupado por categorías con SVG/SimpleIcons
│   │   ├── Proyectos.jsx         # Tarjetas de proyectos, demos y credenciales
│   │   ├── Servicios.jsx         # Servicios de desarrollo y automatización
│   │   ├── Certificados.jsx      # Formación complementaria y certificaciones
│   │   └── Contacto.jsx          # Canales directos (WhatsApp, Email, GitHub, LinkedIn)
│   ├── styles/                   # Hojas de estilo modulares por vista
│   ├── App.jsx                   # Enrutador SPA y ScrollToTop
│   ├── App.css                   # Sistema de diseño global y responsive
│   ├── index.css                 # Variables CSS (:root) y paleta de colores
│   └── main.jsx                  # Punto de entrada React
├── vercel.json                   # Reglas de reescritura para rutas SPA en Vercel
├── package.json
└── vite.config.js
```

---

## 05. Ejecución Local

### Requisitos previos
- **Node.js** `>= 18`
- **npm**

### Instalación y desarrollo
```bash
# 1. Clonar el repositorio
git clone https://github.com/HancelE93/Portafolio.git
cd Portafolio

# 2. Instalar dependencias
npm install

# 3. Iniciar servidor de desarrollo
npm run dev
```

### Scripts disponibles

| Comando | Descripción |
| :--- | :--- |
| `npm run dev` | Inicia el servidor local con Vite (HMR) en `http://localhost:5173`. |
| `npm run build` | Genera el bundle de producción optimizado en `dist/`. |
| `npm run preview` | Previsualiza localmente el build de producción. |
| `npm run lint` | Ejecuta ESLint sobre el código fuente. |

---

## 06. Contacto

- **Portafolio:** [https://portafolio-alpha-eight-48.vercel.app/](https://portafolio-alpha-eight-48.vercel.app/)
- **LinkedIn:** [linkedin.com/in/hancel-espin-1b708a388](https://www.linkedin.com/in/hancel-espin-1b708a388/)
- **GitHub:** [github.com/HancelE93](https://github.com/HancelE93)
- **Correo:** `hancelxyz@gmail.com`

---

<div align="center">
Desarrollado por <strong>Hancel Espin</strong> · Quito, Ecuador
</div>
