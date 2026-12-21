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

function CvModal({ isOpen, onClose }) {
  const { lang } = useApp();
  const t = translations[lang] || translations.en;

  // Session authorization state
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [activeTab, setActiveTab] = useState("recruiter"); // "recruiter" | "pin"

  // Recruiter form state
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    reason: "selection",
    honeypot: "",
  });

  // PIN quick access state
  const [pinInput, setPinInput] = useState("");
  const [pinError, setPinError] = useState("");

  // Loading & feedback state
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

  // Lock body scroll and close on Escape key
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
      setFormError("Please enter your full name, company, and contact email.");
      return;
    }

    if (formData.honeypot && formData.honeypot.trim() !== "") {
      sessionStorage.setItem("ktr_cv_authorized", "true");
      setIsAuthorized(true);
      return;
    }

    setIsSubmitting(true);

    try {
      const reasonsMap = {
        selection: "Hiring Process / Job Offer",
        consulting: "IT Consulting / Software Project",
        review: "Profile Review / Networking",
        other: "Other professional inquiry",
      };

      const reasonText = reasonsMap[formData.reason] || formData.reason;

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
      setDownloadSuccessAlert(
        "Access granted! You can now download or preview the resume version you prefer."
      );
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
      setDownloadSuccessAlert("PIN verified! Resume unlocked.");
    } else {
      setPinError(
        "Invalid PIN code. If you don't have one, identify yourself via the Company / Recruiter tab."
      );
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

    setDownloadSuccessAlert(
      `Download started (${version}). Thank you for your interest!`
    );
  };

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-content modal-content-secure" onClick={(e) => e.stopPropagation()}>
        {/* Close button */}
        <button
          className="modal-close-btn"
          onClick={onClose}
          aria-label="Close modal"
          type="button"
        >
          <FiX />
        </button>

        <div className="modal-scrollable-inner">
          {/* Header with security state */}
          <div className="modal-header">
            <div className={`modal-icon-badge ${isAuthorized ? "authorized" : "protected"}`}>
              {isAuthorized ? <FiUnlock /> : <FiLock />}
            </div>
            <h2>{isAuthorized ? "Resume Unlocked" : "Secure Resume Access"}</h2>
            <p>
              {isAuthorized
                ? "Select the resume version you would like to preview or download:"
                : "For privacy and GDPR personal data protection, the full resume is protected against anonymous downloads and bots."}
            </p>
          </div>

          {/* NOT AUTHORIZED: Verification form or PIN */}
          {!isAuthorized ? (
            <div className="cv-security-gate-wrapper">
              {/* Mode selector: Recruiter vs PIN */}
              <div className="cv-security-tabs">
                <button
                  type="button"
                  className={`cv-sec-tab ${activeTab === "recruiter" ? "active" : ""}`}
                  onClick={() => setActiveTab("recruiter")}
                >
                  <FiBriefcase style={{ marginRight: 6 }} />
                  <span>Company / Recruiter</span>
                </button>
                <button
                  type="button"
                  className={`cv-sec-tab ${activeTab === "pin" ? "active" : ""}`}
                  onClick={() => setActiveTab("pin")}
                >
                  <FiKey style={{ marginRight: 6 }} />
                  <span>PIN Access</span>
                </button>
              </div>

              {/* Tab 1: Professional Identification */}
              {activeTab === "recruiter" && (
                <form onSubmit={handleRecruiterSubmit} className="cv-recruiter-gate-form">
                  <div className="cv-gate-input-row">
                    <div className="cv-gate-field">
                      <label htmlFor="gate-name">
                        <FiUser style={{ marginRight: 6 }} />
                        Full Name *
                      </label>
                      <input
                        id="gate-name"
                        type="text"
                        required
                        placeholder="e.g. Laura Martinez"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="cv-gate-input"
                      />
                    </div>

                    <div className="cv-gate-field">
                      <label htmlFor="gate-company">
                        <FiBriefcase style={{ marginRight: 6 }} />
                        Company or Organization *
                      </label>
                      <input
                        id="gate-company"
                        type="text"
                        required
                        placeholder="e.g. Tech Talent / InnoLab"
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
                        Contact Email *
                      </label>
                      <input
                        id="gate-email"
                        type="email"
                        required
                        placeholder="laura@company.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="cv-gate-input"
                      />
                    </div>

                    <div className="cv-gate-field">
                      <label htmlFor="gate-reason">
                        <FiHelpCircle style={{ marginRight: 6 }} />
                        Reason for Inquiry
                      </label>
                      <select
                        id="gate-reason"
                        value={formData.reason}
                        onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                        className="cv-gate-select"
                      >
                        <option value="selection">Hiring Process / Job Offer</option>
                        <option value="consulting">Freelance Project / Consulting</option>
                        <option value="review">Profile Review / Networking</option>
                        <option value="other">Other professional inquiry</option>
                      </select>
                    </div>
                  </div>

                  {/* Anti-spam honeypot */}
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
                        <span>Verifying access...</span>
                      ) : (
                        <>
                          <FiUnlock style={{ marginRight: 8 }} />
                          <span>Verify & Unlock CV</span>
                        </>
                      )}
                    </button>
                  </div>

                  <p className="cv-gdpr-notice">
                    <FiShield style={{ marginRight: 6, color: "var(--accent)", flexShrink: 0 }} />
                    <span>
                      Your details are encrypted over HTTPS and never shared with third parties. I will receive an automated notification of your request.
                    </span>
                  </p>
                </form>
              )}

              {/* Tab 2: Quick PIN Access */}
              {activeTab === "pin" && (
                <form onSubmit={handlePinSubmit} className="cv-pin-gate-form">
                  <p className="cv-pin-explainer">
                    If we have already connected on LinkedIn, in an interview, or by phone and you have an access code, enter it below:
                  </p>

                  <div className="cv-pin-input-group">
                    <input
                      type="password"
                      placeholder="Enter PIN code..."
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
                      Unlock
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
                    <span>
                      Don't have a code? Use the Company / Recruiter tab to verify in 10 seconds.
                    </span>
                  </div>
                </form>
              )}
            </div>
          ) : (
            /* AUTHORIZED: CV Download Cards */
            <div className="cv-unlocked-container">
              {downloadSuccessAlert && (
                <div className="cv-download-alert">
                  <FiCheck style={{ marginRight: 8, color: "#10b981", fontSize: "1.2rem" }} />
                  <span>{downloadSuccessAlert}</span>
                </div>
              )}

              <div className="cv-options-grid">
                {/* Catalan Version */}
                <div className="cv-option-card">
                  <div className="cv-card-top-badge">
                    <span className="cv-lang-chip">CA</span>
                    <span className="cv-security-tag">
                      <FiShield style={{ marginRight: 4 }} /> Verified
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
                      <FiDownload /> Download PDF
                    </a>
                    <a
                      href="/cv-killian-torrell-ca.pdf"
                      target="_blank"
                      rel="noreferrer"
                      className="btn-cv-preview"
                      onClick={() => trackSpecificDownload("Preview Catalan")}
                    >
                      <FiExternalLink /> View in Browser
                    </a>
                  </div>
                </div>

                {/* Spanish Version */}
                <div className="cv-option-card">
                  <div className="cv-card-top-badge">
                    <span className="cv-lang-chip">ES</span>
                    <span className="cv-security-tag">
                      <FiShield style={{ marginRight: 4 }} /> Verified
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
                      <FiDownload /> Download PDF
                    </a>
                    <a
                      href="/cv-killian-torrell-es.pdf"
                      target="_blank"
                      rel="noreferrer"
                      className="btn-cv-preview"
                      onClick={() => trackSpecificDownload("Preview Spanish")}
                    >
                      <FiExternalLink /> View in Browser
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
                  <span>Lock CV session</span>
                </button>
              </div>
            </div>
          )}

          {/* Modal Footer */}
          <div className="modal-footer-note">
            <span>{t.cvModal.note}</span>
            <div className="modal-footer-actions">
              <a href="#contacto" onClick={onClose} className="modal-contact-link">
                Go to contact form
              </a>
              <button onClick={onClose} className="btn-modal-close-bottom" type="button">
                <FiX style={{ marginRight: 6 }} />
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CvModal;
