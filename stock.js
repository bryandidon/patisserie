/* Produits épuisés : ajouter le nom du produit dans la liste ci-dessous, puis enregistrer.
   Noms possibles : 'exotique', 'chocolat', 'vanille' (les bûches), 'praline', 'noisette',
   'vanille-madagascar', 'galette'.
   Exemple : var EPUISES = ['exotique', 'noisette'];
   Pour remettre un produit en vente : le retirer de la liste.
   Effet sur tout le site : photo grisée avec l'étiquette « Rupture de stock », et le bouton
   Commander devient « Rupture de stock » (non cliquable, rien n'est envoyé à Takeat ni à Meta). */
var EPUISES = ['vanille', 'chocolat'];

(function () {
  var PRODUITS = {
    exotique: { plat: 'a1e3f6e6-128f-41c9-b348-307a985ca5eb', fiche: '/buches?parfum=exotique', parfum: 'exotique' },
    chocolat: { plat: 'f9de2f43-b2e2-47dc-886b-6cee0001b72b', fiche: '/buches?parfum=chocolat', parfum: 'chocolat' },
    vanille: { plat: '84724e96-a320-4502-a9fe-34a3eb0c1158', fiche: '/buches?parfum=vanille', parfum: 'vanille' },
    praline: { plat: '74bd453e-48f6-4b58-99b2-41d4fa9a115b', fiche: '/praline' },
    noisette: { plat: 'e138ca73-d74f-41a6-b5e1-bb68dca4479f', fiche: '/noisette' },
    'vanille-madagascar': { plat: '7f5dac89-fa34-483f-a90c-27aaf26cb4c3', fiche: '/vanille' },
    galette: { plat: '091da5f4-b143-4d4c-8de2-aa8ad6f76f74', fiche: '/galette' }
  };
  var liste = EPUISES.filter(function (k) { return PRODUITS[k]; });
  if (!liste.length) return;

  var chemin = location.pathname.replace(/\.html$/, '').replace(/\/$/, '') || '/';
  function marquer(el) { if (el) el.classList.add('epuise'); }
  function cartes(href) {
    document.querySelectorAll('a.rail__carte[href="' + href + '"], a.autres__carte[href="' + href + '"], .maison__vignettes a[href="' + href + '"]').forEach(marquer);
  }

  liste.forEach(function (k) {
    var p = PRODUITS[k];
    // Boutons Commander → « Rupture de stock »
    document.querySelectorAll('a[href*="plat=' + p.plat + '"]').forEach(function (a) {
      var carte = a.closest('.vitrine__carte, .saveur');
      if (carte) marquer(carte.querySelector('.vitrine__media, .saveur__media'));
      var s = document.createElement('span');
      s.className = a.className + ' est-epuise';
      s.setAttribute('aria-disabled', 'true');
      s.textContent = 'Rupture de stock';
      a.replaceWith(s);
    });
    // Petites cartes vers la fiche
    cartes(p.fiche);
    // Fiche du produit
    if (p.parfum) {
      if (chemin === '/buches') {
        marquer(document.querySelector('.galerie[data-parfum-detail="' + p.parfum + '"]'));
        var b = document.querySelector('[data-parfum-btn="' + p.parfum + '"]');
        if (b) { b.classList.add('parfum--epuise'); b.setAttribute('aria-label', b.textContent.trim() + ', en rupture de stock'); }
      }
    } else if (chemin === p.fiche) {
      marquer(document.querySelector('.produit__media'));
    }
  });
  // Les 3 bûches épuisées : les cartes vers /buches aussi
  if (['exotique', 'chocolat', 'vanille'].every(function (k) { return liste.indexOf(k) >= 0; })) cartes('/buches');
})();
