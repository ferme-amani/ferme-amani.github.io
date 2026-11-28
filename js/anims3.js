/* Animations and calculators for modules 12–17. */

/* Healthy hen vs sick hen, side by side */
ANIM.sickhen = function () {
  var sick = '<g transform="translate(235,95)"><g><animateTransform attributeName="transform" type="scale" values="1,1;1.04,0.97;1,1" dur="2.4s" repeatCount="indefinite"/>' +
    '<ellipse cx="0" cy="0" rx="19" ry="15" fill="#a0704e"/>' +
    '<path d="M-16,-8 l-5,-6 l2,7 M-8,-13 l-2,-7 l4,6 M4,-14 l1,-7 l2,7 M-19,4 l-6,1 l6,3" stroke="#7d5235" stroke-width="2" fill="none"/>' +
    '<circle cx="14" cy="4" r="6.5" fill="#a0704e"/><path d="M20,4 L24,7 L19,8 Z" fill="#d8b46a"/>' +
    '<path d="M11,-2 q2,-3 4,0 q2,-3 4,0" fill="#d9a0a8"/><line x1="13" y1="3" x2="17" y2="3" stroke="#111" stroke-width="1.3"/>' +
    '<line x1="-4" y1="14" x2="-4" y2="20" stroke="#d8b46a" stroke-width="2"/><line x1="4" y1="14" x2="4" y2="20" stroke="#d8b46a" stroke-width="2"/></g></g>';
  var good = '<g><animateTransform attributeName="transform" type="rotate" values="0 80 95;12 80 95;0 80 95;0 80 95" keyTimes="0;.15;.3;1" dur="2s" repeatCount="indefinite"/>' + hen(80, 95, 1.5) + '</g>';
  var s = '<svg viewBox="0 0 320 210" class="asvg">' +
    '<rect x="4" y="4" width="152" height="202" rx="12" fill="#e3f4e9"/><rect x="164" y="4" width="152" height="202" rx="12" fill="#fde4e4"/>' +
    txt(80, 26, ['En bonne santé', 'Healthy', 'Mzima'], { cls: 'b g' }) + txt(240, 26, ['Malade', 'Sick', 'Mgonjwa'], { cls: 'b r' }) + good + sick +
    '';
  var gl = [['Yeux ouverts, brillants', 'Bright, open eyes', 'Macho wazi, yanang’aa'], ['Crête rouge vif', 'Bright red comb', 'Kilemba chekundu sana'], ['Active, mange, picore', 'Active, eats, pecks', 'Hai, anakula, anadonoa'], ['Plumes lisses', 'Smooth feathers', 'Manyoya laini']];
  var sl = [['Yeux mi-clos', 'Half-closed eyes', 'Macho yamefumba nusu'], ['Crête pâle ou violette', 'Pale or purple comb', 'Kilemba kimefifia/zambarau'], ['Seule, en boule, ne mange pas', 'Alone, hunched, not eating', 'Peke yake, amejikunja, halili'], ['Plumes gonflées', 'Fluffed-up feathers', 'Manyoya yamesimama']];
  gl.forEach(function (l, i) { s += txt(14, 150 + i * 15, ['✓ ' + l[0], '✓ ' + l[1], '✓ ' + (l[2] || l[0])], { a: 'start', cls: 'sm' }); });
  sl.forEach(function (l, i) { s += txt(172, 150 + i * 15, ['✗ ' + l[0], '✗ ' + l[1], '✗ ' + (l[2] || l[0])], { a: 'start', cls: 'sm' }); });
  return wrap(s + '</svg>');
};

