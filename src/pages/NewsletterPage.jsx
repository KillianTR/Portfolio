import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  FiArrowLeft,
  FiMail,
  FiSend,
  FiClock,
  FiBookOpen,
  FiTag,
  FiX,
  FiShare2,
  FiCheckCircle,
} from "react-icons/fi";

export const newsletterArticles = [
  {
    id: "auto-excel-python",
    category: "automation",
    categoryLabel: "Automation & Python",
    date: "Issue #01 • Monday",
    readTime: "5 min read",
    title: "How I went from wasting hours in Excel to automating workflows with Python",
    excerpt:
      "In corporate IT and support environments, I watched teammates cross-check hundreds of agreement dates by hand. I decided no repetitive task should ever be done twice when a 3-second script can solve it.",
    intro:
      "The biggest enemy of office productivity isn't long meetings — it's invisible manual chores that everyone accepts as 'normal' simply because it's always been done that way.",
    sections: [
      {
        heading: "The daily pain of tracking contracts and expiration dates",
        text: "During my time at AEQT and in various IT support roles, I kept seeing the same pattern: massive spreadsheets holding hundreds of institutional agreements and contracts. Every week, someone had to open Excel, scroll row by row, mentally calculate days remaining, and send email reminders one by one.",
      },
      {
        heading: "Why manual processes inevitably break",
        text: "Doing this manually has two fatal flaws. First, opportunity cost: 4 to 6 hours every week lost to clerical work. Second, human error: one busy week is all it takes for a critical agreement to expire unnoticed.",
      },
      {
        heading: "The script that transformed the routine",
        text: "I built a Python script using Pandas and Openpyxl with a clean, resilient workflow:\n1. Automatically load the master spreadsheet without touching existing styles or formulas.\n2. Normalize inconsistent date formats.\n3. Classify urgency automatically: Critical (<15 days), Attention (<30 days), and Active.\n4. Generate a clean executive report and trigger automated alerts.",
        code: `# Snippet of the Python audit engine
import pandas as pd
from datetime import datetime

def audit_expirations(excel_path):
    df = pd.read_excel(excel_path)
    today = datetime.now()

    # Normalize dates and compute remaining days
    df['End_Date'] = pd.to_datetime(df['End_Date'], errors='coerce')
    df['Days_Left'] = (df['End_Date'] - today).dt.days

    # Filter contracts expiring within 30 days
    urgent = df[df['Days_Left'].between(0, 30)].sort_values(by='Days_Left')
    return urgent[['Organization', 'Agreement', 'End_Date', 'Days_Left']]`,
      },
      {
        heading: "The real lesson: IT as a value multiplier",
        text: "Writing 50 lines of Python didn't just save hundreds of hours a year — it changed how non-technical teams saw IT. We stopped being 'the people who fix printers' and became strategic partners removing real friction. If you repeat the exact same task three times, automate it.",
      },
    ],
    takeaway:
      "The best automation isn't the most complex one — it's the one that removes a real daily frustration for the people you work with.",
  },
  {
    id: "sysadmin-to-developer",
    category: "career",
    categoryLabel: "Systems to Dev",
    date: "Issue #02 • Monday",
    readTime: "6 min read",
    title: "From IT support and systems administration to developer: The hidden advantage",
    excerpt:
      "Many junior developers jump straight into JavaScript without understanding what happens under the hood. Working with server racks, Active Directory, and network cabling gave me a compass that helps me debug in minutes.",
    intro:
      "Bootcamps teach you to run `npm run build` and deploy to the cloud in one click. What they don't teach you is what to do when production returns a 502 Bad Gateway, DNS resolution breaks, or SSL certificates mismatch.",
    sections: [
      {
        heading: "The 'Black Box' syndrome",
        text: "For many new developers, infrastructure feels like a magic black box. The trouble hits in production: when a network drop, CORS block, firewall rule, or packet loss happens, troubleshooting stalls if your mental model stops at the last line of JavaScript.",
      },
      {
        heading: "The school of microcomputing and systems (SMX/ASIX)",
        text: "Working hands-on in IT support and systems administration at AENA, Princess Hotels, MediaMarkt, and Activa Mutua taught me things no frontend course covers:\n• At MediaMarkt: isolating faults down to the hardware layer.\n• At Princess Hotels & Activa Mutua: patching racks, segmenting VLANs, and managing identities in Active Directory.\n• At AENA: navigating strict security policies, corporate proxies, and understanding every open port as an attack surface.",
      },
      {
        heading: "How infrastructure makes you a better software engineer",
        text: "When I build a React UI, Rust desktop app, or backend API, I don't think only about syntax — I think about the physical journey of data: socket latency, payload size, HTTP headers, and memory footprint.",
      },
    ],
    takeaway:
      "A developer who understands networks and systems rarely gets stuck on a mysterious bug — they know which layer of the stack to inspect.",
  },
  {
    id: "one-percent-rule",
    category: "productivity",
    categoryLabel: "Productivity & Mindset",
    date: "Issue #03 • Monday",
    readTime: "4 min read",
    title: "The 1% rule: Shipping real projects while balancing work, studies, and life",
    excerpt:
      "While juggling morning internships, afternoon classes, and weekend shifts, I learned that 45 focused minutes every day beats burnout sprints.",
    intro:
      "The most common myth in tech is thinking: 'Once I have a free month, I'll build my dream app.' That perfect month never arrives. Real life always fills the calendar.",
    sections: [
      {
        heading: "The myth of infinite free time",
        text: "In 2019 I worked morning internships from 8:00 to 14:00, attended technical classes in the afternoon, and worked weekends to fund my studies. I had virtually zero spare hours.",
      },
      {
        heading: "The sacred 45-minute block",
        text: "Instead of exhausting 10-hour Sunday marathons, I switched to one sacred 45-minute daily block — no phone, no distractions, dedicated strictly to shipping one small step forward.",
      },
      {
        heading: "The power of compound progress",
        text: "Those daily 45-minute blocks grew into real shipped products — from Assetto Corsa telemetry HUDs to PitWindow and SpecLab Setups. Getting 1% better every day compounds into 37x growth over a year (1.01^365 = 37.8). Quiet consistency always beats fleeting motivation.",
      },
    ],
    takeaway:
      "Don't wait for free time to code — protect one 45-minute block today. Daily momentum is the strongest engine you have.",
  },
];

