import { useState } from "react";
import { FiLayers, FiLock } from "react-icons/fi";
import { useApp } from "../context/AppContext";
import { translations } from "../translations/translations";

const categories = {
  en: [
    { id: "all", label: "All Projects" },
    { id: "featured", label: "Featured" },
    { id: "simracing", label: "Simracing" },
    { id: "web", label: "Web & Apps" },
    { id: "systems", label: "Systems & NDA" },
  ],
  es: [
    { id: "all", label: "Todos los proyectos" },
    { id: "featured", label: "Destacados" },
    { id: "simracing", label: "Simracing" },
    { id: "web", label: "Web & Apps" },
    { id: "systems", label: "Sistemas & NDA" },
  ],
  ca: [
    { id: "all", label: "Tots els projectes" },
    { id: "featured", label: "Destacats" },
    { id: "simracing", label: "Simracing" },
    { id: "web", label: "Web & Apps" },
    { id: "systems", label: "Sistemes & NDA" },
  ],
};

const softwareProducts = [
  {
    id: "pitwindow",
    title: "PitWindow",
    category: "simracing",
    categories: ["simracing", "web"],
    isFlagship: true,
    isFeatured: true,
    accentColor: "#e10600",
    statusBadge: {
      en: "#1 FLAGSHIP",
      es: "#1 FLAGSHIP",
      ca: "#1 FLAGSHIP",
    },
    platformBadge: "Rust · Tauri · Cloudflare D1 · Paddle",
    description: {
      en: "Modern TV broadcast-style overlay suite (31+ widgets) for iRacing, Le Mans Ultimate, ACC, Assetto Corsa & RaceRoom — featuring VR, OBS stream overlays, fuel calculator, and race cards.",
      es: "Suite moderna de más de 31 overlays estilo TV broadcast para iRacing, Le Mans Ultimate, ACC, Assetto Corsa y RaceRoom — con VR, overlays para OBS, calculadora de combustible y race cards.",
      ca: "Suite moderna de més de 31 overlays estil retransmissió de TV per a iRacing, Le Mans Ultimate, ACC, Assetto Corsa i RaceRoom — amb VR, overlays per a OBS, calculadora de combustible i race cards.",
    },
    logo: "/pitwindow-logo.png",
    demoUrl: "https://pitwindow.app",
    demoText: {
      en: "Visit pitwindow.app",
      es: "Visitar pitwindow.app",
      ca: "Visitar pitwindow.app",
    },
    storeUrl: "https://apps.microsoft.com/detail/9p0k8w20658q",
    storeText: {
      en: "Microsoft Store",
      es: "Microsoft Store",
      ca: "Microsoft Store",
    },
  },
  {
    id: "speclabsetups",
    title: "SpecLab Setups",
    category: "simracing",
    categories: ["simracing", "web"],
    isFlagship: true,
    isFeatured: true,
    accentColor: "#00d9c8",
    statusBadge: {
      en: "#1 FLAGSHIP",
      es: "#1 FLAGSHIP",
      ca: "#1 FLAGSHIP",
    },
    platformBadge: "React · Vite · Cloudflare · Stripe",
    description: {
      en: "Weekly iRacing setup platform built in the lab — ready-to-race setups for GT Sprint, Production Car Challenge, Porsche Cup & IMSA GT3, released a full week before every race.",
      es: "Plataforma semanal de setups para iRacing creados en el laboratorio — setups listos para correr en GT Sprint, Production Car Challenge, Porsche Cup e IMSA GT3, publicados una semana antes de cada carrera.",
      ca: "Plataforma setmanal de setups per a iRacing creats al laboratori — setups llestos per córrer a GT Sprint, Production Car Challenge, Porsche Cup i IMSA GT3, publicats una setmana abans de cada cursa.",
    },
    logo: "/speclab-icon.png",
    demoUrl: "https://speclabsetups.com",
    demoText: {
      en: "Visit speclabsetups.com",
      es: "Visitar speclabsetups.com",
      ca: "Visitar speclabsetups.com",
    },
  },
  {
    id: "stradifans",
    title: "StradiFans",
    category: "simracing",
    categories: ["simracing", "web"],
    isFeatured: true,
    accentColor: "#ea6f18",
    statusBadge: {
      en: "COMMUNITY",
      es: "COMMUNITY",
      ca: "COMUNITAT",
    },
    platformBadge: "Web · Twitch API",
    description: {
      en: "Fan platform for the simracing community featuring real-time Twitch API data, interactive games, paddock utilities, and soundboard.",
      es: "Plataforma fan para la comunidad de simracing: datos en tiempo real con Twitch API, juegos interactivos, funciones del paddock y soundboard.",
      ca: "Plataforma fan per a la comunitat de simracing: dades en temps real amb Twitch API, jocs interactius, funcions del paddock i soundboard.",
    },
    logo: "/stradifans-favicon.png",
    demoUrl: "https://stradifans.vercel.app",
    demoText: {
      en: "Visit StradiFans",
      es: "Ver StradiFans",
      ca: "Veure StradiFans",
    },
  },
  {
    id: "dtmhud",
    title: "DTM HUD PRO & GT Challenge",
    category: "simracing",
    isFeatured: true,
    accentColor: "#facc15",
    statusBadge: {
      en: "FREEMIUM",
      es: "FREEMIUM",
      ca: "FREEMIUM",
    },
    platformBadge: "Lua · Assetto Corsa",
    description: {
      en: "Real-time telemetry HUDs: DTM HUD PRO and GT Challenge (minimalist HUD). Built in Lua for Assetto Corsa and monetized on Patreon.",
      es: "HUDs de telemetría en tiempo real: DTM HUD PRO y GT Challenge (HUD minimalista). Desarrollados en Lua para Assetto Corsa y monetizados en Patreon.",
      ca: "HUDs de telemetria en temps real: DTM HUD PRO i GT Challenge (HUD minimalista). Desenvolupats en Lua per a Assetto Corsa i monetitzats a Patreon.",
    },
    logo: "/dtm-logo-transparent.png",
    demoUrl: "https://www.patreon.com/Vznum/posts/minimalist-hud-3-173945006",
    demoText: {
      en: "View on Patreon",
      es: "Ver en Patreon",
      ca: "Veure a Patreon",
    },
  },
  {
    id: "kartingcalafat",
    title: "Karting Calafat",
    category: "simracing",
    isFeatured: true,
    accentColor: "#f97316",
    statusBadge: {
      en: "3D TRACK",
      es: "CIRCUITO 3D",
      ca: "CIRCUIT 3D",
    },
    platformBadge: "Blender · Assetto Corsa · Overtake",
    description: {
      en: "My first 3D racing circuit modeled in 3 weeks with Blender and custom Assetto Corsa physics. Published on Overtake.gg, the world's largest simracing community.",
      es: "Mi primer circuito de carreras modelado en 3D en 3 semanas con Blender y físicas en Assetto Corsa. Publicado en Overtake.gg, la mayor comunidad de simracing del mundo.",
      ca: "El meu primer circuit de carreres modelat en 3D en 3 setmanes amb Blender i físiques a Assetto Corsa. Publicat a Overtake.gg, la major comunitat de simracing del món.",
    },
    logo: "/karting-calafat-logo.png",
    demoUrl: "https://www.overtake.gg/downloads/karting-calafat.88434/",
    demoText: {
      en: "View on Overtake.gg",
      es: "Ver en Overtake.gg",
      ca: "Veure a Overtake.gg",
    },
  },
  {
    id: "pomodoro",
    title: "Pomodoro Timer",
    category: "web",
    isFeatured: true,
    accentColor: "#10b981",
    statusBadge: {
      en: "PRODUCTIVITY",
      es: "PRODUCTIVITY",
      ca: "PRODUCTIVITAT",
    },
    platformBadge: "Next.js · React 19",
    description: {
      en: "High-performance focus timer crafted with a minimalist Vercel aesthetic, localStorage persistence, and keyboard shortcuts.",
      es: "Temporizador de productividad de alto rendimiento con estética minimalista Vercel, persistencia en localStorage y atajos.",
      ca: "Temporitzador de productivitat d'alt rendiment amb estètica minimalista Vercel, persistència a localStorage i dreceres.",
    },
    logo: "/pomodoro-logo.svg",
    demoUrl: "https://pomodoro-timer-killiantr.vercel.app",
    demoText: {
      en: "Try Pomodoro",
      es: "Probar Pomodoro",
      ca: "Provar Pomodoro",
    },
    githubUrl: "https://github.com/KillianTR/Pomodoro-Timer",
  },
  {
    id: "taskbarwidget",
    title: "Taskbar Music Widget",
    category: "web",
    categories: ["web"],
    isFeatured: true,
    accentColor: "#0284c7",
    statusBadge: {
      en: "OPEN SOURCE",
      es: "OPEN SOURCE",
      ca: "OPEN SOURCE",
    },
    platformBadge: "Widget App · .NET 8 · Win32",
    description: {
      en: "Native Windows 10/11 taskbar widget displaying live media playback with a floating album-art flyout and scroll-wheel volume controls.",
      es: "Widget nativo para la barra de tareas de Windows 10/11 con flyout de música en reproducción y control con rueda del ratón.",
      ca: "Widget natiu per a la barra de tasques de Windows 10/11 amb flyout de música en reproducció i control amb roda del ratolí.",
    },
    logo: "/taskbar-widget-logo.svg",
    demoUrl: "https://github.com/KillianTR/TaskbarMusicWidget",
    demoText: {
      en: "View on GitHub",
      es: "Ver en GitHub",
      ca: "Veure a GitHub",
    },
    githubUrl: "https://github.com/KillianTR/TaskbarMusicWidget",
  },
  {
    id: "grandlinevault",
    title: "Grand Line Vault",
    category: "web",
    isFeatured: false,
    accentColor: "#f59e0b",
    statusBadge: {
      en: "FULL-STACK",
      es: "FULL-STACK",
      ca: "FULL-STACK",
    },
    platformBadge: "Supabase · PostgreSQL",
    description: {
      en: "Interactive Vault X-style digital binder for One Piece TCG with Drag & Drop and CardTrader pricing (Project paused / on standby).",
      es: "Archivador digital interactivo estilo Vault X para One Piece TCG con Drag & Drop y precios de CardTrader (Proyecto en pausa / standby).",
      ca: "Arxivador digital interactiu estil Vault X per a One Piece TCG amb Drag & Drop i preus de CardTrader (Projecte en pausa / standby).",
    },
    logo: "/grand-line-vault-logo.svg",
    demoUrl: "https://grand-line-vault-tcg.vercel.app",
    demoText: {
      en: "Explore Vault",
      es: "Explorar Vault",
      ca: "Explorar Vault",
    },
    githubUrl: "https://github.com/KillianTR/one-piece-tcg",
  },
];

