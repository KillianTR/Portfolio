import { FiMonitor, FiShoppingCart, FiCamera, FiArrowLeft } from "react-icons/fi";
import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext";

const recommendationsTranslations = {
  en: {
    back: "Back to home",
    title: "Gear & Recommendations",
    subtitle: "Hardware and tools I use every day to build software, create content, and learn.",
    workTitle: "Desk Setup & Work Gear",
    photoTitle: "Photography & Video Kit",
    buyAmazon: "View on Amazon",
    buyPccomponentes: "View on PcComponentes",
    buyFotok: "View on FotoK",
  },
  es: {
    back: "Volver al inicio",
    title: "Recomendaciones",
    subtitle: "Productos que uso para trabajar, crear contenido y aprender.",
    workTitle: "Qué uso para trabajar",
    photoTitle: "Mi equipo de fotografía",
    buyAmazon: "Ver en Amazon",
    buyPccomponentes: "Ver en PcComponentes",
    buyFotok: "Ver en FotoK",
  },
  ca: {
    back: "Tornar a l'inici",
    title: "Recomanacions",
    subtitle: "Productes que utilitzo per treballar, crear contingut i aprendre.",
    workTitle: "Què utilitzo per treballar",
    photoTitle: "El meu equip de fotografia",
    buyAmazon: "Veure a Amazon",
    buyPccomponentes: "Veure a PcComponentes",
    buyFotok: "Veure a FotoK",
  },
};