function NewsletterPage() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [modalEmail, setModalEmail] = useState("");
  const [modalSubmitted, setModalSubmitted] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const categories = [
    { id: "all", label: "All Issues" },
    { id: "automation", label: "Automation & Python" },
    { id: "career", label: "Systems to Dev" },
    { id: "productivity", label: "Productivity & Mindset" },
  ];

  const filteredArticles =
    selectedCategory === "all"
      ? newsletterArticles
      : newsletterArticles.filter((a) => a.category === selectedCategory);

  const handleSubscribe = (e, isModal = false) => {
    e.preventDefault();
    if (isModal) {
      if (!modalEmail) return;
      setModalSubmitted(true);
      setTimeout(() => setModalEmail(""), 3500);
    } else {
      if (!email) return;
      setSubmitted(true);
      setTimeout(() => setEmail(""), 3500);
    }
  };

  const handleShare = (article) => {
    const shareUrl = window.location.origin + "/newsletter#" + article.id;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    }
  };

  useEffect(() => {
    if (selectedArticle) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [selectedArticle]);

  return (
    <section className="page page-newsletter-custom">
      <div className="recommendations-back-wrap">
        <Link to="/" className="btn-back-home">
          <FiArrowLeft className="btn-back-icon" />
          <span>Back to home</span>
        </Link>
      </div>

      <header className="newsletter-masthead">
        <div className="newsletter-frequency-badge">
          <span className="newsletter-pulse-dot" />
          <span>Thoughtful tech notes • Mondays at 08:00 AM</span>
        </div>

        <h1 className="newsletter-masthead-title">KTR Notes • From Systems to Code</h1>

        <p className="newsletter-masthead-subtitle">
          Honest reflections on IT systems, Python automation, building software in public, and the habit of improving 1% every day. No generic tutorials — real lessons from the trenches.
        </p>

        <div className="newsletter-hero-subscribe-card">
          <div className="subscribe-card-header">
            <FiMail className="subscribe-mail-icon" />
            <div>
              <h3>Subscribe for every new issue</h3>
              <p>Straight to your inbox on Mondays. Zero spam, practical lessons only, one-click unsubscribe.</p>
            </div>
          </div>

          <form onSubmit={(e) => handleSubscribe(e, false)} className="newsletter-form-modern">
            {submitted ? (
              <div className="newsletter-success-alert">
                <FiCheckCircle className="success-icon" />
                <span>Subscription confirmed! I'll notify you when the next issue goes live.</span>
              </div>
            ) : (
              <div className="newsletter-input-row">
                <input
                  type="email"
                  placeholder="your.email@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="newsletter-email-input"
                />
                <button type="submit" className="btn-primary newsletter-submit-btn">
                  <FiSend style={{ marginRight: 6 }} />
                  Join the list
                </button>
              </div>
            )}
            <p className="newsletter-privacy-hint">
              I respect your privacy. Your email is used exclusively for this newsletter.
            </p>
          </form>
        </div>
      </header>

      <div className="newsletter-filter-bar">
        {categories.map((cat) => (
          <button
            key={cat.id}
            className={`filter-chip ${selectedCategory === cat.id ? "active" : ""}`}
            onClick={() => setSelectedCategory(cat.id)}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div className="newsletter-articles-grid">
        {filteredArticles.map((article) => (
          <article key={article.id} className="newsletter-article-card" id={article.id}>
            <div className="article-card-meta">
              <span className="article-category-pill">
                <FiTag style={{ marginRight: 4 }} />
                {article.categoryLabel}
              </span>
              <span className="article-meta-dot">•</span>
              <span className="article-read-time">
                <FiClock style={{ marginRight: 4 }} />
                {article.readTime}
              </span>
              <span className="article-meta-dot">•</span>
              <span className="article-date-text">{article.date}</span>
            </div>

            <h2 className="article-card-title">{article.title}</h2>
            <p className="article-card-excerpt">{article.excerpt}</p>

            <div className="article-card-footer">
              <button
                className="btn-read-article"
                onClick={() => setSelectedArticle(article)}
              >
                <FiBookOpen style={{ marginRight: 6 }} />
                Read full issue →
              </button>

              <button
                className="btn-share-article"
                onClick={() => handleShare(article)}
                title="Copy article link"
              >
                <FiShare2 />
                <span>{copiedLink ? "Copied" : "Share"}</span>
              </button>
            </div>
          </article>
        ))}
      </div>

      {selectedArticle && (
        <div className="article-reader-backdrop" onClick={() => setSelectedArticle(null)}>
          <div
            className="article-reader-modal"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
          >
            <div className="article-reader-topbar">
              <button
                className="btn-close-reader"
                onClick={() => setSelectedArticle(null)}
                aria-label="Close article"
              >
                <FiArrowLeft style={{ marginRight: 6 }} />
                <span>Back to list</span>
              </button>

              <div className="reader-topbar-actions">
                <button
                  className="btn-share-reader"
                  onClick={() => handleShare(selectedArticle)}
                  title="Copy link"
                >
                  <FiShare2 style={{ marginRight: 6 }} />
                  {copiedLink ? "Link copied!" : "Share"}
                </button>
                <button
                  className="btn-close-reader-icon"
                  onClick={() => setSelectedArticle(null)}
                >
                  <FiX />
                </button>
              </div>
            </div>

            <article className="article-reader-content">
              <header className="reader-article-header">
                <div className="reader-meta-row">
                  <span className="article-category-pill">{selectedArticle.categoryLabel}</span>
                  <span>•</span>
                  <span>{selectedArticle.date}</span>
                  <span>•</span>
                  <span>{selectedArticle.readTime}</span>
                </div>
                <h1 className="reader-title">{selectedArticle.title}</h1>
                <p className="reader-intro">{selectedArticle.intro}</p>
                <div className="reader-author-badge">
                  <div className="author-avatar-chip">KT</div>
                  <div>
                    <strong>Killian Torrell</strong>
                    <span className="author-role-sub">Full-Stack Web Developer & Systems Builder</span>
                  </div>
                </div>
              </header>

              <hr className="reader-divider" />

              <div className="reader-body">
                {selectedArticle.sections.map((sec, idx) => (
                  <section key={idx} className="reader-section-block">
                    <h2>{sec.heading}</h2>
                    <p>{sec.text}</p>
                    {sec.code && (
                      <div className="reader-code-wrapper">
                        <pre>
                          <code>{sec.code}</code>
                        </pre>
                      </div>
                    )}
                  </section>
                ))}

                {selectedArticle.takeaway && (
                  <div className="reader-takeaway-box">
                    <h4>💡 Key takeaway:</h4>
                    <p>"{selectedArticle.takeaway}"</p>
                  </div>
                )}
              </div>

              <div className="reader-bottom-subscribe">
                <h3>Found this issue helpful?</h3>
                <p>I share practical engineering notes every Monday. Subscribe for free:</p>

                <form onSubmit={(e) => handleSubscribe(e, true)} className="reader-sub-form">
                  {modalSubmitted ? (
                    <div className="newsletter-success-alert">
                      <FiCheckCircle className="success-icon" />
                      <span>You're in! See you next Monday.</span>
                    </div>
                  ) : (
                    <div className="newsletter-input-row">
                      <input
                        type="email"
                        placeholder="your.email@example.com"
                        value={modalEmail}
                        onChange={(e) => setModalEmail(e.target.value)}
                        required
                        className="newsletter-email-input"
                      />
                      <button type="submit" className="btn-primary newsletter-submit-btn">
                        <FiSend style={{ marginRight: 6 }} />
                        Subscribe
                      </button>
                    </div>
                  )}
                </form>
              </div>
            </article>
          </div>
        </div>
      )}
    </section>
  );
}

export default NewsletterPage;
