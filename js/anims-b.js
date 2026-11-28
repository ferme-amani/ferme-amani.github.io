/* Animations and calculators for the meat-chicken course (modules 101–112). Text is [fr, en, sw]. */

/* Growth of a broiler against the breed guide, with the usual selling window (35–49 days) */
ANIM.bgrowth = function () {
  var X = function (d) { return 30 + d * 5; }, Y = function (g) { return 170 - g / 30; };
  var pts = []; for (var d = 0; d <= 56; d += 2) pts.push(X(d).toFixed(1) + ',' + Y(C.bGuide(d).w).toFixed(1));
  var s = '<svg viewBox="0 0 320 210" class="asvg"><rect x="' + X(35) + '" y="20" width="' + (X(49) - X(35)) + '" height="150" fill="#e6f4ea"/>' +
    txt(X(42), 34, ['Vente', 'Selling', 'Kuuza'], { cls: 'sm b' }) +
    '<line x1="30" y1="170" x2="312" y2="170" stroke="#888"/><line x1="30" y1="20" x2="30" y2="170" stroke="#888"/>' +
    '<polyline points="' + pts.join(' ') + '" fill="none" stroke="#1f8a4c" stroke-width="4" stroke-dasharray="700" stroke-dashoffset="700"><animate attributeName="stroke-dashoffset" from="700" to="0" dur="4s" fill="freeze"/></polyline>';
  [7, 21, 35, 42].forEach(function (d, i) {
    var w = C.bGuide(d).w;
    s += '<circle cx="' + X(d) + '" cy="' + Y(w) + '" r="4" fill="#e07b00" opacity="0"><animate attributeName="opacity" from="0" to="1" begin="' + (0.6 + i * 0.8) + 's" dur=".3s" fill="freeze"/></circle>' +
      '<text x="' + (X(d) - 4) + '" y="' + (Y(w) - 8) + '" class="at sm" text-anchor="end" opacity="0">' + (w >= 1000 ? (w / 1000).toFixed(1).replace('.', I18N.lang === 'en' ? '.' : ',') + ' kg' : Math.round(w) + ' g') + '<animate attributeName="opacity" from="0" to="1" begin="' + (0.6 + i * 0.8) + 's" dur=".3s" fill="freeze"/></text>';
  });
  [0, 14, 28, 42, 56].forEach(function (d) { s += txt(X(d), 184, [d + ' j', d + ' d', 'siku ' + d], { cls: 'sm', a: d === 56 ? 'end' : 'middle' }); });
  s += txt(170, 202, ['Guide Cobb/Ross (conditions idéales)', 'Cobb/Ross guide (ideal conditions)', 'Mwongozo wa Cobb/Ross (hali bora)'], { cls: 'sm' });
  return wrap(s + '</svg>');
};

/* Brooding heat: what the chicks need, week by week (Ross handbook 2025, at chick level near the brooder) */
ANIM.btemp = function () {
  var steps = [[1, 32], [3, 30], [6, 28], [12, 26], [16, 25], [21, 23], [27, 20]];
  var s = '<svg viewBox="0 0 320 200" class="asvg">', bw = 38;
  steps.forEach(function (p, i) {
    var x = 14 + i * 43, h = (p[1] - 16) * 8, y = 160 - h, c = p[1] >= 30 ? '#d93030' : (p[1] >= 26 ? '#e07b00' : (p[1] >= 23 ? '#f2b230' : '#2e7bc4'));
    s += '<rect x="' + x + '" y="' + y + '" width="' + bw + '" height="' + h + '" rx="6" fill="' + c + '" opacity="0"><animate attributeName="opacity" from="0" to="1" begin="' + (i * 0.4) + 's" dur=".4s" fill="freeze"/></rect>' +
      '<text x="' + (x + bw / 2) + '" y="' + (y - 6) + '" class="at b" text-anchor="middle">' + p[1] + '°</text>' +
      txt(x + bw / 2, 176, [(i === 0 ? 'j ' : '') + p[0], (i === 0 ? 'd ' : '') + p[0], (i === 0 ? 's ' : '') + p[0]], { cls: 'sm' });
  });
  s += txt(160, 194, ['Âge (jours) · °C près de la source de chaleur', 'Age (days) · °C near the heat source', 'Umri (siku) · °C karibu na chanzo cha joto'], { cls: 'sm' });
  return wrap(s + '</svg>');
};

