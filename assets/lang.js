/* Общий скрипт разделов: язык (?lang= → localStorage → lv), тема, шапка, поиск.
   Разделы facts/ используют свою сборку и сюда не завязаны. */
(function () {
  var LANGS = ['lv', 'ru', 'en'], root = document.documentElement;
  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  var q = null; try { q = new URLSearchParams(location.search).get('lang'); } catch (e) {}
  var lang;
  if (q && LANGS.indexOf(q) >= 0) { lang = q; ls('lang', q); } else { lang = ls('lang'); if (LANGS.indexOf(lang) < 0) lang = 'lv'; }
  var theme = ls('theme') || 'auto';

  var UI = {
    lv: {
      about: 'Par autoru', a_title: 'Par autoru', a_p1: 'Money Compass ir grāmata par naudu un tās pavadvietne — viens no BestialtiArt radošajiem projektiem.', a_p2: 'BestialtiArt ir autora pseidonīms un viņa radošo projektu kopīgais nosaukums. Īsto vārdu autors nepublicē: šeit svarīgāka ir grāmata un tās nozīme lasītājiem. Grāmata skaidro naudu, ieguldījumus un ienākumus vienkāršā valodā, ar piemēriem no Latvijas un ES.', a_contact: 'Saziņai', a_mail: 'bestialtiart@gmail.com', a_note: 'Ja pamanījāt kļūdu grāmatā vai vietnē, rakstiet — labojumi parādīsies sadaļā «Kas mainījies».',
      home: '← Sākums', theme: 'Tēma', theme_auto: 'auto', theme_light: 'gaiša', theme_dark: 'tumša', language: 'Valoda',
      chapters: 'Nodaļas', intro: 'Ievads', open: 'Atvērt', download: 'Lejupielādēt',
      search_label: 'Meklēt', search_clear: 'Notīrīt', search_found: 'Atrasts', search_none: 'Nekas netika atrasts. Pamēģiniet citu vārdu.',
      footer: 'Bez reklāmas un apmeklētāju izsekošanas.', copy: '© BestialtiArt',
      imp: 'Šī ir uzziņas informācija, nevis finanšu, nodokļu vai juridiska konsultācija.',
      scam: 'Money Compass ir izglītojošs projekts. Mēs nepārdodam finanšu pakalpojumus, nepieņemam naudu ieguldīšanai un nevienam nezvanām ar piedāvājumiem. Ja kāds jums piedāvā ieguldījumus Money Compass vārdā — tie ir krāpnieki.',
      a_warn_h: 'Uzmanību: krāpnieki ar līdzīgu nosaukumu', a_warn: 'Mēs neesam saistīti ne ar Lielbritānijas uzņēmumu Money Compass Limited, ne ar vietni themoneycompass.net, par kuru Lielbritānijas uzraugs FCA 2026. gadā brīdināja kā par krāpniecisku klonu. Mēs nezvanām, neprasām kartes datus vai bankas kodus un nepiedāvājam ieguldīt naudu. Ja saņēmāt šādu piedāvājumu Money Compass vārdā, pārtrauciet sarunu un ziņojiet savai bankai un Valsts policijai (vp.gov.lv).',
      t_title: 'Veidnes grāmatai', t_lead: 'Gatavas tabulas un dokumenti, ko grāmatas varoņi rēķināja uz salvetēm. Aizpildiet ar saviem skaitļiem.',
      t_lang: 'Dzeltenās šūnas aizpildāt jūs, pārējais tiek aprēķināts automātiski. Piemēri aizpildīti ar grāmatas varoņu skaitļiem.', other_langs: 'citas valodas',
      t_license: '© BestialtiArt. Veidnes ir bezmaksas personīgai lietošanai. Tālākpārdošana, publicēšana citās vietnēs un izmantošana maksas produktos — tikai ar autora atļauju.',
      t_search_ph: 'Meklēt: budžets, parādi, nodaļa 9…',
      l_title: 'Noderīgas vietnes', l_lead: 'Iestādes un servisi no grāmatas sadaļām «Kur to atrast». Adreses pārbaudītas 2026. gada novembrī.',
      l_search_ph: 'Meklēt: VID, pensija, nodaļa 32…',
      u_title: 'Kas mainījies pēc grāmatas iznākšanas', u_lead: 'Šeit ir izmaiņas likumos un skaitļos, kas attiecas uz grāmatas nodaļām, kā arī atrastās neprecizitātes. Jaunākie ieraksti augšā.',
      u_search_ph: 'Meklēt pēc nodaļas vai vārda: 21, nodokļi…', u_all: 'Visi', u_law: 'Likums', u_figure: 'Skaitlis', u_fix: 'Labojums', u_typo: 'Drukas kļūda', u_edition: 'Izdevums', u_source: 'Avots'
    },
    ru: {
      about: 'Об авторе', a_title: 'Об авторе', a_p1: 'Money Compass — книга о деньгах и её сайт-спутник, один из творческих проектов BestialtiArt.', a_p2: 'BestialtiArt — псевдоним автора и общее имя его творческих проектов. Настоящее имя автор не публикует: здесь важнее книга и её польза для читателей. Книга объясняет деньги, инвестиции и заработок простым языком, на примерах Латвии и ЕС.', a_contact: 'Связаться', a_mail: 'bestialtiart@gmail.com', a_note: 'Если заметили ошибку в книге или на сайте — напишите, исправления появятся в разделе «Что изменилось».',
      home: '← Главная', theme: 'Тема', theme_auto: 'авто', theme_light: 'светлая', theme_dark: 'тёмная', language: 'Язык',
      chapters: 'Главы', intro: 'Вступление', open: 'Открыть', download: 'Скачать',
      search_label: 'Поиск', search_clear: 'Очистить', search_found: 'Найдено', search_none: 'Ничего не найдено. Попробуйте другое слово.',
      footer: 'Без рекламы и без отслеживания посетителей.', copy: '© BestialtiArt',
      imp: 'Это справочная информация, а не финансовая, налоговая или юридическая консультация.',
      scam: 'Money Compass — образовательный проект. Мы не продаём финансовые услуги, не принимаем деньги на инвестиции и никому не звоним с предложениями. Если кто-то предлагает вам инвестиции от имени Money Compass — это мошенники.',
      a_warn_h: 'Осторожно: мошенники с похожим названием', a_warn: 'Мы не связаны ни с британской фирмой Money Compass Limited, ни с сайтом themoneycompass.net, о котором британский регулятор FCA в 2026 году предупреждал как о мошенническом клоне. Мы не звоним, не просим данные карты или коды банка и не предлагаем вложить деньги. Если вам поступило такое предложение от имени Money Compass, прекратите разговор и сообщите в свой банк и в Государственную полицию (vp.gov.lv).',
      t_title: 'Шаблоны к книге', t_lead: 'Готовые таблицы и документы — всё, что герои книги считали на салфетках. Заполняйте своими цифрами.',
      t_lang: 'Жёлтые ячейки заполняете вы, остальное считается само. Примеры заполнены цифрами героев книги.', other_langs: 'другие языки',
      t_license: '© BestialtiArt. Шаблоны бесплатны для личного использования. Перепродажа, публикация на других сайтах и использование в платных продуктах — только с разрешения автора.',
      t_search_ph: 'Поиск: бюджет, долги, глава 9…',
      l_title: 'Полезные сайты', l_lead: 'Ведомства и сервисы из блоков «Где это найти» в главах книги. Адреса проверены в ноябре 2026 года.',
      l_search_ph: 'Поиск: VID, пенсия, глава 32…',
      u_title: 'Что изменилось после выхода книги', u_lead: 'Здесь — изменения законов и цифр, которые касаются глав книги, и найденные неточности. Новые записи сверху.',
      u_search_ph: 'Поиск по главе или слову: 21, налоги…', u_all: 'Все', u_law: 'Закон', u_figure: 'Цифра', u_fix: 'Исправление', u_typo: 'Опечатка', u_edition: 'Издание', u_source: 'Источник'
    },
    en: {
      about: 'About', a_title: 'About the author', a_p1: 'Money Compass is a book about money and its companion website — one of the creative projects of BestialtiArt.', a_p2: 'BestialtiArt is the author’s pseudonym and the shared name of his creative projects. The author does not publish his real name: what matters here is the book and how useful it is to readers. The book explains money, investing and earning in plain language, with examples from Latvia and the EU.', a_contact: 'Contact', a_mail: 'bestialtiart@gmail.com', a_note: 'If you spot an error in the book or on the site, write to us — corrections will appear under “What has changed”.',
      home: '← Home', theme: 'Theme', theme_auto: 'auto', theme_light: 'light', theme_dark: 'dark', language: 'Language',
      chapters: 'Chapters', intro: 'Introduction', open: 'Open', download: 'Download',
      search_label: 'Search', search_clear: 'Clear', search_found: 'Found', search_none: 'Nothing found. Try another word.',
      footer: 'No ads, no visitor tracking.', copy: '© BestialtiArt',
      imp: 'This is reference information, not financial, tax or legal advice.',
      scam: 'Money Compass is an educational project. We do not sell financial services, do not accept money for investment and never call anyone with offers. If someone offers you investments in the name of Money Compass, it is a scam.',
      a_warn_h: 'Beware of scammers using a similar name', a_warn: 'We are not connected with the UK firm Money Compass Limited or with the website themoneycompass.net, which the UK regulator FCA flagged in 2026 as a fraudulent clone. We never call you, never ask for card details or bank codes, and never offer to invest your money. If you received such an offer in the name of Money Compass, end the conversation and report it to your bank and the State Police (vp.gov.lv).',
      t_title: 'Templates for the book', t_lead: 'Ready-made spreadsheets and documents — everything the book’s characters worked out on napkins. Fill them in with your own numbers.',
      t_lang: 'You fill in the yellow cells; the rest is calculated automatically. The examples use the figures of the book’s characters.', other_langs: 'other languages',
      t_license: '© BestialtiArt. The templates are free for personal use. Reselling, publishing on other websites or using them in paid products is allowed only with the author’s permission.',
      t_search_ph: 'Search: budget, debts, chapter 9…',
      l_title: 'Useful websites', l_lead: 'Institutions and services from the “Where to find it” boxes in the book. Addresses checked in November 2026.',
      l_search_ph: 'Search: VID, pension, chapter 32…',
      u_title: 'What has changed since publication', u_lead: 'Changes to laws and figures that affect the book’s chapters, and any errors found. Newest first.',
      u_search_ph: 'Search by chapter or word: 21, taxes…', u_all: 'All', u_law: 'Law', u_figure: 'Figure', u_fix: 'Correction', u_typo: 'Typo', u_edition: 'Edition', u_source: 'Source'
    }
  };

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function L(o) { return o && typeof o === 'object' ? (o[lang] || o.ru || '') : (o == null ? '' : o); }
  function norm(x) { return String(x || '').toLowerCase().replace(/ё/g, 'е').normalize('NFD').replace(/[̀-ͯ]/g, ''); }
  function all(o) { return o && typeof o === 'object' ? Object.keys(o).map(function (k) { return o[k]; }).join(' ') : String(o || ''); }
  var CHW = 'глава гл nodala chapter ch';
  /* Совпадение: все слова запроса; числа — точное совпадение с номером главы (диапазоны «19–30» раскрываются). */
  function chapterList(s) {
    var out = []; String(s || '').split(/,\s*/).forEach(function (p) {
      var m = p.match(/(\d+)\s*[–-]\s*(\d+)/);
      if (m) { for (var i = +m[1]; i <= +m[2]; i++) out.push(String(i)); }
      else { var n = p.match(/\d+/); if (n) out.push(n[0]); }
    }); return out;
  }
  function match(query, textParts, chapters) {
    var words = norm(query).split(/\s+/).filter(Boolean); if (!words.length) return true;
    var hay = norm(textParts.join(' ') + ' ' + CHW), chs = chapterList(chapters);
    return words.every(function (w) { return /^[0-9]+$/.test(w) ? chs.indexOf(w) >= 0 : hay.indexOf(w) >= 0; });
  }
  function t(k) { return (UI[lang] && UI[lang][k]) || UI.ru[k] || k; }
  function $(id) { return document.getElementById(id); }

  /* Знак автора в подвале: BestialtiArt, © 2026, ссылка «Об авторе» */
  var PFX = '../';
  function maker(pfx) {
    return '<div class="maker"><picture><source type="image/webp" srcset="' + pfx + 'assets/bestialtiart-96.webp 1x, ' + pfx + 'assets/bestialtiart-192.webp 2x">' +
      '<img src="' + pfx + 'assets/bestialtiart-96.png" srcset="' + pfx + 'assets/bestialtiart-192.png 2x" alt="BestialtiArt" width="47" height="56" loading="lazy" decoding="async"></picture>' +
      '<span class="mt"><span class="mn">BestialtiArt</span><span class="mcp">© 2026</span></span>' +
      '<a class="ma" href="' + pfx + 'about/?lang=' + lang + '">' + esc(t('about')) + '</a></div>';
  }
  function applyTheme() {
    if (theme === 'auto') root.removeAttribute('data-theme'); else root.setAttribute('data-theme', theme);
    var b = $('theme'); if (b) b.textContent = t('theme') + ': ' + t('theme_' + theme);
  }
  var renderFn = null;
  function bar(isHome) {
    var mark = '<svg class="mk" viewBox="-12 -12 24 24" aria-hidden="true"><circle r="11" fill="none" stroke="currentColor" stroke-width="1"/><circle r="8.6" fill="none" stroke="currentColor" stroke-width=".5"/>' +
      '<path d="M0-10L2.2 0 0 10-2.2 0Z" fill="currentColor"/><path d="M-10 0L0-2.2 10 0 0 2.2Z" fill="currentColor" opacity=".55"/><circle r="1.6" fill="var(--bg,#fff)" stroke="currentColor" stroke-width=".6"/></svg>';
    var brand = '<span class="bt">Money Compass</span>';
    var h = '<div class="bar">' + (isHome ? '<span class="brand">' + mark + brand + '</span>' : '<a class="brand home" id="homelink" href="../">' + mark + brand + '</a>') +
      '<div class="seg" id="langs" role="group">' +
      '<button type="button" data-lang="lv" lang="lv">LV</button><button type="button" data-lang="ru" lang="ru">RU</button><button type="button" data-lang="en" lang="en">EN</button></div></div>';
    return h;
  }
  function refreshChrome() {
    root.lang = lang;
    var hl = $('homelink'); if (hl) { hl.href = '../?lang=' + lang; hl.setAttribute('title', t('home').replace(/^←\s*/, '')); }
    $('langs').setAttribute('aria-label', t('language'));
    Array.prototype.forEach.call($('langs').querySelectorAll('button'), function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === lang)); });
    var f = $('foot'); if (f) f.innerHTML = '<p>' + esc(t('imp')) + '</p><p>' + esc(t('scam')) + '</p><p>' + esc(t('footer')) + '</p>' + maker(PFX);
    var q = $('q'); if (q) { q.placeholder = t(q.getAttribute('data-ph')); $('qlbl').textContent = t('search_label'); $('qclear').textContent = t('search_clear'); }
    applyTheme();
  }
  function rerender() { refreshChrome(); if (renderFn) renderFn(); }
  function init(opts) {
    renderFn = opts.render; if (opts.home) PFX = ''; if (opts.pfx != null) PFX = opts.pfx;
    $('top').innerHTML = bar(opts.home);
    $('langs').addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return; lang = b.getAttribute('data-lang'); ls('lang', lang);
      try { var u = new URL(location.href); u.searchParams.set('lang', lang); history.replaceState(null, '', u.toString()); } catch (e2) {}
      rerender();
    });
    var tb = $('theme'); if (tb) tb.addEventListener('click', function () { var m = ['auto', 'light', 'dark']; theme = m[(m.indexOf(theme) + 1) % 3]; ls('theme', theme); applyTheme(); });
    var q = $('q');
    if (q) {
      q.addEventListener('input', function () { rerender(); });
      q.addEventListener('keydown', function (e) { if (e.key === 'Escape') { q.value = ''; rerender(); } });
      $('qclear').addEventListener('click', function () { q.value = ''; rerender(); q.focus(); });
    }
    rerender();
  }
  function query() { var q = $('q'); return q ? q.value.trim() : ''; }
  function setCount(found, total) {
    var qq = query(); $('qclear').hidden = !qq; $('qcount').textContent = qq ? (t('search_found') + ': ' + found + ' / ' + total) : '';
  }
  function getJSON(p) { return fetch(p, { cache: 'no-cache' }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }); }
  window.MC = { maker: function (p) { return maker(p == null ? PFX : p); }, get lang() { return lang; }, t: t, L: L, esc: esc, norm: norm, all: all, match: match, init: init, rerender: rerender, query: query, setCount: setCount, getJSON: getJSON };
})();
