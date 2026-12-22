import {
  SiReact,
  SiTypescript,
  SiJavascript,
  SiPython,
  SiTailwindcss,
  SiWordpress,
  SiCisco,
  SiPostgresql,
  SiDotnet,
  SiNextdotjs,
  SiGit,
  SiCloudflare,
  SiCloudflareworkers,
  SiRust,
  SiTauri,
  SiElectron,
  SiVite,
  SiStripe,
  SiPaddle,
  SiGithubactions,
  SiNodedotjs,
  SiSupabase,
  SiSqlite,
  SiVercel,
  SiResend,
} from "react-icons/si";
import { FaJava, FaLinux, FaWindows } from "react-icons/fa6";
import { VscAzure } from "react-icons/vsc";
import { FiServer, FiTerminal, FiShield } from "react-icons/fi";
import { useApp } from "../context/AppContext";
import { translations } from "../translations/translations";

function TechTicker() {
  const { lang } = useApp();
  const t = translations[lang] || translations.en;

  const sysAdminLabel =
    lang === "es"
      ? "Administración de Sistemas"
      : lang === "ca"
      ? "Administració de Sistemes"
      : "Systems Administration";

  const securityHeadersLabel =
    lang === "es"
      ? "Seguridad Web (CSP / HSTS / OAuth)"
      : lang === "ca"
      ? "Seguretat Web (CSP / HSTS / OAuth)"
      : "Web Security (CSP / HSTS / OAuth)";

  const skills = [
    // Flagship Stack: PitWindow & SpecLab Setups
    { name: "Cloudflare (Pages, DNS & Edge)", icon: <SiCloudflare style={{ color: "#f38020" }} /> },
    { name: "Cloudflare Workers & D1", icon: <SiCloudflareworkers style={{ color: "#fb923c" }} /> },
    { name: "Rust", icon: <SiRust style={{ color: "#f97316" }} /> },
    { name: "Tauri 2", icon: <SiTauri style={{ color: "#24c8db" }} /> },
    { name: "Electron", icon: <SiElectron style={{ color: "#47848f" }} /> },
    { name: "React 19", icon: <SiReact style={{ color: "#61dafb" }} /> },
    { name: "Vite", icon: <SiVite style={{ color: "#a855f7" }} /> },
    { name: "TypeScript", icon: <SiTypescript style={{ color: "#3178c6" }} /> },
    { name: "JavaScript", icon: <SiJavascript style={{ color: "#f7df1e" }} /> },
    { name: "Node.js", icon: <SiNodedotjs style={{ color: "#5fa04e" }} /> },
    { name: "Stripe", icon: <SiStripe style={{ color: "#635bff" }} /> },
    { name: "Paddle (Billing & Webhooks)", icon: <SiPaddle style={{ color: "#facc15" }} /> },
    { name: "Resend (Transactional Email)", icon: <SiResend style={{ color: "var(--text-main)" }} /> },
    { name: "GitHub Actions (CI/CD)", icon: <SiGithubactions style={{ color: "#2088ff" }} /> },
    { name: securityHeadersLabel, icon: <FiShield style={{ color: "#10b981" }} /> },
    { name: "SQLite / D1 & PostgreSQL", icon: <SiSqlite style={{ color: "#38bdf8" }} /> },
    { name: "Supabase", icon: <SiSupabase style={{ color: "#3ecf8e" }} /> },
    { name: "Next.js", icon: <SiNextdotjs style={{ color: "var(--accent)" }} /> },
    { name: "Tailwind CSS", icon: <SiTailwindcss style={{ color: "#38bdf8" }} /> },
    { name: "Vercel", icon: <SiVercel style={{ color: "var(--text-main)" }} /> },
    // Core Full-Stack, Desktop & Enterprise Systems
    { name: "C# / .NET 8", icon: <SiDotnet style={{ color: "#512bd4" }} /> },
    { name: "Python", icon: <SiPython style={{ color: "#ffde57" }} /> },
    { name: "Java (Spring)", icon: <FaJava style={{ color: "#f89820" }} /> },
    { name: "Azure (AZ-900 / DP-900 / AI-900 / SC-900)", icon: <VscAzure style={{ color: "#0078d4" }} /> },
    { name: sysAdminLabel, icon: <FiServer style={{ color: "#38bdf8" }} /> },
    { name: "Active Directory", icon: <FaWindows style={{ color: "#00a4ef" }} /> },
    { name: "Cisco Networking (CCNA)", icon: <SiCisco style={{ color: "#1ba0d7" }} /> },
    { name: "Linux (Debian/Ubuntu)", icon: <FaLinux style={{ color: "#facc15" }} /> },
    { name: "WordPress & PHP", icon: <SiWordpress style={{ color: "#21759b" }} /> },
    { name: "Oracle SQL & Postgres", icon: <SiPostgresql style={{ color: "#336791" }} /> },
    { name: "PowerShell & Bash", icon: <FiTerminal style={{ color: "#4ade80" }} /> },
    { name: "Git & GitHub", icon: <SiGit style={{ color: "#f05032" }} /> },
  ];

  return (
    <section className="tech-ticker-section">
      <div className="tech-ticker-label">
        <span className="ticker-pulse-dot"></span>
        <span>{t.techTicker.label}</span>
      </div>
      <div className="tech-ticker-slider">
        <div className="tech-ticker-track">
          {skills.concat(skills).map((skill, index) => (
            <div key={index} className="tech-ticker-item">
              <span className="tech-ticker-icon">{skill.icon}</span>
              <span className="tech-ticker-text">{skill.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default TechTicker;