/* Feed phases: starter crumbs → grower → finisher (Cobb 2022) */
ANIM.bphases = function () {
  var X = function (d) { return 10 + d * 6.6; };
  var ph = [[0, 12, '#f2b230', ['Démarrage', 'Starter', 'Kuanzia'], ['miettes 21–22 %', 'crumbs 21–22%', 'chembechembe 21–22%']],
    [13, 28, '#e07b00', ['Croissance', 'Grower', 'Kukua'], ['granulés 19–20 %', 'pellets 19–20%', 'vidonge 19–20%']],
    [29, 45, '#b45f28', ['Finition', 'Finisher', 'Kumalizia'], ['granulés 17–19 %', 'pellets 17–19%', 'vidonge 17–19%']]];
  var s = '<svg viewBox="0 0 320 150" class="asvg">';
  ph.forEach(function (p, i) {
    var x = X(p[0]), w = X(p[1] + 1) - x - 3;
    s += '<rect x="' + x + '" y="40" width="' + w + '" height="56" rx="10" fill="' + p[2] + '" opacity="0"><animate attributeName="opacity" from="0" to="1" begin="' + (i * 0.7) + 's" dur=".5s" fill="freeze"/></rect>' +
      '<text x="' + (x + w / 2) + '" y="64" class="at w b" text-anchor="middle">' + esc(bi(p[3])) + '</text><text x="' + (x + w / 2) + '" y="82" class="at w sm" text-anchor="middle">' + esc(bi(p[4])) + '</text>' +
      txt(x + 2, 114, [p[0] + ' j', 'd ' + p[0], 'siku ' + p[0]], { cls: 'sm', a: 'start' });
  });
  s += txt(160, 26, ['Protéines (%) : beaucoup au début, moins à la fin', 'Protein (%): high at the start, lower at the end', 'Protini (%): nyingi mwanzoni, kidogo mwishoni'], { cls: 'sm' });
  s += txt(160, 138, ['Ne changez pas d’aliment d’un coup : mélangez 2–3 jours', 'Do not switch feed suddenly: mix for 2–3 days', 'Usibadilishe chakula ghafla: changanya siku 2–3'], { cls: 'sm' });
  return wrap(s + '</svg>');
};

/* One batch from start to finish, then the house rests (all in, all out) */
ANIM.bcycle = function () {
  var parts = [[14, '#9aa39a', '🧹', ['Nettoyer, vide', 'Clean, empty', 'Safisha, tupu']], [14, '#d93030', '🔥', ['Démarrage', 'Brooding', 'Kulea']], [21, '#1f8a4c', '🐔', ['Croissance', 'Growing', 'Kukua']], [7, '#e07b00', '💰', ['Vente', 'Selling', 'Kuuza']]];
  var total = 56, x = 10, W = 300, s = '<svg viewBox="0 0 320 130" class="asvg">';
  parts.forEach(function (p) {
    var w = p[0] / total * W;
    s += '<rect x="' + x + '" y="40" width="' + (w - 2) + '" height="40" rx="8" fill="' + p[1] + '"/><text x="' + (x + w / 2) + '" y="66" text-anchor="middle" font-size="18">' + p[2] + '</text>' +
      txt(x + w / 2, 98, p[3], { cls: 'sm' }) + txt(x + w / 2, 112, [p[0] + ' j', p[0] + ' d', 'siku ' + p[0]], { cls: 'sm muted' });
    x += w;
  });
  s += '<circle cx="10" cy="32" r="6" fill="#111"><animate attributeName="cx" from="10" to="308" dur="6s" repeatCount="indefinite"/></circle>';
  s += txt(160, 20, ['≈ 8 semaines par bande → 6 bandes par an', '≈ 8 weeks per batch → 6 batches a year', '≈ wiki 8 kwa kundi → makundi 6 kwa mwaka'], { cls: 'sm b' });
  return wrap(s + '</svg>');
};

/* ---------- calculators ---------- */
function bActive() { var f = DB.all('flocks').filter(function (x) { return C.isB(x) && x.status !== 'closed'; })[0]; return f; }
function cuL() { return ' (' + C.sym() + ')'; }
function bField(k, l, v, mode) { return '<div class="field"><label>' + bi(l) + '</label><input type="number" inputmode="' + (mode || 'decimal') + '" data-in="' + k + '" value="' + v + '"></div>'; }