const workProducts = [
  {
    name: {
      en: "Gaming & Workstation PC",
      es: "PC Gaming & Workstation",
      ca: "PC Gaming & Workstation",
    },
    description: {
      en: "High-performance workstation built for fast compilation, virtualization, and 3D rendering, equipped with an RTX 4060 Ti and 32GB of RAM.",
      es: "Estación de trabajo de alto rendimiento optimizada para compilación de código, virtualización y renderizado, equipada con una RTX 4060 Ti y 32GB de RAM.",
      ca: "Estació de treball d'alt rendiment optimitzada per a compilació de codi, virtualització i renderitzat, equipada amb una RTX 4060 Ti i 32GB de RAM.",
    },
    image: "/recs/Ordenador gaming a piezas.jpg",
    url: "https://www.pccomponentes.com/ordenador-sobremesa-pccom-ready-amd-ryzen-7-5800x-32gb-1tb-ssd-rtx-5060-ti-16gb-windows-11-home-v3",
    buttonKey: "buyPccomponentes",
  },
  {
    name: {
      en: "HP OMEN 27\" QHD Monitor",
      es: "Monitor HP 27 pulgadas",
      ca: "Monitor HP 27 polzades",
    },
    description: {
      en: "Dual high-resolution 1440p QHD 240Hz IPS monitors for coding and simracing.",
      es: "Doble monitor de alta resolución QHD con 1440p y 240Hz IPS.",
      ca: "Doble monitor d'alta resolució QHD amb 1440p i 240Hz IPS.",
    },
    image: "/recs/HP OMEN 27qs.jpg",
    url: "https://www.amazon.es/dp/B0C4F3DZZN",
    isDual: true,
  },
  {
    name: {
      en: "Dual Monitor Mount",
      es: "Soporte monitores",
      ca: "Suport de monitors",
    },
    description: {
      en: "Adjustable dual-arm mount to elevate both screens and keep the desk clean.",
      es: "Soporte regulable para elevar monitores y ganar espacio en la mesa.",
      ca: "Suport regulable per elevar monitors i guanyar espai a la taula.",
    },
    image: "/recs/BONTEC Soporte Monitor Doble para Pantalla de 13 a 32 Pulgadas con Inclinación.jpg",
    url: "https://www.amazon.es/dp/B0CKPH347G",
  },
  {
    name: {
      en: "Quntis Monitor Light Bar",
      es: "Luz de Monitor Quntis",
      ca: "Llum de Monitor Quntis",
    },
    description: {
      en: "Backlit monitor lamp that drastically reduces eye strain during late-night coding sessions.",
      es: "Lámpara con retroiluminación que reduce drásticamente la fatiga visual durante las sesiones nocturnas de código.",
      ca: "Llum amb retroil·luminació que redueix dràsticament la fatiga visual durant les sessions nocturnes de codi.",
    },
    image: "/recs/Quntis Lámpara Monitor con Retroiluminadas.jpg",
    url: "https://www.amazon.es/dp/B0CKQS1V8D",
  },
  {
    name: {
      en: "USB-C Multiport Hub",
      es: "Hub USB-C",
      ca: "Hub USB-C",
    },
    description: {
      en: "Compact hub for drives and peripherals. I run two of these to keep every device connected cleanly.",
      es: "Hub para conectar discos y periféricos al ordenador. Uso dos para gestionar todos mis dispositivos.",
      ca: "Hub per connectar discs i perifèrics a l'ordinador. En faig servir dos per gestionar tots els meus dispositius.",
    },
    image: "/recs/Hub USB Dual 7 en 1.jpg",
    url: "https://www.amazon.es/dp/B0DMSWB42R",
    isDual: true,
  },
  {
    name: {
      en: "Orico Desk-Mount USB Hub",
      es: "Hub USB Orico (Desk Mount)",
      ca: "Hub USB Orico (Desk Mount)",
    },
    description: {
      en: "Clamp-mounted USB hub attached to the desk edge for instant port access with zero dangling cables.",
      es: "Hub anclado al borde de la mesa para un acceso rápido y cómodo a los puertos USB sin cables colgando.",
      ca: "Hub ancorat a la vora de la taula per a un accés ràpid i còmode als ports USB sense cables penjant.",
    },
    image: "/recs/ORICO Hub USB 4 en 1.jpg",
    url: "https://www.amazon.es/dp/B0CMC73ZX9",
  },
  {
    name: {
      en: "Elgato Stream Deck MK.2",
      es: "Botonera Stream Deck",
      ca: "Botonera Stream Deck",
    },
    description: {
      en: "Programmable macro keypad for quick access to dev shortcuts, editing tools, and streaming actions.",
      es: "Botonera que da acceso rápido a funciones y atajos para editar y crear contenido.",
      ca: "Botonera que dona accés ràpid a funcions i dreceres per editar i crear contingut.",
    },
    image: "/recs/Elgato Stream Deck MK2.jpg",
    url: "https://www.amazon.es/dp/B09738CV2G",
  },
  {
    name: {
      en: "Ergonomic Gaming Chair",
      es: "Silla gaming ergonómica",
      ca: "Cadira gaming ergonòmica",
    },
    description: {
      en: "Supportive ergonomic chair built for healthy posture during long coding sessions.",
      es: "Silla ergonómica diseñada para mantener una postura correcta durante largas jornadas de trabajo.",
      ca: "Cadira ergonòmica dissenyada per mantenir una postura correcta durant llargues jornades de treball.",
    },
    image: "/recs/NEWSKILL Takamikura.jpg",
    url: "https://www.amazon.es/dp/B019HAOZ3G",
  },
  {
    name: {
      en: "Mechanical Keyboard",
      es: "Teclado mecánico",
      ca: "Teclat mecànic",
    },
    description: {
      en: "Corsair K65 Rapidfire TKL with Cherry MX Speed switches. Compact layout built for speed and precision.",
      es: "Modelo Corsair K65 con switches Cherry MX Speed. Diseño compacto TKL que maximiza la rapidez y precisión en cada línea de código.",
      ca: "Model Corsair K65 amb switches Cherry MX Speed. Disseny compacte TKL que maximitza la rapidesa i precisió en cada línia de codi.",
    },
    image: "/recs/Corsair K65 Rapidfire TKL.jpg",
    url: "https://www.amazon.es/dp/B01HGGKIOI",
  },
  {
    name: {
      en: "Wireless Mouse",
      es: "Ratón inalámbrico",
      ca: "Ratolí sense fils",
    },
    description: {
      en: "Ultra-lightweight Logitech G PRO X Superlight 2 with surgical precision and long-lasting battery.",
      es: "Ratón inalámbrico ultra ligero. Precisión quirúrgica y batería de larga duración para el día a día.",
      ca: "Ratolí sense fils ultralleuger. Precisió quirúrgica i bateria de llarga durada per al dia a dia.",
    },
    image: "/recs/Logitech G PRO X SUPERLIGHT 2.jpg",
    url: "https://www.amazon.es/dp/B07W5JKP66",
  },
  {
    name: {
      en: "USB Microphone",
      es: "Micrófono",
      ca: "Micròfon",
    },
    description: {
      en: "Logitech G Blue Yeti microphone for crisp voice calls with clients and teammates.",
      es: "Micrófono para videollamadas con amigos y clientes.",
      ca: "Micròfon per a videotrucades amb amics i clients.",
    },
    image: "/recs/Logitech G Blue Yeti Streaming Kit.jpg",
    url: "https://www.amazon.es/dp/B07W4DHL8V",
  },
  {
    name: {
      en: "2K USB Webcam",
      es: "Webcam",
      ca: "Webcam",
    },
    description: {
      en: "AnkerWork PowerConf C200 2K camera with noise-canceling mic, ideal for remote meetings and calls.",
      es: "Cámara con resolución 2K y micrófono con cancelación de ruido, ideal para reuniones profesionales y llamadas con amigos.",
      ca: "Càmera amb resolució 2K i micròfon amb cancel·lació de soroll, ideal per a reunions professionals i trucades amb amics.",
    },
    image: "/recs/AnkerWork PowerConf C200 2K USB Webcam.jpg",
    url: "https://www.amazon.es/dp/B09MFMTMPD",
  },
  {
    name: {
      en: "In-Ear Monitors (IEM)",
      es: "Auriculares In-Ear",
      ca: "Auriculars In-Ear",
    },
    description: {
      en: "KZ ZSN Pro X wired in-ear monitors — lightweight and comfortable for extended focus sessions.",
      es: "Auriculares de monitorización in-ear con cable, ligeros y cómodos para largas sesiones de audio.",
      ca: "Auriculars de monitoratge in-ear amb cable, lleugers i còmodes per a llargues sessions d'àudio.",
    },
    image: "/recs/KZ ZSN Pro X.jpg",
    url: "https://www.amazon.es/dp/B08TR39Y9H?",
  },
  {
    name: {
      en: "Wireless Headset",
      es: "Auriculares inalámbricos",
      ca: "Auriculars sense fils",
    },
    description: {
      en: "Logitech G PRO X Lightspeed wireless audio with Blue VO!CE tech for clear, zero-latency comms.",
      es: "Audio profesional inalámbrico con tecnología Blue VO!CE para una comunicación clara y sin retrasos.",
      ca: "Àudio professional sense fils amb tecnologia Blue VO!CE per a una comunicació clara i sense retards.",
    },
    image: "/recs/Logitech G PRO X LIGHTSPEED Wireless.jpg",
    url: "https://www.amazon.es/dp/B0853X4S69",
  },
];

