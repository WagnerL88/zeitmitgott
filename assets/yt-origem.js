// Origem YouTube (Worker zmg-links, repo zmg-whatsapp/links). Quem chega por /stimmen ou /glosy:
// 1) fica guardado por 30 dias (canal + vídeo); 2) a UTM volta para a URL, então o formulário grava em page_url;
// 3) o botão da Amazon troca para a tag do Amazon Attribution do canal (quando existir em TAGS);
// 4) envio de formulário e clique para Amazon/Patreon/PayPal viram evento no D1. Nada pessoal é enviado.
(function () {
  var ENDPOINT = { 'ueberhoerte-stimmen': '/stimmen/_e', 'glosy-niewysluchane': '/glosy/_e' };
  // ASIN -> URL completa com a tag do Attribution do canal. Vazio = fica o link original (compra não se separa).
  var TAGS = { 'ueberhoerte-stimmen': {}, 'glosy-niewysluchane': {} };
  var K = 'zmg_yt', q = new URLSearchParams(location.search), src = q.get('utm_source'), o = null;
  try {
    if (src === 'youtube' && ENDPOINT[q.get('utm_medium')]) {
      o = { m: q.get('utm_medium'), c: q.get('utm_campaign') || 'geral', p: q.get('utm_content') || '', t: Date.now() };
      localStorage.setItem(K, JSON.stringify(o));
    } else if (src && src !== 'site') {
      localStorage.removeItem(K); // chegou por outro canal (e-mail, WhatsApp, anúncio): vale a última origem
    } else {
      o = JSON.parse(localStorage.getItem(K) || 'null');
      if (o && Date.now() - o.t > 2592e6) o = null;
    }
  } catch (e) {}
  if (!o || !ENDPOINT[o.m]) return;
  if (src !== 'youtube') {
    q.set('utm_source', 'youtube'); q.set('utm_medium', o.m); q.set('utm_campaign', o.c);
    history.replaceState(history.state, '', location.pathname + '?' + q + location.hash);
  }
  function avisa(t, d) {
    try { navigator.sendBeacon(ENDPOINT[o.m], JSON.stringify({ t: t, m: o.m, c: o.c, p: o.p, d: d })); } catch (e) {}
  }
  var tags = TAGS[o.m];
  document.querySelectorAll('a[href*="amazon."]').forEach(function (a) {
    var m = a.href.match(/\/dp\/([A-Z0-9]{10})/);
    if (m && tags[m[1]]) a.href = tags[m[1]];
  });
  document.addEventListener('click', function (ev) {
    var a = ev.target.closest && ev.target.closest('a[href]');
    if (a && /amazon\.|patreon\.com|paypal\.|shm\.to/.test(a.hostname)) avisa('saida', a.hostname.replace(/^www\./, '') + a.pathname);
  }, true);
  document.addEventListener('submit', function () { avisa('lead', location.pathname); }, true);
})();