/* Cost of one chicken and the lowest price that still pays */
CALC.bcost = {
  html: function () {
    var chick = lastPrice('b_doc') || usd(1.2), bag = lastPrice('feed_b_grower') || lastPrice('feed_b_starter') || usd(32);
    return '<div class="card calc" data-calc="bcost"><h3>🧮 ' + bi(['Combien coûte un poulet ?', 'What does one chicken cost?', 'Kuku mmoja anagharimu kiasi gani?']) + '</h3>' +
      '<div class="row2">' + bField('chick', ['Poussin' + cuL(), 'Chick' + cuL(), 'Kifaranga' + cuL()], money0(chick)) + bField('bag', ['Sac d’aliment 50 kg' + cuL(), 'Feed bag 50 kg' + cuL(), 'Gunia la chakula kg 50' + cuL()], money0(bag)) + '</div>' +
      '<div class="row2">' + bField('kg', ['Poids vivant à la vente (kg)', 'Live weight at sale (kg)', 'Uzito hai wa kuuza (kg)'], 2) + bField('fcr', ['Indice de consommation', 'Feed conversion', 'Ubadilishaji wa chakula'], 2) + '</div>' +
      '<div class="row2">' + bField('other', ['Autres frais par poulet' + cuL(), 'Other costs per chicken' + cuL(), 'Gharama nyingine kwa kuku' + cuL()], money0(usd(0.6))) + bField('mort', ['Morts (%)', 'Deaths (%)', 'Vifo (%)'], 8, 'numeric') + '</div><div class="calc-res"></div></div>';
  },
  run: function (v) {
    var feed = v.kg * v.fcr * 1.03 / 50 * v.bag, perSold = (v.chick + feed + v.other) / Math.max(0.01, 1 - v.mort / 100);
    var mkt = lastPrice('b_live_bird');
    return '<div class="live st-green"><b>' + bi(['Coût par poulet vendu', 'Cost per chicken sold', 'Gharama kwa kuku anayeuzwa']) + ' : ' + C.fmt(perSold) + '</b><br>' +
      bi(['dont aliment', 'of which feed', 'ambapo chakula']) + ' ' + C.fmt(feed) + ' (' + C.pct(feed / (v.chick + feed + v.other) * 100) + ') · ' + bi(['par kg vivant', 'per kg live', 'kwa kg hai']) + ' ' + C.fmt(perSold / (v.kg || 1)) + '<br>' +
      bi(['Prix minimum (+20 %)', 'Minimum price (+20%)', 'Bei ya chini (+20%)']) + ' : <b>' + C.fmt(perSold * 1.2) + '</b></div>' +
      (mkt ? '<div class="live ' + (mkt < perSold ? 'st-red' : (mkt < perSold * 1.2 ? 'st-orange' : 'st-green')) + '">' + bi(['Dernier prix du marché noté', 'Last market price recorded', 'Bei ya mwisho ya soko']) + ' : <b>' + C.fmt(mkt) + '</b></div>' : '') +
      '<p class="hint">' + bi(['Les morts comptent : leurs poussins et leur aliment sont payés par les poulets vendus.', 'Deaths count: their chicks and feed are paid for by the chickens you sell.', 'Vifo vinahesabiwa: vifaranga na chakula chao vinalipwa na kuku wanaouzwa.']) + '</p>';
  }
};

