/* Pixel Meta (publicités Instagram / Facebook), chargé seulement après accord du visiteur.
   Le Pixel dépose des cookies : bandeau Accepter / Refuser obligatoire (RGPD, CNIL).
   Choix gardé 6 mois sur l'appareil (localStorage « bd-cookies »), modifiable par le lien
   « Cookies » du pied de page (attribut data-cookies). Détails : page /confidentialite.

   Événements envoyés à Meta :
   - PageView    : chaque page vue
   - ViewContent : fiche produit (bûche selon le parfum choisi, galette selon le style, praliné, noisette, vanille)
   - AddToCart   : clic sur un bouton Commander d'un produit (lien Takeat ?plat=…)
   - Lead        : inscription à la newsletter (appelé par script.js : window.bdMeta('Lead'))
   Les boutons « + » du panier Takeat sont dans la fenêtre de Takeat : le site ne les voit pas.
   Achats : le site n'envoie JAMAIS « Purchase », c'est le widget Takeat qui s'en charge.
   Pour cela il lit window.takeatAccordPub : true après « Accepter », false après « Refuser »
   ou retrait de l'accord, non définie tant que le visiteur n'a pas répondu. */
(function () {
  var PIXEL = '938584735913663';
  var CLE = 'bd-cookies';
  var DUREE = 182 * 24 * 60 * 60 * 1000; // 6 mois

  // Produits Takeat (identifiant ?plat=) : nom et prix pour Meta.
  var PRODUITS = {
    'a1e3f6e6-128f-41c9-b348-307a985ca5eb': { nom: 'Bûche exotique', prix: 59 },
    'f9de2f43-b2e2-47dc-886b-6cee0001b72b': { nom: 'Bûche chocolat', prix: 55 },
    '84724e96-a320-4502-a9fe-34a3eb0c1158': { nom: 'Bûche vanille', prix: 55 },
    '74bd453e-48f6-4b58-99b2-41d4fa9a115b': { nom: 'Pâte à tartiner praliné vanille', prix: 10 },
    'e138ca73-d74f-41a6-b5e1-bb68dca4479f': { nom: 'Pâte à tartiner Noisette', prix: 12 },
    '7f5dac89-fa34-483f-a90c-27aaf26cb4c3': { nom: 'Vanille de Madagascar', prix: 9 }, // 3 gousses ; 6 : 16 € ; 12 : 29 € (lu sur la fiche)
    '091da5f4-b143-4d4c-8de2-aa8ad6f76f74': { nom: 'Galette amande blanche', prix: 26 }, // petite ; moyenne 39 € ; grande 49 €
    '56af0ac2-1575-43bf-a6ce-1a2ba848e9e7': { nom: 'Galette amande entière', prix: 26 }
  };
  var FICHES = {
    '/buches': null, // selon le parfum, voir plus bas
    '/galette': null, // selon la galette choisie
    '/praline': '74bd453e-48f6-4b58-99b2-41d4fa9a115b',
    '/noisette': 'e138ca73-d74f-41a6-b5e1-bb68dca4479f',
    '/vanille': '7f5dac89-fa34-483f-a90c-27aaf26cb4c3'
  };
  var BUCHES = {
    exotique: 'a1e3f6e6-128f-41c9-b348-307a985ca5eb',
    chocolat: 'f9de2f43-b2e2-47dc-886b-6cee0001b72b',
    vanille: '84724e96-a320-4502-a9fe-34a3eb0c1158'
  };
  var GALETTES = {
    blanche: '091da5f4-b143-4d4c-8de2-aa8ad6f76f74',
    rustique: '56af0ac2-1575-43bf-a6ce-1a2ba848e9e7'
  };
  var CHOIX = { '/buches': [BUCHES, 'exotique'], '/galette': [GALETTES, 'rustique'] };

  function lire() {
    try {
      var d = JSON.parse(localStorage.getItem(CLE) || 'null');
      return d && Date.now() - d.t < DUREE ? d.choix : null;
    } catch (e) { return null; }
  }
  function noter(choix) {
    try { localStorage.setItem(CLE, JSON.stringify({ choix: choix, t: Date.now() })); } catch (e) {}
    accordTakeat(choix);
  }
  // Choix transmis au widget Takeat (qui envoie lui-même les achats à Meta)
  function accordTakeat(choix) {
    if (choix === 'oui') window.takeatAccordPub = true;
    else if (choix === 'non') window.takeatAccordPub = false;
  }

  var actif = false;
  function produit(id) {
    var p = PRODUITS[id] || {};
    var d = { content_ids: [id], content_type: 'product', content_name: p.nom || '', currency: 'EUR' };
    if (p.prix) d.value = p.prix;
    return d;
  }

  // Appelé par le site (newsletter…) : n'envoie rien sans accord.
  window.bdMeta = function (evenement, donnees) {
    if (actif && window.fbq) window.fbq('track', evenement, donnees || {});
  };

  function demarrer() {
    if (actif) return;
    actif = true;
    /* Code de base du Pixel Meta */
    !function (f, b, e, v, n, t, s) {
      if (f.fbq) return; n = f.fbq = function () {
        n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
      };
      if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0';
      n.queue = []; t = b.createElement(e); t.async = !0;
      t.src = v; s = b.getElementsByTagName(e)[0];
      s.parentNode.insertBefore(t, s);
    }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    window.fbq('init', PIXEL);
    window.fbq('track', 'PageView');

    // Fiche produit
    var chemin = location.pathname.replace(/\.html$/, '').replace(/\/$/, '');
    if (chemin in FICHES) {
      var id = FICHES[chemin];
      if (CHOIX[chemin]) {
        var parfum = new URLSearchParams(location.search).get('parfum');
        id = CHOIX[chemin][0][parfum] || CHOIX[chemin][0][CHOIX[chemin][1]];
      }
      window.bdMeta('ViewContent', produit(id));
    }
  }

  // Bûches, galettes : changer de parfum = voir une autre fiche
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-parfum-btn]');
    var c = CHOIX[location.pathname.replace(/\.html$/, '').replace(/\/$/, '')];
    if (b && c && c[0][b.dataset.parfumBtn]) {
      window.bdMeta('ViewContent', produit(c[0][b.dataset.parfumBtn]));
    }
  });

  // Bouton Commander d'un produit (avant que Takeat n'intercepte le clic)
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href*="takeat.fr"]');
    if (!a) return;
    var m = /[?&]plat=([0-9a-f-]{36})/.exec(a.getAttribute('href') || '');
    if (!m) return;
    var d = produit(m[1]);
    // Vanille : prix et nombre de gousses du format choisi sur la fiche
    if (a.hasAttribute('data-format-commande')) {
      var f = document.querySelector('.format[aria-pressed="true"]');
      if (f) {
        var prix = parseFloat(f.querySelector('.format__prix').textContent.replace(',', '.'));
        if (prix) d.value = prix;
        d.content_name += ', ' + f.querySelector('.format__nb').textContent + ' gousses';
      }
    }
    window.bdMeta('AddToCart', d);
  }, true);

  // ---------- Bandeau de consentement ----------
  var STYLE =
    '.bd-cookies{position:fixed;left:.75rem;right:.75rem;bottom:.75rem;z-index:300;max-width:34rem;margin:0 auto;' +
    'padding:1.1rem 1.1rem 1rem;background:#f8f4f1;color:#1b2a44;border:1px solid rgba(176,134,66,.55);' +
    'box-shadow:0 10px 30px rgba(16,35,75,.18);font-family:"Cormorant Garamond",Georgia,serif;font-size:1.05rem;line-height:1.4;text-align:center}' +
    '.bd-cookies p{margin:0 0 .9rem}' +
    '.bd-cookies a{color:#10234b;text-decoration:underline;text-decoration-color:#b08642;text-underline-offset:.2em}' +
    '.bd-cookies__choix{display:flex;gap:.6rem;justify-content:center}' +
    '.bd-cookies button{flex:1 1 0;max-width:12rem;min-height:44px;padding:.5rem 1rem;border-radius:999px;font:inherit;font-size:1.05rem;cursor:pointer;' +
    'border:1px solid #10234b;background:#10234b;color:#fff}' +
    '.bd-cookies button:focus-visible{outline:2px solid #b08642;outline-offset:2px}' +
    'html.bd-cookies-ouvert .barre{display:none!important}' +
    '.lien-cookies{background:none;border:0;padding:0;font:inherit;color:inherit;text-decoration:underline;text-underline-offset:.2em;cursor:pointer}';

  (function () {
    var st = document.createElement('style');
    st.textContent = STYLE;
    document.head.appendChild(st);
  })();

  function bandeau() {
    if (document.querySelector('.bd-cookies')) return;
    var b = document.createElement('div');
    b.className = 'bd-cookies';
    b.setAttribute('role', 'dialog');
    b.setAttribute('aria-label', 'Cookies');
    b.innerHTML =
      '<p>Nous utilisons des cookies pour vous offrir une expérience agréable et personnaliser nos annonces. ' +
      '<a href="/confidentialite">En savoir plus</a></p>' +
      '<div class="bd-cookies__choix">' +
        '<button type="button" data-choix="non">Refuser</button>' +
        '<button type="button" data-choix="oui">Accepter</button>' +
      '</div>';
    b.addEventListener('click', function (e) {
      var c = e.target.closest('[data-choix]');
      if (!c) return;
      noter(c.dataset.choix);
      b.remove();
      document.documentElement.classList.remove('bd-cookies-ouvert');
      try { if (window.umami) window.umami.track('Cookies : ' + (c.dataset.choix === 'oui' ? 'acceptés' : 'refusés')); } catch (err) {}
      if (c.dataset.choix === 'oui') demarrer();
      else if (actif) location.reload(); // retrait de l'accord : on recharge sans le Pixel
    });
    document.body.appendChild(b);
    document.documentElement.classList.add('bd-cookies-ouvert');
  }

  // Lien « Cookies » du pied de page : rouvrir le choix
  document.addEventListener('click', function (e) {
    var l = e.target.closest && e.target.closest('[data-cookies]');
    if (!l) return;
    e.preventDefault();
    bandeau();
  });

  var choix = lire();
  accordTakeat(choix); // à chaque page : même valeur qu'avant ; rien si pas encore de réponse
  if (choix === 'oui') demarrer();
  function auChargement() {
    if (choix) return;
    // Pas pendant l'écran d'ouverture
    if (document.documentElement.classList.contains('attente')) return;
    bandeau();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', auChargement);
  else auChargement();
})();
