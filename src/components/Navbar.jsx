import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FiDownload, FiMenu, FiX, FiSun, FiMoon } from "react-icons/fi";
import { useApp } from "../context/AppContext";
import { translations } from "../translations/translations";

function Navbar({ onOpenCvModal }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("inicio");
  const location = useLocation();
  const navigate = useNavigate();

  const { lang, theme, toggleTheme } = useApp();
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

        {/* Desktop navigation links with active section detection */}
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

        {/* Right actions: Contact, Theme Toggle, and Download CV */}
        <div className="navbar-actions">
          <button
            onClick={() => handleNavClick("#contacto")}
            className={`nav-text-btn nav-contact-header-btn ${activeSection === "contacto" ? "active" : ""}`}
          >
            <span className="nav-btn-text">{t.nav.contact}</span>
          </button>

          {/* Light / Dark Mode Switch */}
          <button
            onClick={toggleTheme}
            className="btn-header-control btn-theme-toggle"
            title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            aria-label="Toggle color theme"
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
              aria-label="Download resume"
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
          {/* Mobile theme control */}
          <div className="mobile-controls-row">
            <button onClick={toggleTheme} className="mobile-control-pill">
              {theme === "dark" ? (
                <>
                  <FiSun style={{ marginRight: 6, color: "#facc15" }} />
                  <span>Light mode</span>
                </>
              ) : (
                <>
                  <FiMoon style={{ marginRight: 6, color: "#38bdf8" }} />
                  <span>Dark mode</span>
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
