# Le Comptoir d'Or — site vitrine

**Achat et vente d'or à Versailles, Paris 17 et Saint-Quentin-en-Yvelines.**

🔗 **Voir le site : [bobolafrip.github.io/comptoir-dor](https://bobolafrip.github.io/comptoir-dor/)**

---

## ✨ Conçu et réalisé par [BOBOLAFRIP](https://github.com/BOBOLAFRIP)

Ce site a été imaginé, conçu et piloté de A à Z par **[BOBOLAFRIP](https://github.com/BOBOLAFRIP)** :

- **Direction artistique** : identité noir, crème et or, typographies élégantes, choix des photos et mise en scène des boutiques.
- **Stratégie et contenus** : arborescence du site, rédaction des pages, parcours « Je vends / J'achète », offres commerciales.
- **Référencement local** : une page par boutique et par ville proche pour être trouvé sur Google dans tout l'ouest parisien.
- **Pilotage du projet** : chaque modification a été pensée, testée sur ordinateur, tablette et téléphone, puis validée avant la mise en ligne.

> Le développement a été mené avec l'aide de [Claude Code](https://claude.com/claude-code), un assistant de programmation : BOBOLAFRIP décidait de chaque choix et validait chaque publication.

---

## 🧭 Ce que propose le site

| | |
|---|---|
| 📈 **Cours de l'or en direct** | Or, argent et platine actualisés en continu dans le bandeau du haut. |
| 🧮 **Estimateur en ligne** | Le visiteur choisit son objet (bijou, pièce ou lingot), son poids et son titre, et obtient une estimation immédiate au cours du jour. |
| 🎞️ **Bande défilante** | Offres du moment, avec retrait automatique des offres à leur date de fin. |
| 🏪 **Quatre boutiques** | Photos, adresses, horaires et un badge « Ouvert / Fermé » calculé en temps réel. |
| 📅 **Prise de rendez-vous** | Réservation en ligne ou par WhatsApp, en un clic. |
| ⭐ **Avis clients Google** | Note et avis affichés sur le site. |
| 🪙 **Catalogue d'achat** | Napoléon, Souverain, lingots et lingotins certifiés, prix indexés sur le cours. |
| 📚 **Guides pratiques** | Poinçons, carats, fiscalité, valeur des pièces, conseils de vente… |
| 📱 **100 % responsive** | Pensé pour le téléphone, la tablette et l'ordinateur, avec une barre d'action en bas d'écran sur mobile. |

---

## 🛠️ Comment il est construit

- **Site statique** : HTML, CSS et JavaScript, sans framework ni base de données. Rapide, léger et facile à héberger n'importe où.
- **39 pages** : accueil, achat, vente, boutiques, pages locales, guides et pages légales.
- **Une seule source de données** ([`assets/js/data.js`](assets/js/data.js)) : boutiques, horaires, produits, coordonnées. Une information modifiée là change partout sur le site.
- **En-tête et pied de page communs**, injectés par [`assets/js/site.js`](assets/js/site.js) : un seul endroit à modifier pour tout le site.
- **Données structurées schema.org** pour aider Google à comprendre l'entreprise et ses boutiques.
- **Images WebP optimisées**, avec un système de version sur les fichiers pour que les visiteurs voient toujours la dernière mise à jour.
- **Hébergement** sur GitHub Pages : chaque publication validée sur la branche `main` est en ligne en moins d'une minute.

### Organisation des fichiers

```
├── index.html              Page d'accueil
├── *.html                  Pages du site (boutiques, guides, pages locales…)
├── assets/
│   ├── css/                Styles (accueil.css, style.css)
│   ├── js/                 Données et comportements (data.js, site.js, accueil.js, rdv.js)
│   └── img/                Photos et illustrations (WebP)
├── sitemap.xml / robots.txt
└── 404.html
```

### Services utilisés

Cours des métaux : [gold-api.com](https://gold-api.com) · Graphiques : TradingView · Rendez-vous : Cal.com · Avis : Trustindex.

Les crédits des photos sont sur la page [Crédits photos](https://bobolafrip.github.io/comptoir-dor/credits-photos.html).

---

## 🚧 Statut

Le site est en **version de présentation**, en attente de sa mise en ligne sur le nom de domaine définitif.

---

<sub>© Le Comptoir d'Or. Conception et réalisation : <a href="https://github.com/BOBOLAFRIP">BOBOLAFRIP</a>.</sub>
