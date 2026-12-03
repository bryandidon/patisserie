/* Écran « Ouverture à 16 h » avec décompte – jeudi 3 décembre 2026.
   À 16 h 00 (heure de Guadeloupe), l'écran disparaît tout seul et le site s'affiche.
   Aperçu avant l'heure : ouvrir une page avec ?apercu=bd (mémorisé sur l'appareil).
   Après l'ouverture : supprimer ce fichier, la ligne <script src="ouverture.js"> des pages
   et le bloc « Écran d'ouverture » de styles.css. */
(function () {
  var OUVERTURE = Date.parse('2026-12-03T16:00:00-04:00');
  var root = document.documentElement;
  if (Date.now() >= OUVERTURE) return;
  // Les robots (Google…) voient le vrai site.
  if (/bot|crawl|spider|slurp|lighthouse/i.test(navigator.userAgent)) return;
  try {
    if (/[?&]apercu=bd\b/.test(location.search)) localStorage.setItem('bd-apercu', '1');
    if (localStorage.getItem('bd-apercu') === '1') return;
  } catch (e) {}

  root.classList.add('attente');

  // Visiteur dans un autre fuseau (ex. France) : on lui donne aussi son heure à lui.
  function ailleurs() {
    var d = new Date(OUVERTURE), h = d.getHours(), m = d.getMinutes();
    if (h === 16 && m === 0) return '';
    return ' · soit ' + h + '&nbsp;h' + (m ? deux(m) : '') + ' chez vous';
  }

  function deux(n) { return (n < 10 ? '0' : '') + n; }

  document.addEventListener('DOMContentLoaded', function () {
    var ecran = document.createElement('div');
    ecran.className = 'ouverture';
    ecran.setAttribute('role', 'dialog');
    ecran.setAttribute('aria-labelledby', 'ouverture-titre');
    ecran.innerHTML =
      '<div class="ouverture__carte">' +
        '<img class="ouverture__logo" src="images/logo-bryan-didon.webp" alt="Bryan Didon, Haute Pâtisserie" width="640" height="370">' +
        '<p class="ouverture__surtitre">Ouverture du site</p>' +
        '<h1 class="ouverture__titre" id="ouverture-titre">Aujourd’hui à 16&nbsp;h</h1>' +
        '<p class="ouverture__heure">Heure de Guadeloupe' + ailleurs() + '</p>' +
        '<div class="ouverture__decompte" role="timer" aria-live="off">' +
          '<span><b data-h>00</b><small>heures</small></span>' +
          '<span><b data-m>00</b><small>minutes</small></span>' +
          '<span><b data-s>00</b><small>secondes</small></span>' +
        '</div>' +
        '<p class="ouverture__texte">Bûches de Noël, pâtes à tartiner et vanille de Madagascar, à commander en Click&nbsp;&amp;&nbsp;Collect.</p>' +
        '<form class="ouverture__nl" data-newsletter="écran d’ouverture" novalidate>' +
          '<p class="ouverture__nl-titre" id="nl-ouv-titre">Être prévenu par email</p>' +
          '<input type="checkbox" name="botcheck" class="formulaire__piege" tabindex="-1" autocomplete="off" aria-hidden="true">' +
          '<div class="footer__newsletter-champ">' +
            '<label class="sr" for="nl-ouv-email">Votre email</label>' +
            '<input id="nl-ouv-email" name="email" type="email" autocomplete="email" inputmode="email" placeholder="Votre email" required aria-describedby="nl-ouv-titre">' +
            '<button class="pill pill--cta" type="submit">Je m’inscris</button>' +
          '</div>' +
          '<p class="newsletter__retour" role="status" aria-live="polite"></p>' +
        '</form>' +
        '<p class="ouverture__reseaux">' +
          '<a href="https://www.instagram.com/cookingbyjones/" target="_blank" rel="noopener">Instagram</a>' +
          '<a href="https://www.tiktok.com/@cookingbyjones" target="_blank" rel="noopener">TikTok</a>' +
        '</p>' +
      '</div>';
    document.body.appendChild(ecran);
    if (typeof nlBrancher === 'function') nlBrancher(ecran.querySelector('form'));

    var h = ecran.querySelector('[data-h]'), m = ecran.querySelector('[data-m]'), s = ecran.querySelector('[data-s]');
    function tic() {
      var reste = Math.max(0, Math.round((OUVERTURE - Date.now()) / 1000));
      h.textContent = deux(Math.floor(reste / 3600));
      m.textContent = deux(Math.floor(reste % 3600 / 60));
      s.textContent = deux(reste % 60);
      if (reste === 0) {
        clearInterval(minuteur);
        ecran.classList.add('ouverture--fin');
        root.classList.remove('attente');
        window.scrollTo(0, 0);
        setTimeout(function () { ecran.remove(); }, 1200);
        try { if (window.umami) window.umami.track('Ouverture du site : en direct'); } catch (e) {}
      }
    }
    var minuteur = setInterval(tic, 1000);
    tic();
  });
})();
