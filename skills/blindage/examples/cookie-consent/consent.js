// Blindage — bandeau cookies minimal, sans dépendance, conforme aux règles du module 04 :
//  - aucun script non essentiel avant consentement (ils sont écrits en type="text/plain")
//  - « Tout refuser » aussi simple que « Tout accepter », fermer = refuser
//  - choix par catégorie, mémorisé 6 mois avec sa date (preuve), lien « Gérer les cookies »
// Usage : voir exemple.html.
(function () {
  'use strict';
  var KEY = 'cookie-consent';
  var VERSION = 1;                       // incrémente si tu ajoutes une catégorie : le bandeau réapparaît
  var MAX_AGE_MS = 182 * 24 * 3600 * 1000; // environ 6 mois
  var CATEGORIES = {                     // adapte : une entrée par finalité réellement utilisée
    analytics: 'Mesure d’audience',
    marketing: 'Publicité',
    media: 'Contenus tiers (vidéos, cartes)'
  };

  function read() {
    try {
      var c = JSON.parse(localStorage.getItem(KEY));
      if (c && c.v === VERSION && Date.now() - c.at < MAX_AGE_MS) return c;
    } catch (e) {}
    return null;
  }

  function save(choices) {
    var c = { v: VERSION, at: Date.now(), choices: choices };
    try { localStorage.setItem(KEY, JSON.stringify(c)); } catch (e) {}
    return c;
  }

  // Active les scripts <script type="text/plain" data-consent="categorie"> autorisés.
  function apply(c) {
    document.querySelectorAll('script[type="text/plain"][data-consent]').forEach(function (old) {
      if (!c.choices[old.dataset.consent]) return;
      var s = document.createElement('script');
      for (var i = 0; i < old.attributes.length; i++) {
        var a = old.attributes[i];
        if (a.name !== 'type' && a.name !== 'data-consent') s.setAttribute(a.name, a.value);
      }
      s.text = old.text;
      old.replaceWith(s);
    });
    document.dispatchEvent(new CustomEvent('cookie-consent', { detail: c.choices }));
  }

  function all(value) {
    var o = {};
    Object.keys(CATEGORIES).forEach(function (k) { o[k] = value; });
    return o;
  }

  function close(box, choices) {
    var c = save(choices);
    box.remove();
    apply(c);
  }

  function show() {
    var old = document.getElementById('cc-box');
    if (old) old.remove();
    var current = (read() || { choices: all(false) }).choices;

    var box = document.createElement('div');
    box.id = 'cc-box';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-labelledby', 'cc-title');
    box.setAttribute('aria-modal', 'false');

    var rows = Object.keys(CATEGORIES).map(function (k) {
      return '<label class="cc-row"><input type="checkbox" name="' + k + '"' +
        (current[k] ? ' checked' : '') + '> ' + CATEGORIES[k] + '</label>';
    }).join('');

    box.innerHTML =
      '<button type="button" class="cc-x" aria-label="Fermer et refuser">×</button>' +
      '<p id="cc-title" class="cc-title">Cookies</p>' +
      '<p>On utilise des cookies pour mesurer l’audience et améliorer le site, seulement si tu es d’accord. ' +
      '<a href="/politique-cookies">En savoir plus</a></p>' +
      '<details><summary>Personnaliser</summary>' + rows +
      '<button type="button" class="cc-btn" data-act="save">Enregistrer mes choix</button></details>' +
      '<div class="cc-actions">' +
      '<button type="button" class="cc-btn" data-act="deny">Tout refuser</button>' +
      '<button type="button" class="cc-btn" data-act="accept">Tout accepter</button></div>';

    box.addEventListener('click', function (e) {
      var t = e.target;
      if (t.classList.contains('cc-x') || t.dataset.act === 'deny') return close(box, all(false));
      if (t.dataset.act === 'accept') return close(box, all(true));
      if (t.dataset.act === 'save') {
        var picked = {};
        box.querySelectorAll('input[type="checkbox"]').forEach(function (i) { picked[i.name] = i.checked; });
        return close(box, picked);
      }
    });
    box.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(box, all(false)); });

    document.body.appendChild(box);
    box.querySelector('[data-act="deny"]').focus();
  }

  // Lien « Gérer les cookies » : <a href="#" data-cookie-settings>Gérer les cookies</a>
  document.addEventListener('click', function (e) {
    var link = e.target.closest && e.target.closest('[data-cookie-settings]');
    if (link) { e.preventDefault(); show(); }
  });

  function init() {
    var c = read();
    if (c) apply(c); else show();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
