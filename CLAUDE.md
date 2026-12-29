# CLAUDE.md – Bryan Didon Pâtisserie

## Marque
- **Nom** : Bryan Didon Pâtisserie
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
- Liens produits : galette amande blanche `091da5f4-b143-4d4c-8de2-aa8ad6f76f74`, galette amande entière (ex-rustique, code `rustique`) `56af0ac2-1575-43bf-a6ce-1a2ba848e9e7`, bûche vanille `84724e96-a320-4502-a9fe-34a3eb0c1158`, bûche chocolat `f9de2f43-b2e2-47dc-886b-6cee0001b72b`, bûche exotique `a1e3f6e6-128f-41c9-b348-307a985ca5eb`, pâte à tartiner praliné vanille `74bd453e-48f6-4b58-99b2-41d4fa9a115b`.
- Pâte à tartiner Noisette (ex-gianduja, 12 € le pot de 200 g, photo `pate-a-tartiner-noisette.webp`, page `noisette.html` servie en `/noisette` ; `/gianduja` y est redirigée dans `vercel.json`) : lien Takeat `https://takeat.fr/bryan-didon/emporter?plat=e138ca73-d74f-41a6-b5e1-bb68dca4479f` sur la fiche et la carte du catalogue.
- Vanille de Madagascar (3, 6 ou 12 gousses : 9 / 16 / 29 €) : lien Takeat `https://takeat.fr/bryan-didon/emporter?plat=7f5dac89-fa34-483f-a90c-27aaf26cb4c3` sur la fiche `/vanille` et la carte du catalogue.