const corporateSystems = [
  {
    title: {
      en: "AEQT XML Platform",
      es: "Plataforma XML AEQT",
      ca: "Plataforma XML AEQT",
    },
    category: "systems",
    badge: {
      en: "Chemical Industry",
      es: "Sector Químico",
      ca: "Sector Químic",
    },
    platformBadge: "PHP · XML · MySQL",
    description: {
      en: "Custom WordPress plugin for the Tarragona Chemical Business Association (AEQT) automating job listing sync and filtering via XML feeds.",
      es: "Plugin corporativo para la Asociación de Empresas Químicas de Tarragona (AEQT). Sincronización y filtrado de ofertas mediante XML.",
      ca: "Plugin corporatiu per a l'Associació d'Empreses Químiques de Tarragona (AEQT). Sincronització i filtratge d'ofertes mitjançant XML.",
    },
    image: "/aeqt-xml-preview.svg",
    isConfidential: true,
    confidentialNotice: {
      en: "Proprietary corporate codebase under NDA (AEQT property).",
      es: "Código corporativo protegido bajo confidencialidad (propiedad AEQT).",
      ca: "Codi corporatiu protegit sota confidencialitat (propietat AEQT).",
    },
  },
  {
    title: {
      en: "Python Agreements Dashboard",
      es: "Dashboard de Convenios en Python",
      ca: "Dashboard de Convenis amb Python",
    },
    category: "systems",
    badge: {
      en: "Automation",
      es: "Automatización",
      ca: "Automatització",
    },
    platformBadge: "Python · Pandas · Excel",
    description: {
      en: "Automated auditing script tracking expiration dates across large-scale institutional agreements and generating executive alert reports.",
      es: "Script avanzado para auditoría y control automatizado de fechas de vencimiento en convenios institucionales a gran escala.",
      ca: "Script avançat per a auditoria i control automatitzat de dates de venciment en convenis institucionals a gran escala.",
    },
    image: "/python-convenios-preview.svg",
    isConfidential: true,
    confidentialNotice: {
      en: "Internal auditing tool with confidential institutional data.",
      es: "Herramienta interna con datos protegidos bajo confidencialidad.",
      ca: "Eina interna amb dades protegides sota confidencialitat.",
    },
  },
  {
    title: {
      en: "Stock & Incident Tracking Software",
      es: "Software Control de Stock e Incidencias",
      ca: "Software Control d'Stock i Incidències",
    },
    category: "systems",
    badge: {
      en: "Internal Tool",
      es: "Herramienta Interna",
      ca: "Eina Interna",
    },
    platformBadge: "Oracle SQL · Helpdesk",
    description: {
      en: "Ad-hoc internal tools developed at MediaMarkt and Princess Hotels for workshop spare-parts inventory and Oracle SQL ticket tracking.",
      es: "Sistemas desarrollados ad-hoc en MediaMarkt y Princess Hotels: control de repuestos en taller y soporte técnico con Oracle SQL.",
      ca: "Sistemes desenvolupats ad-hoc a MediaMarkt i Princess Hotels: control de recanvis al taller i suport tècnic amb Oracle SQL.",
    },
    image: "/stock-incidencias-preview.svg",
    isConfidential: true,
    confidentialNotice: {
      en: "Internal workshop & IT support tools under company NDA.",
      es: "Desarrollo interno de taller y soporte IT bajo confidencialidad.",
      ca: "Desenvolupament intern de taller i suport TI sota confidencialitat.",
    },
  },
];

