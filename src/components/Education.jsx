import { FiAward, FiBookOpen, FiGlobe } from "react-icons/fi";
import { VscAzure } from "react-icons/vsc";
import { SiCisco } from "react-icons/si";
import { useApp } from "../context/AppContext";
import { translations } from "../translations/translations";

const educationData = [
  {
    title: "Full-Stack Junior Web Developer with Java",
    institution: "TechTalent — Reus",
    period: "2024",
    type: "Intensive Specialized Bootcamp",
    description:
      "Hands-on full-stack software engineering training: service-oriented backend architecture with Java (Spring Boot), reactive frontends with React and JavaScript, RESTful APIs, and clean code practices.",
  },
  {
    title: "Higher Vocational Diploma: ASIX",
    subTitle: "Networked Computer Systems Administration",
    institution: "INS Baix Camp — Reus",
    period: "2018 – 2020",
    type: "Official Higher Degree",
    description:
      "Specialized in server administration (Windows Server, Debian/Ubuntu Linux), Active Directory, network services, cybersecurity, virtualization, relational databases, and PowerShell/Bash scripting.",
  },
  {
    title: "Vocational Diploma: SMX",
    subTitle: "Microcomputer Systems & Networks",
    institution: "INS Baix Camp — Reus",
    period: "2015 – 2017",
    type: "Official Technical Degree",
    description:
      "Hardware assembly, maintenance and diagnostics, structured cabling, local network configuration, and technical end-user support.",
  },
];

const certifications = [
  {
    name: "Microsoft Certified: Azure Fundamentals",
    code: "AZ-900",
    issuer: "Microsoft",
    icon: <VscAzure style={{ color: "#0078d4" }} />,
  },
  {
    name: "Microsoft Certified: Azure Data Fundamentals",
    code: "DP-900",
    issuer: "Microsoft",
    icon: <VscAzure style={{ color: "#0078d4" }} />,
  },
  {
    name: "Microsoft Certified: Azure AI Fundamentals",
    code: "AI-900",
    issuer: "Microsoft",
    icon: <VscAzure style={{ color: "#0078d4" }} />,
  },
  {
    name: "Microsoft Certified: Security, Compliance, and Identity Fundamentals",
    code: "SC-900",
    issuer: "Microsoft",
    icon: <VscAzure style={{ color: "#0078d4" }} />,
  },
  {
    name: "CISCO Networking Academy",
    code: "CCNA Module",
    issuer: "Cisco",
    icon: <SiCisco style={{ color: "#1ba0d7" }} />,
  },
  {
    name: "Adobe Photoshop CC",
    code: "Digital Design & Retouching",
    issuer: "Crehana",
    icon: <span style={{ fontWeight: 800, color: "#38bdf8" }}>Ps</span>,
  },
];

const languagesData = [
  { name: "Catalan", level: "Native", badge: "Primary language" },
  { name: "Spanish", level: "Native", badge: "Bilingual" },
  { name: "English", level: "B2 Professional", badge: "Technical & fluent" },
  {
    name: "French",
    level: "B1 Intermediate",
    badge: "Work experience in France & 4 years of French studies throughout secondary school",
  },
];

function Education() {
  const { lang } = useApp();
  const t = translations[lang] || translations.en;

  return (
    <section className="section education-section" id="formacion">
      <div className="section-header-left">
        <div className="section-kicker">
          <FiBookOpen />
          <span>{t.education.kicker}</span>
        </div>
        <h2 className="projects-title-v2">{t.education.title}</h2>
        <p className="projects-description-v2">{t.education.subtitle}</p>
      </div>

      <div className="education-grid">
        {/* Education Column */}
        <div className="education-column">
          <h3 className="column-title">
            <FiBookOpen style={{ marginRight: 8, color: "#38bdf8" }} />
            {t.education.degreesTitle}
          </h3>

          <div className="edu-cards-list">
            {educationData.map((item, index) => (
              <div key={index} className="edu-card">
                <div className="edu-card-top">
                  <span className="edu-type-badge">{item.type}</span>
                  <span className="edu-period">{item.period}</span>
                </div>
                <h4 className="edu-title">{item.title}</h4>
                {item.subTitle && <div className="edu-subtitle">{item.subTitle}</div>}
                <div className="edu-institution">{item.institution}</div>
                <p className="edu-description">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications & Languages Column */}
        <div className="certs-languages-column">
          <div className="certs-box">
            <h3 className="column-title">
              <FiAward style={{ marginRight: 8, color: "#facc15" }} />
              {t.education.certsTitle}
            </h3>
            <div className="certs-list">
              {certifications.map((cert, index) => (
                <div key={index} className="cert-item">
                  <div className="cert-icon-wrap">{cert.icon}</div>
                  <div className="cert-details">
                    <span className="cert-name">{cert.name}</span>
                    <span className="cert-meta">
                      {cert.code} • {cert.issuer}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="languages-box">
            <h3 className="column-title">
              <FiGlobe style={{ marginRight: 8, color: "#10b981" }} />
              {t.education.languagesTitle}
            </h3>
            <div className="languages-grid">
              {languagesData.map((item, index) => (
                <div key={index} className="lang-card">
                  <div className="lang-name">{item.name}</div>
                  <div className="lang-level">{item.level}</div>
                  <span className="lang-tag">{item.badge}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Education;
