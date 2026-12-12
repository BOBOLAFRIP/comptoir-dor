/* Onglets « Sur cette page » : une barre d'onglets collée sous l'en-tête, un onglet par bloc.
   - Blocs : les éléments [data-onglet="Libellé"] de la page, sinon les titres h2 du contenu.
   - Il faut au moins 3 blocs pour afficher la barre.
   - Clic : défilement jusqu'au bloc ; l'onglet du bloc visible s'allume pendant la lecture. */
(() => {
  const main = document.querySelector("main");
  if (!main || main.querySelector(".onglets")) return;

  let blocs = [...main.querySelectorAll("[data-onglet]")];
  if (!blocs.length) {
    blocs = [...main.querySelectorAll("h2")].filter(h =>
      h.textContent.trim() && !h.closest(".page-hero, .promo, details, .card, form, .est, .tool, [hidden]"));
  }
  if (blocs.length < 3) return;

  // Libellés courts pour les titres récurrents (sinon : titre raccourci automatiquement)
  const COURTS = [
    [/^première estimation|^estimez vos|^combien valent vos objets|^faire estimer votre/i, "Estimation"],
    [/^les poinçons, en bref/i, "Poinçons"], [/^les poinçons étrangers/i, "Poinçons étrangers"],
    [/^tous vos (objets|bijoux)|^ce que vous pouvez nous apporter/i, "Objets acceptés"],
    [/^une vente en \d|^vendre ses bijoux en/i, "Déroulement"],
    [/^prêt à faire estimer|^pourquoi sur rendez-vous|^réserver un créneau/i, "Rendez-vous"],
    [/^ce que vaut un gramme|^prix du gramme|^prix au gramme/i, "Prix du gramme"],
    [/^vendre ses bijoux$/i, "Vendre"], [/^une question sur|^nous joindre/i, "Nous joindre"],
    [/^des diamants à faire estimer/i, "Diamants"], [/^ce qui fait la valeur d.un diamant/i, "Valeur"],
    [/^vendre, acheter, faire estimer/i, "Services"], [/^une expertise gemmologique/i, "Expertise"],
    [/^envoyer une demande/i, "Formulaire"], [/^nos boutiques/i, "Boutiques"],
    [/^plus de .*ans d.expérience/i, "Expérience"], [/^ce qui nous distingue/i, "Nos atouts"],
    [/^vos interlocuteurs/i, "L'équipe"], [/^venez nous rencontrer/i, "Nous rencontrer"],
    [/^cours de l.or en euros/i, "Cours"], [/^pièces les plus échangées/i, "Pièces"],
    [/^comprendre le cours/i, "Comprendre"], [/^questions fréquentes/i, "FAQ"],
    [/^nos conseils avant de vendre/i, "Conseils"], [/^venir de /i, "Accès"],
    [/^votre sélection/i, "Sélection"], [/^valeur métal ou valeur de collection/i, "Métal ou collection"],
    [/^réserver, régler, retirer/i, "Réservation"], [/^besoin d.un conseil/i, "Conseil"],
    [/^offre « ?\+5/i, "Offre +5 %"],
    // Guides
    [/^commencer par un inventaire/i, "Inventaire"], [/^garder, transformer ou vendre/i, "Trier"],
    [/^faire estimer, gratuitement/i, "Estimation"], [/^succession, vente et impôt/i, "Succession"],
    [/^la taxe forfaitaire/i, "Taxe forfaitaire"], [/^le régime des plus-values/i, "Plus-values"],
    [/^et pour les bijoux/i, "Bijoux"], [/^combien vaut un napoléon/i, "Valeur"],
    [/^effigies et pièces/i, "Effigies"], [/^pièces rares et fausses/i, "Rares et fausses"],
    [/^vendre ses napoléon/i, "Vendre"], [/^quelles pièces sont en argent/i, "Pièces en argent"],
    [/^attention aux pièces/i, "Attention"], [/^comment sont rachetées/i, "Rachat"],
    [/^la prime/i, "La prime"], [/^la revente/i, "Revente"], [/^conserver son or/i, "Conservation"],
    [/^que veut dire « ?18 carats/i, "18 carats"], [/^comment se calcule/i, "Calcul"],
    [/^tableau du prix/i, "Tableau"], [/^exemples chiffrés/i, "Exemples"],
    [/^valeur du métal et prix de rachat/i, "Valeur et rachat"], [/^où chercher le poinçon/i, "Où chercher"],
    [/^les poinçons de l.or en france/i, "Poinçons français"], [/^repérer le plaqué/i, "Plaqué or"],
    [/^tests maison/i, "Tests"], [/^avant de vendre/i, "Avant de vendre"], [/^en boutique : exiger/i, "En boutique"],
    [/^trier vos objets/i, "Trier"], [/^choisir un acheteur/i, "Choisir un acheteur"],
    [/^à lire aussi/i, "À lire aussi"],
    // Pages légales
    [/^achat d.objets aux particuliers/i, "Achat aux particuliers"], [/^vente de produits/i, "Vente de produits"],
    [/^médiation de la consommation/i, "Médiation"], [/^cookies et services tiers/i, "Cookies"],
    [/^responsable du traitement/i, "Responsable"]
  ];
  const libelle = el => {
    if (el.dataset.onglet) return el.dataset.onglet;
    let t = el.textContent.replace(/\s+/g, " ").trim().replace(/^\d+\.\s*/, "");
    const connu = COURTS.find(([re]) => re.test(t));
    if (connu) return connu[1];
    t = t.split(/\s?[:?–—(]\s?|\s?\?$/)[0].trim();
    if (t.length > 24) t = t.split(" ").slice(0, 3).join(" ").replace(/[,;]$/, "");
    return t;
  };
  const slug = s => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40);

  const nav = document.createElement("nav");
  nav.className = "onglets";
  nav.setAttribute("aria-label", "Sur cette page");
  const rail = document.createElement("div");
  rail.className = "wrap onglets-in";
  nav.append(rail);

  const liens = blocs.map((el, i) => {
    const nom = libelle(el);
    if (!el.id) el.id = "bloc-" + (slug(nom) || i + 1);
    const a = document.createElement("a");
    a.href = "#" + el.id;
    a.textContent = nom;
    rail.append(a);
    return a;
  });

  const repere = main.querySelector(".page-hero") || main.querySelector(".promo");
  if (repere) repere.after(nav); else main.prepend(nav);

  // Hauteur de l'en-tête collant (et du bandeau des cours s'il est collant à part)
  const enTete = document.querySelector(".site-header, .hd");
  const bandeau = document.querySelector(".topbar");
  const haut = () => (enTete ? enTete.offsetHeight : 0) + (bandeau && getComputedStyle(bandeau).position === "sticky" ? bandeau.offsetHeight : 0);
  const caler = () => document.documentElement.style.setProperty("--onglets-top", haut() + "px");
  caler();
  addEventListener("resize", caler);
  addEventListener("load", caler);

  const calme = matchMedia("(prefers-reduced-motion: reduce)").matches;
  rail.addEventListener("click", e => {
    const a = e.target.closest("a");
    if (!a) return;
    const cible = document.getElementById(a.getAttribute("href").slice(1));
    if (!cible) return;
    e.preventDefault();
    const y = cible.getBoundingClientRect().top + scrollY - haut() - nav.offsetHeight - 12;
    scrollTo({ top: y, behavior: calme ? "auto" : "smooth" });
    history.replaceState(null, "", a.getAttribute("href"));
  });

  // Onglet actif = dernier bloc dont le haut est passé sous la barre
  let enCours = false;
  const allumer = () => {
    enCours = false;
    const limite = haut() + nav.offsetHeight + 24;
    let k = -1;
    blocs.forEach((el, i) => { if (el.getBoundingClientRect().top <= limite) k = i; });
    liens.forEach((a, i) => {
      const on = i === k;
      if (on !== a.classList.contains("is-on")) {
        a.classList.toggle("is-on", on);
        if (on) {
          a.setAttribute("aria-current", "true");
          rail.scrollTo({ left: a.offsetLeft - (rail.clientWidth - a.offsetWidth) / 2, behavior: calme ? "auto" : "smooth" });
        } else a.removeAttribute("aria-current");
      }
    });
  };
  addEventListener("scroll", () => { if (!enCours) { enCours = true; requestAnimationFrame(allumer); } }, { passive: true });
  allumer();
})();
