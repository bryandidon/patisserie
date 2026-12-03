# CLAUDE.md – Bryan Didon – Haute Pâtisserie

## Marque
- **Nom** : Bryan Didon – Haute Pâtisserie
- **Localisation** : Guadeloupe
- **Charte graphique** : doré et bleu profond ; style élégant et haut de gamme
- **Logo** : monogramme « BD »
- **Réseaux sociaux** : Instagram, TikTok, Facebook

## Objectif du site
Site vitrine qui présente la marque et **redirige vers l'application de commande click & collect**. Les appels à l'action principaux (« Commander ») pointent vers cette application.

## Commande Click & Collect (Takeat)
- Application de commande d'un ami : **Takeat**, carte complète `https://takeat.fr/bryan-didon/emporter`.
- Intégration « vos propres boutons » : script `https://takeat.fr/widget.js` (`data-slug="bryan-didon"`, `data-mode="produits"`, `data-couleur="#10234b"`) en bas de `index.html`.
- Chaque bouton « Commander » pointe vers le lien du produit (`…/emporter?plat=<id>`) ; un bouton vers toute la carte pointe vers `…/emporter`. Sans le script, ces liens mènent quand même à Takeat.
- **Ne jamais mettre `data-umami-event` sur un lien Takeat** : Umami suit le lien après le clic et ferait quitter le site. Ces liens portent `data-suivi` / `data-suivi-*`, envoyés à Umami par `script.js`.
- Le script Takeat est aussi en bas des pages produits.
- Bouton « Commander Click & Collect » (`data-panier-ou-catalogue`) : panier vide → `/creations` ; panier rempli → panneau Takeat (lu dans `localStorage` `takeat:etat:bryan-didon`).
- **Rester un maximum sur le site** : le bouton Commander de `liens.html` pointe vers `/creations`.
- Liens produits : galette `091da5f4-b143-4d4c-8de2-aa8ad6f76f74`, bûche vanille `84724e96-a320-4502-a9fe-34a3eb0c1158`, bûche chocolat `f9de2f43-b2e2-47dc-886b-6cee0001b72b`, bûche exotique `a1e3f6e6-128f-41c9-b348-307a985ca5eb`, pâte à tartiner praliné vanille `74bd453e-48f6-4b58-99b2-41d4fa9a115b`.
- Pâte à tartiner gianduja (9,50 €, page `/gianduja`) : lien Takeat `https://takeat.fr/bryan-didon/emporter?plat=e138ca73-d74f-41a6-b5e1-bb68dca4479f` sur la fiche et la carte du catalogue.
- Vanille de Madagascar : lien Takeat `https://takeat.fr/bryan-didon/emporter?plat=7f5dac89-fa34-483f-a90c-27aaf26cb4c3` sur la fiche `/vanille` et la carte du catalogue.