## Pages produits
- Page `maison.html` (`/maison`) : texte de Bryan sur la maison, mot pour mot ; cible du lien « La Maison » du menu (l'accueil n'en garde qu'un aperçu).
- Page `conditions.html` (`/conditions`) : conditions de vente (commande ferme et non remboursable, retrait au plus tard 24 h après le créneau, remboursement intégral si la maison ne peut pas honorer la commande). Lien dans chaque pied de page, sous le bouton Commander des fiches et dans `/confidentialite`.
- Page `contact.html` (`/contact`) : le formulaire envoie à la fonction Vercel `api/contact.js`, qui expédie le message à `contact@bryandidon.fr` par le serveur mail OVH (`ssl0.ovh.net`, port 465, via `nodemailer`). Le mot de passe de la boîte est **uniquement** dans la variable d'environnement Vercel `SMTP_MOT_DE_PASSE` : ne jamais l'écrire dans le code ni le demander.
- Catalogue `creations.html` (`/creations`) : toutes les créations en cartes ; c'est la cible du lien « Nos créations » du menu.
- **Prix d'un produit à plusieurs tailles : toujours écrit « à partir de » le plus petit prix** dans les listes (ex. galette « à partir de 26 € »).
- `galette.html`, `buches.html` (parfum choisi via `?parfum=exotique|chocolat|vanille`), `praline.html`, `vanille.html`, servies en `/galette`, `/buches`, `/praline`, `/vanille`.
- Bûches : la description de chaque parfum (parts, couches de haut en bas, pictogrammes allergènes et garanties « sans porc »…) est **uniquement dans `buches.html`** (l'accueil n'en montre plus le détail). Pictogrammes : symboles `#p-*` du sprite SVG.
- Photos des bûches : `images/buche-<parfum>-coupe|profil|dessus.webp` (fond blanc rendu transparent pixel par pixel, comme un « multiply » : alpha = 1 − min(R,G,B)/255, couleur dé-mélangée du blanc ; même méthode pour toute nouvelle photo sur fond blanc ; ne pas compter sur `mix-blend-mode`, que Safari sur iPhone ignore dans les zones qui défilent). La découpe est mise en avant (À la une, catalogue, vignettes) ; galerie des 3 vues sur `/buches`. Galerie de `/buches` : Découpe, Profil, Dessus. Le carrousel du haut de l'accueil utilise les vues de profil détourées `buche-<parfum>-profil-detoure.webp` (la galette en est retirée hors saison : la remettre avec `galette-hero.webp`).
- **Galettes des rois signature** (en vente depuis le 28 décembre 2026 à midi) : deux styles sur `/galette` (`?parfum=blanche|rustique`, boutons comme les bûches), 3 formats (petite 4 à 6 parts 18 cm 26 €, moyenne 6 à 8 parts 22 cm 39 €, grande 8 à 10 parts 26 cm 49 €), onglet Galettes du catalogue, première du carrousel de l'accueil (`galette-hero-detoure.webp`, galette entière, jamais découpée). Hors saison : remettre les blocs en commentaire `<!-- HORS SAISON – galette … -->`, la redirection `/galette` → `/creations` dans `vercel.json`, et retirer la galette des descriptions `<meta>` de l'accueil et du catalogue. Ne pas publier les quantités ni les techniques de la recette du labo.
- Accueil : la création de saison en « Trois parfums » (bloc `<article class="saveurs">` : une carte par bûche avec photo intérieure, goût, Commander, composition ; sur téléphone l'une sous l'autre en cartes compactes photo à gauche, 3 côte à côte sur ordinateur), un bandeau gros plan `buche-texture.webp`, puis « Toute la carte » en petites cartes vers les fiches (l'une sous l'autre sur téléphone, côte à côte sur ordinateur). Le catalogue complet est sur `/creations` (onglets Bûches / Galettes / À tartiner / Épicerie, lien direct `/creations?categorie=buches` ; un onglet sans produit disparaît).
- **Rupture de stock** : liste `EPUISES` en haut de `stock.js` (chargé avant `script.js` sur toutes les pages). Pour chaque produit listé : photo grisée avec l'étiquette « Rupture de stock » (filet doré, Cinzel), bouton Commander remplacé par « Rupture de stock » non cliquable (rien vers Takeat ni Meta), parfum atténué sur `/buches`, pas de barre Commander sur la fiche. Remise en vente programmée : `REMISE_EN_VENTE` (date et heure, -04:00) ; une page ouverte se recharge à l'heure dite. Bûches vanille et chocolat (en rupture depuis les 22 et 23 décembre 2026) remises en vente le 26 décembre 2026 à midi, 1 pièce chacune. **Automatique** : quand le widget Takeat affiche « Épuisé » (stock Takeat à 0), `stock.js` le repère et applique la même rupture de stock du site. Le widget affiche aussi « Plus que N » tout seul.
- Téléphone : barre « Commander » en bas de l'écran (créée par `script.js`) sur l'accueil et les fiches, seulement panier vide (panier rempli : bouton « Panier » de Takeat).
- Fiche : recette, ingrédients, allergènes, parts/poids, conservation. Les textes manquants sont marqués `<span class="a-completer">`.

## Newsletter (Brevo)
- Inscription par le pied de page de toutes les pages et par une pop-up (`script.js`) : après 20 s ou à la moitié de la page, jamais sur `/contact` ni `/merci-newsletter`, ni par-dessus l'écran d'accès, le menu ou le panier Takeat. Fermée : revient au bout de 30 jours ; inscrit : jamais (`localStorage` `bd-newsletter`).
- Fonction Vercel `api/newsletter.js` → API Brevo, double opt-in : liste n° 3 « Newsletter site », modèle d'email de confirmation `MODELE_CONFIRMATION`, puis retour sur `/merci-newsletter`.
- La clé API Brevo est **uniquement** dans la variable d'environnement Vercel `BREVO_CLE_API`.
- Domaine `bryandidon.fr` authentifié chez Brevo (code Brevo, DKIM `brevo1/2._domainkey`, DMARC) dans la zone DNS OVH : ne pas supprimer ces lignes.

## Statistiques
- Umami Cloud (sans cookies), script dans le `<head>` de `index.html` et `liens.html`, limité aux domaines `bryandidon.fr` / `www.bryandidon.fr`. Clics suivis via les attributs `data-umami-event`.

## Publicité Meta (Pixel)
- `meta.js` (toutes les pages, page Liens comprise) : bandeau cookies Accepter / Refuser, choix gardé 6 mois (`localStorage` `bd-cookies`), rouvert par le lien « Cookies » du pied de page (`data-cookies`). Le Pixel `938584735913663` ne se charge **qu'après « Accepter »** (RGPD) ; pas de balise `<noscript>`.
- Événements : PageView, ViewContent (fiches, bûche selon le parfum), AddToCart (clic sur un lien Takeat `?plat=`, nom et prix dans `PRODUITS` de `meta.js` : à tenir à jour avec les prix), Lead (newsletter, via `window.bdMeta` dans `script.js`). Les boutons « + » du panier Takeat ne sont pas visibles par le site.
- Achats : le site n'envoie **jamais** `Purchase`, le widget Takeat s'en charge. Il lit `window.takeatAccordPub` posé par `meta.js` : `true` (accepté), `false` (refusé ou accord retiré), non définie sans réponse ; reposée à chaque chargement de page. `meta.js` (defer, dans le `<head>`) doit rester chargé avant `widget.js`.
- Page `/confidentialite` (`confidentialite.html`) : explique Umami, Meta, Brevo, contact, Takeat. Lien dans chaque pied de page.
- Conversions API : pas encore ; le jeton irait **uniquement** dans une variable Vercel (`META_CAPI_JETON`), jamais dans le code.

## Site public
- Écran d'ouverture avec décompte (`ouverture.js`, styles « Écran d'ouverture » dans `styles.css`) jusqu'au jeudi 3 décembre 2026 à 18 h (Guadeloupe) ; il disparaît tout seul à l'heure. Aperçu avant l'heure : `?apercu=bd`. Les robots voient le vrai site. À retirer ensuite (fichier, ligne `<script src="ouverture.js">` des pages, bloc CSS, test `attente` dans `script.js`).
- Code d'accès (`acces.js`) retiré le 3 décembre 2026 avec l'accord de Bryan ; le site est ouvert et indexable par Google (plus de `noindex`).

## Règles techniques
- HTML / CSS / JavaScript simples, **sans framework**
- Déploiement sur **Vercel** depuis GitHub (dépôt `bryandidon/patisserie`, branche `main`)
- **Mobile first** : concevoir d'abord pour mobile, puis adapter aux écrans plus larges
- Tous les textes du site sont **en français**
- Images **optimisées pour le web** (formats WebP/AVIF, dimensions adaptées, `loading="lazy"`, attributs `alt` renseignés)

## Méthode de travail
- **Toujours proposer un plan avant de coder** et attendre la validation de Bryan avant toute modification.