/* Eggs sorted into 3 places: sales tray, cracked, dirty */
ANIM.eggsort = function () {
  var paths = ['M20,60 H120 Q140,60 150,40 H220', 'M20,60 H120 Q140,60 160,95 H220', 'M20,60 H120 Q140,60 150,150 H220'];
  var kinds = [0, 0, 1, 0, 2, 0], dur = 6;
  var s = '<svg viewBox="0 0 320 200" class="asvg">' +
    '<rect x="6" y="40" width="40" height="40" rx="6" fill="#c9774a"/>' + txt(26, 98, ['nid', 'nest', 'kiota'], { cls: 'sm' }) +
    '<rect x="230" y="22" width="84" height="38" rx="8" fill="#e3f4e9" stroke="#1f8a4c" stroke-width="2"/>' + txt(272, 45, ['Plateau de vente', 'Sales tray', 'Trei ya kuuza'], { cls: 'sm b g' }) +
    '<rect x="230" y="76" width="84" height="38" rx="8" fill="#fff3e0" stroke="#e07b00" stroke-width="2"/>' + txt(272, 92, ['Fêlés :', 'Cracked:', 'Yaliyopasuka:'], { cls: 'sm b' }) + txt(272, 106, ['maison / aujourd’hui', 'home / today', 'nyumbani / leo'], { cls: 'sm' }) +
    '<rect x="230" y="130" width="84" height="38" rx="8" fill="#f1f1ee" stroke="#6b746f" stroke-width="2"/>' + txt(272, 146, ['Sales :', 'Dirty:', 'Machafu:'], { cls: 'sm b' }) + txt(272, 160, ['nettoyer à sec', 'clean dry', 'safisha kavu'], { cls: 'sm' });
  kinds.forEach(function (k, i) {
    var mark = k === 1 ? '<path d="M-3,-6 l3,4 l-3,3 l3,4" stroke="#5a2d0c" stroke-width="1.4" fill="none"/>' : (k === 2 ? '<circle cx="-2" cy="2" r="2" fill="#5b4a2f"/><circle cx="3" cy="-3" r="1.5" fill="#5b4a2f"/>' : '');
    s += '<g opacity="0"><ellipse rx="7" ry="9" fill="#d9a066"/>' + mark +
      '<animateMotion dur="' + dur + 's" begin="' + i + 's" repeatCount="indefinite" path="' + paths[k] + '" keyPoints="0;1;1" keyTimes="0;.55;1"/>' +
      '<animate attributeName="opacity" values="1;1;0" keyTimes="0;.9;1" dur="' + dur + 's" begin="' + i + 's" repeatCount="indefinite"/></g>';
  });
  s += txt(160, 192, ['Chaque œuf est regardé avant d’aller dans un plateau', 'Every egg is checked before it goes into a tray', 'Kila yai linaangaliwa kabla ya kuingia trei'], { cls: 'sm' });
  return wrap(s + '</svg>');
};

/* One flock vs staggered flocks: eggs per month over 36 months */
ANIM.stagger = function () {
  function lay(m) { // m = months since arrival of point-of-lay pullets at 18 weeks; flock ends at ~78 weeks (≈ 14 months)
    if (m < 0 || m > 14) return 0;
    var wk = 18 + m * 4.35, c = REF.layerCurve, i = 0;
    while (i < c.length - 1 && c[i + 1][0] < wk) i++;
    var a = c[i], b = c[Math.min(i + 1, c.length - 1)];
    return b[0] === a[0] ? a[1] : a[1] + (b[1] - a[1]) * (wk - a[0]) / (b[0] - a[0]);
  }
  var M = 36, X = function (m) { return 30 + m * 7.8; }, Y = function (v) { return 168 - v * 1.25; };
  var one = [], two = [];
  for (var m = 0; m <= M; m += 0.5) {
    var single = lay(m) + lay(m - 15) + lay(m - 30);                                              // one house, 1 month empty between flocks
    var stag = (lay(m + 7.5) + lay(m - 7.5) + lay(m - 22.5) + lay(m) + lay(m - 15) + lay(m - 30)) / 2;   // two houses, half the hens each, offset 7.5 months
    one.push(X(m).toFixed(1) + ',' + Y(single).toFixed(1));
    two.push(X(m).toFixed(1) + ',' + Y(stag).toFixed(1));
  }
  var s = '<svg viewBox="0 0 320 215" class="asvg">' +
    '<line x1="30" y1="168" x2="312" y2="168" stroke="#888"/><line x1="30" y1="40" x2="30" y2="168" stroke="#888"/>' +
    '<polyline points="' + one.join(' ') + '" fill="none" stroke="#c62828" stroke-width="3" stroke-dasharray="900" stroke-dashoffset="900"><animate attributeName="stroke-dashoffset" from="900" to="0" dur="4s" fill="freeze"/></polyline>' +
    '<polyline points="' + two.join(' ') + '" fill="none" stroke="#1f8a4c" stroke-width="3" stroke-dasharray="900" stroke-dashoffset="900"><animate attributeName="stroke-dashoffset" from="900" to="0" begin="1s" dur="4s" fill="freeze"/></polyline>';
  [0, 12, 24, 36].forEach(function (m) { s += txt(X(m), 182, [m + ' m', m + ' mo', m + ' miezi'], { cls: 'sm', a: m === 36 ? 'end' : 'middle' }); });
  s += txt(18, 34, ['œufs', 'eggs', 'mayai'], { a: 'start', cls: 'sm' }) +
    '<rect x="40" y="194" width="12" height="4" fill="#c62828"/>' + txt(56, 199, ['1 lot à la fois : des trous', '1 flock at a time: gaps', 'Kundi 1 kwa wakati: mapengo'], { a: 'start', cls: 'sm' }) +
    '<rect x="40" y="206" width="12" height="4" fill="#1f8a4c"/>' + txt(56, 211, ['2 demi-lots décalés : plus régulier', '2 staggered half-flocks: steadier', 'Nusu-kundi 2 kwa zamu: thabiti zaidi'], { a: 'start', cls: 'sm' });
  return wrap(s + '</svg>');
};

