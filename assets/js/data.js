/* =========================================================
   DONNÉES DU SITE — V1
   Tout ce qui change souvent est ici, pour être remplacé
   dans WordPress par : options du thème (coordonnées),
   WooCommerce (produits) et une source de cours en direct.
   ⚠ Les valeurs marquées « À DÉFINIR » sont des exemples.
   ========================================================= */

window.CDO = {
  site: {
    name: "Le Comptoir d'Or",
    baseline: "Achat & vente d'or · Paris & Yvelines",
    phone: "07 67 85 28 05",
    phoneIntl: "+33767852805",
    whatsapp: "33767852805",
    email: "contact@mpgroupe.com",
    instagram: "https://www.instagram.com/lecomptoirdor.paris/",
    facebook: "https://www.facebook.com/share/1BdcMpkAjL/",
    reviews: { score: "5,0", label: "Excellent", count: 33 },  // relevé sur lecomptoirdor.fr le 07/12/2026
    /* Avis Google en direct : identifiant du widget Trustindex (gratuit sur trustindex.io,
       « Widget autonome » → code du type loader.js?XXXXXXXX). Laisser vide tant qu'il n'existe pas.
       WordPress : installer simplement le plugin « Widgets for Google Reviews » (Trustindex). */
    trustindexWidget: "",
    /* Sélection d'avis Google réels (5 étoiles), repris du widget Trustindex de lecomptoirdor.fr le 08/12/2026.
       Noms abrégés (prénom + initiale). WordPress : remplacé par le plugin, qui les met à jour tout seul. */
    avis: [
      { nom: "Yasmina J.", texte: "Je suis allée vendre un collier suite à des difficultés financières, ils sont supers gentils. J'ai eu le patron au téléphone d'abord, qui était très agréable ; à la boutique j'ai rencontré Jordan, très accueillant et gentil. Vous ne le regretterez pas." },
      { nom: "Aissata A.", texte: "Estimation agréable, prend son temps, explique très bien les étapes. Je recommande très sincèrement. Très sérieux dans leur démarche." },
      { nom: "Jules R.", texte: "Un accueil très chaleureux avec un grand professionnalisme. Réactivité et règlement instantané. Je recommande vivement." },
      { nom: "Carlito", texte: "L'expérience fut très agréable et instructive. Merci beaucoup à Jordan et Adeline pour la prise en charge." },
      { nom: "Coralie B.", texte: "Très bon accueil, beaucoup de délicatesse." },
      { nom: "Stéphane P.", texte: "Sérieux et fiable." }
    ],
    yearsExperience: 15
  },

  /* Cours de référence en €/g de métal fin.
     V1 : valeurs fixes de démonstration.
     WordPress : alimenté par une API de cotation (voir README). */
  cours: {
    // Valeurs de secours, utilisées si l'API de cotation ne répond pas.
    updated: "2026-12-07T17:55:00+01:00",
    or: 111.70,        // €/g, or fin 999,9 (relevé le 07/12/2026)
    argent: 1.33,      // €/g, argent fin 999
    platine: 40.5,     // €/g, platine fin 999
    palladium: 28.3,   // €/g, palladium fin 999
    source: "secours"  // "direct" quand le cours vient de l'API
  },

  /* Cours en direct (V1) : API publique gratuite, sans clé, prix en €/once.
     WordPress : à remplacer par une récupération côté serveur (voir README). */
  live: {
    url: (sym) => `https://api.gold-api.com/price/${sym}/EUR`,
    cacheKey: "cdo-cours-direct",
    maxAgeMin: 10,       // réutilise le dernier cours pendant 10 min
    refreshMin: 5        // relit le cours toutes les 5 min si la page reste ouverte
  },

  /* Marges de rachat appliquées au cours (À DÉFINIR par la direction).
     Exemple : 0.15 = l'estimation affichée est 15 % sous la valeur métal. */
  rachat: {
    /* Estimateur en ligne « 10 secondes » : marge prudente de 20 % sur tous les métaux,
       pour que l'offre faite en boutique soit égale ou meilleure (décision de la direction, 08/12/2026). */
    estimation: 0.20,
    bijoux: 0.15,
    pieces: 0.04,
    lingots: 0.02,
    argent: 0.25,
    platine: 0.20,
    palladium: 0.25
  },

  /* Titres en millièmes */
  titres: {
    "24": 0.999, "22": 0.916, "18": 0.750, "14": 0.585, "9": 0.375,
    "argent999": 0.999, "argent925": 0.925, "argent800": 0.800,
    "platine950": 0.950, "platine900": 0.900, "platine850": 0.850,
    "palladium950": 0.950, "palladium500": 0.500
  },

  /* Catalogue. prime = majoration sur la valeur métal (À DÉFINIR).
     tva = true pour l'argent (TVA 20 %). L'or d'investissement est exonéré. */
  produits: [
    { ref: "napoleon-20-francs", nom: "20 Francs Napoléon", cat: "pieces-or", metal: "or", poids: 6.45, titre: 900, fin: 5.806, diam: 21, epoque: "1803 – 1914", pays: "France", prime: 0.03, populaire: true,
      desc: "La pièce d'or la plus échangée en France. Très liquide, reconnue partout, idéale pour commencer à investir en petites quantités." },
    { ref: "marianne-coq-20-francs", nom: "20 Francs Marianne Coq", cat: "pieces-or", metal: "or", poids: 6.45, titre: 900, fin: 5.806, diam: 21, epoque: "1899 – 1914", pays: "France", prime: 0.03,
      desc: "Marianne au bonnet phrygien à l'avers, coq gaulois au revers. Même poids d'or fin que le Napoléon, très recherchée par les collectionneurs." },
    { ref: "vreneli-20-francs-suisse", nom: "20 Francs Suisse « Vreneli »", cat: "pieces-or", metal: "or", poids: 6.45, titre: 900, fin: 5.806, diam: 21, epoque: "1897 – 1949", pays: "Suisse", prime: 0.03,
      desc: "Pièce suisse de l'Union latine, au même standard que le Napoléon. Une alternative courante au 20 francs français." },
    { ref: "10-francs-napoleon", nom: "10 Francs Napoléon", cat: "pieces-or", metal: "or", poids: 3.226, titre: 900, fin: 2.903, diam: 19, epoque: "1850 – 1914", pays: "France", prime: 0.08,
      desc: "La « demi-Napoléon » : un ticket d'entrée accessible dans l'or physique." },
    { ref: "souverain", nom: "Souverain", cat: "pieces-or", metal: "or", poids: 7.988, titre: 916.7, fin: 7.322, diam: 22, epoque: "Depuis 1817", pays: "Royaume-Uni", prime: 0.04, populaire: true,
      desc: "La pièce d'or britannique de référence, frappée par la Royal Mint." },
    { ref: "krugerrand", nom: "Krugerrand 1 once", cat: "pieces-or", metal: "or", poids: 33.93, titre: 916.7, fin: 31.103, diam: 32.6, epoque: "Depuis 1967", pays: "Afrique du Sud", prime: 0.03,
      desc: "Première pièce d'investissement moderne d'une once d'or fin. Référence mondiale." },
    { ref: "maple-leaf", nom: "Maple Leaf 1 once", cat: "pieces-or", metal: "or", poids: 31.103, titre: 999.9, fin: 31.103, diam: 30, epoque: "Depuis 1979", pays: "Canada", prime: 0.035,
      desc: "Pièce canadienne en or pur 999,9, réputée pour sa qualité de frappe." },
    { ref: "50-pesos", nom: "50 Pesos mexicains", cat: "pieces-or", metal: "or", poids: 41.666, titre: 900, fin: 37.5, diam: 37, epoque: "1921 – 1947", pays: "Mexique", prime: 0.03,
      desc: "La plus lourde des pièces d'or courantes : 37,5 g d'or fin." },

    { ref: "lingotin-5g", nom: "Lingotin 5 g", cat: "lingots-or", metal: "or", poids: 5, titre: 999.9, fin: 5, prime: 0.09, desc: "Lingotin certifié LBMA, livré sous blister avec certificat." },
    { ref: "lingotin-10g", nom: "Lingotin 10 g", cat: "lingots-or", metal: "or", poids: 10, titre: 999.9, fin: 10, prime: 0.065, desc: "Lingotin certifié LBMA, livré sous blister avec certificat." },
    { ref: "lingotin-20g", nom: "Lingotin 20 g", cat: "lingots-or", metal: "or", poids: 20, titre: 999.9, fin: 20, prime: 0.05, desc: "Lingotin certifié LBMA, livré sous blister avec certificat." },
    { ref: "lingotin-50g", nom: "Lingotin 50 g", cat: "lingots-or", metal: "or", poids: 50, titre: 999.9, fin: 50, prime: 0.035, desc: "Lingotin certifié LBMA, livré avec certificat." },
    { ref: "lingotin-100g", nom: "Lingotin 100 g", cat: "lingots-or", metal: "or", poids: 100, titre: 999.9, fin: 100, prime: 0.025, populaire: true, desc: "Lingotin certifié LBMA, livré avec certificat." },
    { ref: "lingot-250g", nom: "Lingot 250 g", cat: "lingots-or", metal: "or", poids: 250, titre: 999.9, fin: 250, prime: 0.02, desc: "Lingot certifié LBMA, livré avec certificat." },
    { ref: "lingot-500g", nom: "Lingot 500 g", cat: "lingots-or", metal: "or", poids: 500, titre: 999.9, fin: 500, prime: 0.018, desc: "Lingot certifié LBMA, livré avec certificat." },
    { ref: "lingot-1kg", nom: "Lingot 1 kg", cat: "lingots-or", metal: "or", poids: 1000, titre: 999.9, fin: 1000, prime: 0.015, desc: "Le lingot standard d'un kilo, numéroté, avec bulletin d'essai." },

    { ref: "silver-eagle", nom: "Silver Eagle 1 once", cat: "argent", metal: "argent", poids: 31.103, titre: 999, fin: 31.103, diam: 40.6, epoque: "Depuis 1986", pays: "États-Unis", prime: 0.35, tva: true, populaire: true,
      desc: "Pièce d'une once d'argent fin de la Monnaie américaine." },
    { ref: "5-francs-semeuse", nom: "5 Francs Semeuse", cat: "argent", metal: "argent", poids: 12, titre: 835, fin: 10.02, diam: 29, epoque: "1959 – 1969", pays: "France", prime: 0.25, tva: true,
      desc: "Pièce française en argent, très répandue." },
    { ref: "50-francs-hercule", nom: "50 Francs Hercule", cat: "argent", metal: "argent", poids: 30, titre: 900, fin: 27, diam: 41, epoque: "1974 – 1980", pays: "France", prime: 0.2, tva: true,
      desc: "La plus grosse pièce d'argent française en circulation de son époque." },
    { ref: "lingot-argent-1kg", nom: "Lingot d'argent 1 kg", cat: "argent", metal: "argent", poids: 1000, titre: 999, fin: 999, prime: 0.12, tva: true,
      desc: "Lingot d'argent fin 999, livré avec certificat." }
  ],

  boutiques: [
    { slug: "versailles", page: "boutique-versailles.html", nom: "Versailles", quartier: "Quartier Notre-Dame",
      adresse: "36 rue de la Paroisse", cp: "78000", ville: "Versailles",
      photo: "assets/img/boutique-versailles.webp",
      horaires: [["Lundi – Samedi", "9h30 – 13h00 · 14h00 – 19h30"], ["Dimanche", "Sur rendez-vous"]],
      acces: "À 5 min à pied de la gare Versailles Rive Droite. Stationnement : parking Notre-Dame." },
    { slug: "paris-batignolles", page: "boutique-paris-batignolles.html", nom: "Paris 17 · Batignolles", quartier: "Batignolles",
      adresse: "26 boulevard des Batignolles", cp: "75017", ville: "Paris",
      photo: "assets/img/boutique-batignolles.webp",
      horaires: [["Lundi – Samedi", "10h00 – 13h00 · 14h00 – 19h00"], ["Dimanche", "Fermé"]],
      acces: "Métro Rome (ligne 2) ou Place de Clichy (lignes 2 et 13)." },
    { slug: "paris-ternes", page: "boutique-paris-ternes.html", nom: "Paris 17 · Les Ternes", quartier: "Les Ternes",
      adresse: "28 avenue Niel", cp: "75017", ville: "Paris",
      photo: "assets/img/boutique-ternes.webp",
      horaires: [["Lundi – Samedi", "9h30 – 13h00 · 14h00 – 19h30"], ["Dimanche", "Sur rendez-vous"]],
      acces: "Métro Ternes (ligne 2) ou Pereire (RER C)." },
    /* Pas encore ouverte (08/12/2026) : « bientot: true » l'affiche « Ouverture en décembre 2026 » partout
       et la retire des avis et des données Google. Le formulaire de RDV la propose déjà (pré-réservation,
       dates à partir de ouvertureDate).
       ouvertureDate (AAAA-MM-JJ) : dès ce jour-là, le site la traite automatiquement comme ouverte.
       Ensuite : retirer bientot, ouverture et ouvertureDate, ajouter la photo et, le cas échéant, un téléphone dédié. */
    { slug: "montigny-le-bretonneux", page: "boutique-montigny-le-bretonneux.html", nom: "Montigny-le-Bretonneux", quartier: "Espace Saint-Quentin",
      bientot: true,
      ouverture: "Décembre 2026",
      ouvertureDate: "",   // à renseigner, ex. "2026-12-19"
      adresse: "Centre commercial Espace Saint-Quentin", cp: "78180", ville: "Montigny-le-Bretonneux",
      repere: "Niveau -1, en face du magasin Morgan",
      responsable: "Bernardi",
      photo: "",
      horaires: [["Lundi – Samedi", "10h00 – 20h00"], ["Accueil", "Sur rendez-vous uniquement"]],
      acces: "Gare de Saint-Quentin-en-Yvelines (RER C, Transilien N et U), juste à côté du centre commercial. Parking du centre." }
  ]
};