const photoProducts = [
  {
    name: {
      en: "Sony Alpha 6100",
      es: "Sony Alpha 6100",
      ca: "Sony Alpha 6100",
    },
    description: {
      en: "Compact mirrorless camera with ultra-fast autofocus, great for sharp photography and 4K video.",
      es: "Cámara mirrorless compacta con un enfoque automático ultrarrápido, perfecta para capturar momentos con gran nitidez.",
      ca: "Càmera mirrorless compacta amb un enfocament automàtic ultraràpid, perfecta per capturar moments amb gran nitidesa.",
    },
    image: "/recs/Sony Alpha 6100.jpg",
    url: "https://www.amazon.es/dp/B0DPN4HNPR",
  },
  {
    name: {
      en: "Sony 24-70mm GM Lens",
      es: "Objetivo Sony 24-70mm GM",
      ca: "Objectiu Sony 24-70mm GM",
    },
    description: {
      en: "G Master flagship zoom lens delivering outstanding sharpness and creamy bokeh in every shot.",
      es: "Lente zoom de alta gama (G Master) para obtener una resolución y un bokeh excepcionales en cada disparo.",
      ca: "Lent zoom d'alta gamma (G Master) per obtenir una resolució i un bokeh excepcionals a cada tret.",
    },
    image: "/recs/Sony 24-70 GM.jpg",
    url: "https://www.amazon.es/dp/B01BUAVMQY",
  },
  {
    name: {
      en: "K&F Concept Variable ND Filter",
      es: "Filtro ND Variable K&F Concept",
      ca: "Filtre ND Variable K&F Concept",
    },
    description: {
      en: "67mm ND2-32 variable filter for controlling exposure under harsh sunlight without losing detail.",
      es: "Filtro ND2-32 de 67mm para controlar la exposición en condiciones de mucha luz sin perder calidad.",
      ca: "Filtre ND2-32 de 67mm per controlar l'exposició en condicions de molta llum sense perdre qualitat.",
    },
    image: "/recs/K&F CONCEPT 67mm Filtro Variable ND2-32.jpg",
    url: "https://www.amazon.es/dp/B0CNV9W4V4",
  },
  {
    name: {
      en: "RØDE VideoMic Pro + DeadCat",
      es: "RØDE VideoMic Pro + DeadCat",
      ca: "RØDE VideoMic Pro + DeadCat",
    },
    description: {
      en: "Directional shotgun microphone for crisp audio capture, paired with the DeadCat windshield for outdoor shoots.",
      es: "Micrófono de cañón de alta calidad para capturar audio direccional nítido. Incluye el paravientos DeadCat para grabaciones impecables en exteriores.",
      ca: "Micròfon de canó d'alta qualitat per capturar àudio direccional nítid. Inclou el paravent DeadCat per a enregistraments impecables a exteriors.",
    },
    image: "/recs/RODE VideoMic Pro.jpg",
    url: "https://fotok.es/microfonos/rode-videomic-pro",
    buttonKey: "buyFotok",
  },
  {
    name: {
      en: "DJI RS 3 Mini Gimbal",
      es: "Estabilizador DJI RS 3 Mini",
      ca: "Estabilitzador DJI RS 3 Mini",
    },
    description: {
      en: "Lightweight yet powerful stabilizer designed for mirrorless cameras to capture smooth, cinematic footage.",
      es: "Gimbal ligero y potente diseñado para cámaras mirrorless, ideal para conseguir tomas de vídeo fluidas y profesionales.",
      ca: "Gimbal lleuger i potent dissenyat per a càmeres mirrorless, ideal per aconseguir preses de vídeo fluides i professionals.",
    },
    image: "/recs/DJI RS 3 Mini.jpg",
    url: "https://www.amazon.es/dp/B0BLD1KBHQ",
  },
  {
    name: {
      en: "DJI Osmo Mobile 8",
      es: "DJI Osmo Mobile 8",
      ca: "DJI Osmo Mobile 8",
    },
    description: {
      en: "Smart smartphone gimbal — the ideal companion for capturing smooth handheld iPhone content on the go.",
      es: "Estabilizador inteligente para smartphone. El compañero perfecto para crear contenido rápido con el iPhone sin vibraciones.",
      ca: "Estabilitzador intel·ligent per a smartphone. El company perfecte per crear contingut ràpid amb l'iPhone sense vibracions.",
    },
    image: "/recs/DJI Osmo Mobile 8.jpg",
    url: "https://www.amazon.es/dp/B0FJ2L67HJ",
  },
];

