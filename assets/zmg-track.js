// Meta-Pixel nur mit Einwilligung (gleicher Schlüssel zmg_consent_v1 wie /wenn/ und /7-tage/anzeige/) + Klick-Ereignisse.
(function () {
  var ID = '930918186688637', KEY = 'zmg_consent_v1';
  function ler() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function gravar(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  function pixel() {
    if (window.fbq) return;
    !function (f, b, e, v, n, t, s) {
      if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
      if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = []; t = b.createElement(e); t.async = !0;
      t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
    }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    fbq('set', 'autoConfig', false, ID); // keine automatische Formular-Auswertung
    fbq('init', ID);
    fbq('track', 'PageView');
  }

  var st = document.createElement('style');
  st.textContent = '.zmg-cookie{position:fixed;left:0;right:0;bottom:0;z-index:200;background:#1C2B4F;color:#F5EEE1;padding:16px clamp(18px,5vw,48px);padding-bottom:calc(16px + env(safe-area-inset-bottom,0px));box-shadow:0 -8px 30px rgba(0,0,0,.35);border-top:1px solid rgba(201,162,78,.35);display:none;font-family:Outfit,system-ui,sans-serif}'
    + '.zmg-cookie.show{display:block}.zmg-cookie .ci{max-width:1080px;margin:0 auto;display:flex;gap:18px;align-items:center;flex-wrap:wrap;justify-content:space-between}'
    + '.zmg-cookie p{font-size:15px;line-height:1.5;color:rgba(245,238,225,.9);flex:1 1 340px;margin:0}.zmg-cookie a{color:#E2C27A}'
    + '.zmg-cookie .cb{display:flex;gap:10px;flex:0 0 auto}.zmg-cookie button{font:600 15px Outfit,system-ui,sans-serif;padding:12px 20px;border-radius:999px;cursor:pointer;border:1px solid #C9A24E;min-width:130px;min-height:48px}'
    + '.zmg-cookie .n{background:transparent;color:#F5EEE1}.zmg-cookie .y{background:#C9A24E;color:#1C2B4F}'
    + '.zmg-ck{display:block;text-align:center;font-size:14px;padding:0 0 18px;color:inherit;opacity:.8}';
  document.head.appendChild(st);

  var box = document.createElement('div');
  box.className = 'zmg-cookie'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', 'Cookie-Einstellungen');
  box.innerHTML = '<div class="ci"><p>Wir möchten mit dem Meta-Pixel messen, wie Besucher zu uns finden und welche Andachten und Bücher sie interessieren. Das geschieht nur mit deiner Einwilligung, die du jederzeit unten auf der Seite über „Cookie-Einstellungen“ widerrufen kannst. Mehr in der <a href="/datenschutz/">Datenschutzerklärung</a>.</p>'
    + '<div class="cb"><button type="button" class="n">Ablehnen</button><button type="button" class="y">Akzeptieren</button></div></div>';
  document.body.appendChild(box);

  var escolha = ler();
  if (escolha === 'yes') pixel(); else if (escolha !== 'no') box.classList.add('show');
  box.querySelector('.y').addEventListener('click', function () { gravar('yes'); box.classList.remove('show'); pixel(); });
  box.querySelector('.n').addEventListener('click', function () {
    var antes = ler(); gravar('no'); box.classList.remove('show');
    if (antes === 'yes') location.reload(); // Widerruf: neu laden ohne Pixel
  });

  // Widerruf muss auf jeder Seite möglich sein: im Fußbereich, sonst am Seitenende
  var foot = document.querySelector('footer') || document.querySelector('.foot') || document.body;
  var a = document.createElement('a'); a.href = '#'; a.className = 'zmg-ck'; a.textContent = 'Cookie-Einstellungen';
  a.addEventListener('click', function (ev) { ev.preventDefault(); box.classList.add('show'); });
  foot.appendChild(a);

  // Welche Knöpfe geklickt werden (nur wenn das Pixel geladen ist, also mit Einwilligung)
  var TIPOS = [
    [/chat\.whatsapp\.com/, 'KlickWhatsApp'],
    [/\/7-tage\//, 'KlickEmailAnmeldung'],
    [/\/(ruhe|festung|wenn)\/v1\/|\/dergottderbleit\//, 'KlickBuch'],
    [/\/hoerbuecher\//, 'KlickHoerbuch'],
    [/amazon\./, 'KlickAmazon'],
    [/shm\.to\//, 'KlickSpende']
  ];
  document.addEventListener('click', function (ev) {
    var el = ev.target.closest && ev.target.closest('a[href]');
    if (!el || !window.fbq) return;
    for (var i = 0; i < TIPOS.length; i++) {
      if (TIPOS[i][0].test(el.href)) { fbq('trackCustom', TIPOS[i][1], { seite: location.pathname, text: (el.textContent || '').trim().slice(0, 60) }); return; }
    }
  });
})();
