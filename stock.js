/* Produits épuisés : ajouter le nom du produit dans la liste ci-dessous, puis enregistrer.
   Noms possibles : 'exotique', 'chocolat', 'vanille' (les bûches), 'praline', 'noisette',
   'vanille-madagascar', 'galette-blanche', 'galette-rustique'.
   Exemple : var EPUISES = ['exotique', 'noisette'];
   Pour remettre un produit en vente : le retirer de la liste.
   Effet sur tout le site : photo grisée avec l'étiquette « Rupture de stock », et le bouton
   Commander devient « Rupture de stock » (non cliquable, rien n'est envoyé à Takeat ni à Meta).

   Remise en vente programmée : un produit de la liste qui figure aussi dans REMISE_EN_VENTE
   redevient disponible tout seul à l'heure indiquée (heure de Guadeloupe : -04:00).

   Automatique : quand Takeat indique qu'un produit n'a plus de stock, le site affiche aussi
   « Rupture de stock » (photo grisée, bouton non cliquable), même s'il n'est pas dans la liste. */
var EPUISES = ['vanille', 'chocolat', 'noisette'];
var REMISE_EN_VENTE = {
  vanille: '2026-12-26T12:00:00-04:00',
  chocolat: '2026-12-26T12:00:00-04:00'
};

(function () {
  var PRODUITS = {
    exotique: { plat: 'a1e3f6e6-128f-41c9-b348-307a985ca5eb', fiche: '/buches?parfum=exotique', parfum: 'exotique' },
    chocolat: { plat: 'f9de2f43-b2e2-47dc-886b-6cee0001b72b', fiche: '/buches?parfum=chocolat', parfum: 'chocolat' },
    vanille: { plat: '84724e96-a320-4502-a9fe-34a3eb0c1158', fiche: '/buches?parfum=vanille', parfum: 'vanille' },
    praline: { plat: '74bd453e-48f6-4b58-99b2-41d4fa9a115b', fiche: '/praline' },
    noisette: { plat: 'e138ca73-d74f-41a6-b5e1-bb68dca4479f', fiche: '/noisette' },
    'vanille-madagascar': { plat: '7f5dac89-fa34-483f-a90c-27aaf26cb4c3', fiche: '/vanille' },
    'galette-blanche': { plat: '091da5f4-b143-4d4c-8de2-aa8ad6f76f74', fiche: '/galette?parfum=blanche', parfum: 'blanche' },
    'galette-rustique': { plat: '56af0ac2-1575-43bf-a6ce-1a2ba848e9e7', fiche: '/galette?parfum=rustique', parfum: 'rustique' }
  };
  var maintenant = Date.now();
  var liste = EPUISES.filter(function (k) {
    var retour = REMISE_EN_VENTE[k] && Date.parse(REMISE_EN_VENTE[k]);
    return PRODUITS[k] && !(retour && maintenant >= retour);
  });

  var chemin = location.pathname.replace(/\.html$/, '').replace(/\/$/, '') || '/';
  function marquer(el) { if (el) el.classList.add('epuise'); }
  function cartes(href) {
    document.querySelectorAll('a.rail__carte[href="' + href + '"], a.autres__carte[href="' + href + '"], .maison__vignettes a[href="' + href + '"]').forEach(marquer);
  }

  function epuiser(k) {
    if (faits[k]) return;
    faits[k] = true;
    var p = PRODUITS[k];
    // Boutons Commander → « Rupture de stock »
    document.querySelectorAll('a[href*="plat=' + p.plat + '"]').forEach(function (a) {
      var carte = a.closest('.vitrine__carte, .saveur');
      if (carte) marquer(carte.querySelector('.vitrine__media, .saveur__media'));
      var s = document.createElement('span');
      s.className = a.className + ' est-epuise';
      s.setAttribute('aria-disabled', 'true');
      s.textContent = 'Rupture de stock';
      // Ce que le widget Takeat a ajouté après le bouton (« − 1 + », « Épuisé », « Plus que N »)
      var suivant = a.nextElementSibling;
      while (suivant && suivant.hasAttribute('data-takeat-zone')) {
        var x = suivant; suivant = suivant.nextElementSibling; x.remove();
      }
      a.replaceWith(s);
    });
    // Petites cartes vers la fiche
    cartes(p.fiche);
    // Fiche du produit
    if (p.parfum) {
      if (chemin === '/buches' || chemin === '/galette') {
        marquer(document.querySelector('.galerie[data-parfum-detail="' + p.parfum + '"]'));
        var b = document.querySelector('[data-parfum-btn="' + p.parfum + '"]');
        if (b) { b.classList.add('parfum--epuise'); b.setAttribute('aria-label', b.textContent.trim() + ', en rupture de stock'); }
      }
    } else if (chemin === p.fiche) {
      marquer(document.querySelector('.produit__media'));
    }
    // Les 3 bûches épuisées : les cartes vers /buches aussi
    if (['exotique', 'chocolat', 'vanille'].every(function (b) { return faits[b]; })) cartes('/buches');
  }

  var faits = {};
  liste.forEach(epuiser);

  // Page ouverte avant une remise en vente programmée : elle se recharge à l'heure dite.
  EPUISES.forEach(function (k) {
    var attente = REMISE_EN_VENTE[k] ? Date.parse(REMISE_EN_VENTE[k]) - maintenant : 0;
    if (attente > 0 && attente < 864e5) setTimeout(function () { location.reload(); }, attente + 2000);
  });

  // Stock Takeat : le widget remplace le bouton d'un produit sans stock par « Épuisé ».
  // On le repère et on affiche la rupture de stock du site à la place.
  function verifier() {
    Object.keys(PRODUITS).forEach(function (k) {
      if (faits[k]) return;
      var liens = document.querySelectorAll('a[href*="plat=' + PRODUITS[k].plat + '"]');
      for (var i = 0; i < liens.length; i++) {
        var z = liens[i].nextElementSibling;
        if (z && z.hasAttribute('data-takeat-zone') && z.style.display !== 'none' && z.textContent.trim() === 'Épuisé') {
          epuiser(k);
          return;
        }
      }
    });
  }
  setInterval(verifier, 1000);
})();