/* ---------- calculators ---------- */
function lastPrice(item) {
  var r = DB.all('prices').filter(function (p) { return p.item === item; }).sort(function (a, b) { return a.date < b.date ? 1 : -1; })[0];
  return r ? C.recAmt(r) : null;
}
function usd(v) { return C.conv(v, 'USD', DB.settings.rate); }
function money0(v) { return C.cur() === 'CDF' ? Math.round(v / 50) * 50 : Math.round(v * 100) / 100; }

CALC.traycost = {
  html: function () {
    var to = C.today(), r = C.report(C.addDays(to, -29), to), real = r.eggs > 300 && r.costPerEgg;
    var cost = real ? r.costPerEgg * 30 : usd(3.3);
    return '<div class="card calc" data-calc="traycost"><h3>🧮 ' + bi(['Quel prix pour un plateau ?', 'What price for a tray?', 'Bei gani kwa trei?']) + '</h3>' +
      '<p class="hint">' + (real ? bi(['Coût calculé avec vos chiffres des 30 derniers jours.', 'Cost worked out from your last 30 days.', 'Gharama imehesabiwa kwa takwimu zako za siku 30 zilizopita.']) : bi(['Pas encore assez de données : coût estimé (aliment ≈ 70 % du coût, 80 % de ponte). Il sera calculé avec vos chiffres plus tard.', 'Not enough data yet: estimated cost (feed ≈ 70% of cost, 80% lay). It will use your own numbers later.', 'Bado hakuna takwimu za kutosha: gharama ya makadirio (chakula ≈ 70% ya gharama, utagaji 80%). Baadaye itatumia takwimu zako.'])) + '</p>' +
      '<div class="row2"><div class="field"><label>' + bi(['Coût d’un plateau', 'Cost of a tray', 'Gharama ya trei']) + ' (' + (C.cur() === 'CDF' ? 'FC' : '$') + ')</label><input type="number" inputmode="decimal" data-in="cost" value="' + money0(cost) + '"></div>' +
      '<div class="field"><label>' + bi(['Marge voulue (%)', 'Margin wanted (%)', 'Faida unayotaka (%)']) + '</label><input type="number" inputmode="numeric" data-in="margin" value="25"></div></div><div class="calc-res"></div></div>';
  },
  run: function (v) {
    var price = v.cost * (1 + v.margin / 100), mkt = lastPrice('egg_tray');
    var h = '<div class="live st-green"><b>🏷️ ' + bi(['Prix conseillé', 'Suggested price', 'Bei inayoshauriwa']) + ' : ' + C.fmt(money0(price)) + '</b> ' + bi(['le plateau', 'per tray', 'kwa trei']) + '<br>' + bi(['soit', 'that is', 'yaani']) + ' ' + C.fmt(price / 30) + ' ' + bi(['l’œuf', 'per egg', 'kwa yai']) + ' · ' + bi(['bénéfice', 'profit', 'faida']) + ' ' + C.fmt(price - v.cost) + ' ' + bi(['par plateau', 'per tray', 'kwa trei']) + '</div>';
    if (mkt) {
      var st = mkt < v.cost ? 'st-red' : (mkt < price ? 'st-orange' : 'st-green');
      h += '<div class="live ' + st + '">' + bi(['Dernier prix du marché noté', 'Last market price recorded', 'Bei ya mwisho ya soko iliyoandikwa']) + ' : <b>' + C.fmt(mkt) + '</b> — ' +
        (mkt < v.cost ? bi(['plus bas que votre coût ! Réduisez les coûts ou trouvez de meilleurs clients.', 'below your cost! Cut costs or find better customers.', 'chini ya gharama yako! Punguza gharama au tafuta wateja bora.']) :
          (mkt < price ? bi(['entre votre coût et le prix conseillé : vendez au prix du marché, la marge sera plus petite.', 'between your cost and the suggested price: sell at market price, with a smaller margin.', 'kati ya gharama yako na bei inayoshauriwa: uza kwa bei ya soko, faida itakuwa ndogo.']) :
            bi(['au-dessus du prix conseillé : bonne nouvelle.', 'above the suggested price: good news.', 'juu ya bei inayoshauriwa: habari njema.']))) + '</div>';
    } else h += '<p class="hint">' + bi(['Notez le prix du marché dans « Prix du marché » pour comparer.', 'Record the market price in “Market prices” to compare.', 'Andika bei ya soko kwenye “Bei za soko” ili kulinganisha.']) + '</p>';
    return h;
  }
};

