/* =========================================================
   Bijoux en boutique (page bijoux-en-boutique.html)

   POUR AJOUTER UN BIJOU : copier un bloc { … } de la liste ci-dessous et changer les valeurs.
     ref       référence unique (étiquette de la boutique), sans espace
     nom       nom affiché
     type      bague | collier | bracelet | boucles | pendentif | montre
     boutique  versailles | paris-batignolles | paris-ternes | montigny-le-bretonneux
     prix      null = « Prix sur demande » (choix de la direction, 24/12/2026).
               Un montant (1250) s'afficherait sur la page : ne pas en mettre, même « pour mémoire ».
     matiere   ex. "Or jaune 18 carats (750‰)"
     poids     en grammes, facultatif
     taille    facultatif (tour de doigt, longueur…)
     pierres   facultatif
     etat      "Neuf" ou "Occasion"
     desc      une phrase de description
     photos    fichiers rangés dans assets/img/bijoux/, ex. ["bague-014-a.webp", "bague-014-b.webp"]
               vide = un dessin à la place de la photo
     statut    "disponible" | "reserve" | "vendu"   (vendu : grisé, en fin de liste)
     nouveau   true = étiquette « Nouveau »
     exemple   true = faux bijou de démonstration (à supprimer avant la mise en ligne)
   ========================================================= */
window.CDO.bijoux = [
  { ref: "EX-01", nom: "Bague solitaire", type: "bague", boutique: "versailles", prix: null, matiere: "Or blanc 18 carats (750‰)", poids: 3.1, taille: "Tour de doigt 53", pierres: "Diamant 0,20 ct", etat: "Occasion", desc: "Un solitaire classique, monté sur un anneau fin.", photos: [], statut: "disponible", nouveau: true, exemple: true },
  { ref: "EX-02", nom: "Chaîne maille forçat", type: "collier", boutique: "montigny-le-bretonneux", prix: null, matiere: "Or jaune 18 carats (750‰)", poids: 9.4, taille: "Longueur 50 cm", etat: "Occasion", desc: "Une chaîne simple et solide, à porter seule ou avec un pendentif.", photos: [], statut: "disponible", nouveau: true, exemple: true },
  { ref: "EX-03", nom: "Bracelet gourmette", type: "bracelet", boutique: "paris-ternes", prix: null, matiere: "Or jaune 18 carats (750‰)", poids: 14.2, taille: "Longueur 19 cm", etat: "Occasion", desc: "Gourmette à maillons larges, avec fermoir de sécurité.", photos: [], statut: "disponible", exemple: true },
  { ref: "EX-04", nom: "Créoles", type: "boucles", boutique: "paris-batignolles", prix: null, matiere: "Or jaune 18 carats (750‰)", poids: 3.6, taille: "Diamètre 25 mm", etat: "Occasion", desc: "Des créoles légères, pour tous les jours.", photos: [], statut: "disponible", exemple: true },
  { ref: "EX-05", nom: "Pendentif médaille", type: "pendentif", boutique: "versailles", prix: null, matiere: "Or jaune 18 carats (750‰)", poids: 2.4, taille: "Diamètre 18 mm", etat: "Occasion", desc: "Une médaille ronde à graver, idéale en cadeau de naissance.", photos: [], statut: "disponible", exemple: true },
  { ref: "EX-06", nom: "Montre en or", type: "montre", boutique: "paris-ternes", prix: null, matiere: "Boîtier or jaune 18 carats (750‰)", taille: "Boîtier 34 mm", etat: "Occasion", desc: "Montre habillée à cadran clair, bracelet en cuir.", photos: [], statut: "disponible", exemple: true },
  { ref: "EX-07", nom: "Alliance demi-jonc", type: "bague", boutique: "montigny-le-bretonneux", prix: null, matiere: "Or jaune 18 carats (750‰)", poids: 3.3, taille: "Tour de doigt 56", etat: "Occasion", desc: "L'alliance traditionnelle, bombée à l'extérieur.", photos: [], statut: "reserve", exemple: true },
  { ref: "EX-08", nom: "Bracelet jonc", type: "bracelet", boutique: "versailles", prix: null, matiere: "Or jaune 18 carats (750‰)", poids: 10.5, taille: "Diamètre 60 mm", etat: "Occasion", desc: "Un jonc lisse et rigide, qui se porte seul ou à plusieurs.", photos: [], statut: "vendu", exemple: true }
];

