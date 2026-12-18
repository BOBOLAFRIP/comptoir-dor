/* Menus déroulants du menu principal (ordinateur) : au survol de « Vendre », « Boutiques »
   ou « Contact », une petite fenêtre liste les blocs de la page pour y aller directement.
   Les ancres (#estimation, #poincons…) sont posées dans les pages concernées. */
(() => {
  const D = window.CDO || {};
  const MENUS = {
    "vendre-de-lor.html": [
      ["Estimation en ligne", "#estimation"],
      ["Les poinçons", "#poincons"],
      ["Objets acceptés", "#objets"],
      ["La vente en 4 étapes", "#etapes"],
      ["Prendre rendez-vous", "#rendez-vous"]
    ],
    "acheter-de-lor.html": [
      ["Un vrai spécialiste", "#specialiste"],
      ["Ce que nous vendons", "#catalogue-produits"],
      ["Comment acheter", "#comment-acheter"],
      ["Pièces ou lingots ?", "#investir"],
      ["Nous contacter", "contact.html?sujet=achat#rdv-form"]
    ],
    "nos-boutiques.html": [
      ...(D.boutiques || []).map(b => [b.nom, b.page]),
      ["Toutes nos boutiques", ""]
    ],
    "contact.html": [
      ["Réserver un créneau", "#reserver"],
      ["Envoyer une demande", "#rdv-form"],
      ["Nous joindre", "#joindre"],
      ["Nos boutiques", "#boutiques"]
    ]
  };
  const ici = location.pathname.split("/").pop() || "index.html";

  // 15/12/2026 : onglets simples, sans menu déroulant (demande du client). Mettre à true pour les rétablir.
  const AVEC_SOUS_MENUS = false;
  if (!AVEC_SOUS_MENUS) return;

  document.querySelectorAll(".hd-nav > a").forEach(lien => {
    const page = lien.getAttribute("href");
    const items = MENUS[page];
    if (!items || !items.length) return;
    const boite = document.createElement("span");
    boite.className = "hd-dd";
    lien.replaceWith(boite);
    boite.append(lien);
    lien.setAttribute("aria-haspopup", "true");
    const menu = document.createElement("div");
    menu.className = "hd-dd-menu";
    menu.innerHTML = items.map(([nom, cible]) => {
      // Ancre de la page : « #bloc » si on y est déjà, sinon « page.html#bloc » ; sinon lien vers une autre page
      const href = cible.startsWith("#") ? (ici === page ? cible : page + cible) : (cible || page);
      return `<a href="${href}">${nom}</a>`;
    }).join("");
    boite.append(menu);
  });
})();

/* Liens « Réservez un créneau en ligne » : masqués tant qu'aucune page de réservation n'est renseignée (data.js, CDO.rdv). */
(() => {
  const L = (((window.CDO || {}).rdv || {}).calcom || {}).liens || {};
  if (!Object.values(L).some(v => (v || "").trim())) document.querySelectorAll("[data-si-reservation]").forEach(e => e.remove());
})();

/* Boutons flottants en bas à droite, sur toutes les pages : téléphone et e-mail à côté de WhatsApp.
   Un clic sur le téléphone ou l'enveloppe affiche le numéro ou l'adresse (cliquables). */
(() => {
  const S = (window.CDO && window.CDO.site) || {};
  if (!S.phone || document.querySelector(".fab")) return;
  const WA = `<svg class="wa-ico" viewBox="0 0 32 32" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round" d="M16 4.2a11.8 11.8 0 0 0-10.1 17.9L4.4 27.6l5.7-1.5A11.8 11.8 0 1 0 16 4.2z"/><path fill="currentColor" d="M12.4 10.2c-.2-.6-.5-.6-.8-.6h-.6c-.2 0-.6.1-1 .5-.3.3-1.2 1.2-1.2 2.9s1.3 3.4 1.4 3.6c.2.3 2.5 4 6.1 5.4 3 1.2 3.6 1 4.3.9.7-.1 2.1-.9 2.4-1.7.3-.8.3-1.5.2-1.7-.1-.2-.3-.3-.7-.4l-2.4-1.2c-.3-.2-.6-.2-.8.2-.2.3-.9 1.2-1.1 1.4-.2.2-.4.3-.8.1-.3-.2-1.5-.6-2.9-1.8-1.1-1-1.8-2.1-2-2.5-.2-.3 0-.5.2-.7l.5-.6c.2-.2.2-.4.4-.6.1-.2.1-.4 0-.6l-1.1-2.5z"/></svg>`;
  const TEL = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg>`;
  const MAIL = `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 6.5 8.5 6.5 8.5-6.5"/></svg>`;

  const fab = document.createElement("div");
  fab.className = "fab";
  // Ordre de haut en bas : e-mail, téléphone (rouge), WhatsApp.
  fab.innerHTML = `
    <div class="fab-item">
      <button type="button" class="fab-btn fab-mail" aria-expanded="false" aria-controls="fab-mail" aria-label="Afficher notre adresse e-mail"><span aria-hidden="true">📧</span></button>
      <div class="fab-pop" id="fab-mail" hidden><span>Écrivez-nous</span><a href="mailto:${S.email}">${S.email}</a></div>
    </div>
    <div class="fab-item">
      <button type="button" class="fab-btn fab-tel" aria-expanded="false" aria-controls="fab-tel" aria-label="Afficher notre numéro de téléphone"><span aria-hidden="true">☎️</span></button>
      <div class="fab-pop" id="fab-tel" hidden><span>Appelez-nous</span><a href="tel:${S.phoneIntl}">${S.phone}</a></div>
    </div>`;
  // Le bouton WhatsApp existant (pages intérieures) rejoint le groupe ; sur l'accueil, on le crée.
  let wa = document.querySelector(".wa-float");
  if (!wa) {
    wa = document.createElement("a");
    wa.className = "wa-float";
    wa.href = `https://wa.me/${S.whatsapp}`;
    wa.rel = "noopener";
    wa.setAttribute("aria-label", "Nous écrire sur WhatsApp");
    wa.innerHTML = WA;
  }
  fab.append(wa);
  document.body.append(fab);

  const fermer = sauf => fab.querySelectorAll(".fab-btn").forEach(b => {
    if (b === sauf) return;
    b.setAttribute("aria-expanded", "false");
    document.getElementById(b.getAttribute("aria-controls")).hidden = true;
  });
  fab.querySelectorAll(".fab-btn").forEach(b => b.addEventListener("click", () => {
    const pop = document.getElementById(b.getAttribute("aria-controls"));
    const ouvrir = pop.hidden;
    fermer(b);
    pop.hidden = !ouvrir;
    b.setAttribute("aria-expanded", String(ouvrir));
  }));
  document.addEventListener("click", e => { if (!fab.contains(e.target)) fermer(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") fermer(); });
})();
