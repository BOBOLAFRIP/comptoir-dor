/* =========================================================
   Le Comptoir d'Or — comportements du site (V1)
   Correspondance WordPress indiquée en commentaire.
   ========================================================= */
(function () {
  const D = window.CDO;
  /* Une boutique « bientôt » passe ouverte d'elle-même à sa date d'ouverture (date locale AAAA-MM-JJ). */
  const auj = new Date().toLocaleDateString("sv-SE");
  D.boutiques.forEach(b => { if (b.bientot && b.ouvertureDate && auj >= b.ouvertureDate) b.bientot = false; });
  /* Libellé des boutiques pas encore ouvertes : « Ouverture en décembre 2026 » si la date est connue. */
  const soon = b => b.ouverture ? `Ouverture ${/^\d/.test(b.ouverture) ? "le" : "en"} ${b.ouverture.toLowerCase()}` : "Ouverture prochaine";
  // Liste des horaires d'une boutique, avec ses horaires exceptionnels (Noël…) tant qu'ils sont d'actualité
  const horairesHtml = b => {
    const li = h => `<li><span>${h[0]}</span><span>${h[1]}</span></li>`;
    const sp = b.horairesSpeciaux;
    const extra = sp && auj <= sp.fin
      ? `<li class="hours-special-title"><span>🎄 ${sp.titre}</span></li>${sp.lignes.map(h => li(h).replace("<li>", '<li class="hours-special">')).join("")}` : "";
    return b.horaires.map(li).join("") + extra;
  };
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const eur = (n, dec = 2) => n.toLocaleString("fr-FR", { style: "currency", currency: "EUR", minimumFractionDigits: dec, maximumFractionDigits: dec });
  const num = (n, dec = 2) => n.toLocaleString("fr-FR", { minimumFractionDigits: dec, maximumFractionDigits: dec });
  const page = (location.pathname.split("/").pop() || "index.html").toLowerCase();

  /* ---------- Calculs de prix ---------- */
  const valeurMetal = (p) => p.fin * D.cours[p.metal];
  const prixVente = (p) => valeurMetal(p) * (1 + p.prime) * (p.tva ? 1.2 : 1);
  const coursGramme = (k) => D.cours.or * D.titres[k];
  const majour = () => new Date(D.cours.updated).toLocaleString("fr-FR", { dateStyle: "long", timeStyle: "short" });
  // Tant que le premier appel n'a pas répondu, on affiche « mise à jour » et pas « hors ligne »
  if (D.cours.source !== "direct") D.cours.chargement = true;
  const statut = () => D.cours.source === "direct"
    ? `cours en direct, mis à jour le ${majour()}`
    : D.cours.chargement ? "cours en cours de mise à jour…"
    : `cours indicatif du ${majour()} (connexion au cours en direct impossible, nouvel essai automatique)`;
  const pastille = () => D.cours.source === "direct" ? "En direct" : D.cours.chargement ? "Mise à jour…" : "Cours indicatif";

  /* Tout ce qui dépend du cours s'enregistre ici et sera rejoué
     quand un nouveau cours arrive (WP : inutile, le prix est calculé côté serveur). */
  const renders = [];
  const onCours = (fn) => { renders.push(fn); fn(); };
  window.CDO.calc = { valeurMetal, prixVente, eur, num, onCours };

  /* ---------- En-tête (WP : header.php + wp_nav_menu) ---------- */
  // Même menu que l'accueil : 4 liens (libellé court, libellé du menu mobile, page)
  const NAV = [
    ["Vendre", "Vendre mon or", "vendre-de-lor.html"],
    ["Acheter", "Acheter de l'or", "acheter-de-lor.html"],
    ["Boutiques", "Nos boutiques", "nos-boutiques.html"],
    ["Contact", "Contact", "contact.html"]
  ];

  const isCurrent = (h) => h.split("#")[0] === page ? ' aria-current="page"' : "";

  // Bandeau des cours : même contenu et même présentation que sur l'accueil (accueil.js)
  const tickerItems = () => {
    const live = D.cours.source === "direct";
    const maj = live
      ? `En direct · ${new Date(D.cours.updated).toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" })}`
      : D.cours.chargement ? "Mise à jour…" : `Cours du ${new Date(D.cours.updated).toLocaleDateString("fr-FR", { day: "numeric", month: "short" })}`;
    const T = D.tendance;
    const items = `<span class="ticker-item ticker-live${live ? " is-live" : ""}"><span class="dot" aria-hidden="true"></span>${maj}</span>` + [
      ["Or 24k", eur(D.cours.or) + "/g", "or"],
      ["Or 18k", eur(coursGramme("18")) + "/g", "or"],
      ["Or 14k", eur(coursGramme("14")) + "/g", "or"],
      ["Lingot 1 kg", eur(D.cours.or * 1000, 0), "or"],
      ["Once", eur(D.cours.or * 31.1035, 0), "or"],
      ["Napoléon", eur(D.cours.or * 5.806), "or"],
      ["Souverain", eur(D.cours.or * 7.322), "or"],
      ["Argent", eur(D.cours.argent) + "/g", "argent"]
    ].map(([l, v, m]) => `<span class="ticker-item"><span class="ticker-name">${l}</span>${live ? T.prix(m, v, "span", "ticker-val") : `<span class="ticker-val">${v}</span>`}</span>`).join("");
    return `<div class="ticker-group">${items}</div><div class="ticker-group" aria-hidden="true">${items}</div>`; // dupliqué pour un défilement continu
  };

  const header = `
  <a class="skip" href="#main">Aller au contenu</a>
  <div class="topbar">
    <a class="ticker-wrap" href="cours-de-lor.html" aria-label="Cours des métaux précieux : voir le détail"><div class="ticker-track"></div></a>
  </div>
  <header class="site-header">
    <div class="wrap hd-in">
      <a class="hd-logo" href="index.html" aria-label="${D.site.name}, accueil">
        <span class="brand" aria-hidden="true"><span class="brand-t">Le Comptoir D’Or</span><span class="brand-s">Achat - Vente</span></span>
      </a>
      <span class="g-badge" role="img" aria-label="Note Google : ${D.site.reviews.label}, ${D.site.reviews.score} sur 5"><span class="g-badge-top"><b>${D.site.reviews.label.toUpperCase()}</b><i></i><b>${D.site.reviews.score}</b></span><span class="g-badge-g"><span>G</span><span>o</span><span>o</span><span>g</span><span>l</span><span>e</span></span></span>
      <nav class="hd-nav" aria-label="Navigation principale">
        ${NAV.map(([t, , h]) => `<a href="${h}"${isCurrent(h)}>${t}</a>`).join("")}
      </nav>
      <a class="hd-tel" href="tel:${D.site.phoneIntl}">${D.site.phone}</a>
      <a class="hd-rdv" href="contact.html">Rendez-vous</a>
      <button class="hd-burger" type="button" aria-expanded="false" aria-controls="menu-mobile" aria-label="Ouvrir le menu"><span></span></button>
    </div>
    <nav class="menu-mobile" id="menu-mobile" hidden aria-label="Menu mobile">
      ${NAV.map(([, t, h]) => `<a href="${h}"${isCurrent(h)}>${t}</a>`).join("")}
    </nav>
  </header>`;

  /* ---------- Pied de page (WP : footer.php + widgets) ---------- */
  const footer = `
  <footer class="site-footer"><div class="wrap">
    <div class="footer-grid">
      <div>
        <a class="logo" href="index.html" aria-label="Le Comptoir d'Or, accueil"><span class="brand" aria-hidden="true"><span class="brand-t">Le Comptoir D’Or</span><span class="brand-s">Achat - Vente</span></span></a>
        <p>Achat et vente d'or, d'argent et de métaux précieux. Estimation gratuite, paiement le jour même par virement instantané.</p>
        <p class="footer-contact"><a href="tel:${D.site.phoneIntl}">☎ ${D.site.phone}</a><a href="https://wa.me/${D.site.whatsapp}" rel="noopener">✆ WhatsApp</a><a href="mailto:${D.site.email}">✉ ${D.site.email}</a></p>
        <a class="btn btn-gold" href="contact.html">Prendre rendez-vous</a>
      </div>
      <div>
        <h4>Services</h4>
        <ul>
          <li><a href="acheter-de-lor.html">Acheter de l'or</a></li>
          <li><a href="vendre-de-lor.html">Vendre de l'or</a></li>
          <li><a href="rachat-de-bijoux.html">Rachat de bijoux</a></li>
          <li><a href="autres-metaux.html">Argent, platine, palladium</a></li>
          <li><a href="diamant.html">Diamants</a></li>
          <li><a href="cours-de-lor.html">Cours de l'or</a></li>
          <li><a href="valeur-pieces.html">Valeur de vos pièces</a></li>
          <li><a href="articles.html">Conseils & articles</a></li>
        </ul>
      </div>
      <div>
        <h4>Informations</h4>
        <ul>
          <li><a href="qui-sommes-nous.html">Qui sommes-nous</a></li>
          <li><a href="faq.html">Questions fréquentes</a></li>
          <li><a href="fiscalite.html">Fiscalité de l'or</a></li>
          <li><a href="mentions-legales.html">Mentions légales</a></li>
          <li><a href="cgv.html">Conditions générales</a></li>
          <li><a href="confidentialite.html">Confidentialité</a></li>
          <li><a href="credits-photos.html">Crédits photos</a></li>
        </ul>
      </div>
      <div>
        <h4>Nos boutiques</h4>
        <ul class="footer-shops">${D.boutiques.map(b => {
          const h = (b.horaires || [])[0];
          const hTxt = b.bientot ? `<span class="footer-hours footer-soon">${soon(b)}</span>`
            : h && !/compl/i.test(h[1]) ? `<span class="footer-hours">${h[0].replace("Lundi – Samedi", "Lun. – sam.")} : ${h[1]}</span>` : "";
          return `<li><a href="${b.page}"><strong>${b.nom}</strong></a><span>${b.adresse}, ${b.cp} ${b.ville}</span>${hTxt}</li>`;
        }).join("")}</ul>
      </div>
    </div>
    <ul class="footer-trust">
      <li>Virement instantané le jour même</li>
      <li>Analyse non destructive devant vous</li>
      <li>Bordereau d'achat et taxe acquittée</li>
      <li>Estimation gratuite, sans engagement</li>
    </ul>
    <div class="footer-bottom">
      <span>© ${new Date().getFullYear()} Le Comptoir d'Or. Tous droits réservés.</span>
      <span><a href="${D.site.instagram}" rel="noopener">Instagram</a> · <a href="${D.site.facebook}" rel="noopener">Facebook</a></span>
    </div>
  </div></footer>
  <div class="proto-note">Prototype V1 : <span data-bind="statut"></span>. Les primes et marges sont des valeurs de démonstration.</div>
  <a class="wa-float" href="https://wa.me/${D.site.whatsapp}" aria-label="Nous écrire sur WhatsApp" rel="noopener">✆</a>
  <nav class="mobile-bar" aria-label="Contact rapide">
    <a href="tel:${D.site.phoneIntl}"><span aria-hidden="true">☎</span>Appeler</a>
    <a href="https://wa.me/${D.site.whatsapp}" rel="noopener"><span aria-hidden="true">✆</span>WhatsApp</a>
    <a class="mb-gold" href="contact.html"><span aria-hidden="true">📅</span>Rendez-vous</a>
  </nav>`;

  const hEl = $("#site-header"); if (hEl) hEl.outerHTML = header;
  const fEl = $("#site-footer"); if (fEl) fEl.outerHTML = footer;

  /* ---------- Données structurées Google (WP : Yoast / Rank Math) ---------- */
  const addLd = (obj) => { const s = document.createElement("script"); s.type = "application/ld+json"; s.textContent = JSON.stringify(obj); document.head.appendChild(s); };
  const faqItems = $$(".faq details").map(d => ({ "@type": "Question", name: d.querySelector("summary").textContent.trim(),
    acceptedAnswer: { "@type": "Answer", text: d.querySelector("div")?.textContent.trim() || "" } }));
  if (faqItems.length) addLd({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqItems });
  if (/(^|\/)(index\.html)?$/.test(location.pathname)) addLd({
    "@context": "https://schema.org", "@type": "Organization", name: D.site.name,
    url: new URL(".", location.href).href, logo: new URL("assets/img/logo.webp", location.href).href,
    telephone: D.site.phoneIntl, email: D.site.email, sameAs: [D.site.instagram, D.site.facebook],
    location: D.boutiques.filter(b => !b.bientot).map(b => ({ "@type": "Store", name: `${D.site.name} ${b.nom}`,
      address: { "@type": "PostalAddress", streetAddress: b.adresse, postalCode: b.cp, addressLocality: b.ville, addressCountry: "FR" } }))
  });

  onCours(() => {
    const t = $(".ticker-track"); if (t) t.innerHTML = tickerItems();
    const off = D.cours.source !== "direct" && !D.cours.chargement;
    const live = $(".ticker-live"); if (live) live.classList.toggle("offline", off);
    $$(".live-pill").forEach(p => { p.classList.toggle("offline", off); p.lastChild.textContent = pastille(); });
  });

  // Menu mobile
  const burger = $(".hd-burger"), menuMobile = $("#menu-mobile");
  if (burger) burger.addEventListener("click", () => {
    const open = burger.getAttribute("aria-expanded") !== "true";
    burger.setAttribute("aria-expanded", open);
    menuMobile.hidden = !open;
  });

  /* ---------- Remplissage générique : data-bind ---------- */
  const binds = {
    "phone": () => `<a href="tel:${D.site.phoneIntl}">${D.site.phone}</a>`,
    "email": () => `<a href="mailto:${D.site.email}">${D.site.email}</a>`,
    "cours-or": () => eur(D.cours.or),
    "cours-18": () => eur(coursGramme("18")),
    "cours-argent": () => eur(D.cours.argent),
    "cours-platine": () => eur(D.cours.platine),
    "cours-palladium": () => eur(D.cours.palladium),
    "maj": () => majour(),
    "statut": () => statut(),
    "reviews-count": () => D.site.reviews.count,
    "reviews-score": () => D.site.reviews.score,
    "years": () => D.site.yearsExperience
  };
  onCours(() => $$("[data-bind]").forEach(el => { const f = binds[el.dataset.bind]; if (f) el.innerHTML = f(); }));
  /* V2 · valeur en direct d'une quantité de métal fin, dans les articles : <strong data-valeur="or:5.806"></strong>
     (métal : or, argent, platine, palladium ; quantité en grammes de métal fin). */
  onCours(() => $$("[data-valeur]").forEach(el => { const [m, g] = el.dataset.valeur.split(":"); if (D.cours[m]) el.textContent = eur(parseFloat(g) * D.cours[m]); }));

  /* ---------- Tableau de cours (WP : shortcode [cdo_cours]) ---------- */
  onCours(() => $$("[data-cours-table]").forEach(el => {
    const mode = el.dataset.coursTable; // "short" | "full"
    const rows = [
      ["Or fin 24 carats (999‰)", eur(D.cours.or) + " /g"],
      ["Or 22 carats (916‰)", eur(coursGramme("22")) + " /g"],
      ["Or 18 carats (750‰)", eur(coursGramme("18")) + " /g"],
      ["Or 14 carats (585‰)", eur(coursGramme("14")) + " /g"],
      ["Or 9 carats (375‰)", eur(coursGramme("9")) + " /g"],
      ["Once d'or (31,1 g)", eur(D.cours.or * 31.1035)],
      ["Lingot 1 kg", eur(D.cours.or * 1000, 0)],
      ["Argent fin (999‰)", eur(D.cours.argent) + " /g"],
      ["Argent 925‰", eur(D.cours.argent * 0.925) + " /g"],
      ["Platine fin (999‰)", eur(D.cours.platine) + " /g"],
      ["Platine 950‰", eur(D.cours.platine * 0.95) + " /g"],
      ["Palladium fin (999‰)", eur(D.cours.palladium) + " /g"]
    ];
    const list = mode === "short" ? [rows[0], rows[2], rows[5], rows[6], rows[7]] : rows;
    if (mode === "short") {
      el.innerHTML = `<table>${list.map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join("")}</table>`;
    } else {
      el.innerHTML = `<table class="table"><thead><tr><th>Métal / titre</th><th class="num">Valeur métal</th></tr></thead><tbody>${list.map(r => `<tr><td>${r[0]}</td><td class="num"><strong>${r[1]}</strong></td></tr>`).join("")}</tbody></table>`;
    }
  }));

  /* ---------- Cartes produits (WP : boucle WooCommerce) ---------- */
  const photoUrl = (k) => `assets/img/produits/${k}.jpg`;
  const photosOf = (p) => (D.photos && D.photos[p.ref]) || [];
  const visual = (p, big) => {
    const ph = photosOf(p);
    if (ph.length) {
      const alt = (i) => `${p.nom}${ph.length > 1 ? (i ? ", revers" : ", face") : ""}`;
      return `<span class="ph${ph.length > 1 ? " has-back" : ""}">` +
        ph.slice(0, 2).map((k, i) => `<img src="${photoUrl(k)}" alt="${alt(i)}" loading="lazy" width="720" height="720">`).join("") + `</span>`;
    }
    const s = p.metal === "argent" ? " silver" : "";
    const lg = big ? " lg" : "";
    if (p.cat === "lingots-or" || p.ref === "lingot-argent-1kg") return `<div class="bar${s}${lg}">${p.poids >= 1000 ? "1 kg" : p.poids + " g"}</div>`;
    const label = { "napoleon-20-francs": "20<br>F", "marianne-coq-20-francs": "20<br>F", "vreneli-20-francs-suisse": "20<br>Fr", "10-francs-napoleon": "10<br>F", "souverain": "£", "krugerrand": "1<br>oz", "maple-leaf": "1<br>oz", "50-pesos": "50<br>$", "silver-eagle": "1<br>oz", "5-francs-semeuse": "5<br>F", "50-francs-hercule": "50<br>F" }[p.ref] || "Au";
    return `<div class="coin${s}${lg}">${label}</div>`;
  };
  const card = (p) => `
    <article class="product" data-cat="${p.cat}">
      <a class="product-media" href="produit.html?ref=${p.ref}" aria-hidden="true" tabindex="-1">${visual(p)}</a>
      <div class="product-body">
        <span class="tag">${p.cat === "argent" ? "Argent" : p.cat === "lingots-or" ? "Lingot" : "Pièce d'or"}</span>
        <h3><a href="produit.html?ref=${p.ref}">${p.nom}</a></h3>
        <div class="product-meta">${num(p.fin, p.fin % 1 ? 3 : 0)} g de métal fin · ${String(p.titre).replace(".", ",")}‰</div>
        <div class="product-price">${eur(prixVente(p))}<small>${p.tva ? "TTC, TVA 20 % incluse" : "Exonéré de TVA"} · indexé sur le cours</small></div>
        <a class="btn btn-dark" href="produit.html?ref=${p.ref}">Voir le produit</a>
      </div>
    </article>`;

  onCours(() => $$("[data-products]").forEach(el => {
    const f = el.dataset.products;
    const list = D.produits.filter(p => f === "populaires" ? p.populaire : f === "all" ? true : p.cat === f);
    el.innerHTML = list.map(card).join("");
  }));

  // Filtres catalogue
  const chips = $$(".chip[data-filter]");
  const grid = $("#catalogue");
  if (grid && chips.length) {
    const apply = () => {
      const active = $(".chip[aria-pressed='true']").dataset.filter;
      const list = D.produits.filter(p => active === "all" || (active === "populaires" ? p.populaire : p.cat === active));
      grid.innerHTML = list.map(card).join("");
    };
    chips.forEach(c => c.addEventListener("click", () => { chips.forEach(x => x.setAttribute("aria-pressed", "false")); c.setAttribute("aria-pressed", "true"); apply(); }));
    const hash = location.hash.slice(1);
    const match = chips.find(c => c.dataset.filter === hash);
    if (match) match.click();
    onCours(apply);
  }

  /* ---------- Fiche produit (WP : single-product.php) ---------- */
  const pdp = $("#pdp");
  if (pdp) {
    const ref = new URLSearchParams(location.search).get("ref") || "napoleon-20-francs";
    const p = D.produits.find(x => x.ref === ref) || D.produits[0];
    document.title = `${p.nom} : achat au cours du jour | Le Comptoir d'Or`;
    $("#bc-nom").textContent = p.nom;
    const rachatPct = p.metal === "argent" ? D.rachat.argent : p.cat === "lingots-or" ? D.rachat.lingots : D.rachat.pieces;
    const specs = [
      ["Poids brut", num(p.poids, p.poids % 1 ? 3 : 0) + " g"],
      ["Titre", String(p.titre).replace(".", ",") + " ‰"],
      ["Métal fin", num(p.fin, p.fin % 1 ? 3 : 0) + " g"],
      p.diam && ["Diamètre", String(p.diam).replace(".", ",") + " mm"],
      p.epoque && ["Frappe", p.epoque],
      p.pays && ["Origine", p.pays],
      ["Fiscalité à l'achat", p.tva ? "TVA 20 % incluse" : "Or d'investissement, exonéré de TVA"]
    ].filter(Boolean);
    const ph = photosOf(p);
    const gallery = ph.length
      ? `<div class="pdp-gallery">
           <div class="pdp-media"><img id="pdp-main" src="${photoUrl(ph[0])}" alt="${p.nom}" width="720" height="720"></div>
           ${ph.length > 1 ? `<div class="pdp-thumbs">${ph.map((k, i) => `<button type="button" class="pdp-thumb${i ? "" : " active"}" data-src="${photoUrl(k)}" aria-label="${i ? "Revers" : "Face"}"><img src="${photoUrl(k)}" alt=""></button>`).join("")}</div>` : ""}
           ${(D.photosIndicatives || []).includes(p.ref) ? `<p class="small muted center">Photo non contractuelle d'un lingot du même type : le poids gravé, la marque et le design dépendent de l'affineur.</p>` : ""}
         </div>`
      : `<div class="pdp-media">${visual(p, true)}</div>`;
    pdp.innerHTML = `
      ${gallery}
      <div>
        <span class="tag">${p.cat === "argent" ? "Argent" : p.cat === "lingots-or" ? "Lingot d'or" : "Pièce d'or"}</span>
        <h1 style="font-size:2.6rem;margin-top:.3em">${p.nom}</h1>
        <a class="note-google" data-note-google href="index.html#avis"></a>
        <p class="muted">${p.desc}</p>
        <div class="pdp-price" id="pdp-price"></div>
        <p class="small muted">Prix unitaire indexé sur le <span data-bind="statut"></span>. Le prix est figé au moment de votre réservation.</p>
        <div class="btn-row" style="align-items:center;margin:22px 0">
          <div class="qty"><button type="button" data-q="-1" aria-label="Moins">−</button><input id="qte" type="number" min="1" value="1" aria-label="Quantité"><button type="button" data-q="1" aria-label="Plus">+</button></div>
          <a class="btn btn-gold" id="reserver" href="contact.html?sujet=achat&produit=${p.ref}">Réserver en boutique</a>
        </div>
        <ul class="pdp-trust">
          <li>Authenticité contrôlée en boutique avant remise</li>
          <li>Prix figé dès votre réservation</li>
          <li>Rachat possible à tout moment au cours du jour</li>
          <li>Facture remise, à conserver pour la fiscalité</li>
        </ul>
        <div class="callout small"><strong>Retrait sécurisé en boutique</strong>, sur rendez-vous, dans la boutique de votre choix (Versailles, Paris 17 Batignolles ou Les Ternes). Règlement par virement ou carte bancaire. Pièce d'identité obligatoire.</div>
        <table class="specs">${specs.map(s => `<tr><td class="muted">${s[0]}</td><td>${s[1]}</td></tr>`).join("")}</table>
        <p class="small muted">Vous souhaitez revendre ce produit plus tard ? Nous le rachetons au cours du jour (estimation indicative aujourd'hui : <strong id="pdp-rachat"></strong>).</p>
      </div>`;
    $$(".pdp-thumb").forEach(t => t.addEventListener("click", () => {
      $("#pdp-main").src = t.dataset.src;
      $$(".pdp-thumb").forEach(x => x.classList.toggle("active", x === t));
    }));
    const qte = $("#qte");
    const upd = () => { const q = Math.max(1, parseInt(qte.value) || 1); qte.value = q; $("#pdp-price").innerHTML = eur(prixVente(p) * q) + (q > 1 ? ` <span class="small muted">(${q} × ${eur(prixVente(p))})</span>` : ""); $("#reserver").href = `contact.html?sujet=achat&produit=${p.ref}&qte=${q}`; };
    $$("[data-q]").forEach(b => b.addEventListener("click", () => { qte.value = (parseInt(qte.value) || 1) + parseInt(b.dataset.q); upd(); }));
    qte.addEventListener("input", upd);
    const sim = $("#similaires");
    onCours(() => {
      upd();
      $("#pdp-rachat").textContent = eur(valeurMetal(p) * (1 - rachatPct));
      $$("#pdp [data-bind='statut']").forEach(el => el.textContent = statut());
      if (sim) sim.innerHTML = D.produits.filter(x => x.cat === p.cat && x.ref !== p.ref).slice(0, 4).map(card).join("");
    });
  }

  /* ---------- Simulateur de rachat (WP : bloc / shortcode [cdo_estimation]) ---------- */
  const est = $("#estimateur");
  if (est) {
    const run = () => {
      const type = $("#est-type").value;
      const poids = parseFloat(String($("#est-poids").value).replace(",", ".")) || 0;
      let valeur, marge, titre;
      const metal = ["argent", "platine", "palladium"].find(m => type.startsWith(m)) || "or";
      titre = D.titres[type];
      valeur = poids * titre * D.cours[metal];
      marge = D.rachat.estimation ?? (metal === "or" ? D.rachat.bijoux : D.rachat[metal]);
      const offre = valeur * (1 - marge);
      $("#est-res").innerHTML = poids > 0
        ? `<div class="small muted">Estimation indicative</div><div class="big">${eur(offre)}</div>
           <div class="small muted">${num(poids)} g × ${num(titre * 1000, 0)}‰ = ${num(poids * titre)} g de métal fin.</div>
           <div class="est-bonus">Estimation indicative calculée sur le cours du jour. Le prix définitif est fixé en boutique, après pesée et analyse du titre devant vous.</div>`
        : `<div class="small muted">Indiquez un poids pour obtenir une estimation.</div>`;
    };
    $$("#estimateur input, #estimateur select").forEach(e => e.addEventListener("input", run));
    onCours(run);
  }

  /* ---------- Simulateur fiscal (WP : shortcode [cdo_fiscalite]) ---------- */
  const fis = $("#fiscal");
  if (fis) {
    const run = () => {
      const vente = parseFloat($("#fis-vente").value) || 0;
      const achatConnu = $("#fis-justif").value === "oui";
      const achat = parseFloat($("#fis-achat").value) || 0;
      const ans = parseInt($("#fis-ans").value) || 0;
      $("#fis-achat-wrap").style.display = achatConnu ? "" : "none";
      $("#fis-ans-wrap").style.display = achatConnu ? "" : "none";
      const tmp = vente * 0.115;
      let pvHtml = `<div class="small muted">Impossible sans justificatif d'achat (facture, relevé…).</div>`;
      let pv = Infinity;
      if (achatConnu) {
        const gain = Math.max(0, vente - achat);
        const abatt = ans >= 22 ? 1 : Math.max(0, (ans - 2) * 0.05);
        pv = gain * (1 - abatt) * 0.362;
        pvHtml = `<div class="big">${eur(pv)}</div><div class="small muted">Plus-value ${eur(gain)} · abattement ${num(abatt * 100, 0)} %${ans >= 22 ? " (exonération totale)" : ""}</div>`;
      }
      const best = pv < tmp ? "pv" : "tmp";
      $("#fis-res").innerHTML = `
        <div class="${best === "tmp" ? "best" : ""}"><div class="small"><strong>Taxe forfaitaire</strong> (11,5 % du prix de vente)</div>${best === "tmp" ? '<div class="badge-best">Le plus avantageux</div>' : ""}<div class="big">${eur(tmp)}</div></div>
        <div class="${best === "pv" ? "best" : ""}"><div class="small"><strong>Régime des plus-values</strong> (36,2 % du gain)</div>${best === "pv" ? '<div class="badge-best">Le plus avantageux</div>' : ""}${pvHtml}</div>`;
    };
    $$("#fiscal input, #fiscal select").forEach(e => e.addEventListener("input", run));
    run();
  }

  /* ---------- Cartes boutiques ---------- */
  /* V2 · Texte valable seulement avant l'ouverture d'une boutique : <p data-si-bientot="slug">…</p>
     (et data-si-ouverte="slug" pour le texte à afficher une fois ouverte). Disparaît tout seul le jour J. */
  $$("[data-si-bientot]").forEach(el => { const b = D.boutiques.find(x => x.slug === el.dataset.siBientot); if (!b || !b.bientot) el.remove(); });
  $$("[data-si-ouverte]").forEach(el => { const b = D.boutiques.find(x => x.slug === el.dataset.siOuverte); if (!b || b.bientot) el.remove(); });

  /* V2 · Pages villes : liens « Vous venez de… » (data-villes="" pour toutes, ou "versailles,paris-ternes") */
  $$("[data-villes]").forEach(el => {
    const f = el.dataset.villes ? el.dataset.villes.split(",") : null;
    const vs = (D.villes || []).filter(v => !f || f.includes(v.boutique));
    el.innerHTML = vs.map(v => `<a class="chip" href="${v.slug}.html">${v.nom}</a>`).join("");
    if (!vs.length) el.remove();
  });

  // data-boutiques="" : toutes les boutiques ; data-boutiques="versailles" : seulement celle-ci (pages villes)
  $$("[data-boutiques]").forEach(el => {
    const f = el.dataset.boutiques ? el.dataset.boutiques.split(",") : null;
    el.innerHTML = D.boutiques.filter(b => !f || f.includes(b.slug)).map(b => `
      <article class="shop-card">
        ${b.photo
          ? `<a class="shop-photo" href="${b.page}"><img src="${b.photo}" alt="Devanture du Comptoir d'Or ${b.nom}" loading="lazy" width="980" height="980"></a>`
          : `<a class="shop-photo empty" href="${b.page}"><span class="shop-ph-mark">Le Comptoir d'Or</span><span class="shop-ph-lieu">${b.nom}</span>${b.bientot ? `<span class="shop-ph-soon">${soon(b)}</span>` : ""}</a>`}
        <div class="body">
          <span class="tag${b.bientot ? " tag-soon" : ""}">${b.bientot ? soon(b) : b.quartier}</span>
          <h3>${b.nom}</h3>
          <div>${b.adresse}<br>${b.cp} ${b.ville}${b.repere ? `<br><span class="small muted">${b.repere}</span>` : ""}</div>
          <ul class="hours">${horairesHtml(b)}</ul>
          <div class="btn-row">
            <a class="btn btn-dark" href="${b.page}">${b.bientot ? "En savoir plus" : "Voir la boutique"}</a>
            ${b.bientot
              ? `<a class="btn btn-ghost" href="contact.html?boutique=${b.slug}">Pré-réserver</a>`
              : `<a class="btn btn-ghost" href="contact.html?boutique=${b.slug}">Rendez-vous</a>`}
          </div>
        </div>
      </article>`).join("");
  });

  /* ---------- Fiche boutique ---------- */
  const shop = $("[data-boutique]");
  if (shop) {
    const b = D.boutiques.find(x => x.slug === shop.dataset.boutique);
    const q = encodeURIComponent(`${b.adresse}, ${b.cp} ${b.ville}`);
    $$("[data-shop]").forEach(el => {
      const k = el.dataset.shop;
      if (k === "adresse") el.innerHTML = `${b.adresse}<br>${b.cp} ${b.ville}${b.repere ? `<br><span class="small muted">${b.repere}</span>` : ""}`;
      if (k === "horaires") el.innerHTML = horairesHtml(b);
      if (k === "acces") el.textContent = b.acces;
      if (k === "itineraire") el.href = `https://www.google.com/maps/search/?api=1&query=${q}`;
      if (k === "rdv") {
        el.href = `contact.html?boutique=${b.slug}`;
        if (b.bientot) el.textContent = "Réserver un créneau dès l'ouverture";
      }
      if (k === "prevenir") {   // lien secondaire, seulement avant l'ouverture
        if (b.bientot) el.href = `contact.html?sujet=autre&boutique=${b.slug}&ouverture=${b.slug}`;
        else el.remove();
      }
      if (k === "statut") {     // badge et phrase « Ouverture en … », retirés une fois la boutique ouverte
        if (b.bientot) el.innerHTML = el.tagName === "P"
          ? `${soon(b)}. En attendant, nos boutiques de <a href="boutique-versailles.html">Versailles</a> et de <a href="nos-boutiques.html">Paris 17</a> vous accueillent.`
          : soon(b);
        else el.remove();
      }
      if (k === "photo") el.innerHTML = b.photo
        ? `<img class="shop-hero-img" src="${b.photo}" alt="Devanture du Comptoir d'Or ${b.nom}" width="980" height="980">`
        : `<div class="shop-photo empty shop-hero-img"><span class="shop-ph-mark">Le Comptoir d'Or</span><span class="shop-ph-lieu">${b.nom}</span>${b.bientot ? `<span class="shop-ph-soon">${soon(b)}</span>` : ""}</div>`;
      if (k === "map") el.innerHTML = `<button class="btn btn-ghost" type="button">Afficher la carte (Google Maps)</button><p class="small muted">La carte n'est chargée qu'à votre demande (Google peut déposer des cookies).</p>`;
    });
    /* Données structurées pour Google (fiche locale). WP : Yoast Local SEO ou Rank Math. */
    const ld = document.createElement("script");
    ld.type = b.bientot ? "text/plain" : "application/ld+json";   // pas de fiche Google tant que la boutique n'est pas ouverte
    ld.textContent = JSON.stringify({
      "@context": "https://schema.org", "@type": "Store",
      name: `${D.site.name} ${b.nom}`, url: location.href.split("?")[0],
      telephone: D.site.phoneIntl, email: D.site.email,
      image: b.photo ? new URL(b.photo, location.href).href : undefined,
      address: { "@type": "PostalAddress", streetAddress: b.adresse, postalCode: b.cp, addressLocality: b.ville, addressCountry: "FR" },
      sameAs: [D.site.instagram, D.site.facebook]
    });
    document.head.appendChild(ld);

    const mapBox = $("[data-shop='map']");
    if (mapBox) mapBox.querySelector("button").addEventListener("click", () => {
      mapBox.innerHTML = `<iframe class="map-frame" loading="lazy" title="Plan d'accès ${b.nom}" src="https://www.google.com/maps?q=${q}&output=embed"></iframe>`;
    });
  }

  /* ---------- V2 · Articles (WP : articles natifs + modèle single.php) ---------- */
  const ARTS = D.articles || [];
  const dateFr = (d) => new Date(d + "T12:00:00").toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
  const carteArticle = (a) => `
    <a class="card art-card" href="${a.slug}.html">
      <img class="card-img${a.produitImg ? " card-img-obj" : ""}" src="${a.img}" alt="" loading="lazy" width="600" height="400">
      <span class="tag">${a.cat}</span>
      <h3>${a.titre}</h3>
      <p class="muted small">${a.resume}</p>
      <span class="small muted art-card-meta">${a.lecture} min de lecture</span>
    </a>`;
  // Listes d'articles : data-articles="3" (nombre max), data-exclude="slug", data-cat="Vendre"
  $$("[data-articles]").forEach(el => {
    const n = parseInt(el.dataset.articles) || ARTS.length;
    el.innerHTML = ARTS.filter(a => a.slug !== el.dataset.exclude && (!el.dataset.cat || a.cat === el.dataset.cat)).slice(0, n).map(carteArticle).join("");
  });
  // Page liste : filtres par rubrique
  const artFiltres = $("[data-art-filtres]");
  if (artFiltres) {
    const cats = [...new Set(ARTS.map(a => a.cat))];
    artFiltres.innerHTML = `<button type="button" class="chip" data-c="" aria-pressed="true">Tous</button>` + cats.map(c => `<button type="button" class="chip" data-c="${c}" aria-pressed="false">${c}</button>`).join("");
    const liste = $("[data-art-liste]");
    const montrer = (c) => { liste.innerHTML = ARTS.filter(a => !c || a.cat === c).map(carteArticle).join(""); };
    montrer("");
    artFiltres.addEventListener("click", e => { const b = e.target.closest(".chip"); if (!b) return; $$(".chip", artFiltres).forEach(x => x.setAttribute("aria-pressed", x === b)); montrer(b.dataset.c); });
  }
  // Page article : méta, sommaire, données Google
  const artEl = $("[data-article]");
  if (artEl) {
    const a = ARTS.find(x => x.slug === artEl.dataset.article);
    if (a) {
      const meta = $("[data-art-meta]");
      if (meta) meta.textContent = `Par l'équipe du Comptoir d'Or · Publié le ${dateFr(a.date)}${a.maj ? ` · Mis à jour le ${dateFr(a.maj)}` : ""} · ${a.lecture} min de lecture`;
      const ld = document.createElement("script");
      ld.type = "application/ld+json";
      ld.textContent = JSON.stringify({ "@context": "https://schema.org", "@graph": [
        { "@type": "Article", headline: a.titre, description: a.resume, image: new URL(a.img, location.href).href,
          datePublished: a.date, dateModified: a.maj || a.date, inLanguage: "fr-FR",
          author: { "@type": "Organization", name: D.site.name }, publisher: { "@type": "Organization", name: D.site.name },
          mainEntityOfPage: location.href.split("#")[0] },
        { "@type": "BreadcrumbList", itemListElement: [
          { "@type": "ListItem", position: 1, name: "Accueil", item: new URL("index.html", location.href).href },
          { "@type": "ListItem", position: 2, name: "Conseils & articles", item: new URL("articles.html", location.href).href },
          { "@type": "ListItem", position: 3, name: a.titre } ] }
      ] });
      document.head.appendChild(ld);
    }
    const toc = $("[data-toc]"), hs = $$(".art-body h2[id]");
    const lt = hs.every(h => /^\d/.test(h.textContent)) ? "ul" : "ol";   // titres déjà numérotés : pas de double numéro
    if (toc && hs.length > 2) toc.innerHTML = `<p class="art-toc-t">Sommaire</p><${lt}>${hs.map(h => `<li><a href="#${h.id}">${h.textContent}</a></li>`).join("")}</${lt}>`;
    else if (toc) toc.remove();
  }

  /* ---------- Formulaire de contact / RDV (WP : Contact Form 7 / WPForms + agenda) ---------- */
  const form = $("#rdv-form");
  if (form) {
    const params = new URLSearchParams(location.search);
    const sel = $("#f-boutique");
    // Les boutiques pas encore ouvertes restent réservables (pré-réservation), avec leur mention d'ouverture.
    sel.innerHTML = `<option value="">Indifférent</option>` + D.boutiques.map(b => `<option value="${b.slug}">${b.nom}${b.bientot ? ` (${soon(b).toLowerCase()})` : ""}</option>`).join("");
    if (params.get("boutique")) sel.value = params.get("boutique");
    // Date au plus tôt : aujourd'hui, ou le jour d'ouverture pour une boutique qui n'a pas encore ouvert.
    const dateIn = $("#f-date");
    const majDateMin = () => {
      const b = D.boutiques.find(x => x.slug === sel.value);
      dateIn.min = b && b.bientot && b.ouvertureDate > auj ? b.ouvertureDate : auj;
      if (dateIn.value && dateIn.value < dateIn.min) dateIn.value = dateIn.min;
    };
    sel.addEventListener("change", majDateMin);
    majDateMin();
    const sujet = params.get("sujet");
    if (sujet) $("#f-sujet").value = sujet;
    const ouv = D.boutiques.find(b => b.slug === params.get("ouverture"));
    if (ouv) $("#f-message").value = `Bonjour, je souhaite être prévenu(e) de l'ouverture de la boutique de ${ouv.nom}.`;
    const prod = D.produits.find(p => p.ref === params.get("produit"));
    if (prod) $("#f-message").value = `Bonjour, je souhaite réserver ${params.get("qte") || 1} × ${prod.nom}.`;
    // V2 · liste venant de l'outil « Valeur de vos pièces » : pieces=id:qte,id:qte
    const pcs = (params.get("pieces") || "").split(",").map(s => s.split(":")).map(([id, n]) => [(D.pieces || []).find(p => p.id === id), parseInt(n) || 0]).filter(([p, n]) => p && n > 0);
    if (pcs.length) $("#f-message").value = `Bonjour, je souhaite faire estimer les pièces suivantes : ${pcs.map(([p, n]) => `${n} × ${p.nom}`).join(", ")}.`;
    /* V2 · Le site n'a pas de serveur : la demande est envoyée par WhatsApp ou par e-mail,
       depuis le téléphone ou la messagerie du client (WP : remplacé par l'envoi de Contact Form 7). */
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!form.reportValidity()) return;
      const v = (id) => ($("#" + id).value || "").trim();
      const opt = (id) => { const s = $("#" + id); return s.options[s.selectedIndex] ? s.options[s.selectedIndex].text : ""; };
      const dateTxt = v("f-date") ? new Date(v("f-date") + "T12:00:00").toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" }) : "";
      const lignes = [
        "Bonjour, je souhaite prendre rendez-vous.",
        `Nom : ${v("f-nom")}`, `Téléphone : ${v("f-tel")}`, v("f-email") ? `E-mail : ${v("f-email")}` : "",
        `Objet : ${opt("f-sujet")}`, `Boutique : ${opt("f-boutique")}`,
        dateTxt ? `Date souhaitée : ${dateTxt}, ${opt("f-creneau").toLowerCase()}` : "",
        v("f-message") ? `Message : ${v("f-message")}` : ""
      ].filter(Boolean);
      const txt = lignes.join("\n");
      const ok = $(".form-ok");
      ok.innerHTML = `<p style="margin:0 0 10px">Dernière étape : envoyez votre demande, nous vous confirmons le créneau rapidement.</p>
        <div class="btn-row"><a class="btn btn-gold" href="https://wa.me/${D.site.whatsapp}?text=${encodeURIComponent(txt)}" target="_blank" rel="noopener">Envoyer par WhatsApp</a>
        <a class="btn btn-ghost" href="mailto:${D.site.email}?subject=${encodeURIComponent("Demande de rendez-vous – " + v("f-nom"))}&body=${encodeURIComponent(txt)}">Envoyer par e-mail</a></div>`;
      ok.style.display = "block";
      ok.scrollIntoView({ block: "nearest", behavior: "smooth" });
    });
  }

  /* ---------- V2 · Réservation en ligne Cal.com (contact.html, bloc [data-calcom]) ---------- */
  const calZone = $("[data-calcom]");
  if (calZone) {
    const C = (D.rdv && D.rdv.calcom) || {};
    const lien = (slug) => (C.liens || {})[slug] || "";
    const shops = D.boutiques.filter(b => lien(b.slug));
    if (!shops.length) calZone.remove();   // pas encore de compte Cal.com : seul le formulaire reste
    else {
      const choix = $("[data-cal-choix]", calZone), cadre = $("[data-cal-cadre]", calZone), secours = $("[data-cal-lien]", calZone);
      choix.innerHTML = shops.map(b => `<button type="button" class="chip" data-s="${b.slug}" aria-pressed="false">${b.nom}${b.bientot ? ` · ${b.ouvertureDate ? "dès le " + new Date(b.ouvertureDate + "T12:00").toLocaleDateString("fr-FR", { day: "numeric", month: "long" }) : soon(b).toLowerCase()}` : ""}</button>`).join("");
      // Chargeur officiel de l'intégration Cal.com (embed.js), chargé seulement sur cette page.
      (function (C_, A, L) { const p = (a, ar) => a.q.push(ar); const d = C_.document; C_.Cal = C_.Cal || function () { const cal = C_.Cal; const ar = arguments; if (!cal.loaded) { cal.ns = {}; cal.q = cal.q || []; d.head.appendChild(d.createElement("script")).src = A; cal.loaded = true; } if (ar[0] === L) { const api = function () { p(api, arguments); }; const ns = ar[1]; api.q = api.q || []; if (typeof ns === "string") { cal.ns[ns] = cal.ns[ns] || api; p(cal.ns[ns], ar); p(cal, ["initNamespace", ns]); } else p(cal, ar); return; } p(cal, ar); }; })(window, (C.origin || "https://cal.com").replace("://cal.com", "://app.cal.com") + "/embed/embed.js", "init");
      const montrer = (slug) => {
        $$(".chip", choix).forEach(x => x.setAttribute("aria-pressed", x.dataset.s === slug));
        const ns = "cdo_" + slug.replace(/-/g, "_");
        cadre.innerHTML = `<div id="cal-${slug}" class="cal-inline"></div>`;
        window.Cal("init", ns, { origin: C.origin || "https://cal.com" });
        window.Cal.ns[ns]("inline", { elementOrSelector: `#cal-${slug}`, calLink: lien(slug), layout: "month_view" });
        window.Cal.ns[ns]("ui", { styles: { branding: { brandColor: "#b48a32" } }, hideEventTypeDetails: false, layout: "month_view" });
        secours.href = `${C.origin || "https://cal.com"}/${lien(slug)}`;
      };
      choix.addEventListener("click", e => { const b = e.target.closest(".chip"); if (b) montrer(b.dataset.s); });
      const voulu = new URLSearchParams(location.search).get("boutique");
      montrer(shops.some(b => b.slug === voulu) ? voulu : shops[0].slug);
    }
  }

  /* ---------- Onglets FAQ ---------- */
  const tabs = $$(".faq-tabs .chip");
  if (tabs.length) tabs.forEach(t => t.addEventListener("click", () => {
    tabs.forEach(x => x.setAttribute("aria-pressed", "false")); t.setAttribute("aria-pressed", "true");
    $$(".faq [data-group]").forEach(g => g.hidden = t.dataset.tab !== "all" && g.dataset.group !== t.dataset.tab);
  }));

  /* ---------- Avis Google (WP : plugin Trustindex « Widgets for Google Reviews ») ---------- */
  $$("[data-avis]").forEach(el => {
    if (D.site.trustindexWidget) {
      // Widget Trustindex autonome : affiche les vrais avis, mis à jour automatiquement
      const s = document.createElement("script");
      s.src = `https://cdn.trustindex.io/loader.js?${encodeURIComponent(D.site.trustindexWidget)}`;
      s.async = true; s.defer = true;
      el.appendChild(s);
      return;
    }
    const lien = (b) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Le Comptoir d'Or ${b.adresse} ${b.cp} ${b.ville}`)}`;
    el.innerHTML = `
      <div class="avis-box">
        <div class="avis-score">
          <div class="g-logo" aria-hidden="true"><span style="color:#4285F4">G</span><span style="color:#EA4335">o</span><span style="color:#FBBC05">o</span><span style="color:#4285F4">g</span><span style="color:#34A853">l</span><span style="color:#EA4335">e</span></div>
          <strong class="avis-label">${D.site.reviews.label.toUpperCase()}</strong>
          <div class="stars" aria-label="${D.site.reviews.score} sur 5">★★★★★</div>
          <div class="muted">Basée sur <strong>${D.site.reviews.count} avis</strong> Google</div>
        </div>
        <div class="avis-links">
          <p>Lisez les avis de nos clients, boutique par boutique :</p>
          <div class="avis-grid">
            ${D.boutiques.filter(b => !b.bientot).map(b => `<a class="avis-link" href="${lien(b)}" target="_blank" rel="noopener"><span>${b.nom}</span><span class="card-link">Voir les avis sur Google</span></a>`).join("")}
          </div>
        </div>
      </div>
      ${(D.site.avis || []).length ? `<div class="avis-cards">${D.site.avis.map(a => `
        <figure class="avis-card">
          <div class="avis-card-head"><span class="stars" aria-label="5 sur 5">★★★★★</span><span class="g-mini" aria-label="Avis Google">G</span></div>
          <blockquote>« ${a.texte} »</blockquote>
          <figcaption><span class="avis-initiale" aria-hidden="true">${a.nom[0]}</span>${a.nom}<small>Avis Google vérifié</small></figcaption>
        </figure>`).join("")}</div>` : ""}`;
  });

  /* ---------- Graphique de l'or (TradingView), chargé seulement après accord ----------
     Le service tiers n'est contacté qu'au clic ; l'accord est mémorisé sur l'appareil. */
  $$("[data-or-chart]").forEach(box => {
    const CLE = "cdo-tradingview-ok";
    const charger = () => {
      try { localStorage.setItem(CLE, "1"); } catch (e) {}
      box.innerHTML = `<div class="tradingview-widget-container" style="height:100%;width:100%"><div class="tradingview-widget-container__widget" style="height:100%;width:100%"></div></div>`;
      const s = document.createElement("script");
      s.src = "https://s3.tradingview.com/external-embedding/embed-widget-symbol-overview.js";
      s.async = true;
      s.textContent = JSON.stringify({
        symbols: [["Or (€ / once)", "OANDA:XAUEUR|1D"]], chartOnly: false, width: "100%", height: "100%",
        locale: "fr", colorTheme: "light", autosize: true, showVolume: false, showMA: false,
        hideDateRanges: false, hideMarketStatus: false, hideSymbolLogo: true, scalePosition: "right", scaleMode: "Normal",
        fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif", fontSize: "12", noTimeScale: false,
        valuesTracking: "1", changeMode: "price-and-percent", chartType: "area", lineWidth: 2, lineType: 0,
        dateRanges: ["1d|1", "1w|15", "1m|30", "3m|60", "12m|1D", "60m|1W", "all|1M"],
        lineColor: "rgba(180, 138, 50, 1)", topColor: "rgba(212, 176, 98, 0.35)", bottomColor: "rgba(212, 176, 98, 0)",
        upColor: "#1e7d43", downColor: "#b3261e", timeZone: "Europe/Paris"
      });
      box.firstChild.appendChild(s);
    };
    let ok = false;
    try { ok = localStorage.getItem(CLE) === "1"; } catch (e) {}
    if (ok) charger();
    else box.querySelector("button")?.addEventListener("click", charger);
  });

  /* Note Google compacte (haut de page, fiches produit, estimateur) */
  $$("[data-note-google]").forEach(el => {
    el.innerHTML = `<span class="stars" aria-hidden="true">★★★★★</span><strong>${D.site.reviews.score}/5</strong><span>· ${D.site.reviews.count} avis Google</span>`;
    el.setAttribute("aria-label", `Note de ${D.site.reviews.score} sur 5 sur ${D.site.reviews.count} avis Google`);
  });

  /* ---------- Cours en direct (V1 : appel navigateur ; WP : tâche planifiée côté serveur) ---------- */
  const OZ = 31.1034768; // grammes par once troy
  const L = D.live;
  const lireCours = async () => {
    const lire = s => fetch(L.url(s), { cache: "no-store" }).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); });
    const [au, ag] = await Promise.all([lire("XAU"), lire("XAG")]);
    const or = au.price / OZ, argent = ag.price / OZ;
    // Garde-fou : on ignore une valeur aberrante plutôt que d'afficher des prix faux
    if (!(or > 20 && or < 1000 && argent > 0.1 && argent < 50)) throw new Error("cours hors limites");
    const c = { or, argent, updated: au.updatedAt || new Date().toISOString() };
    // Platine et palladium : facultatifs, on garde la valeur de secours s'ils ne répondent pas
    const [pt, pd] = await Promise.allSettled([lire("XPT"), lire("XPD")]);
    const g = (x, min, max) => x.status === "fulfilled" && x.value.price / OZ > min && x.value.price / OZ < max ? x.value.price / OZ : null;
    const platine = g(pt, 5, 300), palladium = g(pd, 5, 300);
    if (platine) c.platine = platine;
    if (palladium) c.palladium = palladium;
    return c;
  };
  let essai = null;
  const majCours = async (tentative = 1) => {
    clearTimeout(essai);
    try {
      const c = await lireCours();
      Object.assign(D.cours, c, { source: "direct" });
      D.tendance.noter("or", c.or);
      D.tendance.noter("argent", c.argent);
      try { localStorage.setItem(L.cacheKey, JSON.stringify({ ...c, fetchedAt: Date.now() })); } catch (e) {}
    } catch (e) {
      console.warn("Cours en direct indisponible, nouvel essai bientôt.", e);
      // Réessais rapprochés : 5 s, 15 s, 30 s, puis toutes les minutes
      essai = setTimeout(() => majCours(tentative + 1), [5, 15, 30][tentative - 1] * 1000 || 60000);
    }
    D.cours.chargement = false;
    renders.forEach(fn => fn());
  };
  window.addEventListener("online", () => majCours());
  if (D.cours.source !== "direct") majCours();      // pas de cache récent : on lit tout de suite
  // Toutes les minutes, seulement quand l'onglet est visible ; relecture immédiate au retour sur l'onglet
  setInterval(() => { if (!document.hidden) majCours(); }, L.refreshMin * 60000);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) majCours(); });
})();
