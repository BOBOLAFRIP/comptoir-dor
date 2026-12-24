/* =========================================================
   LE COMPTOIR D'OR · PAGE D'ACCUEIL
   Réutilise les données du site (assets/js/data.js) :
   cours, marges, pièces, produits, boutiques, avis, articles.
   ========================================================= */
(function () {
  const D = window.CDO;
  const OZ = 31.1034768;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const eur = (n, dec = 2) => n.toLocaleString("fr-FR", { style: "currency", currency: "EUR", minimumFractionDigits: dec, maximumFractionDigits: dec });
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const marge = D.rachat.estimation; // marge prudente de l'estimateur en ligne (décision de la direction)

  /* ---------- Données de base ---------- */
  const auj = new Date().toLocaleDateString("sv-SE");
  D.boutiques.forEach(b => { if (b.bientot && b.ouvertureDate && auj >= b.ouvertureDate) b.bientot = false; });
  $$('[data-bind="score"]').forEach(e => e.textContent = D.site.reviews.score);
  $$('[data-bind="count"]').forEach(e => e.textContent = D.site.reviews.count);
  $$('[data-bind="label"]').forEach(e => e.textContent = D.site.reviews.label.toUpperCase());
  $$("[data-g-badge]").forEach(e => e.setAttribute("aria-label", `Avis Google : ${D.site.reviews.score} sur 5, ${D.site.reviews.count} avis, toutes boutiques réunies`));
  $$('[data-bind="years"]').forEach(e => e.textContent = D.site.yearsExperience);

  /* ---------- Menu mobile ---------- */
  const burger = $(".hd-burger"), menu = $("#menu-mobile");
  burger.addEventListener("click", () => {
    const open = burger.getAttribute("aria-expanded") !== "true";
    burger.setAttribute("aria-expanded", open);
    menu.hidden = !open;
  });

  /* ---------- Cours ---------- */
  function afficherCours() {
    const or = D.cours.or;
    const live = D.cours.source === "direct";
    const maj = live
      ? `En direct · ${new Date(D.cours.updated).toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" })}`
      : `Cours du ${new Date(D.cours.updated).toLocaleDateString("fr-FR", { day: "numeric", month: "short" })}`;
    // Barre des cours fixe : or, argent, platine
    const T = D.tendance;
    const items = `<span class="tk-item tk-live${live ? " is-live" : ""}"><span class="dot" aria-hidden="true"></span>${maj}</span>` + [
      ["Or", eur(or) + "/g", "or"],
      ["Argent", eur(D.cours.argent) + "/g", "argent"],
      ["Platine", eur(D.cours.platine) + "/g", "platine"]
    ].map(([l, v, m]) => `<span class="tk-item"><span class="tk-name">${l}</span>${live ? T.prix(m, v) : `<b>${v}</b>`}</span>`).join("");
    $("[data-ticker]").innerHTML = `<div class="tk-group">${items}</div>`; // barre fixe : or, argent, platine
    estimer();
    miniProduits();
  }

  async function lireCours() {
    try {
      const lire = s => fetch(D.live.url(s), { cache: "no-store" }).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); });
      const [au, ag] = await Promise.all([lire("XAU"), lire("XAG")]);
      const or = au.price / OZ, argent = ag.price / OZ;
      if (!(or > 20 && or < 1000 && argent > 0.1 && argent < 50)) throw new Error("cours hors limites");
      Object.assign(D.cours, { or, argent, updated: au.updatedAt || new Date().toISOString(), source: "direct" });
      D.tendance.noter("or", or);
      D.tendance.noter("argent", argent);
      // Platine : facultatif, on garde la valeur de secours s'il ne répond pas
      try { const pt = (await lire("XPT")).price / OZ; if (pt > 5 && pt < 300) { D.cours.platine = pt; D.tendance.noter("platine", pt); } } catch (e) {}
    } catch (e) { /* on garde le cours de secours de data.js */ }
    afficherCours();
  }

  /* ---------- Estimateur ---------- */
  let onglet = "bijoux";
  const pieceSel = $("#est-piece");
  const pieces = D.pieces.slice().sort((a, b) => (b.populaire ? 1 : 0) - (a.populaire ? 1 : 0));
  const groupes = { or: "Pièces en or", argent: "Pièces en argent" };
  pieceSel.innerHTML = Object.entries(groupes).map(([m, lbl]) =>
    `<optgroup label="${lbl}">${pieces.filter(p => p.metal === m).map(p => `<option value="${p.id}">${esc(p.nom)}</option>`).join("")}</optgroup>`
  ).join("");
  pieceSel.value = "20-francs-or";

  const choix = g => $(`[data-group="${g}"] [aria-pressed="true"]`).dataset.v;

  function estimer() {
    let val = 0, detail = "";
    if (onglet === "bijoux") {
      const poids = Math.max(0, parseFloat($("#est-poids").value.replace(",", ".")) || 0);
      const titre = D.titres[choix("titre")];
      val = poids * titre * D.cours.or * (1 - marge);
      detail = `${poids.toLocaleString("fr-FR")} g × ${Math.round(titre * 1000)} ‰ d'or fin`;
    } else if (onglet === "pieces") {
      const p = D.pieces.find(x => x.id === pieceSel.value);
      const q = Math.max(1, parseInt($("#est-qte").value, 10) || 1);
      val = p.fin * D.cours[p.metal] * q * (1 - marge);
      detail = `${q} × ${p.fin.toLocaleString("fr-FR", { maximumFractionDigits: 2 })} g d'${p.metal === "or" ? "or" : "argent"} fin`;
    } else {
      // Poids libre (les boutons 10 g… 1 kg remplissent ce champ)
      const g = Math.max(0, parseFloat($("#est-lingot").value.replace(",", ".")) || 0);
      val = g * 0.9999 * D.cours.or * (1 - marge);
      detail = `${g === 1000 ? "1 kg" : g.toLocaleString("fr-FR") + " g"} d'or fin 999,9`;
    }
    $("[data-est-val]").textContent = eur(val, val >= 1000 ? 0 : 2);
    $("[data-est-detail]").textContent = detail;
  }

  $$(".est-tabs [role=tab]").forEach(t => t.addEventListener("click", () => {
    onglet = t.dataset.tab;
    $$(".est-tabs [role=tab]").forEach(x => x.setAttribute("aria-selected", x === t));
    $$(".est-pane").forEach(p => p.hidden = p.dataset.pane !== onglet);
    estimer();
  }));
  $$(".chips").forEach(g => g.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    $$("button", g).forEach(x => x.setAttribute("aria-pressed", x === b));
    if (g.dataset.group === "lingot") $("#est-lingot").value = b.dataset.v;
    estimer();
  }));
  // Poids de lingot tapé à la main : on allume le bouton correspondant s'il existe
  $("#est-lingot").addEventListener("input", e => {
    const v = parseFloat(e.target.value.replace(",", "."));
    $$('[data-group="lingot"] button').forEach(x => x.setAttribute("aria-pressed", +x.dataset.v === v));
    estimer();
  });
  $$(".stepper [data-step]").forEach(b => b.addEventListener("click", () => {
    const i = $("#est-qte");
    i.value = Math.max(1, (parseInt(i.value, 10) || 1) + +b.dataset.step);
    estimer();
  }));
  ["#est-poids", "#est-qte"].forEach(s => $(s).addEventListener("input", estimer));
  pieceSel.addEventListener("change", estimer);

  /* ---------- Produits (parcours « J'achète ») ---------- */
  function miniProduits() {
    const refs = ["napoleon-20-francs", "souverain", "lingotin-100g"];
    $("[data-mini-prods]").innerHTML = refs.map(r => {
      const p = D.produits.find(x => x.ref === r);
      const prix = p.fin * D.cours[p.metal] * (1 + p.prime) * (p.tva ? 1.2 : 1);
      const img = (D.photos[r] || [])[0];
      return `<div class="mini-prod">${img ? `<img src="assets/img/produits/${img}.jpg" alt="" loading="lazy">` : ""}<span>${esc(p.nom)}</span><b class="mini-contact">Nous contacter</b></div>`;
    }).join("");
  }

  /* ---------- Boutiques : ouvert maintenant ? ---------- */
  const jours = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];
  // Transforme « Lundi – Samedi » en liste de numéros de jour (0 = dimanche)
  function joursDe(lbl) {
    const l = lbl.toLowerCase().split(/\s*[–-]\s*/).map(j => jours.indexOf(j));
    if (l.length === 2 && l[0] >= 0 && l[1] >= 0) { const r = []; for (let d = l[0]; d <= l[1]; d++) r.push(d); return r; }
    return l[0] >= 0 ? [l[0]] : [];
  }
  // Créneaux du jour en minutes : « 9h30 – 13h00 · 14h00 – 19h30 » → [[570, 780], [840, 1170]]
  function creneaux(txt) {
    return [...txt.matchAll(/(\d{1,2})h(\d{2})\s*–\s*(\d{1,2})h(\d{2})/g)].map(m => [+m[1] * 60 + +m[2], +m[3] * 60 + +m[4]]);
  }
  const hm = m => `${Math.floor(m / 60)}h${String(m % 60).padStart(2, "0")}`;
  function statut(b, now = new Date()) {
    if (b.bientot) return { cls: "soon", txt: `Ouverture le ${b.ouverture}` };
    const d = now.getDay(), min = now.getHours() * 60 + now.getMinutes();
    const planning = {};
    b.horaires.forEach(([lbl, h]) => joursDe(lbl).forEach(j => planning[j] = { txt: h, c: creneaux(h) }));
    // Horaires exceptionnels (Noël…) : remplacent les horaires habituels ce jour-là
    const iso = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
    const special = b.horairesSpeciaux?.jours?.[iso];
    if (special) planning[d] = { txt: special, c: creneaux(special) };
    const today = planning[d];
    if (today) {
      const en = today.c.find(([a, z]) => min >= a && min < z);
      if (en) return { cls: "open", txt: `Ouvert · ferme à ${hm(en[1])}` };
      const proch = today.c.find(([a]) => min < a);
      if (proch) return { cls: "", txt: `Fermé · ouvre à ${hm(proch[0])}` };
    }
    for (let i = 1; i <= 7; i++) {
      const jour = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i), j = jour.getDay();
      // Un jour exceptionnel (férié, dimanche de Noël…) passe avant les horaires habituels
      const sp = b.horairesSpeciaux?.jours?.[jour.toLocaleDateString("sv-SE")];
      const c = sp ? creneaux(sp) : planning[j]?.c || [];
      if (c.length) return { cls: "", txt: `Fermé · ouvre ${i === 1 ? "demain" : jours[j]} à ${hm(c[0][0])}` };
    }
    return { cls: "", txt: "Sur rendez-vous" };
  }
  const iso = (n = new Date()) => `${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, "0")}-${String(n.getDate()).padStart(2, "0")}`;
  function boutiques() {
    $("[data-shops]").innerHTML = D.boutiques.map(b => {
      const s = statut(b);
      const img = b.photo
        ? `<div class="shop-img" style="background-image:url('${b.photo}')">`
        : `<div class="shop-img ph">${esc(b.quartier)}`;
      return `<a class="shop" href="${b.page}">
        ${img}<span class="status ${s.cls}">${esc(s.txt)}</span></div>
        <div class="shop-body">
          <h3>${esc(b.nom)}</h3>
          <p>${esc(b.adresse)}, ${esc(b.cp)} ${esc(b.ville)}</p>
          ${b.repere ? `<p>${esc(b.repere)}</p>` : ""}
          <p class="shop-when">${esc(b.horaires[0][0])} · ${esc(b.horaires[0][1])}</p>
          ${b.horairesSpeciaux && iso() <= b.horairesSpeciaux.fin ? `<p class="shop-when shop-special">🎄 ${esc(b.horairesSpeciaux.titre)} : ${b.horairesSpeciaux.lignes.map(([j, h]) => `${esc(j.toLowerCase())} ${esc(h)}`).join(" · ")}</p>` : ""}
        </div></a>`;
    }).join("");
  }

  /* ---------- Avis ---------- */
  $("[data-reviews]").innerHTML = D.site.avis.slice(0, 3).map(a =>
    `<figure class="review"><span class="stars" aria-label="5 étoiles sur 5">★★★★★</span><blockquote>« ${esc(a.texte)} »</blockquote><figcaption>${esc(a.nom)} · avis Google</figcaption></figure>`
  ).join("");

  /* ---------- Données structurées Google (comme site.js sur les autres pages) ---------- */
  const ld = document.createElement("script");
  ld.type = "application/ld+json";
  ld.textContent = JSON.stringify({
    "@context": "https://schema.org", "@type": "Organization", name: D.site.name,
    url: new URL(".", location.href).href, logo: new URL("assets/img/logo.webp", location.href).href,
    telephone: D.site.phoneIntl, email: D.site.email, sameAs: [D.site.instagram, D.site.facebook],
    location: D.boutiques.filter(b => !b.bientot).map(b => ({ "@type": "Store", name: `${D.site.name} ${b.nom}`,
      address: { "@type": "PostalAddress", streetAddress: b.adresse, postalCode: b.cp, addressLocality: b.ville, addressCountry: "FR" } }))
  });
  document.head.appendChild(ld);

  /* ---------- Démarrage ---------- */
  boutiques();
  afficherCours();
  lireCours();
  // Toutes les minutes, seulement quand l'onglet est visible ; relecture immédiate au retour sur l'onglet
  setInterval(() => { if (!document.hidden) lireCours(); }, D.live.refreshMin * 60 * 1000);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) lireCours(); });
  setInterval(boutiques, 60 * 1000);
})();

