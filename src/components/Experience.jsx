import { FiBriefcase, FiCalendar, FiMapPin, FiCheckCircle } from "react-icons/fi";

const experienceData = [
  {
    company: "AENA (Reus Airport)",
    location: "Reus, Tarragona",
    role: "IT Systems Technician / Corporate IT Support",
    period: "August 2026",
    badge: "Airport IT Support",
    description:
      "Technical support and workstation & infrastructure administration within a high-security, mission-critical airport environment.",
    highlights: [
      "Tier 1/2 IT support and fast incident resolution for operational and administrative airport staff.",
      "User, device, and permission management via Active Directory under strict corporate security policies.",
      "Configuration and troubleshooting of corporate proxy access and enterprise software licensing.",
      "Preventive maintenance, diagnostics, and replacement of workstations, monitors, and networked printers.",
      "Management of internal corporate applications (SIPA) and restricted software deployment support.",
    ],
    tech: ["Active Directory", "Windows Server", "SIPA", "Corporate Proxy", "Helpdesk L1/L2", "Hardware"],
  },
  {
    company: "AEQT (Tarragona Chemical Business Association)",
    location: "Tarragona",
    role: "Multimedia Technician & Web Developer",
    period: "October 2024 – October 2025",
    badge: "1 year",
    description:
      "Frontend/backend development of the institutional portal, internal workflow automation with Python, and end-to-end multimedia production.",
    highlights: [
      "Ongoing development, updates, and maintenance of the institutional web portal on WordPress CMS.",
      "Frontend and backend enhancements using HTML5, CSS3, JavaScript, PHP, and React.",
      "Built Python and PowerShell automation scripts to track and audit internal agreement expiration dates.",
      "Managed corporate social channels (LinkedIn, X/Twitter, Instagram, YouTube) and analytics with Metricool.",
      "Produced graphic assets (Adobe Suite) and video edits (Premiere, DaVinci Resolve) for press releases.",
      "Monitored web performance, QoE/QoS optimization, and audience analytics with Google Analytics and Matomo.",
    ],
    tech: ["WordPress", "PHP", "React", "Python", "PowerShell", "Google Analytics", "Metricool", "Adobe Suite"],
  },
  {
    company: "MediaMarkt",
    location: "Tarragona",
    role: "IT Support & Hardware Repair Technician",
    period: "August 2023 – February 2024",
    badge: "7 months",
    description:
      "End-to-end hardware diagnostics and repair, direct customer technical advising, and custom workshop software development.",
    highlights: [
      "Technical diagnostics and repair of smartphones, desktops, laptops, and consumer electronics.",
      "Direct customer service, technical consulting, and end-to-end work-order lifecycle management.",
      "Developed an internal tool to streamline spare-parts stock control for the services department.",
    ],
    tech: ["Hardware Diagnostics", "Internal Software", "Stock Management", "Customer Support"],
  },
  {
    company: "Princess Hotels & Resorts",
    location: "Reus, Tarragona",
    role: "IT Technician / Corporate Helpdesk",
    period: "September 2022 – December 2022",
    badge: "3 months",
    description:
      "Corporate IT helpdesk support, global Active Directory identity management, automated IT billing audits, and network infrastructure.",
    highlights: [
      "Managed Active Directory access control (users, permissions, and security groups) across international hotel properties.",
      "On-site and remote headquarters helpdesk resolving display, software, office suite, and network incidents.",
      "Audited IT invoices using automated PDF reading and verification software.",
      "Preventive maintenance, POS terminal support, IP telephony, VLAN segmentation, and Oracle SQL queries.",
      "Built an internal software utility to speed up logging and tracking technical support tickets.",
      "Coordinated IT hardware relocation during the move to new corporate headquarters.",
    ],
    tech: ["Active Directory", "IT Helpdesk", "Billing Audit", "Oracle SQL", "VLANs", "POS Systems"],
  },
  {
    company: "Plateforme des Aidants",
    location: "Angoulême, France",
    role: "Web Developer & Multimedia Manager",
    period: "April 2022 – July 2022",
    badge: "International Experience",
    description:
      "International work placement in France: WordPress web development, institutional rebranding, print design, and multimedia content.",
    highlights: [
      "Frontend development and maintenance of two corporate websites using WordPress CMS, PHP, and JavaScript.",
      "Actively contributed to the full visual rebranding of the association and a partner organization.",
      "Designed posters, brochures, and promotional assets in Canva alongside a teammate for public campaigns.",
      "Edited videos and social media creatives (LinkedIn & Instagram) to grow institutional reach.",
      "Provided technical support and represented the organization at public talks and community events.",
    ],
    tech: ["WordPress", "Rebranding", "Canva", "Video Editing", "Social Media", "French B1"],
  },
  {
    company: "Activa Mutua",
    location: "Reus, Tarragona",
    role: "IT Technician / Systems Support (Internship)",
    period: "November 2019 – April 2020",
    badge: "Systems Internship",
    description:
      "Tier 1 IT helpdesk support, structured network patching and cabling, and full IT warehouse inventory management.",
    highlights: [
      "Tier 1 helpdesk and direct user support solving office suite, corporate software, and peripheral issues.",
      "Network patching and rack management: verifying and rewiring Ethernet ports across patch panels and server racks.",
      "Managed IT warehouse inventory: cataloged desktops, All-in-Ones, laptops, displays, and accessories in SQL/Excel.",
      "Preventive workstation maintenance, Active Directory account management, and Oracle SQL database queries.",
    ],
    tech: ["Helpdesk L1", "Network Cabling & Racks", "IT Inventory", "Oracle SQL", "Active Directory"],
  },
  {
    company: "Andrés Pintaluba S.A.",
    location: "Reus, Tarragona",
    role: "IT Support Technician (Internship)",
    period: "May 2016 – November 2016",
    badge: "SMX Internship",
    description:
      "Vocational IT internship focused on microcomputing, hardware troubleshooting, office helpdesk, and workstation deployment.",
    highlights: [
      "On-site IT helpdesk across corporate headquarters resolving display, office software, file access, and app issues.",
      "Mass disk cloning, OS imaging, and workstation provisioning for incoming staff.",
      "Preventive hardware maintenance, diagnostics, and component/peripheral replacement.",
    ],
    tech: ["Office Helpdesk", "Hardware & Displays", "Disk Cloning", "PC Provisioning", "SMX"],
  },
];

