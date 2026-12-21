import { useState } from "react";
import { Link } from "react-router-dom";
import { FiMail, FiSend, FiCheck, FiBookOpen, FiArrowRight } from "react-icons/fi";
import { useApp } from "../context/AppContext";
import { translations } from "../translations/translations";

const sampleIssues = [
  {
    id: "auto-excel-python",
    title: "How I went from wasting hours in Excel to automating workflows with Python",
    date: "Issue #01 • Monday",
    preview:
      "In corporate IT and support environments, I watched teammates cross-check hundreds of agreement expiration dates by hand. I decided no repetitive task should ever be done twice when a 3-second script can solve it...",
    fullHint: "Read the full issue with code and architecture in the Newsletter section.",
  },
  {
    id: "sysadmin-to-developer",
    title: "From IT support and systems administration to developer: The hidden advantage",
    date: "Issue #02 • Monday",
    preview:
      "Many junior developers jump straight into JavaScript without understanding what happens under the hood. Working with server racks, Active Directory, and network cabling gave me a compass that helps me debug in minutes...",
    fullHint: "Read the full issue with real-world examples from MediaMarkt, Princess, and AENA.",
  },
  {
    id: "one-percent-rule",
    title: "The 1% rule: Shipping real projects while balancing work, studies, and life",
    date: "Issue #03 • Monday",
    preview:
      "While juggling morning internships, afternoon classes, and weekend shifts, I learned that 45 focused minutes every day beats burnout sprints. That steady momentum is what shipped my real-world software products...",
    fullHint: "Read the full issue on compound progress and daily focus blocks.",
  },
];

function Newsletter() {
  const [selectedIssue, setSelectedIssue] = useState(0);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const { lang } = useApp();
  const t = translations[lang] || translations.en;
  const current = sampleIssues[selectedIssue] || sampleIssues[0];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
    setTimeout(() => {
      setEmail("");
    }, 4000);
  };

  return (
    <section className="section newsletter-section" id="newsletter">
      <div className="section-header-left">
        <div className="section-kicker">
          <FiMail />
          <span>{t.newsletter.kicker}</span>
        </div>
        <h2 className="projects-title-v2">{t.newsletter.title}</h2>
        <p className="projects-description-v2">{t.newsletter.subtitle}</p>
      </div>

      <div className="newsletter-card-container">
        <div className="newsletter-tabs">
          {sampleIssues.map((issue, idx) => (
            <button
              key={issue.id}
              className={`newsletter-tab-btn ${selectedIssue === idx ? "active" : ""}`}
              onClick={() => setSelectedIssue(idx)}
            >
              <span className="newsletter-tab-date">{issue.date}</span>
              <span className="newsletter-tab-title">{issue.title}</span>
            </button>
          ))}
        </div>

        <div className="newsletter-preview-panel">
          <div className="newsletter-email-header">
            <div className="email-meta-sender">
              <div className="email-avatar-small">KT</div>
              <div>
                <strong>Killian Torrell</strong>
              </div>
            </div>
            <span className="email-badge-issue">{current.date}</span>
          </div>

          <h3 className="newsletter-preview-title">{current.title}</h3>

          <div className="newsletter-preview-body">
            <p>{current.preview}</p>
            <div className="newsletter-fade-overlay">
              <Link to="/newsletter" className="fade-hint-link">
                <FiBookOpen style={{ marginRight: 6 }} /> {current.fullHint}
              </Link>
            </div>
          </div>

          <div className="newsletter-view-all-cta">
            <Link to="/newsletter" className="btn-go-newsletter-page">
              <span>View all notes and full issues</span>
              <FiArrowRight style={{ marginLeft: 8 }} />
            </Link>
          </div>

          <form className="newsletter-subscribe-form" onSubmit={handleSubmit}>
            {submitted ? (
              <div className="newsletter-success-msg">
                <FiCheck style={{ color: "#10b981", fontSize: "1.2rem" }} />
                <span>{t.newsletter.success}</span>
              </div>
            ) : (
              <div className="subscribe-input-group">
                <input
                  type="email"
                  placeholder={t.newsletter.placeholder}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="subscribe-input"
                />
                <button type="submit" className="btn-primary subscribe-btn">
                  <FiSend style={{ marginRight: 6 }} />
                  {t.newsletter.subscribeBtn}
                </button>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

export default Newsletter;
