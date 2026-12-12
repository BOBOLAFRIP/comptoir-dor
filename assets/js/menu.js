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
