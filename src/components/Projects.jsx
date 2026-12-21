import { useState } from "react";
import { FiLayers, FiLock } from "react-icons/fi";
import { useApp } from "../context/AppContext";
import { translations } from "../translations/translations";

const categories = [
  { id: "all", label: "All Projects" },
  { id: "featured", label: "Featured" },
  { id: "simracing", label: "Simracing" },
  { id: "web", label: "Web & Apps" },
  { id: "systems", label: "Systems & NDA" },
];

const softwareProducts = [
  {
    id: "pitwindow",
    title: "PitWindow",
    category: "simracing",
    categories: ["simracing", "web"],
    isFlagship: true,
    isFeatured: true,
    accentColor: "#e10600",
    statusBadge: "#1 FLAGSHIP",
    platformBadge: "Windows · pitwindow.app",
    description:
      "Modern TV broadcast-style overlay suite (31+ widgets) for iRacing, Le Mans Ultimate, ACC, Assetto Corsa & RaceRoom — featuring VR, OBS stream overlays, fuel calculator, and race cards.",
    logo: "/pitwindow-logo.png",
    demoUrl: "https://pitwindow.app",
    demoText: "Visit pitwindow.app",
    storeUrl: "https://apps.microsoft.com/detail/9p0k8w20658q",
    storeText: "Microsoft Store",
  },
  {
    id: "speclabsetups",
    title: "SpecLab Setups",
    category: "simracing",
    categories: ["simracing", "web"],
    isFlagship: true,
    isFeatured: true,
    accentColor: "#00d9c8",
    statusBadge: "#1 FLAGSHIP",
    platformBadge: "Web Platform · iRacing",
    description:
      "Weekly iRacing setup platform built in the lab — ready-to-race setups for GT Sprint, Production Car Challenge, Porsche Cup & IMSA GT3, released a full week before every race.",
    logo: "/speclab-icon.png",
    demoUrl: "https://speclabsetups.com",
    demoText: "Visit speclabsetups.com",
  },
  {
    id: "stradifans",
    title: "StradiFans",
    category: "simracing",
    categories: ["simracing", "web"],
    isFeatured: true,
    accentColor: "#ea6f18",
    statusBadge: "COMMUNITY",
    platformBadge: "Web · Twitch API",
    description:
      "Fan platform for the simracing community featuring real-time Twitch API data, interactive games, paddock utilities, and soundboard.",
    logo: "/stradifans-favicon.png",
    demoUrl: "https://stradifans.vercel.app",
    demoText: "Visit StradiFans",
  },
  {
    id: "dtmhud",
    title: "DTM HUD PRO & GT Challenge",
    category: "simracing",
    isFeatured: true,
    accentColor: "#facc15",
    statusBadge: "FREEMIUM",
    platformBadge: "Lua · Assetto Corsa",
    description:
      "Real-time telemetry HUDs: DTM HUD PRO and GT Challenge (minimalist HUD). Built in Lua for Assetto Corsa and monetized on Patreon.",
    logo: "/dtm-logo-transparent.png",
    demoUrl: "https://www.patreon.com/Vznum/posts/minimalist-hud-3-173945006",
    demoText: "View on Patreon",
  },
  {
    id: "kartingcalafat",
    title: "Karting Calafat",
    category: "simracing",
    isFeatured: true,
    accentColor: "#f97316",
    statusBadge: "3D TRACK",
    platformBadge: "Blender · Assetto Corsa · Overtake",
    description:
      "My first 3D racing circuit modeled in 3 weeks with Blender and custom Assetto Corsa physics. Published on Overtake.gg, the world's largest simracing community.",
    logo: "/karting-calafat-logo.png",
    demoUrl: "https://www.overtake.gg/downloads/karting-calafat.88434/",
    demoText: "View on Overtake.gg",
  },
  {
    id: "pomodoro",
    title: "Pomodoro Timer",
    category: "web",
    isFeatured: true,
    accentColor: "#10b981",
    statusBadge: "PRODUCTIVITY",
    platformBadge: "Next.js · React 19",
    description:
      "High-performance focus timer crafted with a minimalist Vercel aesthetic, localStorage persistence, and keyboard shortcuts.",
    logo: "/pomodoro-logo.svg",
    demoUrl: "https://pomodoro-timer-killiantr.vercel.app",
    demoText: "Try Pomodoro",
    githubUrl: "https://github.com/KillianTR/Pomodoro-Timer",
  },
  {
    id: "taskbarwidget",
    title: "Taskbar Music Widget",
    category: "web",
    categories: ["web"],
    isFeatured: true,
    accentColor: "#0284c7",
    statusBadge: "OPEN SOURCE",
    platformBadge: "Widget App · .NET 8 · Win32",
    description:
      "Native Windows 10/11 taskbar widget displaying live media playback with a floating album-art flyout and scroll-wheel volume controls.",
    logo: "/taskbar-widget-logo.svg",
    demoUrl: "https://github.com/KillianTR/TaskbarMusicWidget",
    demoText: "View on GitHub",
    githubUrl: "https://github.com/KillianTR/TaskbarMusicWidget",
  },
  {
    id: "grandlinevault",
    title: "Grand Line Vault",
    category: "web",
    isFeatured: false,
    accentColor: "#f59e0b",
    statusBadge: "FULL-STACK",
    platformBadge: "Supabase · PostgreSQL",
    description:
      "Interactive Vault X-style digital binder for One Piece TCG with Drag & Drop and CardTrader pricing (Project paused / on standby).",
    logo: "/grand-line-vault-logo.svg",
    demoUrl: "https://grand-line-vault-tcg.vercel.app",
    demoText: "Explore Vault",
    githubUrl: "https://github.com/KillianTR/one-piece-tcg",
  },
];

