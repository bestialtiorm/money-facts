/* Калькуляторы к книге. Формулы совпадают с шаблонами Excel:
   сложный процент — гл. 19/30 (эффективная годовая ставка, месячная = (1+г)^(1/12)−1, взносы в конце месяца, налог с прибыли при выводе);
   подушка — шаблон 02 (гл. 8); долги — шаблон 03 (гл. 9: проценты r/12 к остатку, минимум по всем, остаток бюджета — по очереди);
   доля сбережений — шаблон 09 (гл. 36: NPER по годам, реальная доходность, правило снятия);
   ипотека — платный шаблон 11 (гл. 30: NPER по месяцам, FV фонда по эффективной ставке, налог с прибыли). */
(function () {
  var CI = {
    ru: {
      title: 'Калькуляторы', lead: 'Те же расчёты, что в книге и в шаблонах, — прямо в телефоне. Поля заполнены примерами героев; меняйте на свои.',
      disc: 'Это способ посчитать, а не финансовая консультация. Ставки и налоги — на ноябрь 2026 года (Латвия).', ch: 'гл.', yrs: 'лет', mo: 'мес.', never: 'никогда', done: 'уже собрано', reset: 'Вернуть пример', more10: 'больше 10 лет',
      c1: 'Сложный процент', c1d: 'Сколько вырастут регулярные взносы и сколько останется после налога 25,5 % с прибыли при выводе.',
      c1_start: 'Уже вложено, €', c1_m: 'Взнос в месяц, €', c1_y: 'Срок, лет', c1_a: 'Доходность в год, %', c1_t: 'Налог с прибыли, %',
      c1_inv: 'Внесено своих', c1_fv: 'На счёте до налога', c1_gain: 'Прибыль', c1_tax: 'Налог при выводе', c1_net: 'На руки после налога',
      c2: 'Подушка безопасности', c2d: 'Сколько нужно на чёрный день и за сколько месяцев вы её соберёте.',
      c2_e: 'Обязательные расходы в месяц, €', c2_n: 'Цель, месяцев расходов', c2_h: 'Уже есть, €', c2_s: 'Откладываю в месяц, €', c2_w: 'Неожиданные деньги в год, €',
      c2_size: 'Размер подушки', c2_left: 'Осталось собрать', c2_m: 'Месяцев до цели', c2_steps: 'Ступеньки: 1 · 2 · 3 · 6 месяцев',
      c3: 'Долги: лавина и снежный ком', c3d: 'Каждый месяц — минимум по всем долгам, всё сверх — в один. Лавина начинает с самой высокой ставки, снежный ком — с самого маленького остатка.',
      c3_b: 'Всего на долги в месяц, €', c3_name: 'Долг', c3_bal: 'Остаток, €', c3_rate: 'Ставка, %', c3_min: 'Минимум, €',
      c3_av: 'Лавина', c3_sn: 'Снежный ком', c3_months: 'Месяцев до конца', c3_int: 'Проценты всего', c3_first: 'Первый закрыт через', c3_low: 'Бюджет меньше суммы минимальных платежей — начните с главы 9.',
      c4: 'Доля сбережений → годы до свободы', c4d: 'Когда доход от капитала покроет расходы. Капитал растёт на реальную доходность (сверх инфляции), на свободе снимаете долю в год.',
      c4_inc: 'Доход на руки в месяц, €', c4_exp: 'Расходы в месяц, €', c4_inv: 'Реально в фонд в месяц, €', c4_cap: 'Капитал сейчас, €', c4_age: 'Возраст', c4_r: 'Рост сверх инфляции, %', c4_w: 'Снимаю в год на свободе, %',
      c4_rate: 'Доля сбережений', c4_need: 'Нужный капитал', c4_y1: 'Лет, если в фонд идёт всё отложенное', c4_y2: 'Лет, если в фонд идёт только «реально в фонд»', c4_age1: 'Возраст', c4_tbl: 'Доля сбережений → лет до свободы',
      c5: 'Ипотека: гасить досрочно или вкладывать', c5d: 'Одни и те же деньги — либо доплатой в ипотеку, либо в фонд. Сначала подушка: внесённое в ипотеку назад не достать.',
      c5_bal: 'Остаток долга, €', c5_rate: 'Ставка ипотеки, %', c5_pay: 'Платёж в месяц, €', c5_x: 'Доплата в месяц, €', c5_a: 'Доходность фонда, %', c5_t: 'Налог с прибыли, %', c5_h: 'Горизонт сравнения, лет',
      c5_short: 'Ипотека закончится раньше на', c5_saved: 'Не заплатите процентов', c5_fund: 'В фонде после налога', c5_debt: 'Долг меньше благодаря доплатам', c5_diff: 'Разница (плюс — выгоднее гасить)',
      c5_v1: 'Ставка ипотеки выше доходности фонда после налога — гасить выгоднее и спокойнее.', c5_v2: 'Ставка заметно ниже — вкладывать может дать больше, но с риском.', c5_v3: 'Почти поровну — решает, что вам спокойнее.', c5_bad: 'Платёж не покрывает проценты — проверьте цифры.'
    },
    lv: {
      title: 'Kalkulatori', lead: 'Tie paši aprēķini kā grāmatā un veidnēs — tieši telefonā. Laukos ir varoņu piemēri; nomainiet tos ar saviem.',
      disc: 'Tas ir veids, kā parēķināt, nevis finanšu konsultācija. Likmes un nodokļi — uz 2026. gada novembri (Latvija).', ch: 'nod.', yrs: 'g.', mo: 'mēn.', never: 'nekad', done: 'jau sakrāts', reset: 'Atjaunot piemēru', more10: 'vairāk nekā 10 gadu',
      c1: 'Saliktie procenti', c1d: 'Cik izaugs regulāras iemaksas un cik paliks pēc 25,5 % nodokļa no peļņas izņemot naudu.',
      c1_start: 'Jau ieguldīts, €', c1_m: 'Iemaksa mēnesī, €', c1_y: 'Termiņš, gadi', c1_a: 'Ienesīgums gadā, %', c1_t: 'Nodoklis no peļņas, %',
      c1_inv: 'Iemaksāts paša', c1_fv: 'Kontā pirms nodokļa', c1_gain: 'Peļņa', c1_tax: 'Nodoklis izņemot', c1_net: 'Rokās pēc nodokļa',
      c2: 'Drošības spilvens', c2d: 'Cik vajag nebaltai dienai un cik mēnešos to sakrāsiet.',
      c2_e: 'Obligātie izdevumi mēnesī, €', c2_n: 'Mērķis, mēneši izdevumu', c2_h: 'Jau ir, €', c2_s: 'Atlieku mēnesī, €', c2_w: 'Negaidīta nauda gadā, €',
      c2_size: 'Spilvena apjoms', c2_left: 'Vēl jāsakrāj', c2_m: 'Mēneši līdz mērķim', c2_steps: 'Pakāpieni: 1 · 2 · 3 · 6 mēneši',
      c3: 'Parādi: lavīna un sniega pika', c3d: 'Katru mēnesi — minimums visiem parādiem, viss pāri — vienā. Lavīna sāk ar augstāko likmi, sniega pika — ar mazāko atlikumu.',
      c3_b: 'Kopā parādiem mēnesī, €', c3_name: 'Parāds', c3_bal: 'Atlikums, €', c3_rate: 'Likme, %', c3_min: 'Minimums, €',
      c3_av: 'Lavīna', c3_sn: 'Sniega pika', c3_months: 'Mēneši līdz beigām', c3_int: 'Procenti kopā', c3_first: 'Pirmais slēgts pēc', c3_low: 'Budžets ir mazāks par minimālo maksājumu summu — sāciet ar 9. nodaļu.',
      c4: 'Uzkrājumu daļa → gadi līdz brīvībai', c4d: 'Kad ienākumi no kapitāla segs izdevumus. Kapitāls aug ar reālo ienesīgumu (virs inflācijas), brīvībā gadā izņemat daļu.',
      c4_inc: 'Ienākumi rokās mēnesī, €', c4_exp: 'Izdevumi mēnesī, €', c4_inv: 'Reāli fondā mēnesī, €', c4_cap: 'Kapitāls tagad, €', c4_age: 'Vecums', c4_r: 'Pieaugums virs inflācijas, %', c4_w: 'Izņemu gadā brīvībā, %',
      c4_rate: 'Uzkrājumu daļa', c4_need: 'Vajadzīgais kapitāls', c4_y1: 'Gadi, ja fondā iet viss atliktais', c4_y2: 'Gadi, ja fondā iet tikai «reāli fondā»', c4_age1: 'Vecums', c4_tbl: 'Uzkrājumu daļa → gadi līdz brīvībai',
      c5: 'Hipotēka: dzēst pirms termiņa vai ieguldīt', c5d: 'Tā pati nauda — vai nu piemaksa hipotēkā, vai fondā. Vispirms drošības spilvens: hipotēkā iemaksāto atpakaļ nedabūt.',
      c5_bal: 'Parāda atlikums, €', c5_rate: 'Hipotēkas likme, %', c5_pay: 'Maksājums mēnesī, €', c5_x: 'Piemaksa mēnesī, €', c5_a: 'Fonda ienesīgums, %', c5_t: 'Nodoklis no peļņas, %', c5_h: 'Salīdzināšanas horizonts, gadi',
      c5_short: 'Hipotēka beigsies agrāk par', c5_saved: 'Nesamaksāsiet procentos', c5_fund: 'Fondā pēc nodokļa', c5_debt: 'Parāds mazāks piemaksu dēļ', c5_diff: 'Starpība (plus — izdevīgāk dzēst)',
      c5_v1: 'Hipotēkas likme ir augstāka par fonda ienesīgumu pēc nodokļa — dzēst ir izdevīgāk un mierīgāk.', c5_v2: 'Likme ir krietni zemāka — ieguldot var iegūt vairāk, bet ar risku.', c5_v3: 'Gandrīz vienādi — izšķir tas, kas jums mierīgāk.', c5_bad: 'Maksājums nesedz procentus — pārbaudiet skaitļus.'
    },
    en: {
      title: 'Calculators', lead: 'The same calculations as in the book and the templates, right on your phone. The fields hold the characters’ examples; replace them with your own.',
      disc: 'This is a way to calculate, not financial advice. Rates and taxes as of November 2026 (Latvia).', ch: 'ch.', yrs: 'yrs', mo: 'mo', never: 'never', done: 'already saved', reset: 'Restore example', more10: 'over 10 years',
      c1: 'Compound interest', c1d: 'How regular contributions grow, and what is left after the 25.5% tax on gains when you withdraw.',
      c1_start: 'Already invested, €', c1_m: 'Monthly contribution, €', c1_y: 'Term, years', c1_a: 'Annual return, %', c1_t: 'Tax on gains, %',
      c1_inv: 'Your contributions', c1_fv: 'In the account before tax', c1_gain: 'Gain', c1_tax: 'Tax on withdrawal', c1_net: 'In hand after tax',
      c2: 'Emergency fund', c2d: 'How much you need for a rainy day and how many months it will take to build.',
      c2_e: 'Essential expenses per month, €', c2_n: 'Target, months of expenses', c2_h: 'Already saved, €', c2_s: 'Saving per month, €', c2_w: 'Windfalls per year, €',
      c2_size: 'Fund size', c2_left: 'Still to save', c2_m: 'Months to target', c2_steps: 'Steps: 1 · 2 · 3 · 6 months',
      c3: 'Debts: avalanche and snowball', c3d: 'Every month you pay the minimum on all debts and put everything extra into one. Avalanche starts with the highest rate, snowball with the smallest balance.',
      c3_b: 'Total for debts per month, €', c3_name: 'Debt', c3_bal: 'Balance, €', c3_rate: 'Rate, %', c3_min: 'Minimum, €',
      c3_av: 'Avalanche', c3_sn: 'Snowball', c3_months: 'Months to debt-free', c3_int: 'Total interest', c3_first: 'First debt closed after', c3_low: 'Your budget is below the sum of minimum payments — start with chapter 9.',
      c4: 'Savings rate → years to freedom', c4d: 'When income from your capital covers your expenses. Capital grows at a real return (above inflation); in freedom you withdraw a share each year.',
      c4_inc: 'Take-home income per month, €', c4_exp: 'Expenses per month, €', c4_inv: 'Actually invested per month, €', c4_cap: 'Capital now, €', c4_age: 'Age', c4_r: 'Growth above inflation, %', c4_w: 'Withdrawal per year in freedom, %',
      c4_rate: 'Savings rate', c4_need: 'Capital needed', c4_y1: 'Years if everything saved is invested', c4_y2: 'Years if only “actually invested” goes in', c4_age1: 'Age', c4_tbl: 'Savings rate → years to freedom',
      c5: 'Mortgage: pay off early or invest', c5d: 'The same money either as an extra mortgage payment or into a fund. Emergency fund first: what you pay into a mortgage you cannot take back.',
      c5_bal: 'Loan balance, €', c5_rate: 'Mortgage rate, %', c5_pay: 'Monthly payment, €', c5_x: 'Extra per month, €', c5_a: 'Fund return, %', c5_t: 'Tax on gains, %', c5_h: 'Comparison horizon, years',
      c5_short: 'Mortgage ends earlier by', c5_saved: 'Interest you won’t pay', c5_fund: 'In the fund after tax', c5_debt: 'Debt lower thanks to extra payments', c5_diff: 'Difference (plus — paying off wins)',
      c5_v1: 'The mortgage rate is above the fund’s after-tax return — paying off is better and calmer.', c5_v2: 'The rate is clearly lower — investing may give more, but with risk.', c5_v3: 'Almost a tie — choose what lets you sleep better.', c5_bad: 'The payment does not cover the interest — check the numbers.'
    }
  };
  var DEF = {
    c1: { start: 0, m: 150, y: 20, a: 5, t: 25.5 },
    c2: { e: 820, n: 4, h: 0, s: 150, w: 0 },
    c3: { b: 380, d: [['Телефон', 540, 0, 45], ['Диван', 890, 18.9, 45], ['Карта', 1780, 23, 53], ['Быстрый кредит 1', 1350, 36, 98], ['Быстрый кредит 2', 1840, 39, 112]] },
    c4: { inc: 1900, exp: 1500, inv: 200, cap: 0, age: 28, r: 3, w: 3.5 },
    c5: { bal: 160700, rate: 4.25, pay: 811, x: 100, a: 5, t: 25.5, h: 20 }
  };
  var DNAMES = { lv: ['Telefons', 'Dīvāns', 'Karte', 'Ātrais kredīts 1', 'Ātrais kredīts 2'], en: ['Phone', 'Sofa', 'Card', 'Payday loan 1', 'Payday loan 2'], ru: ['Телефон', 'Диван', 'Карта', 'Быстрый кредит 1', 'Быстрый кредит 2'] };
  var CH = { c1: '19, 30', c2: '8', c3: '9', c4: '36', c5: '30' };
  var FIELDS = { c1: ['start', 'm', 'y', 'a', 't'], c2: ['e', 'n', 'h', 's', 'w'], c4: ['inc', 'exp', 'inv', 'cap', 'age', 'r', 'w'], c5: ['bal', 'rate', 'pay', 'x', 'a', 't', 'h'] };

  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  var S = {}; try { S = JSON.parse(ls('calc') || '{}') || {}; } catch (e) { S = {}; }
  function save() { ls('calc', JSON.stringify(S)); }
  function val(c, k) { return S[c] && S[c][k] != null ? S[c][k] : DEF[c][k]; }
  function num(x) { var n = parseFloat(String(x).replace(/\s/g, '').replace(',', '.')); return isFinite(n) ? n : 0; }
  function c(k) { var L = MC.lang; return (CI[L] && CI[L][k]) || CI.ru[k] || k; }
  function loc() { return MC.lang === 'en' ? 'en-GB' : (MC.lang === 'lv' ? 'lv-LV' : 'ru-RU'); }
  function eur(x) { return new Intl.NumberFormat(loc(), { maximumFractionDigits: 0 }).format(Math.round(x)) + ' €'; }
  function pct(x) { return new Intl.NumberFormat(loc(), { maximumFractionDigits: 1 }).format(x * 100) + ' %'; }
  function n0(x) { return new Intl.NumberFormat(loc(), { maximumFractionDigits: 0 }).format(x); }
  function n1(x) { return new Intl.NumberFormat(loc(), { maximumFractionDigits: 1 }).format(x); }
  function esc(s) { return MC.esc(s); }
  /* (1+r)^n = (fv*r+pmt)/(pv*r+pmt) — как NPER в Excel при взносах в конце периода */
  function nper(r, pmt, pv, fv) { if (r === 0) return pmt > 0 ? (fv - pv) / pmt : Infinity; var a = (fv * r + pmt) / (pv * r + pmt); return a > 0 ? Math.log(a) / Math.log(1 + r) : Infinity; }
  function loanN(r, pay, bal) { if (pay <= bal * r) return Infinity; return Math.log(pay / (pay - bal * r)) / Math.log(1 + r); }

  function compute(id) {
    var v = {}; (FIELDS[id] || []).forEach(function (k) { v[k] = num(val(id, k)); });
    var R = [];
    if (id === 'c1') {
      var a = v.a / 100, r = Math.pow(1 + a, 1 / 12) - 1, n = Math.round(v.y * 12);
      var fv = v.start * Math.pow(1 + a, v.y) + (r === 0 ? v.m * n : v.m * (Math.pow(1 + r, n) - 1) / r);
      var inv = v.start + v.m * n, gain = Math.max(0, fv - inv), tax = gain * v.t / 100;
      R = [['c1_inv', eur(inv)], ['c1_fv', eur(fv)], ['c1_gain', eur(gain)], ['c1_tax', eur(tax)], ['c1_net', eur(fv - tax), 1]];
    } else if (id === 'c2') {
      var size = v.e * v.n, left = Math.max(0, size - v.h), per = v.s + v.w / 12;
      var m = left === 0 ? c('done') : (per <= 0 ? c('never') : Math.ceil(left / per) + ' ' + c('mo'));
      var steps = [1, 2, 3, 6].map(function (k) { var t = v.e * k; return t <= v.h ? '✓' : (per <= 0 ? '–' : Math.ceil((t - v.h) / per)); }).join(' · ');
      R = [['c2_size', eur(size), 1], ['c2_left', eur(left)], ['c2_m', m], ['c2_steps', steps]];
    } else if (id === 'c4') {
      var need = v.exp * 12 / (v.w / 100), r4 = v.r / 100, sr = v.inc > 0 ? (v.inc - v.exp) / v.inc : 0;
      function yrs(p) { if (v.cap >= need) return 0; if (p <= 0) return null; var y = nper(r4, p * 12, v.cap, need); return isFinite(y) ? Math.ceil(y - 1e-9) : null; }
      var y1 = yrs(v.inc - v.exp), y2 = yrs(v.inv);
      R = [['c4_rate', pct(sr)], ['c4_need', eur(need)],
        ['c4_y1', y1 == null ? c('never') : y1 + ' ' + c('yrs') + ' · ' + c('c4_age1').toLowerCase() + ' ' + (v.age + y1)],
        ['c4_y2', y2 == null ? c('never') : y2 + ' ' + c('yrs') + ' · ' + c('c4_age1').toLowerCase() + ' ' + (v.age + y2), 1]];
    } else if (id === 'c5') {
      var R5 = v.rate / 100 / 12, a5 = v.a / 100, rf = Math.pow(1 + a5, 1 / 12) - 1, H = Math.round(v.h * 12);
      var N0 = loanN(R5, v.pay, v.bal), N1 = loanN(R5, v.pay + v.x, v.bal);
      if (!isFinite(N0)) { R = [['c5_short', c('c5_bad')]]; return { rows: R }; }
      var saved = (v.pay * N0 - v.bal) - ((v.pay + v.x) * N1 - v.bal);
      var fv5 = rf === 0 ? v.x * H : v.x * (Math.pow(1 + rf, H) - 1) / rf, inv5 = v.x * H, net = fv5 - Math.max(0, fv5 - inv5) * v.t / 100;
      var debt = R5 === 0 ? v.x * Math.min(H, N1) : (H <= N1 ? v.x * (Math.pow(1 + R5, H) - 1) / R5 : v.x * (Math.pow(1 + R5, N1) - 1) / R5 * Math.pow(1 + R5, H - N1));
      var rnet = 0; if (inv5 > 0 && net > 0) { var lo = -0.05, hi = 0.05; for (var i = 0; i < 80; i++) { var mid = (lo + hi) / 2, f = mid === 0 ? v.x * H : v.x * (Math.pow(1 + mid, H) - 1) / mid; if (f > net) hi = mid; else lo = mid; } rnet = lo * 12; }
      var verdict = v.rate / 100 > rnet + 0.0025 ? c('c5_v1') : (v.rate / 100 < rnet - 0.0075 ? c('c5_v2') : c('c5_v3'));
      var sm = N0 - N1;
      R = [['c5_short', n0(sm) + ' ' + c('mo') + ' (' + n1(sm / 12) + ' ' + c('yrs') + ')'], ['c5_saved', eur(saved)],
        ['c5_debt', eur(debt)], ['c5_fund', eur(net)], ['c5_diff', (debt - net >= 0 ? '+' : '−') + eur(Math.abs(debt - net)), 1]];
      return { rows: R, verdict: verdict };
    }
    return { rows: R };
  }

  function debts(order) {
    var d = (S.c3 && S.c3.d) || DEF.c3.d, B = num(val('c3', 'b'));
    var list = d.map(function (x) { return { n: x[0], b: num(x[1]), r: num(x[2]) / 100, m: num(x[3]) }; }).filter(function (x) { return x.b > 0; });
    if (!list.length) return null;
    var minSum = list.reduce(function (s, x) { return s + Math.min(x.b, x.m); }, 0);
    if (B < minSum - 0.005) return { low: true };
    var idx = list.map(function (_, i) { return i; });
    idx.sort(order === 'av' ? function (i, j) { return list[j].r - list[i].r || i - j; } : function (i, j) { return list[i].b - list[j].b || i - j; });
    var b = list.map(function (x) { return x.b; }), interest = 0, first = null, firstName = '';
    for (var m = 1; m <= 120; m++) {
      var before = b.reduce(function (s, x) { return s + x; }, 0);
      b = b.map(function (x, i) { return x * (1 + list[i].r / 12); });
      interest += b.reduce(function (s, x) { return s + x; }, 0) - before;
      var pay = b.map(function (x, i) { return Math.min(x, list[i].m); });
      var extra = Math.max(0, B - pay.reduce(function (s, x) { return s + x; }, 0));
      idx.forEach(function (i) { var p = Math.min(b[i] - pay[i], extra); pay[i] += p; extra -= p; });
      b = b.map(function (x, i) { return Math.max(0, x - pay[i]); });
      for (var i2 = 0; i2 < b.length; i2++) if (first == null && b[i2] <= 0.005) { first = m; firstName = list[i2].n; }
      if (b.reduce(function (s, x) { return s + x; }, 0) <= 0.01) return { months: m, interest: interest, first: first, firstName: firstName };
    }
    return { months: null, interest: interest, first: first, firstName: firstName };
  }

  function field(id, k) {
    return '<div class="f"><label for="' + id + '_' + k + '" data-k="' + id + '_' + k + '"></label><input id="' + id + '_' + k + '" data-c="' + id + '" data-f="' + k + '" inputmode="decimal" autocomplete="off" value="' + esc(String(val(id, k)).replace('.', MC.lang === 'en' ? '.' : ',')) + '"></div>';
  }
  function panel(id, inner) {
    return '<section class="panel" id="' + id + '" aria-labelledby="' + id + '_h"><h2 id="' + id + '_h" data-k="' + id + '"></h2><span class="ch" data-ch="' + CH[id] + '"></span><p class="d" data-k="' + id + 'd"></p>' + inner +
      '<p class="disc"><span data-k="disc"></span> <button type="button" class="linkbtn" data-reset="' + id + '"></button></p></section>';
  }
  var built = false;
  function build() {
    var h = '<ul class="toc">' + ['c1', 'c2', 'c3', 'c4', 'c5'].map(function (id) { return '<li><a href="#' + id + '" data-k="' + id + '"></a></li>'; }).join('') + '</ul>';
    ['c1', 'c2', 'c4', 'c5'].forEach(function (id) {
      var f = FIELDS[id].map(function (k) { return field(id, k); }).join('');
      var extra = id === 'c4' ? '<table class="cmp" id="c4_tbl"></table>' : '';
      h += panel(id, '<div class="grid"><div class="fields">' + f + '</div><div class="res" id="' + id + '_res" aria-live="polite"></div></div>' + extra);
    });
    var rows = ''; for (var i = 0; i < 5; i++) rows += '<tr><td><input data-dn="' + i + '" data-col="0"></td><td data-lk="bal" data-l=""><input data-dn="' + i + '" data-col="1" inputmode="decimal"></td><td data-lk="rate" data-l=""><input data-dn="' + i + '" data-col="2" inputmode="decimal"></td><td data-lk="min" data-l=""><input data-dn="' + i + '" data-col="3" inputmode="decimal"></td></tr>';
    var c3 = '<div class="fields">' + field('c3', 'b') + '</div><table class="debts"><thead><tr><th data-k="c3_name"></th><th data-k="c3_bal"></th><th data-k="c3_rate"></th><th data-k="c3_min"></th></tr></thead><tbody>' + rows + '</tbody></table><div id="c3_res" aria-live="polite"></div>';
    h = h.replace('</ul>', '</ul>') ;
    var parts = h.split('<section class="panel" id="c4"');
    h = parts[0] + panel('c3', c3) + '<section class="panel" id="c4"' + parts[1];
    document.getElementById('calcs').innerHTML = h;
    document.getElementById('calcs').addEventListener('input', function (e) {
      var t = e.target;
      if (t.dataset.c) { S[t.dataset.c] = S[t.dataset.c] || {}; S[t.dataset.c][t.dataset.f] = t.value; }
      else if (t.dataset.dn != null) {
        S.c3 = S.c3 || {}; S.c3.d = S.c3.d || JSON.parse(JSON.stringify((DEF.c3.d)));
        S.c3.d[+t.dataset.dn][+t.dataset.col] = t.value; if (t.dataset.col === '0') S.c3.named = true;
      }
      save(); results();
    });
    document.getElementById('calcs').addEventListener('click', function (e) {
      var b = e.target.closest('[data-reset]'); if (!b) return; delete S[b.dataset.reset]; save(); fillInputs(); results();
    });
    built = true;
  }
  function fillInputs() {
    Array.prototype.forEach.call(document.querySelectorAll('[data-c][data-f]'), function (inp) {
      var x = val(inp.dataset.c, inp.dataset.f); inp.value = typeof x === 'number' ? (MC.lang === 'en' ? String(x) : String(x).replace('.', ',')) : x;
    });
    var d = (S.c3 && S.c3.d) || DEF.c3.d, names = DNAMES[MC.lang] || DNAMES.ru;
    Array.prototype.forEach.call(document.querySelectorAll('[data-dn]'), function (inp) {
      var i = +inp.dataset.dn, col = +inp.dataset.col, x = d[i] ? d[i][col] : '';
      if (col === 0 && !(S.c3 && S.c3.named)) x = names[i];
      inp.value = typeof x === 'number' ? (MC.lang === 'en' ? String(x) : String(x).replace('.', ',')) : x;
    });
  }
  function results() {
    ['c1', 'c2', 'c4', 'c5'].forEach(function (id) {
      var o = compute(id), h = o.rows.map(function (r) { return '<div class="r' + (r[2] ? ' big' : '') + '"><span class="k">' + esc(c(r[0])) + '</span><span class="v">' + esc(r[1]) + '</span></div>'; }).join('');
      if (o.verdict) h += '<p class="verdict">' + esc(o.verdict) + '</p>';
      document.getElementById(id + '_res').innerHTML = h;
    });
    var r4 = num(val('c4', 'r')) / 100, w4 = num(val('c4', 'w')) / 100;
    var rates = [0.1, 0.2, 0.3, 0.4, 0.5, 0.6];
    document.getElementById('c4_tbl').innerHTML = '<caption class="sr">' + esc(c('c4_tbl')) + '</caption><tr><th>' + esc(c('c4_rate')) + '</th>' + rates.map(function (s) { return '<th>' + pct(s) + '</th>'; }).join('') + '</tr>' +
      '<tr><td>' + esc(c('yrs')) + '</td>' + rates.map(function (s) { var y = nper(r4, s, 0, (1 - s) / w4); return '<td>' + (isFinite(y) ? Math.ceil(y - 1e-9) : '–') + '</td>'; }).join('') + '</tr>';
    var av = debts('av'), sn = debts('sn'), el = document.getElementById('c3_res');
    if (!av) { el.innerHTML = ''; }
    else if (av.low) { el.innerHTML = '<p class="verdict">' + esc(c('c3_low')) + '</p>'; }
    else {
      function m(x) { return x.months == null ? c('more10') : x.months + ' ' + c('mo'); }
      el.innerHTML = '<table class="cmp"><tr><th></th><th>' + esc(c('c3_av')) + '</th><th>' + esc(c('c3_sn')) + '</th></tr>' +
        '<tr><td>' + esc(c('c3_months')) + '</td><td>' + esc(m(av)) + '</td><td>' + esc(m(sn)) + '</td></tr>' +
        '<tr><td>' + esc(c('c3_int')) + '</td><td>' + esc(eur(av.interest)) + '</td><td>' + esc(eur(sn.interest)) + '</td></tr>' +
        '<tr><td>' + esc(c('c3_first')) + '</td><td>' + esc(av.first + ' ' + c('mo')) + '</td><td>' + esc(sn.first + ' ' + c('mo')) + '</td></tr></table>';
    }
  }
  function texts() {
    document.title = c('title') + ' · Money Compass';
    document.getElementById('h1').textContent = c('title');
    document.getElementById('lead').textContent = c('lead');
    Array.prototype.forEach.call(document.querySelectorAll('[data-k]'), function (e) { e.textContent = c(e.getAttribute('data-k')); });
    Array.prototype.forEach.call(document.querySelectorAll('[data-ch]'), function (e) { e.textContent = c('ch') + ' ' + e.getAttribute('data-ch'); });
    Array.prototype.forEach.call(document.querySelectorAll('[data-reset]'), function (e) { e.textContent = c('reset'); });
    Array.prototype.forEach.call(document.querySelectorAll('.debts td[data-lk]'), function (e) { e.setAttribute('data-l', c('c3_' + e.getAttribute('data-lk'))); });
    var cols = ['c3_name', 'c3_bal', 'c3_rate', 'c3_min'];
    Array.prototype.forEach.call(document.querySelectorAll('[data-dn]'), function (e) { e.setAttribute('aria-label', c(cols[+e.dataset.col]) + ' ' + (+e.dataset.dn + 1)); });
  }
  var lastLang = null;
  MC.init({
    render: function () {
      if (!built) build();
      if (lastLang !== MC.lang) { fillInputs(); lastLang = MC.lang; }
      texts(); results();
    }
  });
  window.MCcalc = { compute: compute, debts: debts, nper: nper };
})();