## Pages produits
- Page `maison.html` (`/maison`) : texte de Bryan sur la maison, mot pour mot ; cible du lien « La Maison » du menu (l'accueil n'en garde qu'un aperçu).
- Page `contact.html` (`/contact`) : le formulaire envoie à la fonction Vercel `api/contact.js`, qui expédie le message à `contact@bryandidon.fr` par le serveur mail OVH (`ssl0.ovh.net`, port 465, via `nodemailer`). Le mot de passe de la boîte est **uniquement** dans la variable d'environnement Vercel `SMTP_MOT_DE_PASSE` : ne jamais l'écrire dans le code ni le demander.
- Catalogue `creations.html` (`/creations`) : toutes les créations en cartes ; c'est la cible du lien « Nos créations » du menu.
- **Prix d'un produit à plusieurs tailles : toujours écrit « à partir de » le plus petit prix** dans les listes (ex. galette « à partir de 26 € »).
- `galette.html`, `buches.html` (parfum choisi via `?parfum=exotique|chocolat|vanille`), `praline.html`, `vanille.html`, servies en `/galette`, `/buches`, `/praline`, `/vanille`.
- Bûches : la description de chaque parfum (parts, couches de haut en bas, pictogrammes allergènes et garanties « sans porc »…) est **uniquement dans `buches.html`** (l'accueil n'en montre plus le détail). Pictogrammes : symboles `#p-*` du sprite SVG.
- Photos des bûches : `images/buche-<parfum>-coupe|profil|dessus.webp` (fond blanc rendu transparent pixel par pixel, comme un « multiply » : alpha = 1 − min(R,G,B)/255, couleur dé-mélangée du blanc ; même méthode pour toute nouvelle photo sur fond blanc ; ne pas compter sur `mix-blend-mode`, que Safari sur iPhone ignore dans les zones qui défilent). La découpe est mise en avant (À la une, catalogue, vignettes) ; galerie des 3 vues sur `/buches`. Galerie de `/buches` : Découpe, Profil, Dessus. Le carrousel du haut de l'accueil utilise les vues de profil détourées `buche-<parfum>-profil-detoure.webp` (la galette en est retirée hors saison : la remettre avec `galette-hero.webp`).
- **Galette hors saison** (jusqu'à janvier) : tous ses blocs sont en commentaire `<!-- HORS SAISON – galette … -->` (accueil, catalogue + onglet Galettes, « Nos autres créations », La Maison), `/galette` est redirigée vers `/creations` (redirection temporaire dans `vercel.json`) et elle est retirée des descriptions `<meta>` de l'accueil et du catalogue. Pour la remettre : décommenter ces blocs, retirer la redirection, remettre « galette des rois » dans les descriptions, remettre `galette-hero.webp` dans le carrousel et adapter le bloc `saveurs` de l'accueil.
- Accueil : la création de saison en « Trois parfums » (bloc `<article class="saveurs">` : une carte par bûche avec photo intérieure, goût, Commander, composition ; sur téléphone l'une sous l'autre en cartes compactes photo à gauche, 3 côte à côte sur ordinateur), un bandeau gros plan `buche-texture.webp`, puis « Toute la carte » en petites cartes vers les fiches (l'une sous l'autre sur téléphone, côte à côte sur ordinateur). Le catalogue complet est sur `/creations` (onglets Bûches / Galettes / À tartiner / Épicerie, lien direct `/creations?categorie=buches` ; un onglet sans produit disparaît).
- Téléphone : barre « Commander » en bas de l'écran (créée par `script.js`) sur l'accueil et les fiches, seulement panier vide (panier rempli : bouton « Panier » de Takeat).
- Fiche : recette, ingrédients, allergènes, parts/poids, conservation. Les textes manquants sont marqués `<span class="a-completer">`.

## Newsletter (Brevo)
- Inscription par le pied de page de toutes les pages et par une pop-up (`script.js`) : après 20 s ou à la moitié de la page, jamais sur `/contact` ni `/merci-newsletter`, ni par-dessus l'écran d'accès, le menu ou le panier Takeat. Fermée : revient au bout de 30 jours ; inscrit : jamais (`localStorage` `bd-newsletter`).
- Fonction Vercel `api/newsletter.js` → API Brevo, double opt-in : liste n° 3 « Newsletter site », modèle d'email de confirmation `MODELE_CONFIRMATION`, puis retour sur `/merci-newsletter`.
- La clé API Brevo est **uniquement** dans la variable d'environnement Vercel `BREVO_CLE_API`.
- Domaine `bryandidon.fr` authentifié chez Brevo (code Brevo, DKIM `brevo1/2._domainkey`, DMARC) dans la zone DNS OVH : ne pas supprimer ces lignes.

## Statistiques
- Umami Cloud (sans cookies), script dans le `<head>` de `index.html` et `liens.html`, limité aux domaines `bryandidon.fr` / `www.bryandidon.fr`. Clics suivis via les attributs `data-umami-event`.

## Site public
- Écran d'ouverture avec décompte (`ouverture.js`, styles « Écran d'ouverture » dans `styles.css`) jusqu'au jeudi 3 décembre 2026 à 16 h (Guadeloupe) ; il disparaît tout seul à l'heure. Aperçu avant l'heure : `?apercu=bd`. Les robots voient le vrai site. À retirer ensuite (fichier, ligne `<script src="ouverture.js">` des pages, bloc CSS, test `attente` dans `script.js`).
- Code d'accès (`acces.js`) retiré le 3 décembre 2026 avec l'accord de Bryan ; le site est ouvert et indexable par Google (plus de `noindex`).

## Règles techniques
- HTML / CSS / JavaScript simples, **sans framework**
- Déploiement sur **Vercel** depuis GitHub (dépôt `bryandidon/patisserie`, branche `main`)
- **Mobile first** : concevoir d'abord pour mobile, puis adapter aux écrans plus larges
- Tous les textes du site sont **en français**
- Images **optimisées pour le web** (formats WebP/AVIF, dimensions adaptées, `loading="lazy"`, attributs `alt` renseignés)

## Méthode de travail
- **Toujours proposer un plan avant de coder** et attendre la validation de Bryan avant toute modification.
