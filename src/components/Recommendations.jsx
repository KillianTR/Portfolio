import { FiMonitor, FiShoppingCart, FiCamera, FiArrowLeft } from "react-icons/fi";
import { Link } from "react-router-dom";

const t = {
  back: "Back to home",
  title: "Gear & Recommendations",
  subtitle: "Hardware and tools I use every day to build software, create content, and learn.",
  workTitle: "Desk Setup & Work Gear",
  photoTitle: "Photography & Video Kit",
  buyAmazon: "View on Amazon",
  buyPccomponentes: "View on PcComponentes",
  buyFotok: "View on FotoK",
};

const workProducts = [
  {
    name: "Gaming & Workstation PC",
    description:
      "High-performance workstation built for fast compilation, virtualization, and 3D rendering, equipped with an RTX 4060 Ti and 32GB of RAM.",
    image: "/recs/Ordenador gaming a piezas.jpg",
    url: "https://www.pccomponentes.com/ordenador-sobremesa-pccom-ready-amd-ryzen-7-5800x-32gb-1tb-ssd-rtx-5060-ti-16gb-windows-11-home-v3",
    buttonKey: "buyPccomponentes",
  },
  {
    name: "HP OMEN 27\" QHD Monitor",
    description: "Dual high-resolution 1440p QHD 240Hz IPS monitors for coding and simracing.",
    image: "/recs/HP OMEN 27qs.jpg",
    url: "https://www.amazon.es/dp/B0C4F3DZZN",
    isDual: true,
  },
  {
    name: "Dual Monitor Mount",
    description: "Adjustable dual-arm mount to elevate both screens and keep the desk clean.",
    image: "/recs/BONTEC Soporte Monitor Doble para Pantalla de 13 a 32 Pulgadas con Inclinación.jpg",
    url: "https://www.amazon.es/dp/B0CKPH347G",
  },
  {
    name: "Quntis Monitor Light Bar",
    description:
      "Backlit monitor lamp that drastically reduces eye strain during late-night coding sessions.",
    image: "/recs/Quntis Lámpara Monitor con Retroiluminadas.jpg",
    url: "https://www.amazon.es/dp/B0CKQS1V8D",
  },
  {
    name: "USB-C Multiport Hub",
    description:
      "Compact hub for drives and peripherals. I run two of these to keep every device connected cleanly.",
    image: "/recs/Hub USB Dual 7 en 1.jpg",
    url: "https://www.amazon.es/dp/B0DMSWB42R",
    isDual: true,
  },
  {
    name: "Orico Desk-Mount USB Hub",
    description:
      "Clamp-mounted USB hub attached to the desk edge for instant port access with zero dangling cables.",
    image: "/recs/ORICO Hub USB 4 en 1.jpg",
    url: "https://www.amazon.es/dp/B0CMC73ZX9",
  },
  {
    name: "Elgato Stream Deck MK.2",
    description:
      "Programmable macro keypad for quick access to dev shortcuts, editing tools, and streaming actions.",
    image: "/recs/Elgato Stream Deck MK2.jpg",
    url: "https://www.amazon.es/dp/B09738CV2G",
  },
  {
    name: "Ergonomic Gaming Chair",
    description: "Supportive ergonomic chair built for healthy posture during long coding sessions.",
    image: "/recs/NEWSKILL Takamikura.jpg",
    url: "https://www.amazon.es/dp/B019HAOZ3G",
  },
  {
    name: "Mechanical Keyboard",
    description:
      "Corsair K65 Rapidfire TKL with Cherry MX Speed switches. Compact layout built for speed and precision.",
    image: "/recs/Corsair K65 Rapidfire TKL.jpg",
    url: "https://www.amazon.es/dp/B01HGGKIOI",
  },
  {
    name: "Wireless Mouse",
    description:
      "Ultra-lightweight Logitech G PRO X Superlight 2 with surgical precision and long-lasting battery.",
    image: "/recs/Logitech G PRO X SUPERLIGHT 2.jpg",
    url: "https://www.amazon.es/dp/B07W5JKP66",
  },
  {
    name: "USB Microphone",
    description: "Logitech G Blue Yeti microphone for crisp voice calls with clients and teammates.",
    image: "/recs/Logitech G Blue Yeti Streaming Kit.jpg",
    url: "https://www.amazon.es/dp/B07W4DHL8V",
  },
  {
    name: "2K USB Webcam",
    description:
      "AnkerWork PowerConf C200 2K camera with noise-canceling mic, ideal for remote meetings and calls.",
    image: "/recs/AnkerWork PowerConf C200 2K USB Webcam.jpg",
    url: "https://www.amazon.es/dp/B09MFMTMPD",
  },
  {
    name: "In-Ear Monitors (IEM)",
    description:
      "KZ ZSN Pro X wired in-ear monitors — lightweight and comfortable for extended focus sessions.",
    image: "/recs/KZ ZSN Pro X.jpg",
    url: "https://www.amazon.es/dp/B08TR39Y9H?",
  },
  {
    name: "Wireless Headset",
    description:
      "Logitech G PRO X Lightspeed wireless audio with Blue VO!CE tech for clear, zero-latency comms.",
    image: "/recs/Logitech G PRO X LIGHTSPEED Wireless.jpg",
    url: "https://www.amazon.es/dp/B0853X4S69",
  },
];