/* Sell now, or keep one more week? */
CALC.bsellwait = {
  html: function () {
    var f = bActive(), s = f ? C.bStats(f) : null, age = s ? s.age : 38, birds = s ? s.alive : 150, w = s && s.lw ? s.lw.avgG / 1000 : C.bGuide(age).w / 1000 * 0.85;
    var pk = lastPrice('b_live_kg') || usd(3.5), bag = lastPrice('feed_b_finisher') || usd(32);
    return '<div class="card calc" data-calc="bsellwait"><h3>🧮 ' + bi(['Vendre maintenant ou attendre une semaine ?', 'Sell now or wait one more week?', 'Kuuza sasa au kusubiri wiki moja?']) + '</h3>' +
      '<div class="row2">' + bField('age', ['Âge (jours)', 'Age (days)', 'Umri (siku)'], age, 'numeric') + bField('birds', ['Poulets', 'Chickens', 'Kuku'], birds, 'numeric') + '</div>' +
      '<div class="row2">' + bField('w', ['Poids moyen (kg)', 'Average weight (kg)', 'Uzito wa wastani (kg)'], Math.round(w * 100) / 100) + bField('pk', ['Prix par kg vivant' + cuL(), 'Price per kg live' + cuL(), 'Bei kwa kg hai' + cuL()], money0(pk)) + '</div>' +
      '<div class="row2">' + bField('bag', ['Sac d’aliment 50 kg' + cuL(), 'Feed bag 50 kg' + cuL(), 'Gunia la chakula kg 50' + cuL()], money0(bag)) + '<div class="field"></div></div><div class="calc-res"></div></div>';
  },
  run: function (v) {
    var g0 = C.bGuide(v.age), g1 = C.bGuide(v.age + 7), k = g0.w ? (v.w * 1000) / g0.w : 1;   // her birds compared with the guide
    var gain = (g1.w - g0.w) * k / 1000, feedKg = (g1.cum - g0.cum) * Math.max(0.85, k) / 1000;
    var alive = v.birds * 0.99;   // about 1% may die in a week near the end (estimate)
    var extraIn = alive * (v.w + gain) * v.pk - v.birds * v.w * v.pk, extraFeed = v.birds * feedKg / 50 * v.bag, net = extraIn - extraFeed;
    var st = net > 0 ? 'st-green' : 'st-orange';
    return '<div class="live ' + st + '"><b>' + (net > 0 ? bi(['Attendre une semaine rapporte encore', 'Waiting one week still pays', 'Kusubiri wiki moja bado kunalipa']) : bi(['Vendez maintenant : la semaine de plus coûte plus qu’elle ne rapporte', 'Sell now: the extra week costs more than it brings', 'Uza sasa: wiki ya ziada inagharimu kuliko inavyoleta'])) + '</b><br>' +
      '+ ' + C.num(gain * 1000) + ' g ' + bi(['par poulet', 'per chicken', 'kwa kuku']) + ' · ' + bi(['ventes', 'sales', 'mauzo']) + ' +' + C.fmt(extraIn) + ' · ' + bi(['aliment', 'feed', 'chakula']) + ' −' + C.fmt(extraFeed) + ' = <b>' + C.fmt(net) + '</b></div>' +
      '<p class="hint">' + bi(['Estimation avec le guide de la race, ajustée à vos poids, et ≈ 1 % de morts. À Bukavu (altitude), les gros poulets risquent plus l’ascite : ne visez pas des poids très lourds.', 'Estimate from the breed guide, adjusted to your weights, with ≈ 1% deaths. In Bukavu (altitude), heavy birds are more at risk of ascites: do not aim for very heavy weights.', 'Makadirio kwa mwongozo wa mbegu, yamerekebishwa kwa uzito wako, na vifo ≈ 1%. Bukavu (mwinuko), kuku wazito wako hatarini zaidi kwa ascites: usilenge uzito mkubwa sana.']) + '</p>';
  }
};

/* Water needed per day (Ross 2025: ≈ 1.6–1.8 L per kg of feed at 21 °C, +6.5 % per °C above) */
CALC.bwater = {
  html: function () {
    var f = bActive(), s = f ? C.bStats(f) : null;
    return '<div class="card calc" data-calc="bwater"><h3>🧮 ' + bi(['Combien d’eau par jour ?', 'How much water per day?', 'Maji kiasi gani kwa siku?']) + '</h3>' +
      '<div class="row2">' + bField('birds', ['Poulets', 'Chickens', 'Kuku'], s ? s.alive : 150, 'numeric') + bField('age', ['Âge (jours)', 'Age (days)', 'Umri (siku)'], s ? s.age : 14, 'numeric') + '</div>' +
      '<div class="row2">' + bField('temp', ['Température l’après-midi (°C)', 'Afternoon temperature (°C)', 'Joto la mchana (°C)'], 24, 'numeric') + '<div class="field"></div></div><div class="calc-res"></div></div>';
  },
  run: function (v) {
    var feedKg = v.birds * C.bGuide(v.age).day / 1000, L = feedKg * 1.7 * (1 + Math.max(0, v.temp - 21) * 0.065);
    return '<div class="live st-green"><b>💧 ≈ ' + C.num(L) + ' L ' + bi(['par jour', 'per day', 'kwa siku']) + '</b> (' + C.num(L / Math.max(1, v.birds) * 1000) + ' mL ' + bi(['par poulet', 'per chicken', 'kwa kuku']) + ')<br>' +
      bi(['soit', 'that is', 'yaani']) + ' ≈ ' + C.num(L / 20, 1) + ' ' + bi(['bidons de 20 L', 'jerrycans of 20 L', 'madumu ya lita 20']) + '</div><p class="hint">' + bi(['Estimation (guide Ross). Donnez toujours un peu plus : un poulet sans eau arrête de manger.', 'Estimate (Ross guide). Always give a bit more: a chicken without water stops eating.', 'Makadirio (mwongozo wa Ross). Toa zaidi kidogo kila wakati: kuku asiye na maji anaacha kula.']) + '</p>';
  }
};