/* Bande défilante de l'accueil : défilement auto toutes les 6 s,
   pause au survol / focus, points cliquables, glisser du doigt sur mobile. */
(() => {
  const box = document.querySelector(".promo");
  if (!box) return;
  // Une diapositive avec data-fin="AAAA-MM-JJ" disparaît d'elle-même après ce jour (inclus)
  const tous = [...box.querySelectorAll(".promo-slide")];
  const tousPts = [...box.querySelectorAll(".promo-dots button")];
  tous.forEach((s, k) => {
    if (s.dataset.fin && new Date() > new Date(s.dataset.fin + "T23:59:59")) { s.remove(); if (tousPts[k]) tousPts[k].remove(); }
  });
  const slides = [...box.querySelectorAll(".promo-slide")];
  const dots = [...box.querySelectorAll(".promo-dots button")];
  if (!slides.length) { box.remove(); return; }
  dots.forEach((d, k) => d.setAttribute("aria-label", "Diapositive " + (k + 1)));
  slides.forEach((s, k) => s.setAttribute("aria-label", (k + 1) + " sur " + slides.length));
  if (dots.length < 2) box.querySelector(".promo-dots").hidden = true;
  const calme = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let i = 0, minuteur = null, pause = false;
  const aller = n => {
    i = (n + slides.length) % slides.length;
    slides.forEach((s, k) => { s.classList.toggle("is-on", k === i); s.setAttribute("aria-hidden", k === i ? "false" : "true"); s.inert = k !== i; });
    dots.forEach((d, k) => d.setAttribute("aria-current", k === i ? "true" : "false"));
  };
  const lancer = () => { clearInterval(minuteur); if (!calme) minuteur = setInterval(() => { if (!pause && !document.hidden) aller(i + 1); }, 6000); };
  dots.forEach((d, k) => d.addEventListener("click", () => { aller(k); lancer(); }));
  box.addEventListener("mouseenter", () => pause = true);
  box.addEventListener("mouseleave", () => pause = false);
  box.addEventListener("focusin", () => pause = true);
  box.addEventListener("focusout", () => pause = false);
  let x0 = null;
  box.addEventListener("touchstart", e => { x0 = e.touches[0].clientX; }, { passive: true });
  box.addEventListener("touchend", e => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) > 40) { aller(i + (dx < 0 ? 1 : -1)); lancer(); }
  });
  aller(0); lancer();
})();