const photoProducts = [
  {
    name: "Sony Alpha 6100",
    description:
      "Compact mirrorless camera with ultra-fast autofocus, great for sharp photography and 4K video.",
    image: "/recs/Sony Alpha 6100.jpg",
    url: "https://www.amazon.es/dp/B0DPN4HNPR",
  },
  {
    name: "Sony 24-70mm GM Lens",
    description:
      "G Master flagship zoom lens delivering outstanding sharpness and creamy bokeh in every shot.",
    image: "/recs/Sony 24-70 GM.jpg",
    url: "https://www.amazon.es/dp/B01BUAVMQY",
  },
  {
    name: "K&F Concept Variable ND Filter",
    description:
      "67mm ND2-32 variable filter for controlling exposure under harsh sunlight without losing detail.",
    image: "/recs/K&F CONCEPT 67mm Filtro Variable ND2-32.jpg",
    url: "https://www.amazon.es/dp/B0CNV9W4V4",
  },
  {
    name: "RØDE VideoMic Pro + DeadCat",
    description:
      "Directional shotgun microphone for crisp audio capture, paired with the DeadCat windshield for outdoor shoots.",
    image: "/recs/RODE VideoMic Pro.jpg",
    url: "https://fotok.es/microfonos/rode-videomic-pro",
    buttonKey: "buyFotok",
  },
  {
    name: "DJI RS 3 Mini Gimbal",
    description:
      "Lightweight yet powerful stabilizer designed for mirrorless cameras to capture smooth, cinematic footage.",
    image: "/recs/DJI RS 3 Mini.jpg",
    url: "https://www.amazon.es/dp/B0BLD1KBHQ",
  },
  {
    name: "DJI Osmo Mobile 8",
    description:
      "Smart smartphone gimbal — the ideal companion for capturing smooth handheld iPhone content on the go.",
    image: "/recs/DJI Osmo Mobile 8.jpg",
    url: "https://www.amazon.es/dp/B0FJ2L67HJ",
  },
];

function Recommendations() {
  const getButtonText = (product) => {
    if (product.buttonKey && t[product.buttonKey]) {
      return t[product.buttonKey];
    }
    return t.buyAmazon;
  };

  return (
    <section id="recomendaciones" className="page page-recommendations">
      <div className="page-back">
        <Link to="/" className="page-back-link" aria-label={t.back}>
          <span className="page-back-icon" aria-hidden="true">
            <FiArrowLeft />
          </span>
          <span className="page-back-text">{t.back}</span>
        </Link>
      </div>

      <header className="page-header page-header-centered">
        <h1>{t.title}</h1>
        <p>{t.subtitle}</p>
      </header>

      {/* WORK GEAR BLOCK */}
      <div className="recommendations-block">
        <div className="recommendations-heading">
          <span className="recommendations-icon" aria-hidden="true">
            <FiMonitor />
          </span>
          <h2>{t.workTitle}</h2>
        </div>

        <div className="recommendations-grid">
          {workProducts.map((product) => (
            <article key={product.name} className="product-card">
              <div className="product-card-image">
                <img src={product.image} alt={product.name} />
                {product.isDual && <span className="setup-badge">x2</span>}
              </div>
              <div className="product-card-body">
                <h3>{product.name}</h3>
                <p>{product.description}</p>
              </div>
              <div className="product-card-footer">
                <a
                  href={product.url}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-amazon"
                >
                  <FiShoppingCart className="btn-amazon-icon" />
                  <span>{getButtonText(product)}</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* PHOTOGRAPHY BLOCK */}
      <div className="recommendations-block">
        <div className="recommendations-heading">
          <span className="recommendations-icon" aria-hidden="true">
            <FiCamera />
          </span>
          <h2>{t.photoTitle}</h2>
        </div>

        <div className="recommendations-grid">
          {photoProducts.map((product) => (
            <article key={product.name} className="product-card">
              <div className="product-card-image">
                <img src={product.image} alt={product.name} />
              </div>
              <div className="product-card-body">
                <h3>{product.name}</h3>
                <p>{product.description}</p>
              </div>
              <div className="product-card-footer">
                <a
                  href={product.url}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-amazon"
                >
                  <FiShoppingCart className="btn-amazon-icon" />
                  <span>{getButtonText(product)}</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Recommendations;
