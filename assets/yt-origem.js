// Origem YouTube (Worker zmg-links, repo zmg-whatsapp/links). Só age em quem chega por /stimmen ou /glosy
// (utm_source=youtube + utm_medium do canal). Não grava cookie nem localStorage: a origem vai só pela URL.
// 1) links internos levam a UTM adiante, então o formulário de /7-tage/ grava a origem em page_url (Supabase);
// 2) o botão da Amazon troca para a tag do Amazon Attribution do canal (quando existir em TAGS);
// 3) envio de formulário e clique para Amazon/PayPal viram evento anônimo no D1 do zmg-links.
(function () {
  var ENDPOINT = { 'ueberhoerte-stimmen': '/stimmen/_e', 'glosy-niewysluchane': '/glosy/_e' };
  // ASIN -> URL completa com a tag do Attribution do canal. Sem tag: link limpo, para a compra não cair na tag dos anúncios do Meta.
  var TAGS = { 'ueberhoerte-stimmen': {}, 'glosy-niewysluchane': {} };
  var q = new URLSearchParams(location.search), m = q.get('utm_medium');
  if (q.get('utm_source') !== 'youtube' || !ENDPOINT[m]) return;
  var c = q.get('utm_campaign') || 'geral', l = q.get('utm_content') || '', p = q.get('utm_term') || '', tags = TAGS[m];

  document.querySelectorAll('a[href]').forEach(function (a) {
    if (a.hostname === location.hostname) {
      if (a.pathname === location.pathname && a.hash) return; // âncora na própria página
      var u = new URL(a.href);
      u.searchParams.set('utm_source', 'youtube'); u.searchParams.set('utm_medium', m); u.searchParams.set('utm_campaign', c);
      if (l) u.searchParams.set('utm_content', l);
      if (p) u.searchParams.set('utm_term', p);
      a.href = u.toString();
    } else {
      var d = a.href.match(/amazon\.[a-z.]+\/dp\/([A-Z0-9]{10})/);
      if (d) a.href = tags[d[1]] || a.href.split('?')[0];
    }
  });

  function avisa(t, d) {
    try { navigator.sendBeacon(ENDPOINT[m], JSON.stringify({ t: t, m: m, c: c, l: l, p: p, d: d })); } catch (e) {}
  }
  document.addEventListener('click', function (ev) {
    var a = ev.target.closest && ev.target.closest('a[href]');
    if (a && /amazon\.|patreon\.com|paypal\.|shm\.to/.test(a.hostname)) avisa('saida', a.hostname.replace(/^www\./, '') + a.pathname);
  }, true);
  document.addEventListener('submit', function () { avisa('lead', location.pathname); }, true);
})();