const corporateSystems = [
  {
    title: "AEQT XML Platform",
    category: "systems",
    badge: "Chemical Industry",
    platformBadge: "PHP · XML · MySQL",
    description:
      "Custom WordPress plugin for the Tarragona Chemical Business Association (AEQT) automating job listing sync and filtering via XML feeds.",
    image: "/aeqt-xml-preview.svg",
    isConfidential: true,
    confidentialNotice: "Proprietary corporate codebase under NDA (AEQT property).",
  },
  {
    title: "Python Agreements Dashboard",
    category: "systems",
    badge: "Automation",
    platformBadge: "Python · Pandas · Excel",
    description:
      "Automated auditing script tracking expiration dates across large-scale institutional agreements and generating executive alert reports.",
    image: "/python-convenios-preview.svg",
    isConfidential: true,
    confidentialNotice: "Internal auditing tool with confidential institutional data.",
  },
  {
    title: "Stock & Incident Tracking Software",
    category: "systems",
    badge: "Internal Tool",
    platformBadge: "Oracle SQL · Helpdesk",
    description:
      "Ad-hoc internal tools developed at MediaMarkt and Princess Hotels for workshop spare-parts inventory and Oracle SQL ticket tracking.",
    image: "/stock-incidencias-preview.svg",
    isConfidential: true,
    confidentialNotice: "Internal workshop & IT support tools under company NDA.",
  },
];

function Projects() {
  const [activeCategory, setActiveCategory] = useState("all");
  const { lang } = useApp();
  const t = translations[lang] || translations.en;

  // Filter software products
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
        {categories.map((cat) => (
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
                {/* Header: App Icon (left) + Badges (right) */}
                <div className="victor-saas-header">
                  <img
                    src={project.logo}
                    alt={project.title}
                    className="victor-saas-app-icon"
                    loading="lazy"
                  />
                  <div className="victor-saas-badges">
                    {project.statusBadge && (
                      <span className="victor-badge-status">
                        <span className="blink-dot" aria-hidden="true"></span>
                        {project.statusBadge}
                      </span>
                    )}
                    <span className="victor-badge-platform">{project.platformBadge}</span>
                  </div>
                </div>

                {/* Title */}
                <h3 className="victor-saas-title">{project.title}</h3>

                {/* Description */}
                <p className="victor-saas-desc">{project.description}</p>

                {/* Action Link Footer */}
                <div className="victor-saas-footer">
                  <span className="victor-saas-cta">
                    {project.demoText}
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
            {corporateSystems.map((item, idx) => (
              <div key={idx} className="victor-saas-card-wrapper" style={{ "--accent": "#94a3b8" }}>
                <div className="victor-saas-card corporate-card-clean">
                  <div className="victor-saas-header">
                    <img src={item.image} alt={item.title} className="victor-saas-app-icon corporate-icon" />
                    <div className="victor-saas-badges">
                      <span className="victor-badge-status nda-badge">
                        <FiLock style={{ fontSize: "0.6rem" }} />
                        NDA
                      </span>
                      <span className="victor-badge-platform">{item.badge}</span>
                    </div>
                  </div>

                  <h3 className="victor-saas-title">{item.title}</h3>

                  <p className="victor-saas-desc">{item.description}</p>

                  <div className="victor-saas-footer">
                    <span className="victor-nda-notice">
                      <FiLock style={{ marginRight: "4px" }} />
                      {item.confidentialNotice}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

export default Projects;
