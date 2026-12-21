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
import { useApp } from "../context/AppContext";

export const newsletterArticles = {
  en: [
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

    df['End_Date'] = pd.to_datetime(df['End_Date'], errors='coerce')
    df['Days_Left'] = (df['End_Date'] - today).dt.days

    urgent = df[df['Days_Left'].between(0, 30)].sort_values(by='Days_Left')
    return urgent[['Organization', 'Agreement', 'End_Date', 'Days_Left']]`,
        },
        {
          heading: "The real lesson: IT as a value multiplier",
          text: "Writing 50 lines of Python didn't just save hundreds of hours a year — it changed how non-technical teams saw IT. If you repeat the exact same task three times, automate it.",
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
          text: "Working hands-on in IT support and systems administration at AENA, Princess Hotels, MediaMarkt, and Activa Mutua taught me things no frontend course covers: isolating hardware faults, patching racks, segmenting VLANs, Active Directory security groups, and corporate proxies.",
        },
        {
          heading: "How infrastructure makes you a better software engineer",
          text: "When I build a React UI, Rust desktop app, or backend API, I think about the physical journey of data: socket latency, payload size, HTTP headers, and memory footprint.",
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
          heading: "The sacred 45-minute block",
          text: "Instead of exhausting 10-hour Sunday marathons, I switched to one sacred 45-minute daily block — no phone, no distractions, dedicated strictly to shipping one small step forward.",
        },
        {
          heading: "The power of compound progress",
          text: "Those daily 45-minute blocks grew into real shipped products — from Assetto Corsa telemetry HUDs to PitWindow and SpecLab Setups. Getting 1% better every day compounds into 37x growth over a year (1.01^365 = 37.8).",
        },
      ],
      takeaway:
        "Don't wait for free time to code — protect one 45-minute block today. Daily momentum is the strongest engine you have.",
    },
  ],
  es: [
    {
      id: "auto-excel-python",
      category: "automation",
      categoryLabel: "Automatización & Python",
      date: "Edición #01 • Lunes",
      readTime: "5 min de lectura",
      title: "Cómo pasé de perder horas en Excel a automatizar procesos con Python",
      excerpt:
        "En entornos corporativos y soporte técnico vi a compañeros contrastar cientos de fechas de convenios a mano. Decidí que ninguna tarea repetitiva debía hacerse dos veces si un script podía resolverla en 3 segundos.",
      intro:
        "El mayor enemigo de la productividad en una oficina no son las reuniones largas: son las tareas invisibles que todo el mundo asume como 'normales' simplemente porque siempre se han hecho así.",
      sections: [
        {
          heading: "El dolor cotidiano de los convenios y vencimientos",
          text: "Durante mi etapa en AEQT y en distintos puestos de soporte, me encontré con un patrón recurrente: hojas de cálculo gigantescas con cientos de convenios institucionales, colaboraciones y contratos. Cada semana, una persona del equipo tenía que revisar fila por fila las fechas de vencimiento.",
        },
        {
          heading: "El script que cambió la rutina",
          text: "Decidí crear un script en Python utilizando Pandas y Openpyxl para normalizar fechas, clasificar urgencias y generar avisos automáticos.",
          code: `# Fragmento del motor de auditoría en Python
import pandas as pd
from datetime import datetime

def auditar_vencimientos(ruta_excel):
    df = pd.read_excel(ruta_excel)
    hoy = datetime.now()
    df['Fecha_Fin'] = pd.to_datetime(df['Fecha_Fin'], errors='coerce')
    df['Dias_Restantes'] = (df['Fecha_Fin'] - hoy).dt.days
    urgentes = df[df['Dias_Restantes'].between(0, 30)].sort_values(by='Dias_Restantes')
    return urgentes[['Entidad', 'Convenio', 'Fecha_Fin', 'Dias_Restantes']]`,
        },
      ],
      takeaway:
        "La mejor automatización no es la más sofisticada tecnológicamente, sino la que elimina de raíz una frustración real de las personas con las que trabajas.",
    },
    {
      id: "sysadmin-to-developer",
      category: "career",
      categoryLabel: "De Sistemas a Dev",
      date: "Edición #02 • Lunes",
      readTime: "6 min de lectura",
      title: "De soporte informático y sistemas a desarrollador: La ventaja oculta",
      excerpt:
        "Muchos juniors se lanzan a picar JavaScript sin entender qué ocurre tras la pantalla. Haber pasado por racks, Active Directory y cables de red me dio la brújula que hoy me hace resolver bugs en minutos.",
      intro:
        "En los bootcamps te enseñan a desplegar con un clic, pero entender redes, DNS, SSL y sistemas te da una ventaja enorme cuando algo falla en producción.",
      sections: [
        {
          heading: "La escuela de la microinformática y los sistemas (SMX/ASIX)",
          text: "Haber pasado por el soporte técnico de campo y la administración de sistemas en AENA, Princess Hotels, MediaMarkt y Activa Mutua me enseñó a diagnosticar problemas desde el hardware y la red hasta la capa de aplicación.",
        },
      ],
      takeaway:
        "Un desarrollador que entiende de redes y sistemas nunca se queda bloqueado con un bug misterioso: simplemente sabe en qué capa buscar la respuesta.",
    },
    {
      id: "one-percent-rule",
      category: "productivity",
      categoryLabel: "Productividad & Mentalidad",
      date: "Edición #03 • Lunes",
      readTime: "4 min de lectura",
      title: "La regla del 1%: Construir proyectos reales compaginando trabajo, estudio y vida",
      excerpt:
        "Cuando compaginaba prácticas por la mañana, clases por la tarde y fines de semana trabajando, aprendí que la constancia de 45 minutos al día vence a los sprints de agotamiento.",
      intro:
        "El mes libre perfecto nunca llega. La constancia diaria de 45 minutos enfocados es lo que convierte ideas en productos reales en producción.",
      sections: [
        {
          heading: "Los frutos del interés compuesto",
          text: "De esos bloques diarios nacieron proyectos reales como PitWindow, SpecLab Setups y mis HUDs de telemetría. Mejorar un 1% cada día te hace 37 veces mejor en un año (1.01^365 = 37.8).",
        },
      ],
      takeaway:
        "No busques tiempo libre para programar: haz hueco para un bloque de 45 minutos hoy.",
    },
  ],
  ca: [
    {
      id: "auto-excel-python",
      category: "automation",
      categoryLabel: "Automatització & Python",
      date: "Edició #01 • Dilluns",
      readTime: "5 min de lectura",
      title: "Com vaig passar de perdre hores a Excel a automatitzar processos amb Python",
      excerpt:
        "En entorns corporatius i suport tècnic vaig veure companys contrastar centenars de dates de convenis a mà. Vaig decidir que cap tasca repetitiva s'havia de fer dues vegades si un script podia resoldre-la en 3 segons.",
      intro:
        "El pitjor enemic de la productivitat a una oficina no són les reunions llargues: són les tasques invisibles que tothom assumeix com a 'normals' simplement perquè sempre s'han fet així.",
      sections: [
        {
          heading: "L'script que va canviar la rutina",
          text: "Vaig crear un script en Python amb Pandas i Openpyxl per normalitzar dates, classificar urgències i generar avisos automàtics en segons.",
          code: `# Fragment del motor d'auditoria en Python
import pandas as pd
from datetime import datetime

def auditar_venciments(ruta_excel):
    df = pd.read_excel(ruta_excel)
    avui = datetime.now()
    df['Data_Fi'] = pd.to_datetime(df['Data_Fi'], errors='coerce')
    df['Dies_Restants'] = (df['Data_Fi'] - avui).dt.days
    urgents = df[df['Dies_Restants'].between(0, 30)].sort_values(by='Dies_Restants')
    return urgents[['Entitat', 'Conveni', 'Data_Fi', 'Dies_Restants']]`,
        },
      ],
      takeaway:
        "La millor automatització no és la més sofisticada tecnològicament, sinó la que elimina d'arrel una frustració real de les persones amb qui treballes.",
    },
    {
      id: "sysadmin-to-developer",
      category: "career",
      categoryLabel: "De Sistemes a Dev",
      date: "Edició #02 • Dilluns",
      readTime: "6 min de lectura",
      title: "De suport informàtic i sistemes a desenvolupador: L'avantatge ocult",
      excerpt:
        "Molts juniors es llancen a picar JavaScript sense entendre què passa rere la pantalla. Haver passat per racks, Active Directory i cables de xarxa em va donar la brúixola que avui em fa resoldre bugs en minuts.",
      intro:
        "Entendre xarxes, DNS, SSL i sistemes et dona un avantatge enorme quan alguna cosa falla a producció.",
      sections: [
        {
          heading: "L'escola de la microinformàtica i els sistemes (SMX/ASIX)",
          text: "Haver passat pel suport tècnic de camp i l'administració de sistemes a AENA, Princess Hotels, MediaMarkt i Activa Mútua em va ensenyar a diagnosticar problemes des del maquinari fins a la capa d'aplicació.",
        },
      ],
      takeaway:
        "Un desenvolupador que entén de xarxes i sistemes mai no es queda blocat amb un bug misteriós: simplement sap a quina capa buscar la resposta.",
    },
    {
      id: "one-percent-rule",
      category: "productivity",
      categoryLabel: "Productivitat & Mentalitat",
      date: "Edició #03 • Dilluns",
      readTime: "4 min de lectura",
      title: "La regla de l'1%: Construir projectes reals compaginant feina, estudi i vida",
      excerpt:
        "Quan compaginava pràctiques al matí, classes a la tarda i caps de setmana treballant, vaig aprendre que la constància de 45 minuts al dia venç els esprints d'esgotament.",
      intro:
        "El mes lliure perfecte mai arriba. La constància diària de 45 minuts enfocats és el que converteix idees en productes reals en producció.",
      sections: [
        {
          heading: "Els fruits de l'interès compost",
          text: "D'aquests blocs diaris van néixer productes reals com PitWindow, SpecLab Setups i els meus HUDs de telemetria. Millorar un 1% cada dia et fa 37 vegades millor en un any (1.01^365 = 37.8).",
        },
      ],
      takeaway:
        "No busquis temps lliure per programar: fes lloc per a un bloc de 45 minuts avui.",
    },
  ],
};

const pageUi = {
  en: {
    back: "Back to home",
    freq: "Thoughtful tech notes • Mondays at 08:00 AM",
    title: "KTR Notes • From Systems to Code",
    subtitle: "Honest reflections on IT systems, Python automation, building software in public, and the habit of improving 1% every day.",
    subTitle: "Subscribe for every new issue",
    subDesc: "Straight to your inbox on Mondays. Zero spam, practical lessons only, one-click unsubscribe.",
    subSuccess: "Subscription confirmed! I'll notify you when the next issue goes live.",
    emailPlaceholder: "your.email@example.com",
    joinBtn: "Join the list",
    privacy: "I respect your privacy. Your email is used exclusively for this newsletter.",
    all: "All Issues",
    auto: "Automation & Python",
    career: "Systems to Dev",
    prod: "Productivity & Mindset",
    readFull: "Read full issue →",
    copyLink: "Copy article link",
    copied: "Copied",
    share: "Share",
    backList: "Back to list",
    linkCopied: "Link copied!",
    roleSub: "Full-Stack Web Developer & Systems Builder",
    takeawayTitle: "💡 Key takeaway:",
    helpfulTitle: "Found this issue helpful?",
    helpfulDesc: "I share practical engineering notes every Monday. Subscribe for free:",
    modalSuccess: "You're in! See you next Monday.",
    subscribe: "Subscribe",
  },
  es: {
    back: "Volver al inicio",
    freq: "Edición reflexiva cada lunes • 08:00 AM",
    title: "KTR Notes • De Sistemas a Código",
    subtitle: "Reflexiones sinceras sobre microinformática, automatización con Python, desarrollo de software y el hábito de mejorar un 1% cada día.",
    subTitle: "Suscríbete para recibir cada nueva edición",
    subDesc: "Directo a tu correo cada lunes. Cero spam, solo aprendizajes prácticos y desuscripción en un clic.",
    subSuccess: "¡Suscripción confirmada! Te avisaré el próximo lunes con la siguiente edición.",
    emailPlaceholder: "tu.correo@ejemplo.com",
    joinBtn: "Unirme a la lista",
    privacy: "Respeto tu privacidad. Tu dirección se usará únicamente para esta newsletter.",
    all: "Todas las ediciones",
    auto: "Automatización & Python",
    career: "De Sistemas a Dev",
    prod: "Productividad & Mentalidad",
    readFull: "Leer edición completa →",
    copyLink: "Copiar enlace del artículo",
    copied: "Copiado",
    share: "Compartir",
    backList: "Volver a la lista",
    linkCopied: "¡Enlace copiado!",
    roleSub: "Desarrollador Web Full Stack & Técnico en Sistemas",
    takeawayTitle: "💡 Reflexión clave:",
    helpfulTitle: "¿Te ha aportado valor esta edición?",
    helpfulDesc: "Escribo una reflexión técnica y honesta cada lunes. Suscríbete gratis:",
    modalSuccess: "¡Listo! Te avisaré el próximo lunes.",
    subscribe: "Suscribirme",
  },
  ca: {
    back: "Tornar a l'inici",
    freq: "Edició reflexiva cada dilluns • 08:00 AM",
    title: "KTR Notes • De Sistemes a Codi",
    subtitle: "Reflexions sinceres sobre microinformàtica, automatització amb Python, desenvolupament de programari i l'hàbit de millorar un 1% cada dia.",
    subTitle: "Subscriu-te per rebre cada nova edició",
    subDesc: "Directe al teu correu cada dilluns. Zero spam, només aprenentatges pràctics i desubscripció en un clic.",
    subSuccess: "Subscripció confirmada! T'avisaré el proper dilluns amb la següent edició.",
    emailPlaceholder: "el.teu.correu@exemple.cat",
    joinBtn: "Unir-me a la llista",
    privacy: "Respecto la teva privadesa. La teva adreça s'utilitzarà exclusivament per a aquesta newsletter.",
    all: "Totes les edicions",
    auto: "Automatització & Python",
    career: "De Sistemes a Dev",
    prod: "Productivitat & Mentalitat",
    readFull: "Llegir edició completa →",
    copyLink: "Copiar enllaç de l'article",
    copied: "Copiat",
    share: "Compartir",
    backList: "Tornar a la llista",
    linkCopied: "Enllaç copiat!",
    roleSub: "Desenvolupador Web Full Stack & Tècnic en Sistemes",
    takeawayTitle: "💡 Reflexió clau:",
    helpfulTitle: "T'ha aportat valor aquesta edició?",
    helpfulDesc: "Escric una reflexió tècnica i honesta cada dilluns. Subscriu-te de franc:",
    modalSuccess: "Llest! T'avisaré el proper dilluns.",
    subscribe: "Subscriure'm",
  },
};

function NewsletterPage() {
  const { lang } = useApp();
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [modalEmail, setModalEmail] = useState("");
  const [modalSubmitted, setModalSubmitted] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const articles = newsletterArticles[lang] || newsletterArticles.en;
  const ui = pageUi[lang] || pageUi.en;

  const categories = [
    { id: "all", label: ui.all },
    { id: "automation", label: ui.auto },
    { id: "career", label: ui.career },
    { id: "productivity", label: ui.prod },
  ];

  const filteredArticles =
    selectedCategory === "all"
      ? articles
      : articles.filter((a) => a.category === selectedCategory);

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
          <span>{ui.back}</span>
        </Link>
      </div>

      <header className="newsletter-masthead">
        <div className="newsletter-frequency-badge">
          <span className="newsletter-pulse-dot" />
          <span>{ui.freq}</span>
        </div>

        <h1 className="newsletter-masthead-title">{ui.title}</h1>
        <p className="newsletter-masthead-subtitle">{ui.subtitle}</p>

        <div className="newsletter-hero-subscribe-card">
          <div className="subscribe-card-header">
            <FiMail className="subscribe-mail-icon" />
            <div>
              <h3>{ui.subTitle}</h3>
              <p>{ui.subDesc}</p>
            </div>
          </div>

          <form onSubmit={(e) => handleSubscribe(e, false)} className="newsletter-form-modern">
            {submitted ? (
              <div className="newsletter-success-alert">
                <FiCheckCircle className="success-icon" />
                <span>{ui.subSuccess}</span>
              </div>
            ) : (
              <div className="newsletter-input-row">
                <input
                  type="email"
                  placeholder={ui.emailPlaceholder}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="newsletter-email-input"
                />
                <button type="submit" className="btn-primary newsletter-submit-btn">
                  <FiSend style={{ marginRight: 6 }} />
                  {ui.joinBtn}
                </button>
              </div>
            )}
            <p className="newsletter-privacy-hint">{ui.privacy}</p>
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
                {ui.readFull}
              </button>

              <button
                className="btn-share-article"
                onClick={() => handleShare(article)}
                title={ui.copyLink}
              >
                <FiShare2 />
                <span>{copiedLink ? ui.copied : ui.share}</span>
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
                aria-label="Close"
              >
                <FiArrowLeft style={{ marginRight: 6 }} />
                <span>{ui.backList}</span>
              </button>

              <div className="reader-topbar-actions">
                <button
                  className="btn-share-reader"
                  onClick={() => handleShare(selectedArticle)}
                  title={ui.copyLink}
                >
                  <FiShare2 style={{ marginRight: 6 }} />
                  {copiedLink ? ui.linkCopied : ui.share}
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
                    <span className="author-role-sub">{ui.roleSub}</span>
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
                    <h4>{ui.takeawayTitle}</h4>
                    <p>"{selectedArticle.takeaway}"</p>
                  </div>
                )}
              </div>

              <div className="reader-bottom-subscribe">
                <h3>{ui.helpfulTitle}</h3>
                <p>{ui.helpfulDesc}</p>

                <form onSubmit={(e) => handleSubscribe(e, true)} className="reader-sub-form">
                  {modalSubmitted ? (
                    <div className="newsletter-success-alert">
                      <FiCheckCircle className="success-icon" />
                      <span>{ui.modalSuccess}</span>
                    </div>
                  ) : (
                    <div className="newsletter-input-row">
                      <input
                        type="email"
                        placeholder={ui.emailPlaceholder}
                        value={modalEmail}
                        onChange={(e) => setModalEmail(e.target.value)}
                        required
                        className="newsletter-email-input"
                      />
                      <button type="submit" className="btn-primary newsletter-submit-btn">
                        <FiSend style={{ marginRight: 6 }} />
                        {ui.subscribe}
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