function Experience({ onOpenCvModal }) {
  return (
    <section className="section experience-section" id="experiencia">
      <div className="section-header-row">
        <div className="section-header-text">
          <div className="section-kicker">
            <FiBriefcase />
            <span>Career Path</span>
          </div>
          <h2 className="section-title">Work Experience</h2>
          <p className="section-subtitle">
            Organizations, corporate IT support roles, and software engineering teams where I've delivered value.
          </p>
        </div>

        {onOpenCvModal && (
          <div className="experience-controls">
            <button onClick={onOpenCvModal} className="btn-secondary btn-sm">
              Download Full CV
            </button>
          </div>
        )}
      </div>

      <div className="timeline-container">
        {experienceData.map((job, index) => (
          <article key={index} className="timeline-card">
            <div className="timeline-marker">
              <span className="timeline-dot"></span>
              {index < experienceData.length - 1 && <span className="timeline-line"></span>}
            </div>

            <div className="timeline-content">
              <div className="timeline-header">
                <div className="timeline-title-group">
                  <h3 className="timeline-role">{job.role}</h3>
                  <h4 className="timeline-company">{job.company}</h4>
                </div>
                <div className="timeline-meta">
                  <span className="timeline-period">
                    <FiCalendar style={{ marginRight: 6 }} /> {job.period}
                  </span>
                  <span className="timeline-location">
                    <FiMapPin style={{ marginRight: 4 }} /> {job.location}
                  </span>
                  {job.badge && <span className="timeline-badge">{job.badge}</span>}
                </div>
              </div>

              <p className="timeline-description">{job.description}</p>

              <ul className="timeline-highlights">
                {job.highlights.map((point, hIndex) => (
                  <li key={hIndex}>
                    <FiCheckCircle className="highlight-icon" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="timeline-tech-tags">
                {job.tech.map((t) => (
                  <span key={t} className="tech-tag">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Experience;
