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
    /* Note Google de CHAQUE boutique (fiche Google Maps) : { note: 4.9, avis: 120 }.
       Dès qu'au moins une est remplie, le badge et les blocs d'avis affichent la note
       rassemblée de toutes les boutiques (moyenne pondérée par le nombre d'avis + total des avis).
       Tant qu'elles sont vides : note globale ci-dessus (reviews). */
    avisParBoutique: {
      "versailles": null,
      "paris-batignolles": null,
      "paris-ternes": null,
      "montigny-le-bretonneux": null
    },
    /* Avis Google en direct : identifiant du widget Trustindex (gratuit sur trustindex.io,
       « Widget autonome » → code du type loader.js?XXXXXXXX). Laisser vide tant qu'il n'existe pas.
       WordPress : installer simplement le plugin « Widgets for Google Reviews » (Trustindex). */
    trustindexWidget: "",
    /* Statistiques de visite sans cookies (Plausible Analytics, plausible.io).
       Désactivées tant que ce champ est vide. Pour activer : créer le site sur plausible.io
       avec le domaine définitif, puis l'indiquer ici, par exemple "lecomptoirdor.fr".
       Mesure aussi : utilisation de l'estimateur, clics Rendez-vous, Téléphone et WhatsApp. */
    statsPlausible: "",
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
    maxAgeMin: 1,        // réutilise le dernier cours pendant 1 min
    refreshMin: 1        // relit le cours toutes les minutes si la page reste ouverte et visible
  },

  /* Marges de rachat appliquées au cours (À DÉFINIR par la direction).
     Exemple : 0.15 = l'estimation affichée est 15 % sous la valeur métal. */
  rachat: {
    /* Estimateur en ligne : tarif « exclusivité web », marge de 13 % sur tous les métaux
       (décision de la direction, 12/12/2026 ; auparavant 20 %). */
    estimation: 0.13,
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
      horairesSpeciaux: { titre: "Fêtes", fin: "2027-01-01", lignes: [["25 décembre et 1er janvier", "fermé"]], jours: { "2026-12-25": "Fermé", "2027-01-01": "Fermé" } },
      acces: "À 5 min à pied de la gare Versailles Rive Droite. Stationnement : parking Notre-Dame." },
    { slug: "paris-batignolles", page: "boutique-paris-batignolles.html", nom: "Paris 17 · Batignolles", quartier: "Batignolles",
      adresse: "26 boulevard des Batignolles", cp: "75017", ville: "Paris",
      photo: "assets/img/boutique-batignolles.webp",
      horaires: [["Lundi – Samedi", "10h00 – 13h00 · 14h00 – 19h00"], ["Dimanche", "Fermé"]],
      horairesSpeciaux: { titre: "Fêtes", fin: "2027-01-01", lignes: [["25 décembre et 1er janvier", "fermé"]], jours: { "2026-12-25": "Fermé", "2027-01-01": "Fermé" } },
      acces: "Métro Rome (ligne 2) ou Place de Clichy (lignes 2 et 13)." },
    { slug: "paris-ternes", page: "boutique-paris-ternes.html", nom: "Paris 17 · Les Ternes", quartier: "Les Ternes",
      adresse: "28 avenue Niel", cp: "75017", ville: "Paris",
      photo: "assets/img/boutique-ternes.webp",
      horaires: [["Lundi – Samedi", "9h30 – 13h00 · 14h00 – 19h30"], ["Dimanche", "Sur rendez-vous"]],
      horairesSpeciaux: { titre: "Fêtes", fin: "2027-01-01", lignes: [["25 décembre et 1er janvier", "fermé"]], jours: { "2026-12-25": "Fermé", "2027-01-01": "Fermé" } },
      acces: "Métro Ternes (ligne 2) ou Pereire (RER C)." },
    /* Pas encore ouverte (08/12/2026) : « bientot: true » l'affiche « Ouverture en décembre 2026 » partout
       et la retire des avis et des données Google. Le formulaire de RDV la propose déjà (pré-réservation,
       dates à partir de ouvertureDate).
       ouvertureDate (AAAA-MM-JJ) : dès ce jour-là, le site la traite automatiquement comme ouverte.
       Ensuite : retirer bientot, ouverture et ouvertureDate, ajouter la photo et, le cas échéant, un téléphone dédié. */
    { slug: "montigny-le-bretonneux", page: "boutique-montigny-le-bretonneux.html", nom: "Montigny-le-Bretonneux", quartier: "Espace Saint-Quentin",
      bientot: true,
      ouverture: "14 décembre 2026",
      ouvertureDate: "2026-12-14",   // rendez-vous possibles à partir du 14/12/2026 (aussi bloqué sur Cal.com)
      adresse: "Centre commercial Espace Saint-Quentin", cp: "78180", ville: "Montigny-le-Bretonneux",
      repere: "Niveau -1, en face du magasin Morgan",
      responsable: "Bernardi",
      photo: "assets/img/boutique-montigny.webp",   // devanture (photo du 18/12/2026)
      horaires: [["Lundi – Samedi", "10h00 – 20h00"], ["Accueil", "Avec ou sans rendez-vous"]],
      /* Horaires exceptionnels (affichés jusqu'à « fin » inclus, puis masqués automatiquement).
         Source : espacestquentin.com/informations (relevé le 11/12/2026). Le dimanche 13/12 est avant l'ouverture.
         « jours » sert au statut « Ouvert / Fermé » de l'accueil ces jours-là. */
      horairesSpeciaux: {
        titre: "Horaires de Noël",
        fin: "2027-01-01",
        lignes: [["Dimanches 20 et 27 décembre", "10h00 – 19h00"], ["Jeudis 24 et 31 décembre", "10h00 – 18h00"], ["25 décembre et 1er janvier", "fermé"]],
        jours: { "2026-12-20": "10h00 – 19h00", "2026-12-24": "10h00 – 18h00", "2026-12-27": "10h00 – 19h00", "2026-12-31": "10h00 – 18h00", "2026-12-25": "Fermé", "2027-01-01": "Fermé" }
      },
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

/* V2 · Outil « Quelle est la valeur de ma pièce ? » (valeur-pieces.html).
   Pièces que les clients apportent le plus souvent, avec leur poids et leur titre légaux.
   fin = poids × titre (calculé). produit = fiche du catalogue quand nous la vendons (photo + lien).
   mots = mots-clés de recherche. WP : type de contenu « pièce » + champs ACF. */
window.CDO.pieces = [
  // Or · France
  { id: "20-francs-or", nom: "20 Francs or (Napoléon, Coq, Génie)", mots: "napoleon napoléon coq marianne génie cérès louis", metal: "or", pays: "France", poids: 6.4516, titre: 900, epoque: "1803 – 1914", produit: "napoleon-20-francs", populaire: true },
  { id: "10-francs-or", nom: "10 Francs or (demi-Napoléon, Coq)", mots: "napoleon napoléon demi coq marianne cérès", metal: "or", pays: "France", poids: 3.2258, titre: 900, epoque: "1850 – 1914", produit: "10-francs-napoleon" },
  { id: "5-francs-or", nom: "5 Francs or Napoléon III", mots: "napoleon napoléon III petit", metal: "or", pays: "France", poids: 1.6129, titre: 900, epoque: "1854 – 1869" },
  { id: "40-francs-or", nom: "40 Francs or", mots: "napoleon napoléon bonaparte louis xviii charles x louis-philippe", metal: "or", pays: "France", poids: 12.9032, titre: 900, epoque: "1803 – 1839" },
  { id: "50-francs-or", nom: "50 Francs or Napoléon III", mots: "napoleon napoléon III", metal: "or", pays: "France", poids: 16.129, titre: 900, epoque: "1855 – 1868" },
  { id: "100-francs-or", nom: "100 Francs or (Napoléon III, Génie)", mots: "napoleon napoléon génie ange", metal: "or", pays: "France", poids: 32.258, titre: 900, epoque: "1855 – 1914" },
  // Or · étranger
  { id: "vreneli", nom: "20 Francs Suisse « Vreneli »", mots: "suisse helvetia vreneli", metal: "or", pays: "Suisse", poids: 6.4516, titre: 900, epoque: "1897 – 1949", produit: "vreneli-20-francs-suisse" },
  { id: "20-francs-belges", nom: "20 Francs belges", mots: "belgique léopold leopold albert union latine", metal: "or", pays: "Belgique", poids: 6.4516, titre: 900, epoque: "1865 – 1914" },
  { id: "20-lires", nom: "20 Lires italiennes", mots: "italie lire lires union latine umberto victor emmanuel", metal: "or", pays: "Italie", poids: 6.4516, titre: 900, epoque: "1861 – 1927" },
  { id: "souverain", nom: "Souverain", mots: "sovereign souverain anglais royaume-uni victoria george elizabeth", metal: "or", pays: "Royaume-Uni", poids: 7.9881, titre: 916.7, epoque: "Depuis 1817", produit: "souverain", populaire: true },
  { id: "demi-souverain", nom: "Demi-Souverain", mots: "half sovereign demi souverain anglais", metal: "or", pays: "Royaume-Uni", poids: 3.9940, titre: 916.7, epoque: "Depuis 1817" },
  { id: "20-mark", nom: "20 Mark allemand", mots: "allemagne mark wilhelm empire", metal: "or", pays: "Allemagne", poids: 7.965, titre: 900, epoque: "1871 – 1915" },
  { id: "10-florins", nom: "10 Florins néerlandais", mots: "pays-bas hollande florins gulden wilhelmina", metal: "or", pays: "Pays-Bas", poids: 6.729, titre: 900, epoque: "1875 – 1933" },
  { id: "20-dollars", nom: "20 Dollars US « Double Eagle »", mots: "usa états-unis dollars double eagle liberty saint-gaudens", metal: "or", pays: "États-Unis", poids: 33.436, titre: 900, epoque: "1849 – 1933" },
  { id: "10-dollars", nom: "10 Dollars US « Eagle »", mots: "usa états-unis dollars eagle liberty indian", metal: "or", pays: "États-Unis", poids: 16.718, titre: 900, epoque: "1838 – 1933" },
  { id: "50-pesos", nom: "50 Pesos mexicains", mots: "mexique pesos centenario", metal: "or", pays: "Mexique", poids: 41.666, titre: 900, epoque: "1921 – 1947", produit: "50-pesos" },
  { id: "krugerrand", nom: "Krugerrand 1 once", mots: "afrique du sud krugerrand once springbok", metal: "or", pays: "Afrique du Sud", poids: 33.930, titre: 916.7, epoque: "Depuis 1967", produit: "krugerrand", populaire: true },
  { id: "maple-leaf", nom: "Maple Leaf 1 once", mots: "canada maple feuille érable once", metal: "or", pays: "Canada", poids: 31.103, titre: 999.9, epoque: "Depuis 1979", produit: "maple-leaf" },
  { id: "philharmonique", nom: "Philharmonique de Vienne 1 once", mots: "autriche vienne philharmonique once wiener", metal: "or", pays: "Autriche", poids: 31.103, titre: 999.9, epoque: "Depuis 1989" },
  { id: "american-eagle", nom: "American Eagle 1 once (or)", mots: "usa états-unis eagle once", metal: "or", pays: "États-Unis", poids: 33.931, titre: 916.7, epoque: "Depuis 1986" },
  // Argent · France
  { id: "5-francs-semeuse", nom: "5 Francs Semeuse", mots: "semeuse argent", metal: "argent", pays: "France", poids: 12, titre: 835, epoque: "1959 – 1969", produit: "5-francs-semeuse", populaire: true },
  { id: "10-francs-hercule", nom: "10 Francs Hercule", mots: "hercule argent", metal: "argent", pays: "France", poids: 25, titre: 900, epoque: "1965 – 1973", populaire: true },
  { id: "50-francs-hercule", nom: "50 Francs Hercule", mots: "hercule argent", metal: "argent", pays: "France", poids: 30, titre: 900, epoque: "1974 – 1980", produit: "50-francs-hercule", populaire: true },
  { id: "100-francs-argent", nom: "100 Francs argent (Panthéon et commémoratives)", mots: "panthéon pantheon commémorative cent argent", metal: "argent", pays: "France", poids: 15, titre: 900, epoque: "1982 – 2001" },
  { id: "5-francs-ecu", nom: "5 Francs écu en argent (XIXe siècle)", mots: "écu ecu hercule napoléon louis-philippe cérès argent", metal: "argent", pays: "France", poids: 25, titre: 900, epoque: "1795 – 1889" },
  { id: "20-francs-turin", nom: "20 Francs Turin", mots: "turin argent", metal: "argent", pays: "France", poids: 20, titre: 680, epoque: "1929 – 1939" },
  { id: "10-francs-turin", nom: "10 Francs Turin", mots: "turin argent", metal: "argent", pays: "France", poids: 10, titre: 680, epoque: "1929 – 1939" },
  { id: "2-francs-semeuse", nom: "2 Francs Semeuse (argent)", mots: "semeuse argent ancienne", metal: "argent", pays: "France", poids: 10, titre: 835, epoque: "1898 – 1920" },
  { id: "1-franc-semeuse", nom: "1 Franc Semeuse (argent)", mots: "semeuse argent ancienne", metal: "argent", pays: "France", poids: 5, titre: 835, epoque: "1898 – 1920" },
  { id: "50-centimes-semeuse", nom: "50 Centimes Semeuse (argent)", mots: "semeuse argent ancienne centimes", metal: "argent", pays: "France", poids: 2.5, titre: 835, epoque: "1897 – 1920" },
  // Argent · étranger
  { id: "silver-eagle", nom: "Silver Eagle 1 once", mots: "usa états-unis eagle once argent", metal: "argent", pays: "États-Unis", poids: 31.103, titre: 999, epoque: "Depuis 1986", produit: "silver-eagle" },
  { id: "maple-leaf-argent", nom: "Maple Leaf 1 once (argent)", mots: "canada maple feuille érable once argent", metal: "argent", pays: "Canada", poids: 31.103, titre: 999.9, epoque: "Depuis 1988" }
];
window.CDO.pieces.forEach(p => { p.fin = p.poids * p.titre / 1000; });

/* V2 · Articles (référencement). Une page HTML par article, à la racine.
   Cette liste alimente la page articles.html, les blocs « À lire aussi » et les données Google (Article).
   requete = recherche Google visée (pour mémoire). WP : articles natifs (Articles → Ajouter). */
window.CDO.articles = [
  { slug: "vendre-son-or-conseils", cat: "Vendre", date: "2026-12-08", lecture: 3, img: "assets/img/service-or.webp",
    titre: "Vendre son or : 10 conseils pour en obtenir le meilleur prix",
    resume: "Cours du jour, pesée, titre, offre écrite, paiement : tout ce qu'il faut savoir avant de vendre ses bijoux, pièces ou lingots.",
    requete: "vendre son or conseils" },
  { slug: "prix-or-18-carats", cat: "Comprendre l'or", date: "2026-12-08", lecture: 3, img: "assets/img/service-bijoux.webp",
    titre: "Prix de l'or 18 carats au gramme : calcul et cours du jour",
    resume: "Combien vaut un gramme d'or 18 carats aujourd'hui, comment le prix est calculé et ce que vous toucherez vraiment en vendant un bijou.",
    requete: "prix or 18 carats gramme" },
  { slug: "napoleon-20-francs-valeur", cat: "Pièces", date: "2026-12-08", lecture: 3, img: "assets/img/produits/napoleon-20-francs-a.jpg", produitImg: true,
    titre: "Napoléon 20 francs : valeur, histoire et conseils pour le vendre",
    resume: "Valeur en or du jour, différentes effigies, années rares et pièges à éviter : le guide de la pièce d'or préférée des Français.",
    requete: "valeur napoléon 20 francs or" },
  { slug: "impot-vente-or", cat: "Fiscalité", date: "2026-12-08", lecture: 3, img: "assets/img/produits/lingotin-100g.jpg", produitImg: true,
    titre: "Vendre de l'or : quel impôt allez-vous payer ?",
    resume: "Taxe forfaitaire de 11,5 %, régime des plus-values, cas des bijoux : les règles expliquées simplement, avec des exemples chiffrés.",
    requete: "impôt vente or particulier" },
  { slug: "reconnaitre-or-poincons", cat: "Comprendre l'or", date: "2026-12-08", lecture: 3, img: "assets/img/poincons/or-aigle-3.jpg", produitImg: true,
    titre: "Comment savoir si un bijou est en or ? Poinçons, tests et idées reçues",
    resume: "Tête d'aigle, coquille, trèfle, hibou : lire les poinçons, repérer le plaqué et savoir quels tests maison ne valent rien.",
    requete: "comment savoir si c'est de l'or" },
  { slug: "bijoux-or-herites", cat: "Vendre", date: "2026-12-08", lecture: 3, img: "assets/img/service-bijoux.webp",
    titre: "Bijoux en or hérités : les garder, les transformer ou les vendre ?",
    resume: "Faire le tri après une succession, estimer sans se tromper, partager entre héritiers et vendre au bon moment.",
    requete: "vendre bijoux or héritage" },
  { slug: "pieces-argent-valeur", cat: "Pièces", date: "2026-12-08", lecture: 3, img: "assets/img/produits/50-francs-hercule-a.jpg", produitImg: true,
    titre: "Pièces en argent : combien valent vos Semeuse, Hercule et Turin ?",
    resume: "Quelles pièces françaises contiennent de l'argent, combien elles valent au cours du jour et comment les vendre.",
    requete: "valeur pièce 10 francs hercule argent" },
  { slug: "pieces-ou-lingots", cat: "Investir", date: "2026-12-08", lecture: 3, img: "assets/img/produits/lingotin-50g.jpg", produitImg: true,
    titre: "Acheter de l'or physique : pièces ou lingots, comment choisir ?",
    resume: "Prime, revente, fiscalité, conservation : les différences concrètes entre pièces d'or, lingotins et lingots.",
    requete: "acheter or pièces ou lingots" }
];

/* V2 · Prise de rendez-vous en ligne avec Cal.com (gratuit) : un type de rendez-vous par boutique.
   Renseigner le lien de chaque boutique, sous la forme « identifiant/type-de-rdv »
   (ce qui suit cal.com/ dans l'adresse de la page de réservation). Lien vide = pas de réservation
   en ligne pour cette boutique ; aucun lien = le bloc « Réserver un créneau » est masqué et le formulaire prend le relais.
   ⚠ 18/12/2026 : l'identifiant du compte Cal.com est passé de « boris-hfiahu » à « lecomptoirdor ».
   Si l'identifiant change encore dans Cal.com (Paramètres → Profil), les liens ci-dessous cassent (« Error 404 »). */
window.CDO.rdv = {
  calcom: {
    origin: "https://cal.com",
    liens: {
      "versailles": "lecomptoirdor/versailles",
      "paris-batignolles": "lecomptoirdor/paris-batignolles",
      "paris-ternes": "lecomptoirdor/paris-ternes",
      "montigny-le-bretonneux": "lecomptoirdor/montigny-le-bretonneux"
    }
  }
};

/* V2 · Pages villes (référencement local) : villes voisines sans boutique, une page chacune
   (rachat-or-<ville>.html) avec un contenu propre (trajet, accès). boutique = la plus proche.
   Règle : jamais de page copiée-collée où seul le nom change (Google la pénalise). */
window.CDO.villes = [
  { slug: "rachat-or-le-chesnay", nom: "Le Chesnay-Rocquencourt", boutique: "versailles" },
  { slug: "rachat-or-viroflay", nom: "Viroflay", boutique: "versailles" },
  { slug: "rachat-or-neuilly-sur-seine", nom: "Neuilly-sur-Seine", boutique: "paris-ternes" },
  { slug: "rachat-or-levallois-perret", nom: "Levallois-Perret", boutique: "paris-ternes" },
  { slug: "rachat-or-clichy", nom: "Clichy", boutique: "paris-batignolles" },
  { slug: "rachat-or-guyancourt", nom: "Guyancourt", boutique: "montigny-le-bretonneux" },
  { slug: "rachat-or-trappes", nom: "Trappes", boutique: "montigny-le-bretonneux" }
];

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

/* Tendance du bandeau : compare chaque nouveau cours en direct au précédent.
   dir = 1 (hausse, flèche verte), -1 (baisse, flèche rouge), 0 (pas encore de mouvement).
   Mémorisé dans le navigateur pour garder la flèche d'une page à l'autre.
   L'API gratuite ne donne pas la clôture de la veille : c'est le dernier mouvement observé. */
window.CDO.tendance = (function () {
  const K = "cdo-tendance";
  let t = {};
  try { t = JSON.parse(localStorage.getItem(K) || "{}") || {}; } catch (e) {}
  return {
    noter(metal, v) {
      const p = t[metal];
      if (!p || !p.v) t[metal] = { v, dir: 0, at: 0 };
      else if (Math.abs(v - p.v) / p.v > 0.00001) t[metal] = { v, dir: v > p.v ? 1 : -1, at: Date.now() };
      else return;
      try { localStorage.setItem(K, JSON.stringify(t)); } catch (e) {}
    },
    dir: metal => (t[metal] && t[metal].dir) || 0,
    // vrai pendant quelques secondes après un changement : déclenche le clignotement
    recent: metal => !!(t[metal] && t[metal].at && Date.now() - t[metal].at < 4000),
    // Prix du bandeau : le chiffre entier en vert (hausse) ou en rouge (baisse), avec la flèche.
    // tag/cls : balise et classe propres à chaque bandeau (accueil : <b>, autres pages : span.ticker-val)
    prix(metal, valeur, tag = "b", cls = "") {
      const d = (t[metal] && t[metal].dir) || 0;
      if (!d) return `<${tag} class="${cls}">${valeur}</${tag}>`;
      const sens = d > 0 ? "up" : "down";
      return `<${tag} class="${cls} tk-px ${sens}${this.recent(metal) ? " flash" : ""}" aria-label="${valeur}, ${d > 0 ? "en hausse" : "en baisse"}">${valeur}<i aria-hidden="true">${d > 0 ? "▲" : "▼"}</i></${tag}>`;
    }
  };
})();

/* Statistiques de visite (Plausible, sans cookies) : chargées seulement si site.statsPlausible est rempli.
   CDO.stat("Nom") enregistre un événement ; sans Plausible, l'appel ne fait rien. */
(function () {
  const dom = window.CDO.site.statsPlausible;
  window.CDO.stat = function () {};
  if (!dom) return;
  window.plausible = window.plausible || function () { (window.plausible.q = window.plausible.q || []).push(arguments); };
  window.CDO.stat = (nom, props) => window.plausible(nom, props ? { props } : undefined);
  const s = document.createElement("script");
  s.defer = true; s.src = "https://plausible.io/js/script.js"; s.setAttribute("data-domain", dom);
  document.head.appendChild(s);
  // Événements utiles : estimateur utilisé (une fois par page), clics de contact
  let estime = false;
  const surEstimateur = e => {
    if (estime || !e.target.closest("#estimation, #estimateur")) return;
    estime = true; window.CDO.stat("Estimateur utilisé", { page: location.pathname.split("/").pop() || "index.html" });
  };
  document.addEventListener("input", surEstimateur, true);
  document.addEventListener("click", e => {
    surEstimateur(e);
    const a = e.target.closest("a[href]"); if (!a) return;
    const h = a.getAttribute("href");
    if (h.startsWith("tel:")) window.CDO.stat("Clic téléphone");
    else if (h.includes("wa.me")) window.CDO.stat("Clic WhatsApp");
    else if (h.startsWith("contact.html")) window.CDO.stat("Clic rendez-vous");
  }, true);
})();

/* Note Google rassemblée : toutes les boutiques réunies (voir site.avisParBoutique). */
(function () {
  const S = window.CDO.site;
  const l = Object.values(S.avisParBoutique || {}).filter(x => x && x.avis > 0 && x.note > 0);
  if (!l.length) return;
  const total = l.reduce((s, x) => s + x.avis, 0);
  const note = l.reduce((s, x) => s + x.note * x.avis, 0) / total;
  S.reviews = {
    score: (Math.floor(note * 10 + 1e-9) / 10).toFixed(1).replace(".", ","),   // arrondi vers le bas : jamais surévalué
    label: note >= 4.5 ? "Excellent" : note >= 4 ? "Très bien" : "Bien",
    count: total
  };
})();
