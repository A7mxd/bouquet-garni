import { useState, useMemo } from "react";
import algeria from "./data/algeria.json";

const WHATSAPP_DZ = "213550244238";
const WHATSAPP_BE = "32487784596";
const IG_URL = "https://www.instagram.com/bouquetgarni1/";
const FB_URL = "https://web.facebook.com/chef.assma/?ref=NONE_xav_ig_profile_page_web";
const MAPS_URL = "https://maps.app.goo.gl/c2u8t5hyofGzF8qP6";

const img = (name) => `/images/${name}`;

function BrandMark({ className }) {
  return (
    <svg className={className} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M8 18c0-6 5-10 12-10s12 4 12 10" stroke="#7A2036" strokeWidth="2" strokeLinecap="round" />
      <path d="M6 18h28l-2.5 15a3 3 0 0 1-3 2.6H11.5a3 3 0 0 1-3-2.6L6 18Z" fill="#F1D9DD" stroke="#7A2036" strokeWidth="2" strokeLinejoin="round" />
      <path d="M6 18h28" stroke="#7A2036" strokeWidth="2" />
      <path d="M20 8c-3-3-2-7 0-7s3 4 0 7Z" fill="#C9A24B" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" />
    </svg>
  );
}
function FacebookIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M14 8.5h2V5.2c-.35-.05-1.5-.2-2.85-.2C10.6 5 9 6.5 9 9.1v2.4H6.5v3.6H9V21h3.5v-5.9h2.6l.4-3.6h-3V9.4c0-.5.15-.9.9-.9Z" fill="currentColor" />
    </svg>
  );
}

function RibbonBow({ className }) {
  return (
    <svg className={className} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M50 50 C30 30, 5 30, 8 50 C5 70, 30 70, 50 50Z" fill="#C9A24B" opacity="0.85" />
      <path d="M50 50 C70 30, 95 30, 92 50 C95 70, 70 70, 50 50Z" fill="#C9A24B" opacity="0.85" />
      <circle cx="50" cy="50" r="7" fill="#7A2036" />
    </svg>
  );
}

const CATEGORIES = [
  {
    num: "01",
    id: "gateaux",
    title: "Gâteaux sur mesure",
    desc: "Chaque gâteau est pensé pour l'occasion : anniversaires, fiançailles, mariages. Fondant, thème, couleurs — tout se personnalise.",
    items: [
      { src: "cake-fiancailles.jpg", cap: "Gâteau fiançailles", wide: true },
      { src: "cake-elsa.jpg", cap: "Gâteau La Reine des Neiges" },
      { src: "cake-barbie.jpg", cap: "Gâteau Barbie" },
      { src: "cake-flamingo.jpg", cap: "Gâteau flamant rose" },
      { src: "cake-mariage.jpg", cap: "Pièce montée mariage" },
      { src: "bouquet-rose.jpg", cap: "Gâteau bouquet de roses", wide: true },
    ],
  },
  {
    num: "02",
    id: "orientales",
    title: "Douceurs orientales",
    desc: "Baklawa, samsa, boules de pistache — préparées à la main, parfaites pour Ramadan, Aïd ou vos plateaux d'invités.",
    items: [
      { src: "cigares-pistache.jpg", cap: "Cigares au miel & pistache" },
      { src: "samsa.jpg", cap: "Samsa pistache" },
      { src: "boules-pistache.jpg", cap: "Boules de pistache", wide: true },
    ],
  },
  {
    num: "03",
    id: "tartes",
    title: "Tartelettes & macarons",
    desc: "Tartelette fraise, citron meringuée, fraisier — et une farandole de macarons aux couleurs vives.",
    items: [
      { src: "tartelette-fraise.jpg", cap: "Tartelettes fraise" },
      { src: "tartelette-citron.jpg", cap: "Tartelettes citron meringuées" },
      { src: "fraisier.jpg", cap: "Fraisier", wide: true },
      { src: "macarons.jpg", cap: "Assortiment de macarons" },
    ],
  },
  {
    num: "04",
    id: "boulangerie",
    title: "Pain & viennoiserie",
    desc: "Petits pains aux graines, façonnés et cuits chaque jour — sésame, tournesol, courge, pavot, lin.",
    items: [
      { src: "pain-graines-1.jpg", cap: "Petits pains aux graines", wide: true },
      { src: "pain-graines-2.jpg", cap: "Sélection de graines" },
      { src: "pain-graines-3.jpg", cap: "Pains façonnés" },
    ],
  },
  {
    num: "05",
    id: "gourmandises",
    title: "Cupcakes & chocolats",
    desc: "Cupcakes roses en chantilly et sélection de chocolats fins, pour offrir ou compléter votre commande.",
    items: [
      { src: "cupcakes-red.jpg", cap: "Cupcakes rose rouge" },
      { src: "chocolats-1.jpg", cap: "Coffret chocolats" },
      { src: "chocolats-2.jpg", cap: "Chocolats assortis", wide: true },
    ],
  },
];