(function () {
  const D = window.CDO;
  const zone = document.getElementById("bijoux-liste");
  if (!zone) return;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const euros = n => n.toLocaleString("fr-FR", { style: "currency", currency: "EUR", minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });
  const TYPES = { bague: ["Bagues", "Bague"], collier: ["Colliers", "Collier"], bracelet: ["Bracelets", "Bracelet"], boucles: ["Boucles d'oreilles", "Boucles d'oreilles"], pendentif: ["Pendentifs", "Pendentif"], montre: ["Montres", "Montre"] };

  // Dessins affichés tant qu'il n'y a pas de photo
  const DESSINS = {
    bague: '<circle cx="60" cy="74" r="28"/><circle cx="60" cy="74" r="23"/><path d="M48 28h24l8 9-20 17-20-17zM40 37h40M53 37l7 17 7-17"/>',
    collier: '<path d="M22 18c0 44 16 72 38 72s38-28 38-72" stroke-dasharray="7 4" stroke-width="4"/><circle cx="60" cy="96" r="6"/>',
    bracelet: '<ellipse cx="60" cy="60" rx="44" ry="31" stroke-width="7" stroke-linecap="butt" stroke-dasharray="10 5"/><ellipse cx="60" cy="60" rx="44" ry="31" stroke-width="1"/>',
    boucles: '<circle cx="36" cy="66" r="22"/><circle cx="36" cy="66" r="17"/><circle cx="84" cy="66" r="22"/><circle cx="84" cy="66" r="17"/><path d="M36 44v-10M84 44v-10"/>',
    pendentif: '<path d="M24 14l36 34 36-34"/><circle cx="60" cy="53" r="5"/><circle cx="60" cy="80" r="22"/><circle cx="60" cy="80" r="17"/>',
    montre: '<circle cx="60" cy="60" r="25"/><circle cx="60" cy="60" r="20"/><path d="M60 47v13l9 6M47 38l3-26h20l3 26M47 82l3 26h20l3-26M85 57h5v6h-5"/>'
  };
  const visuel = (b, i = 0) => (b.photos || []).length
    ? `<img src="${photo(b.photos[i])}" alt="${b.nom}, ${b.matiere}" loading="lazy" width="800" height="800">`
    : `<span class="bj-dessin"><svg viewBox="0 0 120 120" aria-hidden="true">${DESSINS[b.type] || DESSINS.bague}</svg><small>Photo à venir</small></span>`;
  const photo = f => `assets/img/bijoux/${f}`;

  const shop = b => D.boutiques.find(s => s.slug === b.boutique) || { nom: "", page: "nos-boutiques.html" };
  const prix = b => b.prix ? euros(b.prix) : b.statut === "vendu" ? "" : "Prix sur demande";
  const badge = b => b.statut === "vendu" ? '<span class="bj-badge is-vendu">Vendu</span>'
    : b.statut === "reserve" ? '<span class="bj-badge is-reserve">Réservé</span>'
    : b.nouveau ? '<span class="bj-badge">Nouveau</span>' : "";
  const lienWa = b => `https://wa.me/${D.site.whatsapp}?text=${encodeURIComponent(`Bonjour, le bijou « ${b.nom} » (réf. ${b.ref}, boutique ${shop(b).nom}) est-il toujours disponible, et à quel prix ?`)}`;
  const lienRdv = b => `contact.html?sujet=achat&boutique=${b.boutique}&bijou=${encodeURIComponent(`${b.nom} (réf. ${b.ref})`)}#rdv-form`;

  const carte = b => `
    <article class="product bj-carte${b.statut === "vendu" ? " bj-vendu" : ""}">
      <button type="button" class="product-media bj-media" data-ref="${b.ref}" aria-label="Voir le détail : ${b.nom}">${visuel(b)}${badge(b)}${b.exemple ? '<span class="bj-exemple">Exemple</span>' : ""}</button>
      <div class="product-body">
        <span class="tag">${(TYPES[b.type] || TYPES.bague)[1]}</span>
        <h3>${b.nom}</h3>
        <div class="product-meta">${b.matiere}${b.poids ? ` · ${b.poids.toLocaleString("fr-FR")} g` : ""}</div>
        <div class="bj-lieu">À voir à ${shop(b).nom}</div>
        <div class="product-price${b.prix ? "" : " product-price-contact"}">${prix(b)}</div>
        <button type="button" class="btn btn-ghost" data-ref="${b.ref}">Voir le détail</button>
      </div>
    </article>`;

  /* ---------- Filtres ---------- */
  const liste = D.bijoux.slice().sort((a, b) => (a.statut === "vendu") - (b.statut === "vendu"));
  const filtres = $("#bijoux-types"), select = $("#bijoux-boutique"), compte = $("#bijoux-compte");
  let type = "tous";
  const presents = Object.keys(TYPES).filter(t => liste.some(b => b.type === t));
  filtres.innerHTML = [["tous", "Tout voir"], ...presents.map(t => [t, TYPES[t][0]])]
    .map(([k, l]) => `<button type="button" class="chip" data-type="${k}" aria-pressed="${k === "tous"}">${l}</button>`).join("");
  select.innerHTML = '<option value="">Toutes les boutiques</option>' + D.boutiques.filter(s => liste.some(b => b.boutique === s.slug)).map(s => `<option value="${s.slug}">${s.nom}</option>`).join("");
  const voulue = new URLSearchParams(location.search).get("boutique");
  if (voulue && $$("option", select).some(o => o.value === voulue)) select.value = voulue;

  const afficher = () => {
    const l = liste.filter(b => (type === "tous" || b.type === type) && (!select.value || b.boutique === select.value));
    compte.textContent = l.length ? `${l.length} bijou${l.length > 1 ? "x" : ""}` : "";
    zone.innerHTML = l.length ? l.map(carte).join("")
      : `<div class="bj-vide"><h3>Aucun bijou ici pour le moment</h3><p class="muted">La vitrine change souvent. Dites-nous ce que vous cherchez, nous vous répondons.</p><a class="btn btn-gold" href="contact.html?sujet=achat#rdv-form">Nous dire ce que vous cherchez</a></div>`;
  };
  filtres.addEventListener("click", e => {
    const c = e.target.closest(".chip"); if (!c) return;
    type = c.dataset.type;
    $$(".chip", filtres).forEach(x => x.setAttribute("aria-pressed", String(x === c)));
    afficher();
  });
  select.addEventListener("change", afficher);
  $("#bijoux-note").hidden = !liste.some(b => b.exemple);

  /* ---------- Fiche détaillée ---------- */
  const fiche = $("#bijou-fiche");
  const ouvrir = ref => {
    const b = liste.find(x => x.ref === ref); if (!b) return;
    const s = shop(b), ph = b.photos || [];
    const infos = [["Métal", b.matiere], b.poids && ["Poids", `${b.poids.toLocaleString("fr-FR")} g`], b.taille && ["Dimensions", b.taille], b.pierres && ["Pierres", b.pierres], b.etat && ["État", b.etat], ["Référence", b.ref]].filter(Boolean);
    fiche.innerHTML = `
      <button type="button" class="bj-fermer" aria-label="Fermer">×</button>
      <div class="bj-fiche-in">
        <div>
          <div class="bj-grand">${visuel(b)}${badge(b)}</div>
          ${ph.length > 1 ? `<div class="bj-vignettes">${ph.map((f, i) => `<button type="button" data-i="${i}" aria-label="Photo ${i + 1}" aria-pressed="${!i}"><img src="${photo(f)}" alt=""></button>`).join("")}</div>` : ""}
        </div>
        <div>
          <span class="tag">${(TYPES[b.type] || TYPES.bague)[1]}</span>
          <h2 id="bijou-titre">${b.nom}</h2>
          <div class="bj-prix">${prix(b)}</div>
          <p class="muted">${b.desc || ""}</p>
          <table class="specs">${infos.map(([k, v]) => `<tr><td class="muted">${k}</td><td>${v}</td></tr>`).join("")}</table>
          <p class="small">À voir et à essayer : <a href="${s.page}">boutique ${s.nom}</a></p>
          ${b.statut === "vendu"
            ? '<a class="btn btn-gold" href="contact.html?sujet=achat#rdv-form">Chercher un bijou semblable</a>'
            : `<div class="btn-row"><a class="btn btn-gold" href="${lienRdv(b)}">Venir l'essayer</a><a class="btn btn-ghost" href="${lienWa(b)}" target="_blank" rel="noopener">Demander le prix</a></div>`}
        </div>
      </div>`;
    fiche.showModal();
    fiche.scrollTop = 0;
  };
  zone.addEventListener("click", e => { const c = e.target.closest("[data-ref]"); if (c) ouvrir(c.dataset.ref); });
  fiche.addEventListener("click", e => {
    if (e.target === fiche || e.target.closest(".bj-fermer")) return fiche.close();
    const v = e.target.closest(".bj-vignettes button"); if (!v) return;
    $(".bj-grand img", fiche).src = $("img", v).src;
    $$(".bj-vignettes button", fiche).forEach(x => x.setAttribute("aria-pressed", String(x === v)));
  });

  afficher();
})();
