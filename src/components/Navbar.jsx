import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FiDownload, FiMenu, FiX, FiGlobe, FiSun, FiMoon, FiChevronDown, FiCheck } from "react-icons/fi";
import { useApp } from "../context/AppContext";
import { translations } from "../translations/translations";

const LANG_OPTIONS = [
  { code: "en", short: "EN", label: "English" },
  { code: "es", short: "ES", label: "Español" },
  { code: "ca", short: "CA", label: "Català" },
];

function Navbar({ onOpenCvModal }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("inicio");
  const langDropdownRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();

  const { lang, setLang, theme, toggleTheme } = useApp();
  const t = translations[lang] || translations.en;

  useEffect(() => {
    if (location.pathname === "/recomendaciones" || location.pathname === "/recommendations") {
      setActiveSection("recomendaciones");
      return;
    }

    if (location.pathname === "/newsletter") {
      setActiveSection("newsletter");
      return;
    }

    const sectionIds = ["inicio", "trayectoria", "proyectos", "experiencia", "formacion", "sobre-mi", "contacto"];

    function handleScroll() {
      setIsScrolled(window.scrollY > 15);

      if (location.pathname !== "/") return;

      const scrollPosition = window.scrollY + 180;

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const section = document.getElementById(sectionIds[i]);
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(sectionIds[i]);
          break;
        }
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [location.pathname]);

  // Close language dropdown on outside click or Escape
  useEffect(() => {
    if (!langMenuOpen) return;
    const handleClickOutside = (e) => {
      if (langDropdownRef.current && !langDropdownRef.current.contains(e.target)) {
        setLangMenuOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setLangMenuOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [langMenuOpen]);

  const handleNavClick = (hash) => {
    setMobileMenuOpen(false);
    const targetId = hash.replace("#", "");
    setActiveSection(targetId);
    if (location.pathname !== "/") {
      navigate("/" + hash);
    } else {
      const element = document.querySelector(hash);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  const handleSelectLang = (code) => {
    setLang(code);
    setLangMenuOpen(false);
  };

  const themeTitle =
    lang === "es"
      ? theme === "dark"
        ? "Cambiar a modo claro"
        : "Cambiar a modo oscuro"
      : lang === "ca"
      ? theme === "dark"
        ? "Canviar a mode clar"
        : "Canviar a mode fosc"
      : theme === "dark"
      ? "Switch to light mode"
      : "Switch to dark mode";

  const themeMobileLabel =
    lang === "es"
      ? theme === "dark"
        ? "Modo claro"
        : "Modo oscuro"
      : lang === "ca"
      ? theme === "dark"
        ? "Mode clar"
        : "Mode fosc"
      : theme === "dark"
      ? "Light mode"
      : "Dark mode";

  const langAriaLabel =
    lang === "es" ? "Cambiar idioma" : lang === "ca" ? "Canviar idioma" : "Change language";

  return (
    <header className={`navbar ${isScrolled ? "navbar-scrolled" : ""}`}>
      <div className="navbar-inner">
        <Link to="/" className="navbar-logo" onClick={() => setMobileMenuOpen(false)}>
          <img
            src="/KTR-logo.png"
            alt="Killian Torrell Logo"
            className="navbar-logo-img"
          />
        </Link>

        {/* Desktop navigation links */}
        <nav className="navbar-links">
          <button
            onClick={() => handleNavClick("#inicio")}
            className={`nav-text-btn ${activeSection === "inicio" ? "active" : ""}`}
          >
            <span className="nav-btn-text">{t.nav.home}</span>
          </button>
          <button
            onClick={() => handleNavClick("#trayectoria")}
            className={`nav-text-btn ${activeSection === "trayectoria" ? "active" : ""}`}
          >
            <span className="nav-btn-text">{t.nav.journey}</span>
          </button>
          <button
            onClick={() => handleNavClick("#proyectos")}
            className={`nav-text-btn ${activeSection === "proyectos" ? "active" : ""}`}
          >
            <span className="nav-btn-text">{t.nav.software || t.nav.projects}</span>
          </button>
          <button
            onClick={() => handleNavClick("#experiencia")}
            className={`nav-text-btn ${activeSection === "experiencia" ? "active" : ""}`}
          >
            <span className="nav-btn-text">{t.nav.experience}</span>
          </button>
          <button
            onClick={() => handleNavClick("#formacion")}
            className={`nav-text-btn ${activeSection === "formacion" ? "active" : ""}`}
          >
            <span className="nav-btn-text">{t.nav.education}</span>
          </button>
          <button
            onClick={() => handleNavClick("#sobre-mi")}
            className={`nav-text-btn ${activeSection === "sobre-mi" ? "active" : ""}`}
          >
            <span className="nav-btn-text">{t.nav.about}</span>
          </button>
          {/* <Link
            to="/newsletter"
            className={`nav-link-route ${location.pathname === "/newsletter" ? "active" : ""}`}
            onClick={() => setMobileMenuOpen(false)}
          >
            <span className="nav-btn-text">{t.nav.newsletter}</span>
          </Link> */}
          <Link
            to="/recomendaciones"
            className={`nav-link-route ${
              location.pathname === "/recomendaciones" || location.pathname === "/recommendations"
                ? "active"
                : ""
            }`}
            onClick={() => setMobileMenuOpen(false)}
          >
            <span className="nav-btn-text">{t.nav.recommendations}</span>
          </Link>
        </nav>

        {/* Right actions: Contact, Language Selector (EN/ES/CA), Light/Dark Theme, and Download CV */}
        <div className="navbar-actions">
          <button
            onClick={() => handleNavClick("#contacto")}
            className={`nav-text-btn nav-contact-header-btn ${activeSection === "contacto" ? "active" : ""}`}
          >
            <span className="nav-btn-text">{t.nav.contact}</span>
          </button>

          {/* Language Selector (EN / ES / CA) right next to Light/Dark mode */}
          <div className="lang-dropdown-wrap" ref={langDropdownRef}>
            <button
              type="button"
              onClick={() => setLangMenuOpen((prev) => !prev)}
              className={`btn-header-control btn-lang-toggle ${langMenuOpen ? "open" : ""}`}
              title={langAriaLabel}
              aria-label={langAriaLabel}
              aria-expanded={langMenuOpen}
              aria-haspopup="listbox"
            >
              <FiGlobe className="header-control-icon" />
              <span className="lang-code-text">{lang.toUpperCase()}</span>
              <FiChevronDown className={`lang-chevron-icon ${langMenuOpen ? "rotated" : ""}`} />
            </button>

            {langMenuOpen && (
              <div className="lang-dropdown-menu" role="listbox" aria-label={langAriaLabel}>
                {LANG_OPTIONS.map((opt) => (
                  <button
                    key={opt.code}
                    type="button"
                    role="option"
                    aria-selected={lang === opt.code}
                    onClick={() => handleSelectLang(opt.code)}
                    className={`lang-dropdown-item ${lang === opt.code ? "active" : ""}`}
                  >
                    <span className="lang-item-left">
                      <span className="lang-item-code">{opt.short}</span>
                      <span className="lang-item-label">{opt.label}</span>
                    </span>
                    {lang === opt.code && <FiCheck className="lang-item-check" />}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Light / Dark Mode Switch */}
          <button
            onClick={toggleTheme}
            className="btn-header-control btn-theme-toggle"
            title={themeTitle}
            aria-label={themeTitle}
          >
            {theme === "dark" ? (
              <FiSun className="header-control-icon theme-sun-icon" />
            ) : (
              <FiMoon className="header-control-icon theme-moon-icon" />
            )}
          </button>

          {onOpenCvModal && (
            <button
              onClick={onOpenCvModal}
              className="btn-cv-navbar"
              aria-label={t.nav.cvBtn}
            >
              <FiDownload style={{ marginRight: 6 }} />
              {t.nav.cvBtn}
            </button>
          )}

          <button
            className="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="mobile-dropdown-menu">
          {/* Mobile language selector & theme toggle */}
          <div className="mobile-controls-row">
            <div className="mobile-lang-switcher" role="group" aria-label={langAriaLabel}>
              <FiGlobe className="mobile-lang-globe" />
              {LANG_OPTIONS.map((opt) => (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => handleSelectLang(opt.code)}
                  className={`mobile-lang-chip ${lang === opt.code ? "active" : ""}`}
                >
                  {opt.short}
                </button>
              ))}
            </div>

            <button onClick={toggleTheme} className="mobile-control-pill">
              {theme === "dark" ? (
                <>
                  <FiSun style={{ marginRight: 6, color: "#facc15" }} />
                  <span>{themeMobileLabel}</span>
                </>
              ) : (
                <>
                  <FiMoon style={{ marginRight: 6, color: "#38bdf8" }} />
                  <span>{themeMobileLabel}</span>
                </>
              )}
            </button>
          </div>

          <button onClick={() => handleNavClick("#inicio")} className="mobile-nav-link">
            {t.nav.home}
          </button>
          <button onClick={() => handleNavClick("#trayectoria")} className="mobile-nav-link">
            {t.nav.journey}
          </button>
          <button onClick={() => handleNavClick("#proyectos")} className="mobile-nav-link">
            {t.nav.software || t.nav.projects}
          </button>
          <button onClick={() => handleNavClick("#experiencia")} className="mobile-nav-link">
            {t.nav.experience}
          </button>
          <button onClick={() => handleNavClick("#formacion")} className="mobile-nav-link">
            {t.nav.education}
          </button>
          <button onClick={() => handleNavClick("#sobre-mi")} className="mobile-nav-link">
            {t.nav.about}
          </button>
          {/* <Link
            to="/newsletter"
            className="mobile-nav-link"
            onClick={() => setMobileMenuOpen(false)}
          >
            {t.nav.newsletter}
          </Link> */}
          <Link
            to="/recomendaciones"
            className="mobile-nav-link"
            onClick={() => setMobileMenuOpen(false)}
          >
            {t.nav.recommendations}
          </Link>
          <button onClick={() => handleNavClick("#contacto")} className="mobile-nav-link">
            {t.nav.contact}
          </button>

          {onOpenCvModal && (
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenCvModal();
              }}
              className="btn-primary mobile-cv-btn"
            >
              <FiDownload style={{ marginRight: 8 }} />
              {t.nav.cvBtn}
            </button>
          )}
        </div>
      )}
    </header>
  );
}

export default Navbar;
