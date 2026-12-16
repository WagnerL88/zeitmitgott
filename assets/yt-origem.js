// Origem YouTube (Worker zmg-links, repo zmg-whatsapp/links). Só age em quem chega por /stimmen ou /glosy
// (utm_source=youtube + utm_medium do canal). Não grava cookie nem localStorage: a origem vai só pela URL.
// 1) links internos levam a UTM adiante, então o formulário de /7-tage/ grava a origem em page_url (Supabase);
// 2) o botão da Amazon troca para a tag do Amazon Attribution do canal (quando existir em TAGS);
// 3) envio de formulário e clique para Amazon/PayPal viram evento anônimo no D1 do zmg-links.
(function () {
  var ENDPOINT = { 'ueberhoerte-stimmen': '/stimmen/_e', 'glosy-niewysluchane': '/glosy/_e' };
  // ASIN -> URL completa com a tag do Attribution do canal. Sem tag: link limpo, para a compra não cair na tag dos anúncios do Meta.
  // Campanha Attribution YT-UEBERHOERTE-STIMMEN (ID 582866596108502164, criada em 16/12/2026), publisher Youtube, canal Video.
  var TAGS = {
    'ueberhoerte-stimmen': {
      'B0G6PZJS23': 'https://www.amazon.de/dp/B0G6PZJS23?maas=maas_adg_EA01BAA3BB27B6BB91C9041CBC446321_afap_abs&ref_=aa_maas&tag=maas', // YT-STIMMEN-FESTUNG
      'B0GLHKXCB4': 'https://www.amazon.de/dp/B0GLHKXCB4?maas=maas_adg_09CA862571A6EC1FA5221FA88046E1AB_afap_abs&ref_=aa_maas&tag=maas', // YT-STIMMEN-WENN
      'B0H36L9NWG': 'https://www.amazon.de/dp/B0H36L9NWG?maas=maas_adg_108CF99E4ED36969A26D6EA6A371D43D_afap_abs&ref_=aa_maas&tag=maas', // YT-STIMMEN-RUHE
      'B0HJH8CB3Q': 'https://www.amazon.de/dp/B0HJH8CB3Q?maas=maas_adg_27382DBDBF2F99909E83B0A770A09CB1_afap_abs&ref_=aa_maas&tag=maas', // YT-STIMMEN-BLEIBT
    },
    'glosy-niewysluchane': {}, // o Attribution não atende a Amazon.pl (só DE, CA, ES, US, FR, IT, UK)
  };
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
