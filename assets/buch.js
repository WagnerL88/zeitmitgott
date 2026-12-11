/* Zeit mit Gott: Leseprobe zum Blättern + Buchbanner.
   Einbinden: <div class="buch" data-buch="ruhe|festung|wenn|bleibt"></div>
   plus <link rel="stylesheet" href=".../assets/buch.css"> und <script src=".../assets/buch.js" defer></script>.
   Texte: wörtlich aus den Manuskripten (Vorwort und Anfang der Einleitung); einige Sätze ausgelassen, keiner umformuliert. */
(() => {
  const basis = document.currentScript.src.replace(/assets\/buch\.js.*$/, '');
  const BUECHER = {
    ruhe: {
      titel: 'Ruhe für die müde Seele', url: 'https://zeitmitgott.com/ruhe/v1/',
      seiten: [
        {kap: 'Vorwort', h: 'Bevor du beginnst', p: ['Wenn du dieses Buch in den Händen hältst, hast du wahrscheinlich nicht nach einem weiteren religiösen Werk gesucht. Du hast nach Atem gesucht.', 'Vielleicht ist dein Körper müde. Vielleicht deine Seele. Vielleicht beides. Vielleicht funktionierst du seit Monaten, und niemand merkt, wie schwer es geworden ist, einfach nur zu sein.']},
        {p: ['Ich schreibe dieses Buch nicht aus einer Höhe, sondern aus einer Tiefe. Aus dem Wissen, dass Erschöpfung nicht immer mit einer Diagnose kommt. Manchmal kommt sie als leise Stimme, die sagt: Ich kann nicht mehr.', 'Es ist eine Einladung – von einem Gott, der nicht müde wird, an eine Seele, die es ist.'], zitat: '„Du musst nur atmen – und Ihn deinen Atem führen lassen.“'},
        {kap: 'Einleitung', h: 'Müde sein ist nicht Schwäche', p: ['Es gibt eine Lüge, die viele von uns geglaubt haben, ohne sie je auszusprechen: Wer Gott liebt, sollte nicht müde sein. Wer wirklich glaubt, sollte Kraft haben. Wer wirklich vertraut, sollte nicht zerbrechen.', 'Diese Lüge ist grausam. Und sie ist nicht von Gott.']},
        {p: ['Schau auf die Bibel – wirklich hin. Elia, der unter dem Wacholderbaum bat zu sterben. Mose, der zu Gott sagte: „Töte mich lieber, ich kann dieses Volk nicht mehr tragen.“ David, der schrieb: „Mein Herz ist wie Wachs, zerschmolzen in meinen Eingeweiden.“ Jesus selbst, der schlief während des Sturms – nicht aus Stärke, sondern aus echter, menschlicher Erschöpfung.']},
        {p: ['Müdigkeit ist nicht das Gegenteil von Glauben. Müdigkeit ist oft sein ehrlichster Ausdruck.', 'Was, wenn deine Erschöpfung kein Versagen ist, sondern eine Einladung? Was, wenn Gott in dem Moment, in dem du nicht mehr kannst, nicht enttäuscht ist, sondern endlich Raum hat, das zu tun, was Er die ganze Zeit tun wollte – dich tragen?']},
        {p: ['Dieses Buch wird dir nicht beibringen, wie du wieder „stark“ wirst. Es wird dir helfen, zu entdecken, dass du es nie sein musstest. Lass uns gemeinsam diesen Weg gehen. Langsam. Atemzug für Atemzug.']},
      ],
    },
    festung: {
      titel: 'Festung der Seele', url: 'https://zeitmitgott.com/festung/v1/',
      seiten: [
        {kap: 'Vorwort', h: 'Im Tal geschrieben', p: ['Dieses Buch ist im Tal entstanden, mitten in meinen eigenen Kämpfen um einen Glauben, der den Stürmen des wirklichen Lebens standhält. Lange bereitete ich mich auf einen Krieg vor, von dem ich glaubte, er liege in der Zukunft.', 'Ohne zu erkennen, dass der wahre Kampf bereits tobt, still und unerbittlich, in mir selbst: in der Angst, die mir den Frieden raubte, und in den Lügen, die in meinem Geist widerhallten.']},
        {p: ['Auf der Suche nach Zuflucht in der Heiligen Schrift fand ich die wahre Strategie: Gott hat uns nicht die Abwesenheit von Konflikten versprochen, sondern etwas Besseres gegeben – seine ständige Gegenwart und Werkzeuge zum Aufbau einer inneren Festung.'], zitat: '„Der Aufbau beginnt jetzt.“'},
        {kap: 'Einleitung', h: 'Der Ruf zur Stille im Krieg', p: ['Seien Sie einen Moment still.', 'Bevor Sie diese Seite umblättern und in die Strategien und Disziplinen eintauchen, die uns erwarten, bitte ich Sie, den ersten Ruf anzunehmen. Wo immer Sie sind, halten Sie inne. Atmen Sie tief ein.']},
        {p: ['Verlangsamen Sie den hektischen Rhythmus, den die äußere Welt vorgibt und der oft auch in uns widerhallt. Spüren Sie das Gewicht der Luft in Ihren Lungen und geben Sie beim Ausatmen symbolisch den Lärm, die Eile und die Beklemmung ab, die Sie bis zu diesem Moment begleitet haben.', 'Dies ist der erste Schritt und vielleicht der wichtigste auf unserer ganzen Reise. Es ist ein Akt des Hörens auf Gottes Ruf zur Stille.']},
        {p: ['Wir leben in einem Zustand geistlichen Krieges. Die Schlachtfelder sind sichtbar in unserer Kultur, in unseren Beziehungen und am intimsten in unserem eigenen Geist. Der Feind unserer Seelen ist ein Meister des Lärms. Er benutzt Ablenkung als seine Hauptwaffe und füllt unsere Tage mit einer Kakophonie aus Dringlichkeit, Nachrichten, Ängsten und Meinungen.']},
        {p: ['Deshalb ist unser erster strategischer Zug kein Kriegsschrei, sondern ein Akt der Stille. An diesem stillen Ort stimmt unsere Seele sich mit dem Himmel ab.'], zitat: '„Der Krieg wird durch Strategie gewonnen, doch die Strategie wird in der Stille vernommen.“'},
      ],
    },
    wenn: {
      titel: 'Wenn Gott wiederherstellt, was zerbrochen war', url: 'https://zeitmitgott.com/wenn/v1/',
      seiten: [
        {kap: 'Vorwort', h: 'Das Versprechen eines Neuanfangs', p: ['Es gibt eine universelle Wahrheit, die in der Seele jedes Menschen widerhallt: die Erfahrung des Zerbruchs. Irgendwann stehen wir alle vor den Scherben von etwas, das einst ganz, schön und bedeutungsvoll war.']},
        {p: ['Doch genau an diesem Punkt der Zerbrechlichkeit und Trostlosigkeit liegt das herrlichste aller Versprechen: das Versprechen der göttlichen Wiederherstellung.', 'Er ist der Meisterarchitekt, der göttliche Töpfer, der das zerbrochene Gefäß nicht wegwirft, sondern es in ein Kunstwerk verwandelt, das noch schöner und widerstandsfähiger ist als zuvor.']},
        {kap: 'Die Metapher des Kintsugi', h: 'Die Schönheit im Zerbruch', p: ['Auf diesen Seiten werden wir auf die alte japanische Kunst des Kintsugi verweisen. Diese Technik besteht darin, zerbrochene Keramikstücke mit Lack zu reparieren, der mit Gold-, Silber- oder Platinpulver vermischt ist.']},
        {p: ['Das Ergebnis ist kein „repariertes“ Stück, das versucht, seine Fehler zu verbergen, sondern ein einzigartiges Kunstwerk, bei dem die Risse durch goldene Linien hervorgehoben werden.', 'Ebenso löscht Gott unsere Narben nicht aus; Er verwandelt sie in goldene Linien, die die Geschichte Seiner Gnade und Macht in unserem Leben erzählen.']},
        {kap: 'Eine persönliche Einladung', p: ['Wenn du diese Worte mit einem verletzten Herzen liest, mit dem Gefühl, dass etwas in deinem Leben zerbrochen und irreparabel ist, wisse, dass dieses Buch für dich geschrieben wurde. Egal wie tief dein Schmerz, wie groß dein Zerbruch oder wie lange dein Leid ist, es gibt Hoffnung. Es gibt einen Gott, der wiederherstellt.']},
        {p: ['Öffne dein Herz, tauche mit Glauben in diese Seiten ein und erlaube dem Meisterarchitekten, dein Leben wieder aufzubauen.'], zitat: '„Deine Brüche sind kein Zeichen von Schwäche, sondern ein Zeugnis Seines Potenzials für eine noch größere Schönheit.“'},
      ],
    },
    familie: {
      titel: 'Wenn du Gott deine Familie anvertraust', url: 'https://zeitmitgott.com/familie/',
      seiten: [
        {kap: 'Vorwort', h: 'Bevor du beginnst', p: ['Es gibt ein Licht, das in vielen Häusern nachts brennt, obwohl niemand mehr liest.', 'Es ist das Licht einer Mutter, die nicht einschlafen kann. Einer Großmutter, die auf dem Handy nachsieht, ob die Nachricht angekommen ist. Eines Vaters, der im Dunkeln liegt und rechnet, wie lange die Fahrt bei diesem Wetter dauert.']},
        {p: ['Das Licht brennt nicht, weil jemand etwas tun könnte. Es brennt, weil jemand liebt und nichts tun kann.', 'Vielleicht kennst du dieses Licht. Vielleicht brennt es bei dir seit Jahren.'], zitat: '„Dieses Buch ist für Menschen, die für ihre Familie wach liegen.“'},
        {p: ['Ich schreibe es nicht, um dir zu sagen, dass alles gut wird. Das weiß ich nicht, und wer es dir verspricht, kennt deine Familie nicht. Ich schreibe es auch nicht, um dir das Sorgen auszureden. Sorge ist oft nichts anderes als Liebe, die keinen Ausweg findet.']},
        {p: ['Ich schreibe es, weil die Bibel einen Ausweg kennt, der weder Gleichgültigkeit noch Kontrolle heißt. Er heißt: anvertrauen. Die Menschen, die du liebst, in Hände legen, die größer sind als deine. Nicht einmal, sondern immer wieder. Nicht mit leichtem Herzen, sondern oft mit zitternden Händen.']},
        {kap: 'Einleitung', h: 'Sorge ist eine Form der Liebe', p: ['Niemand hat dir beigebracht, wie man aufhört, Mutter zu sein. Oder Vater. Oder Großmutter.', 'Die Sorge zieht nicht mit aus. Sie bleibt im Haus wie ein Möbelstück, das niemand mitnehmen wollte.']},
        {p: ['Wenn der HERR nicht das Haus baut, so arbeiten umsonst, die daran bauen. Wenn der HERR nicht die Stadt behütet, so wacht der Wächter umsonst.', 'Ich finde in diesem Satz eine große Entlastung. Du warst nie der Grund, warum deine Familie zusammenhält. Du warst nie der Wächter, ohne den alles einstürzt.'], zitat: '„Lass uns langsam gehen. Kapitel für Kapitel. Name für Name.“'},
      ],
    },
    bleibt: {
      titel: 'Der Gott, der bleibt', url: 'https://zeitmitgott.com/dergottderbleit/',
      seiten: [
        {kap: 'Vorwort', h: 'Es gibt eine Stille, die erst entsteht, wenn jemand fehlt.', p: ['Sie hat den Umriss eines Menschen, der nicht mehr da ist – eines Stuhls, der leer bleibt, eines Namens, den niemand mehr ausspricht, einer Stimme, die du im Kopf noch hörst und im Zimmer nicht mehr.']},
        {p: ['Vielleicht ist jemand gestorben. Vielleicht ist jemand einfach gegangen – ohne Tür, ohne Abschied, nur mit weniger Anrufen von Woche zu Woche, bis gar keiner mehr kam.'], zitat: '„Du musst nur bleiben – noch eine Seite lang.“'},
        {kap: 'Einleitung', h: 'Zurückbleiben ist keine Schuld', p: ['Es gibt einen Satz, den niemand laut sagt und den viele Zurückgebliebene trotzdem in sich tragen: Warum ich?', 'Nicht im Sinne von „Warum trifft es mich?“, sondern im Gegenteil – warum bin ausgerechnet ich noch hier? Warum sitze ich am Tisch und der andere nicht.']},
        {p: ['Diese Frage ist keine Sünde. Sie ist das älteste Echo des menschlichen Herzens. Sie steht im Buch Hiob, sie steht in den Psalmen, sie stand vermutlich auch in Noomis Gesicht, als sie ohne Mann und ohne Söhne nach Bethlehem zurückkam und zu den Frauen sagte: Nennt mich nicht mehr Noomi. Nennt mich Mara – die Bittere.']},
        {p: ['Ich möchte dir am Anfang zwei Dinge sagen, die sich zu widersprechen scheinen und beide wahr sind.', 'Das Erste: Was du verloren hast, ist wirklich verloren. Menschen sind nicht ersetzbar. Kraft, die geht, kommt nicht in derselben Form zurück.']},
        {p: ['Das Zweite: Du bist nicht allein zurückgeblieben. Es sieht so aus. Es fühlt sich so an. Und es ist trotzdem nicht wahr.', 'Er hat keine Eile mit dir. Er hat sie noch nie mit jemandem gehabt.']},
      ],
    },
  };

  const esc = s => s.replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));

  // window.zmgBuch(el) zeichnet neu, nachdem data-buch geändert wurde (Startseite: Buch wechseln)
  const zeichne = window.zmgBuch = el => {
    const key = el.dataset.buch, b = BUECHER[key];
    if (!b) return;
    const seiten = b.seiten.map((s, i) => `<article class="lp-seite" aria-label="Seite ${i + 1}">
        ${s.kap ? `<div class="lp-kap">${esc(s.kap)}</div>` : ''}${s.h ? `<h3>${esc(s.h)}</h3>` : ''}
        ${s.p.map((t, j) => `<p${s.h && j === 0 ? ' class="lp-drop"' : ''}>${esc(t)}</p>`).join('')}
        ${s.zitat ? `<p class="lp-zitat">${esc(s.zitat)}</p>` : ''}
        <div class="lp-nr">– ${i + 1} –</div></article>`).join('');
    const ende = `<article class="lp-seite lp-ende" aria-label="Weiterlesen">
        <img src="${basis}img/cover-${key}.jpg" alt="Buchcover: ${esc(b.titel)}" width="440" height="704" loading="lazy">
        <p>Wie geht es weiter?</p><p class="lp-lief">Das gedruckte Buch kommt bequem zu dir nach Hause.</p><a class="lp-btn" href="${b.url}">Weiterlesen im Buch →</a></article>`;
    el.innerHTML = `<div class="lp-kopf"><span class="lp-k">Ein Blick ins Buch</span>
        <h2>Lies die ersten Seiten von „${esc(b.titel)}“</h2>
        <p class="lp-tipp">Wische oder tippe auf die Pfeile, um umzublättern.</p></div>
      <div class="lp-buch"><div class="lp-seiten" tabindex="0" aria-label="Leseprobe, ${b.seiten.length + 1} Seiten">${seiten}${ende}</div></div>
      <div class="lp-nav"><button type="button" class="lp-zur" aria-label="Seite zurück">‹</button><span class="lp-zahl" aria-live="polite"></span><button type="button" class="lp-vor" aria-label="Seite weiter">›</button></div>
      <p class="lp-lief">Gefällt dir der Anfang? Das ganze Buch kommt gedruckt und bequem zu dir nach Hause.</p>
      <a class="lp-banner" href="${b.url}"><img src="${basis}img/cta-${key}.jpg" alt="${esc(b.titel)}: jetzt entdecken" width="1120" height="420" loading="lazy"></a>`;
    const box = el.querySelector('.lp-seiten'), n = b.seiten.length + 1, zahl = el.querySelector('.lp-zahl');
    const jetzt = () => Math.round(box.scrollLeft / box.clientWidth);
    const zeige = () => { const k = jetzt(); zahl.textContent = `Seite ${k + 1} von ${n}`; el.querySelector('.lp-zur').disabled = k === 0; el.querySelector('.lp-vor').disabled = k === n - 1; };
    const geh = d => box.scrollTo({left: (jetzt() + d) * box.clientWidth, behavior: 'smooth'});
    el.querySelector('.lp-zur').onclick = () => geh(-1);
    el.querySelector('.lp-vor').onclick = () => geh(1);
    box.addEventListener('keydown', e => { if (e.key === 'ArrowRight') geh(1); if (e.key === 'ArrowLeft') geh(-1); });
    box.addEventListener('scroll', zeige, {passive: true});
    zeige();
  };
  document.querySelectorAll('.buch[data-buch]').forEach(zeichne);
})();
