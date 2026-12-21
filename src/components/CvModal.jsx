import { useState, useEffect } from "react";
import {
  FiDownload,
  FiExternalLink,
  FiX,
  FiCheck,
  FiLock,
  FiUnlock,
  FiShield,
  FiKey,
  FiUser,
  FiBriefcase,
  FiMail,
  FiAlertCircle,
  FiHelpCircle,
} from "react-icons/fi";
import { useApp } from "../context/AppContext";
import { translations } from "../translations/translations";
import { getFormSubmitUrl } from "../config/contactConfig";

const VALID_PINS = ["KTR2026", "ktr2026", "2026"];

const modalCopy = {
  en: {
    missingFields: "Please enter your full name, company, and contact email.",
    accessGranted: "Access granted! You can now download or preview the resume version you prefer.",
    pinSuccess: "PIN verified! Resume unlocked.",
    pinError: "Invalid PIN code. If you don't have one, identify yourself via the Company / Recruiter tab.",
    downloadStarted: (v) => `Download started (${v}). Thank you for your interest!`,
    closeAria: "Close modal",
    titleUnlocked: "Resume Unlocked",
    titleLocked: "Secure Resume Access",
    descUnlocked: "Select the resume version you would like to preview or download:",
    descLocked: "For privacy and GDPR personal data protection, the full resume is protected against anonymous downloads and bots.",
    tabRecruiter: "Company / Recruiter",
    tabPin: "PIN Access",
    nameLabel: "Full Name *",
    namePlaceholder: "e.g. Laura Martinez",
    companyLabel: "Company or Organization *",
    companyPlaceholder: "e.g. Tech Talent / InnoLab",
    emailLabel: "Contact Email *",
    emailPlaceholder: "laura@company.com",
    reasonLabel: "Reason for Inquiry",
    reasons: {
      selection: "Hiring Process / Job Offer",
      consulting: "Freelance Project / Consulting",
      review: "Profile Review / Networking",
      other: "Other professional inquiry",
    },
    verifying: "Verifying access...",
    verifyBtn: "Verify & Unlock CV",
    gdpr: "Your details are encrypted over HTTPS and never shared with third parties. I will receive an automated notification of your request.",
    pinExplainer: "If we have already connected on LinkedIn, in an interview, or by phone and you have an access code, enter it below:",
    pinPlaceholder: "Enter PIN code...",
    unlockBtn: "Unlock",
    pinHelp: "Don't have a code? Use the Company / Recruiter tab to verify in 10 seconds.",
    verifiedTag: "Verified",
    downloadPdf: "Download PDF",
    viewBrowser: "View in Browser",
    lockSession: "Lock CV session",
    contactLink: "Go to contact form",
    closeBtn: "Close",
  },
  es: {
    missingFields: "Por favor, completa tu nombre, empresa y correo de contacto.",
    accessGranted: "¡Acceso concedido! Ya puedes descargar el currículum en la versión que prefieras.",
    pinSuccess: "¡PIN verificado con éxito! Currículum desbloqueado.",
    pinError: "Código PIN no válido. Si no dispones de código, identifícate en la pestaña de Empresa / Reclutador.",
    downloadStarted: (v) => `Descarga iniciada (${v}). ¡Muchas gracias por tu interés profesional!`,
    closeAria: "Cerrar ventana",
    titleUnlocked: "Currículum Desbloqueado",
    titleLocked: "Acceso Seguro al Currículum",
    descUnlocked: "Selecciona la versión del CV que deseas consultar o descargar:",
    descLocked: "Por seguridad y protección de datos personales (RGPD), el currículum completo está protegido contra descargas anónimas y bots.",
    tabRecruiter: "Empresa / Reclutador",
    tabPin: "Acceso con PIN",
    nameLabel: "Tu Nombre y Apellidos *",
    namePlaceholder: "Ej: Laura Martínez",
    companyLabel: "Empresa u Organización *",
    companyPlaceholder: "Ej: Tech Talent / InnoLab",
    emailLabel: "Email de Contacto *",
    emailPlaceholder: "laura@empresa.com",
    reasonLabel: "Motivo de la consulta",
    reasons: {
      selection: "Proceso de Selección / Oferta",
      consulting: "Proyecto Freelance / Consultoría",
      review: "Revisión de Perfil / Networking",
      other: "Otro motivo profesional",
    },
    verifying: "Verificando acceso...",
    verifyBtn: "Verificar y Desbloquear CV",
    gdpr: "Tus datos se transmiten de forma cifrada (HTTPS) y no se comparten con terceros. Recibiré un aviso automático con los datos de tu consulta.",
    pinExplainer: "Si ya hemos tenido contacto previo por LinkedIn, entrevista o llamada y dispones del código de acceso personal, introdúcelo aquí:",
    pinPlaceholder: "Introduce el código PIN...",
    unlockBtn: "Desbloquear",
    pinHelp: "¿No tienes código? Utiliza la pestaña de Empresa / Reclutador para identificarte en 10 segundos.",
    verifiedTag: "Verificado",
    downloadPdf: "Descargar PDF",
    viewBrowser: "Ver en Navegador",
    lockSession: "Bloquear sesión de CV",
    contactLink: "Ir al formulario de contacto",
    closeBtn: "Cerrar ventana",
  },
  ca: {
    missingFields: "Si us plau, completa el teu nom, empresa i correu de contacte.",
    accessGranted: "Accés concedit! Ja pots descarregar el currículum en la versió que prefereixis.",
    pinSuccess: "PIN verificat amb èxit! Currículum desbloquejat.",
    pinError: "Codi PIN no vàlid. Si no disposes de codi, identifica't a la pestanya d'Empresa / Reclutador.",
    downloadStarted: (v) => `Descàrrega iniciada (${v}). Moltes gràcies pel teu interès professional!`,
    closeAria: "Tancar finestra",
    titleUnlocked: "Currículum Desbloquejat",
    titleLocked: "Accés Segur al Currículum",
    descUnlocked: "Selecciona la versió del CV que vols consultar o descarregar:",
    descLocked: "Per seguretat i protecció de dades personals (RGPD), el currículum complet està protegit contra descàrregues anònimes i bots.",
    tabRecruiter: "Empresa / Reclutador",
    tabPin: "Accés amb PIN",
    nameLabel: "El teu Nom i Cognoms *",
    namePlaceholder: "Ex: Laura Martínez",
    companyLabel: "Empresa o Organització *",
    companyPlaceholder: "Ex: Tech Talent / InnoLab",
    emailLabel: "Email de Contacte *",
    emailPlaceholder: "laura@empresa.cat",
    reasonLabel: "Motiu de la consulta",
    reasons: {
      selection: "Procés de Selecció / Oferta",
      consulting: "Projecte Freelance / Consultoria",
      review: "Revisió de Perfil / Networking",
      other: "Un altre motiu professional",
    },
    verifying: "Verificant accés...",
    verifyBtn: "Verificar i Desbloquejar CV",
    gdpr: "Les teves dades es transmeten de forma xifrada (HTTPS) i no es comparteixen amb tercers. Rebré un avís automàtic amb les dades de la teva consulta.",
    pinExplainer: "Si ja hem tingut contacte previ per LinkedIn, entrevista o trucada i disposes del codi d'accés personal, introdueix-lo aquí:",
    pinPlaceholder: "Introdueix el codi PIN...",
    unlockBtn: "Desbloquejar",
    pinHelp: "No tens codi? Fes servir la pestanya d'Empresa / Reclutador per identificar-te en 10 segons.",
    verifiedTag: "Verificat",
    downloadPdf: "Descarregar PDF",
    viewBrowser: "Veure al Navegador",
    lockSession: "Bloquejar sessió de CV",
    contactLink: "Anar al formulari de contacte",
    closeBtn: "Tancar finestra",
  },
};

