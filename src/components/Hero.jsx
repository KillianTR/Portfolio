import {
  FiDownload,
  FiLinkedin,
  FiGithub,
} from "react-icons/fi";
import { SiPatreon, SiDiscord } from "react-icons/si";
import { useApp } from "../context/AppContext";
import { translations } from "../translations/translations";

function Hero({ onOpenCvModal }) {
  const { lang } = useApp();
  const t = translations[lang] || translations.en;

  const snapshots = [
    {
      title: "PitWindow (pitwindow.app)",
      category: "#1 Flagship",
      image: "/pitwindow-preview.webp",
      link: "https://pitwindow.app",
    },
    {
      title: "SpecLab Setups (speclabsetups.com)",
      category: "#1 Flagship",
      image: "/speclab-preview.png",
      link: "https://speclabsetups.com",
    },
    {
      title: "StradiFans (Simracing Paddock)",
      category: "Web App",
      image: "/stradifans-preview.svg",
      link: "https://stradifans.vercel.app",
    },
    {
      title: "DTM HUD & GT Challenge (Assetto Corsa)",
      category: lang === "es" ? "Telemetría" : lang === "ca" ? "Telemetria" : "Telemetry",
      image: "/dtm-hud-preview.png",
      link: "https://www.patreon.com/Vznum/posts/minimalist-hud-3-173945006",
    },
    {
      title:
        lang === "es"
          ? "Karting Calafat (Circuito 3D)"
          : lang === "ca"
          ? "Karting Calafat (Circuit 3D)"
          : "Karting Calafat (3D Track)",
      category: "Blender 3D",
      image: "/karting-calafat-preview.jpg",
      link: "https://www.overtake.gg/downloads/karting-calafat.88434/",
    },
    {
      title: "Pomodoro Timer (Vercel Style)",
      category: lang === "es" ? "Productividad" : lang === "ca" ? "Productivitat" : "Productivity",
      image: "/pomodoro-timer-screenshot.png",
      link: "https://pomodoro-timer-killiantr.vercel.app",
    },
    {
      title: "Taskbar Music Widget (Windows)",
      category: "C# .NET 8",
      image: "/taskbar-widget-demo.gif",
      link: "https://github.com/KillianTR/TaskbarMusicWidget",
    },
    {
      title: "Grand Line Vault (One Piece TCG)",
      category: "Full-Stack",
      image: "/grand-line-vault-preview.jpg",
      link: "https://grand-line-vault-tcg.vercel.app",
    },
  ];

  return (
    <section className="victor-hero" id="inicio">
      {/* Status Badge */}
      <div className="victor-hero-top">
        <span className="status-badge-pulse">
          <span className="pulse-dot"></span>
          {t.hero.status}
        </span>
      </div>

      {/* Main Intro Layout */}
      <div className="victor-hero-grid">
        <div className="victor-hero-content">
          <p className="victor-hero-kicker">{t.hero.kicker}</p>
          <h1 className="victor-hero-title">
            {t.hero.titlePrefix}{" "}
            <span className="victor-title-highlight">{t.hero.titleSuffix}</span>
          </h1>
          <p className="victor-hero-tagline">{t.hero.tagline}</p>
          <p className="victor-hero-bio">{t.hero.subtitle}</p>

          {/* Socials & Flagship Quick Actions Bar */}
          <nav aria-label="Socials and Flagship Projects" className="victor-social-strip">
            <a
              href="https://discord.gg/MJmPrC2sNZ"
              target="_blank"
              rel="noreferrer"
              aria-label="Community Discord"
              title="Discord"
              className="victor-social-btn highlight-discord"
            >
              <SiDiscord className="victor-social-icon" style={{ color: "#5865F2" }} />
            </a>

            <a
              href="https://github.com/KillianTR"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub @KillianTR"
              title="GitHub"
              className="victor-social-btn"
            >
              <FiGithub className="victor-social-icon" />
            </a>

            <a
              href="https://www.linkedin.com/in/killiantorrell/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn @killiantorrell"
              title="LinkedIn"
              className="victor-social-btn"
            >
              <FiLinkedin className="victor-social-icon" style={{ color: "#0a66c2" }} />
            </a>

            <a
              href="https://www.patreon.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Patreon"
              title="Patreon"
              className="victor-social-btn"
            >
              <SiPatreon className="victor-social-icon" style={{ color: "#ff424d" }} />
            </a>

            <a
              href="https://pitwindow.app"
              target="_blank"
              rel="noreferrer"
              aria-label="PitWindow (pitwindow.app)"
              title="PitWindow — pitwindow.app"
              className="victor-social-btn highlight-pitwindow"
            >
              <img
                src="/pitwindow-logo.png"
                alt="PitWindow"
                className="victor-social-img"
              />
            </a>

            <a
              href="https://speclabsetups.com"
              target="_blank"
              rel="noreferrer"
              aria-label="SpecLab Setups (speclabsetups.com)"
              title="SpecLab Setups — speclabsetups.com"
              className="victor-social-btn highlight-speclab"
            >
              <img
                src="/speclab-icon.png"
                alt="SpecLab Setups"
                className="victor-social-img"
              />
            </a>

            <button
              onClick={onOpenCvModal}
              className="victor-social-btn cv-btn"
              aria-label={t.hero.ctaCv}
              title={t.hero.ctaCv}
            >
              <FiDownload className="victor-social-icon" />
            </button>
          </nav>
        </div>
      </div>

      {/* Snapshot Scroller / Marquee Showcase */}
      <div
        className="victor-scroller-wrap"
        aria-label={lang === "es" ? "Galería de proyectos" : lang === "ca" ? "Galeria de projectes" : "Projects Showcase"}
      >
        <div className="victor-scroller-track">
          <div className="victor-scroller-group">
            {snapshots.map((item, idx) => (
              <a
                key={`snap-1-${idx}`}
                href={item.link}
                target="_blank"
                rel="noreferrer"
                className="victor-scroller-card"
              >
                <img src={item.image} alt={item.title} loading="lazy" />
                <div className="victor-scroller-overlay">
                  <span className="victor-scroller-badge">{item.category}</span>
                  <span className="victor-scroller-name">{item.title}</span>
                </div>
              </a>
            ))}
          </div>
          <div className="victor-scroller-group" aria-hidden="true">
            {snapshots.map((item, idx) => (
              <a
                key={`snap-2-${idx}`}
                href={item.link}
                target="_blank"
                rel="noreferrer"
                tabIndex="-1"
                className="victor-scroller-card"
              >
                <img src={item.image} alt={item.title} loading="lazy" />
                <div className="victor-scroller-overlay">
                  <span className="victor-scroller-badge">{item.category}</span>
                  <span className="victor-scroller-name">{item.title}</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