const OCCASIONS = [
  { src: "cake-fiancailles.jpg", label: "Fiançailles", sub: "gâteau sur mesure" },
  { src: "cake-mariage.jpg", label: "Mariage", sub: "pièce montée" },
  { src: "cake-barbie.jpg", label: "Anniversaire", sub: "thème au choix" },
  { src: "cake-elsa.jpg", label: "Anniversaire enfant", sub: "personnages & couleurs" },
  { src: "boules-pistache.jpg", label: "Ramadan & Aïd", sub: "plateaux de douceurs" },
];

const TESTIMONIALS = [
  {
    quote: "Le gâteau était encore plus beau qu'en photo, et tout le monde a demandé qui l'avait fait. Commande facile par WhatsApp.",
    name: "Amel B.",
    loc: "Bordj El Bahri",
  },
  {
    quote: "On a commandé le plateau de douceurs orientales pour l'Aïd, tout était frais et bien présenté. On recommande sans hésiter.",
    name: "Yacine K.",
    loc: "Alger",
  },
  {
    quote: "Gâteau de fiançailles livré à temps, exactement comme demandé. L'équipe a été très à l'écoute pour les détails.",
    name: "Sarah & Rayan",
    loc: "Bordj El Bahri",
  },
];

function waLink(number, text) {
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}

