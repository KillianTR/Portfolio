import { FiGithub, FiLinkedin, FiMail, FiDownload, FiHeart } from "react-icons/fi";
import { SiPatreon, SiDiscord } from "react-icons/si";
import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { translations } from "../translations/translations";

function Footer({ onOpenCvModal }) {
  const { lang } = useApp();
  const t = translations[lang] || translations.en;

  const tagline =
    lang === "es"
      ? "Desarrollador Web Full Stack & Técnico Informático • Reus, Tarragona."
      : lang === "ca"
      ? "Desenvolupador Web Full Stack & Tècnic Informàtic • Reus, Tarragona."
      : "Full-Stack Developer & Software Builder • Reus, Tarragona.";

  const navHeading = lang === "es" ? "Navegación" : lang === "ca" ? "Navegació" : "Navigation";
  const socialHeading =
    lang === "es" ? "Contacto & Redes" : lang === "ca" ? "Contacte & Xarxes" : "Contact & Socials";
  const contactFormLabel =
    lang === "es"
      ? "Formulario de Contacto"
      : lang === "ca"
      ? "Formulari de Contacte"
      : "Contact Form";
  const motto =
    lang === "es"
      ? '"Mejorando un 1% cada día"'
      : lang === "ca"
      ? '"Millorant un 1% cada dia"'
      : '"Getting 1% better every day"';

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-brand">
          <div className="footer-logo-row">
            <img src="/KTR-logo.png" alt="Killian Logo" className="footer-logo-img" />
            <span className="footer-name">Killian Torrell Fernández</span>
          </div>
          <p className="footer-tagline">{tagline}</p>
        </div>

        <div className="footer-nav-col">
          <h4>{navHeading}</h4>
          <a href="#inicio">{t.nav.home}</a>
          <a href="#trayectoria">{t.nav.journey}</a>
          <a href="#proyectos">{t.nav.projects}</a>
          <a href="#experiencia">{t.nav.experience}</a>
          <a href="#formacion">{t.nav.education}</a>
          <a href="#sobre-mi">{t.nav.about}</a>
          {/* <Link to="/newsletter">{t.nav.newsletter}</Link> */}
          <Link to="/recomendaciones">{t.nav.recommendations}</Link>
        </div>

        <div className="footer-social-col">
          <h4>{socialHeading}</h4>
          <div className="footer-social-links">
            <a
              href="https://www.linkedin.com/in/killiantorrell/"
              target="_blank"
              rel="noreferrer"
            >
              <FiLinkedin style={{ color: "#0a66c2", marginRight: 6 }} /> LinkedIn
            </a>
            <a
              href="https://github.com/KillianTR"
              target="_blank"
              rel="noreferrer"
            >
              <FiGithub style={{ color: "var(--text-main)", marginRight: 6 }} /> GitHub
            </a>
            <a
              href="https://discord.gg/MJmPrC2sNZ"
              target="_blank"
              rel="noreferrer"
            >
              <SiDiscord style={{ color: "#9d8df1", marginRight: 6 }} /> Discord
            </a>
            <a
              href="https://www.patreon.com"
              target="_blank"
              rel="noreferrer"
            >
              <SiPatreon style={{ color: "#ff424d", marginRight: 6 }} /> Patreon
            </a>
            <a href="#contacto">
              <FiMail style={{ color: "#38bdf8", marginRight: 6 }} /> {contactFormLabel}
            </a>
          </div>

          {onOpenCvModal && (
            <button onClick={onOpenCvModal} className="footer-cv-btn">
              <FiDownload style={{ marginRight: 6 }} /> {t.contact.cvBoxBtn}
            </button>
          )}
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Killian Torrell Fernández. React & Vite.</p>
        <p className="footer-motto">
          {motto}
          <FiHeart style={{ color: "#f43f5e", marginLeft: 6, verticalAlign: "middle" }} />
        </p>
      </div>
    </footer>
  );
}

export default Footer;