/* Photos produits (assets/img/produits/*.jpg) : face puis revers.
   Sources et licences : credits-photos.html. Pas de photo → dessin CSS. */
window.CDO.photos = {
  "napoleon-20-francs": ["napoleon-20-francs-a", "napoleon-20-francs-b"],
  "marianne-coq-20-francs": ["marianne-coq-20-francs-a", "marianne-coq-20-francs-b"],
  "vreneli-20-francs-suisse": ["vreneli-20-francs-suisse-a", "vreneli-20-francs-suisse-b"],
  "10-francs-napoleon": ["10-francs-napoleon-a"],
  "souverain": ["souverain-a", "souverain-b"],
  "krugerrand": ["krugerrand-b", "krugerrand-a"],
  "maple-leaf": ["maple-leaf-a"],   /* photo Unsplash (Zlaťáky.cz), licence Unsplash */
  "50-pesos": ["50-pesos-a"],
  "lingotin-5g": ["lingotin-5g"], "lingotin-10g": ["lingotin-10g"], "lingotin-20g": ["lingotin-20g"],
  "lingotin-50g": ["lingotin-50g"], "lingotin-100g": ["lingotin-100g"],
  "lingot-250g": ["lingot-250g"], "lingot-500g": ["lingot-500g"], "lingot-1kg": ["lingot-1kg"],
  "silver-eagle": ["silver-eagle-a", "silver-eagle-b"],
  "5-francs-semeuse": ["5-francs-semeuse-a", "5-francs-semeuse-b"],
  "50-francs-hercule": ["50-francs-hercule-a", "50-francs-hercule-b"],
  "lingot-argent-1kg": ["lingot-argent-1kg"]
};
/* Lingots : vraies photos (Wikimedia Commons, voir credits-photos.html) d'un lingot du même type ;
   le poids ou la marque peuvent différer du produit livré (seul le 100 g Umicore correspond exactement). */
window.CDO.photosIndicatives = ["lingotin-5g", "lingotin-10g", "lingotin-20g", "lingotin-50g", "lingot-250g", "lingot-500g", "lingot-1kg", "lingot-argent-1kg"];

/* Reprend tout de suite le dernier cours en direct mis en cache (moins de 10 min),
   pour que la page s'affiche directement avec un cours récent. */
(function () {
  try {
    const c = JSON.parse(localStorage.getItem(window.CDO.live.cacheKey) || "null");
    if (c && c.platine && Date.now() - c.fetchedAt < window.CDO.live.maxAgeMin * 60000) {
      Object.assign(window.CDO.cours, { or: c.or, argent: c.argent, updated: c.updated, source: "direct" },
        c.platine ? { platine: c.platine } : {}, c.palladium ? { palladium: c.palladium } : {});
    }
  } catch (e) { /* pas de cache : valeurs de secours */ }
})();