export default function App() {
  const wilayaNames = useMemo(() => algeria.map((w) => w.name), []);
  const [wilaya, setWilaya] = useState("");
  const communes = useMemo(() => {
    const w = algeria.find((w) => w.name === wilaya);
    return w ? w.communes : [];
  }, [wilaya]);

  const [status, setStatus] = useState(null);
  const [form, setForm] = useState({
    name: "", phone: "", commune: "", occasion: "", date: "", message: "",
  });

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("sending");
    try {
      const fd = new FormData();
      fd.append("name", form.name);
      fd.append("phone", form.phone);
      fd.append("wilaya", wilaya);
      fd.append("commune", form.commune);
      fd.append("occasion", form.occasion);
      fd.append("date", form.date);
      fd.append("message", form.message);

      const res = await fetch("https://formspree.io/f/REPLACE_WITH_FORM_ID", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: fd,
      });
      if (res.ok) {
        setStatus("ok");
        setForm({ name: "", phone: "", commune: "", occasion: "", date: "", message: "" });
        setWilaya("");
      } else {
        setStatus("err");
      }
    } catch {
      setStatus("err");
    }
  }

  const orderWaText = "Bonjour Bouquet Garni ! Je souhaite passer une commande.";

  return (
    <>
      <a
        className="wa-float"
        href={waLink(WHATSAPP_DZ, orderWaText)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contacter sur WhatsApp"
      >
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
          <path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.2-1.4A10 10 0 1 0 12 2Z" fill="#FBF5EE" />
          <path d="M8.5 7.5c.3-.6.6-.6.9-.6h.7c.2 0 .5 0 .7.5.3.6.9 2 1 2.2.1.2.1.4 0 .6-.1.3-.2.4-.4.6-.2.2-.4.4-.6.6-.2.2-.4.4-.2.7.2.4.9 1.5 2 2.4 1.3 1.2 2.4 1.6 2.8 1.7.3.1.5.1.7-.1.2-.2.8-1 1-1.3.2-.3.4-.3.7-.2.3.1 1.9.9 2.2 1.1.3.1.5.2.6.4.1.2.1.9-.2 1.7-.3.8-1.7 1.6-2.4 1.6-.7.1-1.2.1-4-1.1-3.4-1.5-5.5-5-5.7-5.2-.2-.2-1.3-1.7-1.3-3.3 0-1.6.8-2.3 1.1-2.7Z" fill="#7A2036" />
        </svg>
      </a>

      <header className="nav">
        <div className="nav-row">
          <a className="brand" href="#top">
            <BrandMark className="brand-mark" />
            Bouquet Garni
          </a>
          <nav>
            <ul className="nav-links">
              <li><a href="#gateaux">Gâteaux</a></li>
              <li><a href="#orientales">Douceurs</a></li>
              <li><a href="#tartes">Tartes &amp; macarons</a></li>
              <li><a href="#boulangerie">Pain</a></li>
              <li><a href="#avis">Avis</a></li>
              <li><a href="#ou-nous-trouver">Nous trouver</a></li>
            </ul>
          </nav>
          <div className="nav-cta">
            <div className="social-row">
              <a className="social-btn" href={IG_URL} target="_blank" rel="noopener noreferrer" aria-label="Instagram Bouquet Garni">
                <InstagramIcon />
              </a>
              <a className="social-btn" href={FB_URL} target="_blank" rel="noopener noreferrer" aria-label="Facebook Bouquet Garni">
                <FacebookIcon />
              </a>
            </div>
            <a className="btn btn-ghost" href="#commander">Commander</a>
            <a className="btn btn-primary" href={waLink(WHATSAPP_DZ, orderWaText)} target="_blank" rel="noopener noreferrer">
              WhatsApp
            </a>
          </div>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-bg">
            <img src={img("bouquet-rose.jpg")} alt="Gâteau décoré d'un bouquet de roses blanches" />
          </div>
          <div className="wrap hero-inner">
            <span className="hero-tag">Pâtisserie personnalisée · Bordj El Bahri &amp; Bruxelles</span>
            <h1>
              Chaque commande, <em>un bouquet</em> de saveurs.
            </h1>
            <p className="lede">
              Gâteaux personnalisés, douceurs orientales, tartelettes, pain artisanal et chocolats —
              préparés à la main pour vos anniversaires, fiançailles, mariages et fêtes, à Bordj El Bahri
              comme à Bruxelles.
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="#commander">Passer commande</a>
              <a className="btn btn-ghost" href="#gateaux" style={{ borderColor: "var(--cream)", color: "var(--cream)" }}>Voir nos créations</a>
            </div>
            <div className="hero-locs">
              <div className="hero-loc">
                <span className="city">Bordj El Bahri</span>
                +213 550 24 42 38
              </div>
              <div className="hero-loc">
                <span className="city">Bruxelles</span>
                +32 487 78 45 96
              </div>
            </div>
            <div className="hero-socials">
              <a className="social-btn" href={IG_URL} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><InstagramIcon /></a>
              <a className="social-btn" href={FB_URL} target="_blank" rel="noopener noreferrer" aria-label="Facebook"><FacebookIcon /></a>
            </div>
          </div>
        </section>

        <div className="marquee-band">
          <div className="marquee-track">
            <span>
              Gâteaux sur mesure &nbsp;✦&nbsp; Douceurs orientales &nbsp;✦&nbsp; Tartelettes &amp; macarons &nbsp;✦&nbsp; Pain artisanal &nbsp;✦&nbsp; Chocolats &amp; cupcakes &nbsp;✦&nbsp;
            </span>
            <span aria-hidden="true">
              Gâteaux sur mesure &nbsp;✦&nbsp; Douceurs orientales &nbsp;✦&nbsp; Tartelettes &amp; macarons &nbsp;✦&nbsp; Pain artisanal &nbsp;✦&nbsp; Chocolats &amp; cupcakes &nbsp;✦&nbsp;
            </span>
          </div>
        </div>

        {/* OCCASIONS */}
        <section className="section" style={{ paddingBottom: "40px" }}>
          <div className="wrap">
            <div className="section-head">
              <div>
                <span className="eyebrow">Sur mesure</span>
                <h2>Un gâteau pour chaque occasion</h2>
              </div>
              <p>Anniversaire, fiançailles, mariage, Ramadan ou Aïd — dites-nous l'occasion, on s'occupe du reste.</p>
            </div>
            <div className="occ-grid">
              {OCCASIONS.map((o) => (
                <a className="occ-card" href="#commander" key={o.label}>
                  <img src={img(o.src)} alt={o.label} loading="lazy" />
                  <span className="occ-label">{o.label}<span>{o.sub}</span></span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-alt">
          <div className="wrap about">
            <div className="about-photo">
              <img src={img("cake-mariage.jpg")} alt="Découpe de la pièce montée le jour du mariage" />
            </div>
            <div className="about-body">
              <span className="eyebrow">Notre histoire</span>
              <h2>Une pâtisserie de quartier, pensée comme un bouquet</h2>
              <p>
                Bouquet Garni est né à Bordj El Bahri d'une envie simple : offrir des gâteaux et des douceurs
                qui racontent une occasion, pas juste un dessert. Chaque pièce est composée à la main, comme
                on compose un bouquet — avec des couleurs, une histoire et un soin particulier pour votre
                événement.
              </p>
              <p>
                Nous accompagnons aujourd'hui nos clients à Bordj El Bahri et à Bruxelles : gâteaux
                personnalisés, plateaux de douceurs orientales pour Ramadan et l'Aïd, tartelettes, pain
                artisanal et ateliers salés pour vos réceptions.
              </p>
              <div className="about-stats">
                <div><strong>2</strong><span>villes : Bordj El Bahri &amp; Bruxelles</span></div>
                <div><strong>5</strong><span>familles de créations</span></div>
                <div><strong>100%</strong><span>fait main, sur commande</span></div>
              </div>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="wrap">
            <div className="section-head">
              <div>
                <span className="eyebrow">Notre carte</span>
                <h2>Nos créations</h2>
              </div>
              <p>Un aperçu de nos réalisations récentes — chaque commande est personnalisable selon vos envies, couleurs et thème.</p>
            </div>

            {CATEGORIES.map((cat) => (
              <div className="cat-block" id={cat.id} key={cat.id}>
                <div className="cat-head">
                  <span className="cat-num">{cat.num}</span>
                  <div>
                    <h3>{cat.title}</h3>
                    <p className="cat-desc">{cat.desc}</p>
                  </div>
                </div>
                <div className="gallery">
                  {cat.items.map((it) => (
                    <div className={`g-item${it.wide ? " wide" : ""}`} key={it.src}>
                      <img src={img(it.src)} alt={it.cap} loading="lazy" />
                      <span className="g-caption">{it.cap}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="section section-alt" id="avis">
          <div className="wrap">
            <div className="section-head">
              <div>
                <span className="eyebrow">Ils nous font confiance</span>
                <h2>Ce que disent nos clients</h2>
              </div>
            </div>
            <div className="testi-grid">
              {TESTIMONIALS.map((t) => (
                <div className="testi-card" key={t.name}>
                  <div className="testi-stars">★★★★★</div>
                  <p>&ldquo;{t.quote}&rdquo;</p>
                  <div className="testi-name">{t.name}<span>{t.loc}</span></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* MAPS */}
        <section className="section" id="ou-nous-trouver">
          <div className="wrap">
            <div className="section-head">
              <div>
                <span className="eyebrow">Nous trouver</span>
                <h2>Où nous trouver</h2>
              </div>
            </div>
            <div className="maps-card" style={{ maxWidth: "620px" }}>
              <iframe
                className="maps-embed"
                loading="lazy"
                title="Carte Pâtisserie LE BOUQUET GARNI"
                src="https://www.google.com/maps?q=36.788189,3.243031&z=16&output=embed"
              ></iframe>
              <div className="maps-info">
                <h4>Pâtisserie LE BOUQUET GARNI</h4>
                <p>Bordj El Bahri, Alger</p>
                <p>+213 550 24 42 38</p>
                <a className="btn btn-ghost" href={MAPS_URL} target="_blank" rel="noopener noreferrer">Ouvrir dans Google Maps</a>
              </div>
            </div>
          </div>
        </section>

        <section className="order-section" id="commander">
          <div className="wrap order-grid">
            <div className="order-intro">
              <span className="eyebrow">Passer commande</span>
              <h2>Racontez-nous votre occasion</h2>
              <p>
                Remplissez le formulaire avec vos préférences, ou contactez-nous directement sur WhatsApp
                pour une réponse rapide. Nous confirmons chaque commande avec vous avant préparation.
              </p>
              <div className="order-quick">
                <a href={waLink(WHATSAPP_DZ, orderWaText)} target="_blank" rel="noopener noreferrer">
                  WhatsApp Bordj El Bahri — +213 550 24 42 38
                </a>
                <a href={waLink(WHATSAPP_BE, orderWaText)} target="_blank" rel="noopener noreferrer">
                  WhatsApp Bruxelles — +32 487 78 45 96
                </a>
                <a href={IG_URL} target="_blank" rel="noopener noreferrer">Instagram — @bouquetgarni1</a>
                <a href={FB_URL} target="_blank" rel="noopener noreferrer">Facebook — Bouquet Garni</a>
                <a href={MAPS_URL} target="_blank" rel="noopener noreferrer">Voir sur Google Maps</a>
              </div>
            </div>

            <form className="form-card" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="field">
                  <label htmlFor="name">Nom complet</label>
                  <input id="name" required value={form.name} onChange={(e) => update("name", e.target.value)} />
                </div>
                <div className="field">
                  <label htmlFor="phone">Téléphone</label>
                  <input id="phone" type="tel" required value={form.phone} onChange={(e) => update("phone", e.target.value)} />
                </div>
              </div>

              <div className="form-row">
                <div className="field">
                  <label htmlFor="wilaya">Wilaya</label>
                  <select id="wilaya" required value={wilaya} onChange={(e) => { setWilaya(e.target.value); update("commune", ""); }}>
                    <option value="" disabled>Choisir une wilaya</option>
                    {wilayaNames.map((w) => (<option key={w} value={w}>{w}</option>))}
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="commune">Commune</label>
                  <select id="commune" required disabled={!wilaya} value={form.commune} onChange={(e) => update("commune", e.target.value)}>
                    <option value="" disabled>{wilaya ? "Choisir une commune" : "Sélectionnez d'abord une wilaya"}</option>
                    {communes.map((c) => (<option key={c} value={c}>{c}</option>))}
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="field">
                  <label htmlFor="occasion">Occasion</label>
                  <select id="occasion" required value={form.occasion} onChange={(e) => update("occasion", e.target.value)}>
                    <option value="" disabled>Choisir</option>
                    <option>Anniversaire</option>
                    <option>Fiançailles</option>
                    <option>Mariage</option>
                    <option>Ramadan / Aïd</option>
                    <option>Autre occasion</option>
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="date">Date souhaitée</label>
                  <input id="date" type="date" required value={form.date} onChange={(e) => update("date", e.target.value)} />
                </div>
              </div>

              <div className="field">
                <label htmlFor="message">Détails de la commande</label>
                <textarea id="message" placeholder="Type de gâteau, nombre de personnes, couleurs, thème..." value={form.message} onChange={(e) => update("message", e.target.value)} />
              </div>

              <button className="btn btn-primary form-submit" type="submit" disabled={status === "sending"}>
                {status === "sending" ? "Envoi en cours..." : "Envoyer ma demande"}
              </button>
              {status === "ok" && <p className="form-status ok">Merci ! Votre demande a bien été envoyée, nous vous recontactons vite.</p>}
              {status === "err" && <p className="form-status err">Un souci est survenu. Contactez-nous directement sur WhatsApp.</p>}
              <p className="form-note">En envoyant ce formulaire, vous acceptez d'être recontacté(e) par Bouquet Garni.</p>
            </form>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap">
          <div className="footer-grid">
            <div>
              <div className="footer-brand">Bouquet Garni</div>
              <p>Pâtisserie de gâteaux personnalisés, douceurs orientales et pain artisanal, à Bordj El Bahri et à Bruxelles.</p>
            </div>
            <div>
              <h4>Bordj El Bahri</h4>
              <ul>
                <li>+213 550 24 42 38</li>
                <li><a href={MAPS_URL} target="_blank" rel="noopener noreferrer">Voir sur la carte</a></li>
              </ul>
            </div>
            <div>
              <h4>Bruxelles</h4>
              <ul>
                <li>+32 487 78 45 96</li>
              </ul>
            </div>
            <div>
              <h4>Suivez-nous</h4>
              <ul>
                <li><a href={IG_URL} target="_blank" rel="noopener noreferrer">Instagram</a></li>
                <li><a href={FB_URL} target="_blank" rel="noopener noreferrer">Facebook</a></li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} Bouquet Garni. Tous droits réservés.</span>
            <span>Site réalisé sur mesure</span>
          </div>
        </div>
      </footer>
    </>
  );
}