function Recommendations() {
  const { lang } = useApp();
  const t = recommendationsTranslations[lang] || recommendationsTranslations.en;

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

      <div className="recommendations-block">
        <div className="recommendations-heading">
          <span className="recommendations-icon" aria-hidden="true">
            <FiMonitor />
          </span>
          <h2>{t.workTitle}</h2>
        </div>

        <div className="recommendations-grid">
          {workProducts.map((product) => {
            const productName = product.name[lang] || product.name.en;
            const productDesc = product.description[lang] || product.description.en;
            return (
              <article key={product.name.en} className="product-card">
                <div className="product-card-image">
                  <img src={product.image} alt={productName} />
                  {product.isDual && <span className="setup-badge">x2</span>}
                </div>
                <div className="product-card-body">
                  <h3>{productName}</h3>
                  <p>{productDesc}</p>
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
            );
          })}
        </div>
      </div>

      <div className="recommendations-block">
        <div className="recommendations-heading">
          <span className="recommendations-icon" aria-hidden="true">
            <FiCamera />
          </span>
          <h2>{t.photoTitle}</h2>
        </div>

        <div className="recommendations-grid">
          {photoProducts.map((product) => {
            const productName = product.name[lang] || product.name.en;
            const productDesc = product.description[lang] || product.description.en;
            return (
              <article key={product.name.en} className="product-card">
                <div className="product-card-image">
                  <img src={product.image} alt={productName} />
                </div>
                <div className="product-card-body">
                  <h3>{productName}</h3>
                  <p>{productDesc}</p>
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
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Recommendations;