/* ---------- sources for the meat-chicken course ---------- */
SRC.cobb = 'Cobb-Vantress (2022). Cobb500 Broiler Performance & Nutrition Supplement. cobbgenetics.com';
SRC.ross = 'Aviagen (2022). Ross 308 Broiler Performance Objectives. aviagen.com';
SRC.rossHB = 'Aviagen (2025). Ross Broiler Management Handbook. aviagen.com';
SRC.rossBio = 'Aviagen. Ross Best Practice: Biosecurity (cleaning, disinfection, downtime between flocks). aviagen.com';
SRC.msdAscites = 'MSD Veterinary Manual – Ascites syndrome in poultry (altitude above 900 m). msdvetmanual.com';
SRC.msdVax = 'MSD Veterinary Manual – Vaccination program for broilers (table). msdvetmanual.com';
SRC.msdDis = 'MSD Veterinary Manual – Infectious bursal disease (Gumboro); Coccidiosis in poultry. msdvetmanual.com';
SRC.upAscites = 'University of Pretoria – Ascites in four commercial broiler strains at 1 350 m altitude (South Africa). repository.up.ac.za';
SRC.faoProc = 'FAO (1992). Small-scale poultry processing. Animal Production and Health Paper 98. fao.org';
SRC.umnProc = 'University of Minnesota Extension – Home processing of poultry (feed removal 6–8 h before slaughter). extension.umn.edu';
SRC.bukavu26 = 'Bishamamba & Masumbuko (2026). Survey of 60 poultry farmers in Bukavu. Journal of Applied Biosciences 216.';
SRC.tz24 = 'Small-scale broiler farms in Dodoma, Tanzania: 140 farms, birds sold at ≈ 2.0 kg live. Heliyon (2024).';
SRC.zm25 = 'Backyard broiler farmers in Zambia (444 farmers): 7.6 % mortality per batch, 6.3 batches a year. Frontiers in Sustainable Food Systems (2025).';
SRC.mopani = 'Broiler production costs in Mopani district, South Africa (86 farmers): feed ≈ 70.6 % of costs (2016). ageconsearch.umn.edu';
SRC.ilri = 'ILRI – Farm performance testing of tropically adaptable chicken strains (Sasso, Kuroiler…) in Ethiopia, Nigeria and Tanzania. ilri.org';
SRC.lrrd = 'Kuroiler chickens in Ugandan villages: males 2.6 kg at 25 weeks vs 1.6 kg for local birds. Livestock Research for Rural Development 27(9), 2015.';
SRC.kenyaVax = 'Broiler vaccination trial, Kenya (Newcastle + bronchitis day 7, Gumboro day 14). FAO AGRIS record.';
SRC.rwPrice = 'The New Times (Rwanda), 2025: farm-gate broiler price RWF 2 500–2 800/kg vs production cost RWF 3 200–3 500/kg; broiler feed RWF 760 → 860/kg.';
SRC.residues = 'Drug withdrawal periods: only 31.1 % of broiler farmers in Kumasi (Ghana) respected them (One Health Pan African Medical Journal); drug residues in 76.4 % of broiler meat samples in Zanzibar (J. Life Sci. Biomed. Eng., 2014).';
SRC.iita = 'IITA – Poultry business boom in Burundi under the AID-I-GLR project (Sasso chicks imported). iita.org';