CALC.keepsell = {
  html: function () {
    var hens = C.layerFlocks().reduce(function (s, f) { return s + C.alive(f); }, 0) || 300;
    var hd = C.henDay(C.addDays(C.today(), -6), C.today());
    var tray = lastPrice('egg_tray') || usd(6), bag = lastPrice('feed_layer') || usd(27), spent = lastPrice('spent_hen') || usd(5);
    var f = function (k, l, v, mode) { return '<div class="field"><label>' + bi(l) + '</label><input type="number" inputmode="' + (mode || 'decimal') + '" data-in="' + k + '" value="' + v + '"></div>'; };
    var cu = ' (' + (C.cur() === 'CDF' ? 'FC' : '$') + ')';
    return '<div class="card calc" data-calc="keepsell"><h3>🧮 ' + bi(['Garder ou vendre le lot ?', 'Keep or sell the flock?', 'Kuweka au kuuza kundi?']) + '</h3>' +
      '<div class="row2">' + f('hens', ['Poules', 'Hens', 'Kuku'], hens, 'numeric') + f('lay', ['% de ponte (7 jours)', 'Lay % (7 days)', '% ya utagaji (siku 7)'], hd ? Math.round(hd) : 70, 'numeric') + '</div>' +
      '<div class="row2">' + f('tray', ['Prix du plateau' + cu, 'Tray price' + cu, 'Bei ya trei' + cu], money0(tray)) + f('bag', ['Sac d’aliment 50 kg' + cu, 'Feed bag 50 kg' + cu, 'Gunia la chakula 50 kg' + cu], money0(bag)) + '</div>' +
      '<div class="row2">' + f('spent', ['Prix d’une poule de réforme' + cu, 'Price of a spent hen' + cu, 'Bei ya kuku aliyemaliza kutaga' + cu], money0(spent)) + '<div class="field"></div></div>' +
      '<div class="calc-res"></div></div>';
  },
  run: function (v) {
    var eggsDay = v.hens * v.lay / 100, income = eggsDay / 30 * v.tray, feed = v.hens * 0.115 / 50 * v.bag, other = feed * 0.3, margin = income - feed - other;
    var st = margin < 0 ? 'st-red' : (margin < income * 0.2 ? 'st-orange' : 'st-green');
    var msg = margin < 0 ? bi(['Les œufs ne paient plus les frais : préparez la vente du lot.', 'Eggs no longer pay the costs: prepare to sell the flock.', 'Mayai hayalipi tena gharama: jiandae kuuza kundi.']) :
      (margin < income * 0.2 ? bi(['La marge devient petite : réservez le prochain lot et cherchez les acheteurs de réformes.', 'The margin is getting small: book the next flock and find buyers for spent hens.', 'Faida inakuwa ndogo: agiza kundi lijalo na tafuta wanunuzi wa kuku waliomaliza kutaga.']) :
        bi(['Le lot gagne encore bien : gardez-le.', 'The flock still earns well: keep it.', 'Kundi bado linaleta faida nzuri: endelea nalo.']));
    return '<div class="live ' + st + '"><b>' + msg + '</b><br>' +
      bi(['Par jour', 'Per day', 'Kwa siku']) + ' : 🥚 ' + C.fmt(income) + ' − 🌽 ' + C.fmt(feed) + ' − ' + bi(['autres', 'other', 'mengine']) + ' ' + C.fmt(other) + ' = <b>' + C.fmt(margin) + '</b><br>' +
      bi(['Par mois', 'Per month', 'Kwa mwezi']) + ' : <b>' + C.fmt(margin * 30) + '</b> · ' + bi(['Vente des poules', 'Selling the hens', 'Kuuza kuku']) + ' ≈ ' + C.fmt(v.hens * v.spent) + '</div>' +
      '<p class="hint">' + bi(['Estimation : 115 g d’aliment par poule et par jour, autres frais ≈ 30 % de l’aliment. Le prix des réformes est à vérifier au marché.', 'Estimate: 115 g feed per hen per day, other costs ≈ 30% of feed. Check the spent-hen price at the market.', 'Makadirio: 115 g za chakula kwa kuku kwa siku, gharama nyingine ≈ 30% ya chakula. Hakikisha bei ya kuku waliomaliza kutaga sokoni.']) + '</p>';
  }
};