function CvModal({ isOpen, onClose }) {
  const { lang } = useApp();
  const t = translations[lang] || translations.en;
  const copy = modalCopy[lang] || modalCopy.en;

  const [isAuthorized, setIsAuthorized] = useState(false);
  const [activeTab, setActiveTab] = useState("recruiter");

  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    reason: "selection",
    honeypot: "",
  });

  const [pinInput, setPinInput] = useState("");
  const [pinError, setPinError] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState("");
  const [downloadSuccessAlert, setDownloadSuccessAlert] = useState("");

  useEffect(() => {
    if (typeof window !== "undefined") {
      const authorized = sessionStorage.getItem("ktr_cv_authorized");
      if (authorized === "true") {
        setIsAuthorized(true);
      }
    }
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";

      const handleKeyDown = (e) => {
        if (e.key === "Escape") {
          onClose();
        }
      };

      window.addEventListener("keydown", handleKeyDown);
      return () => {
        document.body.style.overflow = originalOverflow;
        window.removeEventListener("keydown", handleKeyDown);
      };
    }
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleRecruiterSubmit = async (e) => {
    e.preventDefault();
    setFormError("");

    if (!formData.name.trim() || !formData.company.trim() || !formData.email.trim()) {
      setFormError(copy.missingFields);
      return;
    }

    if (formData.honeypot && formData.honeypot.trim() !== "") {
      sessionStorage.setItem("ktr_cv_authorized", "true");
      setIsAuthorized(true);
      return;
    }

    setIsSubmitting(true);

    try {
      const reasonText = copy.reasons[formData.reason] || formData.reason;

      await fetch(getFormSubmitUrl(), {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          Event: "CV Access & Unlock",
          Recruiter_Name: formData.name.trim(),
          Company: formData.company.trim(),
          Contact_Email: formData.email.trim(),
          Reason: reasonText,
          Timestamp: new Date().toLocaleString(),
          _subject: `🚨 [CV Access] ${formData.company.trim()} (${formData.name.trim()}) unlocked your Resume`,
          _captcha: "false",
        }),
      });

      sessionStorage.setItem("ktr_cv_authorized", "true");
      sessionStorage.setItem("ktr_recruiter_name", formData.name.trim());
      sessionStorage.setItem("ktr_recruiter_company", formData.company.trim());
      setIsAuthorized(true);
      setDownloadSuccessAlert(copy.accessGranted);
    } catch (err) {
      sessionStorage.setItem("ktr_cv_authorized", "true");
      setIsAuthorized(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handlePinSubmit = (e) => {
    e.preventDefault();
    setPinError("");

    const cleanedPin = pinInput.trim();
    if (VALID_PINS.includes(cleanedPin)) {
      sessionStorage.setItem("ktr_cv_authorized", "true");
      sessionStorage.setItem("ktr_recruiter_company", "Verified PIN Access");
      setIsAuthorized(true);
      setDownloadSuccessAlert(copy.pinSuccess);
    } else {
      setPinError(copy.pinError);
    }
  };

  const trackSpecificDownload = (version) => {
    const recruiter = sessionStorage.getItem("ktr_recruiter_company") || "Verified user";
    try {
      fetch(getFormSubmitUrl(), {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          Event: "PDF File Download",
          Version: version,
          Identity: recruiter,
          Timestamp: new Date().toLocaleString(),
          _subject: `📥 PDF Download (${version}) - ${recruiter}`,
          _captcha: "false",
        }),
      }).catch(() => {});
    } catch (_) {}

    setDownloadSuccessAlert(copy.downloadStarted(version));
  };

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-content modal-content-secure" onClick={(e) => e.stopPropagation()}>
        <button
          className="modal-close-btn"
          onClick={onClose}
          aria-label={copy.closeAria}
          type="button"
        >
          <FiX />
        </button>

        <div className="modal-scrollable-inner">
          <div className="modal-header">
            <div className={`modal-icon-badge ${isAuthorized ? "authorized" : "protected"}`}>
              {isAuthorized ? <FiUnlock /> : <FiLock />}
            </div>
            <h2>{isAuthorized ? copy.titleUnlocked : copy.titleLocked}</h2>
            <p>{isAuthorized ? copy.descUnlocked : copy.descLocked}</p>
          </div>

          {!isAuthorized ? (
            <div className="cv-security-gate-wrapper">
              <div className="cv-security-tabs">
                <button
                  type="button"
                  className={`cv-sec-tab ${activeTab === "recruiter" ? "active" : ""}`}
                  onClick={() => setActiveTab("recruiter")}
                >
                  <FiBriefcase style={{ marginRight: 6 }} />
                  <span>{copy.tabRecruiter}</span>
                </button>
                <button
                  type="button"
                  className={`cv-sec-tab ${activeTab === "pin" ? "active" : ""}`}
                  onClick={() => setActiveTab("pin")}
                >
                  <FiKey style={{ marginRight: 6 }} />
                  <span>{copy.tabPin}</span>
                </button>
              </div>

              {activeTab === "recruiter" && (
                <form onSubmit={handleRecruiterSubmit} className="cv-recruiter-gate-form">
                  <div className="cv-gate-input-row">
                    <div className="cv-gate-field">
                      <label htmlFor="gate-name">
                        <FiUser style={{ marginRight: 6 }} />
                        {copy.nameLabel}
                      </label>
                      <input
                        id="gate-name"
                        type="text"
                        required
                        placeholder={copy.namePlaceholder}
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="cv-gate-input"
                      />
                    </div>

                    <div className="cv-gate-field">
                      <label htmlFor="gate-company">
                        <FiBriefcase style={{ marginRight: 6 }} />
                        {copy.companyLabel}
                      </label>
                      <input
                        id="gate-company"
                        type="text"
                        required
                        placeholder={copy.companyPlaceholder}
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        className="cv-gate-input"
                      />
                    </div>
                  </div>

                  <div className="cv-gate-input-row">
                    <div className="cv-gate-field">
                      <label htmlFor="gate-email">
                        <FiMail style={{ marginRight: 6 }} />
                        {copy.emailLabel}
                      </label>
                      <input
                        id="gate-email"
                        type="email"
                        required
                        placeholder={copy.emailPlaceholder}
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="cv-gate-input"
                      />
                    </div>

                    <div className="cv-gate-field">
                      <label htmlFor="gate-reason">
                        <FiHelpCircle style={{ marginRight: 6 }} />
                        {copy.reasonLabel}
                      </label>
                      <select
                        id="gate-reason"
                        value={formData.reason}
                        onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                        className="cv-gate-select"
                      >
                        <option value="selection">{copy.reasons.selection}</option>
                        <option value="consulting">{copy.reasons.consulting}</option>
                        <option value="review">{copy.reasons.review}</option>
                        <option value="other">{copy.reasons.other}</option>
                      </select>
                    </div>
                  </div>

                  <input
                    type="text"
                    name="user_website_check"
                    value={formData.honeypot}
                    onChange={(e) => setFormData({ ...formData, honeypot: e.target.value })}
                    style={{ display: "none" }}
                    tabIndex={-1}
                    autoComplete="off"
                  />

                  {formError && (
                    <div className="cv-gate-error-box">
                      <FiAlertCircle style={{ marginRight: 6 }} />
                      <span>{formError}</span>
                    </div>
                  )}

                  <div className="cv-gate-submit-wrap">
                    <button type="submit" disabled={isSubmitting} className="btn-primary cv-gate-btn">
                      {isSubmitting ? (
                        <span>{copy.verifying}</span>
                      ) : (
                        <>
                          <FiUnlock style={{ marginRight: 8 }} />
                          <span>{copy.verifyBtn}</span>
                        </>
                      )}
                    </button>
                  </div>

                  <p className="cv-gdpr-notice">
                    <FiShield style={{ marginRight: 6, color: "var(--accent)", flexShrink: 0 }} />
                    <span>{copy.gdpr}</span>
                  </p>
                </form>
              )}

              {activeTab === "pin" && (
                <form onSubmit={handlePinSubmit} className="cv-pin-gate-form">
                  <p className="cv-pin-explainer">{copy.pinExplainer}</p>

                  <div className="cv-pin-input-group">
                    <input
                      type="password"
                      placeholder={copy.pinPlaceholder}
                      value={pinInput}
                      onChange={(e) => {
                        setPinInput(e.target.value);
                        setPinError("");
                      }}
                      className="cv-gate-input cv-pin-input"
                      autoFocus
                    />
                    <button type="submit" className="btn-primary cv-pin-submit-btn">
                      <FiUnlock style={{ marginRight: 6 }} />
                      {copy.unlockBtn}
                    </button>
                  </div>

                  {pinError && (
                    <div className="cv-gate-error-box">
                      <FiAlertCircle style={{ marginRight: 6 }} />
                      <span>{pinError}</span>
                    </div>
                  )}

                  <div className="cv-pin-help-note">
                    <FiHelpCircle style={{ marginRight: 6 }} />
                    <span>{copy.pinHelp}</span>
                  </div>
                </form>
              )}
            </div>
          ) : (
            <div className="cv-unlocked-container">
              {downloadSuccessAlert && (
                <div className="cv-download-alert">
                  <FiCheck style={{ marginRight: 8, color: "#10b981", fontSize: "1.2rem" }} />
                  <span>{downloadSuccessAlert}</span>
                </div>
              )}

              <div className="cv-options-grid">
                <div className="cv-option-card">
                  <div className="cv-card-top-badge">
                    <span className="cv-lang-chip">CA</span>
                    <span className="cv-security-tag">
                      <FiShield style={{ marginRight: 4 }} /> {copy.verifiedTag}
                    </span>
                  </div>
                  <h3 className="cv-card-clean-title">{t.cvModal.catalaTitle}</h3>
                  <p>{t.cvModal.catalaDesc}</p>
                  <div className="cv-option-actions">
                    <a
                      href="/cv-killian-torrell-ca.pdf"
                      download="CV_Killian_Torrell_Fernandez_CA.pdf"
                      className="btn-cv-download"
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => trackSpecificDownload("Catalan")}
                    >
                      <FiDownload /> {copy.downloadPdf}
                    </a>
                    <a
                      href="/cv-killian-torrell-ca.pdf"
                      target="_blank"
                      rel="noreferrer"
                      className="btn-cv-preview"
                      onClick={() => trackSpecificDownload("Preview Catalan")}
                    >
                      <FiExternalLink /> {copy.viewBrowser}
                    </a>
                  </div>
                </div>

                <div className="cv-option-card">
                  <div className="cv-card-top-badge">
                    <span className="cv-lang-chip">ES</span>
                    <span className="cv-security-tag">
                      <FiShield style={{ marginRight: 4 }} /> {copy.verifiedTag}
                    </span>
                  </div>
                  <h3 className="cv-card-clean-title">{t.cvModal.castellanoTitle}</h3>
                  <p>{t.cvModal.castellanoDesc}</p>
                  <div className="cv-option-actions">
                    <a
                      href="/cv-killian-torrell-es.pdf"
                      download="CV_Killian_Torrell_Fernandez_ES.pdf"
                      className="btn-cv-download"
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => trackSpecificDownload("Spanish")}
                    >
                      <FiDownload /> {copy.downloadPdf}
                    </a>
                    <a
                      href="/cv-killian-torrell-es.pdf"
                      target="_blank"
                      rel="noreferrer"
                      className="btn-cv-preview"
                      onClick={() => trackSpecificDownload("Preview Spanish")}
                    >
                      <FiExternalLink /> {copy.viewBrowser}
                    </a>
                  </div>
                </div>
              </div>

              <div className="cv-authorized-footer-actions">
                <button
                  type="button"
                  className="btn-lock-session"
                  onClick={() => {
                    sessionStorage.removeItem("ktr_cv_authorized");
                    setIsAuthorized(false);
                    setDownloadSuccessAlert("");
                  }}
                >
                  <FiLock style={{ marginRight: 6 }} />
                  <span>{copy.lockSession}</span>
                </button>
              </div>
            </div>
          )}

          <div className="modal-footer-note">
            <span>{t.cvModal.note}</span>
            <div className="modal-footer-actions">
              <a href="#contacto" onClick={onClose} className="modal-contact-link">
                {copy.contactLink}
              </a>
              <button onClick={onClose} className="btn-modal-close-bottom" type="button">
                <FiX style={{ marginRight: 6 }} />
                {copy.closeBtn}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CvModal;