function Projects() {
  const [activeCategory, setActiveCategory] = useState("all");
  const { lang } = useApp();
  const t = translations[lang] || translations.en;
  const currentCategories = categories[lang] || categories.en;

  const filteredProducts = softwareProducts.filter((p) => {
    if (activeCategory === "all") return true;
    if (activeCategory === "featured") return p.isFeatured;
    if (activeCategory === "simracing")
      return p.category === "simracing" || p.categories?.includes("simracing");
    if (activeCategory === "web")
      return p.category === "web" || p.categories?.includes("web");
    return false;
  });

  const showCorporate = activeCategory === "all" || activeCategory === "systems";

  return (
    <section className="section projects-section" id="proyectos">
      <div className="section-header-left">
        <div className="section-kicker">
          <FiLayers />
          <span>{t.projects.kicker}</span>
        </div>
        <h2 className="projects-title-v2">{t.projects.title}</h2>
        <p className="projects-description-v2">{t.projects.subtitle}</p>
      </div>

      {/* Category filter chips */}
      <div className="projects-filter-bar">
        {currentCategories.map((cat) => (
          <button
            key={cat.id}
            className={`filter-chip ${activeCategory === cat.id ? "active" : ""}`}
            onClick={() => setActiveCategory(cat.id)}
          >
            {cat.id === "featured" && (
              <img
                src="/apple-star-emoji.png"
                alt="★"
                className="apple-emoji-star"
              />
            )}
            <span>{cat.label}</span>
          </button>
        ))}
      </div>

      {/* 2-Column Compact SaaS & Apps Grid */}
      <div className="victor-saas-grid">
        {filteredProducts.map((project) => {
          const projectTitle =
            typeof project.title === "object"
              ? project.title[lang] || project.title.en
              : project.title;
          const targetUrl = project.demoUrl || project.githubUrl;

          return (
            <div
              key={project.id}
              className="victor-saas-card-wrapper"
              style={{ "--accent": project.accentColor || "var(--accent)" }}
            >
              <a
                href={targetUrl}
                target="_blank"
                rel="noreferrer"
                className="victor-saas-card group"
              >
                <div className="victor-saas-header">
                  <img
                    src={project.logo}
                    alt={projectTitle}
                    className="victor-saas-app-icon"
                    loading="lazy"
                  />
                  <div className="victor-saas-badges">
                    {project.statusBadge && (
                      <span className="victor-badge-status">
                        <span className="blink-dot" aria-hidden="true"></span>
                        {project.statusBadge[lang] || project.statusBadge.en}
                      </span>
                    )}
                    <span className="victor-badge-platform">{project.platformBadge}</span>
                  </div>
                </div>

                <h3 className="victor-saas-title">{projectTitle}</h3>

                <p className="victor-saas-desc">
                  {project.description[lang] || project.description.en}
                </p>

                <div className="victor-saas-footer">
                  <span className="victor-saas-cta">
                    {project.demoText[lang] || project.demoText.en}
                    <span className="victor-saas-arrow">→</span>
                  </span>

                  <div className="victor-saas-sublinks">
                    {project.storeUrl && (
                      <span
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          window.open(project.storeUrl, "_blank");
                        }}
                        className="victor-saas-sublink"
                        title="Microsoft Store"
                      >
                        Store ↗
                      </span>
                    )}
                    {project.githubUrl && project.githubUrl !== targetUrl && (
                      <span
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          window.open(project.githubUrl, "_blank");
                        }}
                        className="victor-saas-sublink"
                        title="GitHub"
                      >
                        GitHub ↗
                      </span>
                    )}
                  </div>
                </div>
              </a>
            </div>
          );
        })}
      </div>

      {/* Corporate & NDA Section */}
      {showCorporate && (
        <div className="corporate-systems-section">
          <div className="corporate-header">
            <div className="corporate-kicker">
              <FiLock style={{ marginRight: "6px" }} />
              <span>{t.projects.enterpriseTitle}</span>
            </div>
            <p className="corporate-subtitle">{t.projects.enterpriseSubtitle}</p>
          </div>

          <div className="victor-saas-grid corporate-saas-grid">
            {corporateSystems.map((item, idx) => {
              const itemTitle =
                typeof item.title === "object"
                  ? item.title[lang] || item.title.en
                  : item.title;

              return (
                <div key={idx} className="victor-saas-card-wrapper" style={{ "--accent": "#94a3b8" }}>
                  <div className="victor-saas-card corporate-card-clean">
                    <div className="victor-saas-header">
                      <img src={item.image} alt={itemTitle} className="victor-saas-app-icon corporate-icon" />
                      <div className="victor-saas-badges">
                        <span className="victor-badge-status nda-badge">
                          <FiLock style={{ fontSize: "0.6rem" }} />
                          NDA
                        </span>
                        <span className="victor-badge-platform">{item.badge[lang] || item.badge.en}</span>
                      </div>
                    </div>

                    <h3 className="victor-saas-title">{itemTitle}</h3>

                    <p className="victor-saas-desc">
                      {item.description[lang] || item.description.en}
                    </p>

                    <div className="victor-saas-footer">
                      <span className="victor-nda-notice">
                        <FiLock style={{ marginRight: "4px" }} />
                        {item.confidentialNotice[lang] || item.confidentialNotice.en}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}

export default Projects;
