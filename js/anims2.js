/* Animations for modules 6–11 + small in-lesson calculators. */

/* Generic step-by-step strip: the active step lights up in turn. b.items = [[emoji, [fr,en]], ...] */
ANIM.steps = function (b) {
  var items = b.items || [], n = items.length, cols = Math.min(n, 3), rows = Math.ceil(n / cols);
  var W = 320, cw = W / cols, max = Math.floor((cw - 12) / 6.2);
  /* wrap every label first, so the boxes are tall enough for the longest one (nothing is cut off) */
  var wrapped = items.map(function (it) {
    /* glossary links and bold marks are not clickable inside the drawing: show the plain words */
    var plain = bi(it[1]).replace(/\{\{([a-z_]+)\|([^}]+)\}\}/g, '$2').replace(/\{\{([a-z_]+)\}\}/g, function (_, k) { return GLOSSARY[k] ? bi(GLOSSARY[k].t) : k; }).replace(/\*\*/g, '');
    var lines = [''];
    plain.split(' ').forEach(function (wd) { if ((lines[lines.length - 1] + ' ' + wd).trim().length > max) lines.push(wd); else lines[lines.length - 1] = (lines[lines.length - 1] + ' ' + wd).trim(); });
    return lines;
  });
  var maxL = Math.max.apply(null, wrapped.map(function (l) { return l.length; }).concat([4]));
  var ch = 70 + maxL * 11, H = rows * ch + 6, dur = n * 1.6;
  var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" class="asvg">';
  items.forEach(function (it, i) {
    var x = (i % cols) * cw + 6, y = Math.floor(i / cols) * ch + 4, w = cw - 12, h = ch - 10;
    var on = (i / n).toFixed(3), off = ((i + 1) / n).toFixed(3);
    s += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12" fill="#fff" stroke="#e1e3dd" stroke-width="3">' +
      '<animate attributeName="stroke" values="#e1e3dd;#1f8a4c;#e1e3dd;#e1e3dd" keyTimes="0;' + on + ';' + off + ';1" calcMode="discrete" dur="' + dur + 's" repeatCount="indefinite"/></rect>' +
      '<circle cx="' + (x + 14) + '" cy="' + (y + 14) + '" r="10" fill="#1f8a4c"/><text x="' + (x + 14) + '" y="' + (y + 18) + '" text-anchor="middle" class="at w b">' + (i + 1) + '</text>' +
      '<text x="' + (x + w / 2) + '" y="' + (y + 46) + '" text-anchor="middle" font-size="26">' + it[0] + '</text>';
    wrapped[i].forEach(function (l, li) { s += '<text x="' + (x + w / 2) + '" y="' + (y + 64 + li * 11) + '" text-anchor="middle" class="at sm">' + esc(l) + '</text>'; });
  });
  return wrap(s + '</svg>');
};

/* Weighing 10 pullets: most should be within ±10 % of the average (uniformity) */
ANIM.uniformity = function () {
  var w = [1.28, 1.36, 1.41, 1.44, 1.46, 1.47, 1.50, 1.52, 1.55, 1.70], avg = w.reduce(function (a, b) { return a + b; }) / w.length;
  var X = function (v) { return 30 + (v - 1.1) / 0.75 * 270; };
  var s = '<svg viewBox="0 0 320 190" class="asvg">' +
    '<rect x="' + X(avg * 0.9) + '" y="20" width="' + (X(avg * 1.1) - X(avg * 0.9)) + '" height="120" fill="#e3f4e9"/>' +
    txt((X(avg * 0.9) + X(avg * 1.1)) / 2, 16, ['± 10 % de la moyenne', '± 10% of average', '± 10% ya wastani'], { cls: 'sm g' }) +
    '<line x1="' + X(avg) + '" x2="' + X(avg) + '" y1="20" y2="140" stroke="#1f8a4c" stroke-dasharray="4 3"/>';
  w.forEach(function (v, i) {
    var inside = v >= avg * 0.9 && v <= avg * 1.1, y = 130 - (i % 4) * 26;
    s += '<g opacity="0">' + hen(X(v), y, .7) + '<animate attributeName="opacity" from="0" to="1" begin="' + (i * 0.35) + 's" dur=".3s" fill="freeze"/></g>' +
      '<circle cx="' + X(v) + '" cy="' + (y + 18) + '" r="3" fill="' + (inside ? '#1f8a4c' : '#c62828') + '"/>';
  });
  [1.2, 1.4, 1.6, 1.8].forEach(function (v) { s += '<line x1="' + X(v) + '" x2="' + X(v) + '" y1="150" y2="155" stroke="#888"/>' + txt(X(v), 167, [v.toFixed(1) + ' kg', v.toFixed(1) + ' kg', v.toFixed(1) + ' kg'], { cls: 'sm' }); });
  s += '<line x1="20" x2="310" y1="150" y2="150" stroke="#888"/>' + txt(160, 184, ['8 sur 10 dans la zone verte = 80 % : bon lot', '8 of 10 in the green zone = 80%: a good flock', '8 kati ya 10 eneo la kijani = 80%: kundi zuri'], { cls: 'b' });
  return wrap(s + '</svg>');
};

/* 24-hour light clock: daylight ≈ 06–18 h near the equator + lamp to reach 16 h */
ANIM.lightclock = function () {
  var cx = 110, cy = 100, r = 70;
  function arc(h1, h2, col, w) {
    var a1 = (h1 / 24) * 2 * Math.PI - Math.PI / 2, a2 = (h2 / 24) * 2 * Math.PI - Math.PI / 2, big = (h2 - h1) > 12 ? 1 : 0;
    return '<path d="M' + (cx + r * Math.cos(a1)).toFixed(1) + ',' + (cy + r * Math.sin(a1)).toFixed(1) + ' A' + r + ',' + r + ' 0 ' + big + ' 1 ' + (cx + r * Math.cos(a2)).toFixed(1) + ',' + (cy + r * Math.sin(a2)).toFixed(1) + '" fill="none" stroke="' + col + '" stroke-width="' + (w || 18) + '"/>';
  }
  var s = '<svg viewBox="0 0 320 200" class="asvg">' + arc(0, 23.99, '#2b3a55') + arc(6, 18, '#f2b230') + arc(4, 6, '#e07b00') + arc(18, 20, '#e07b00');
  [0, 6, 12, 18].forEach(function (h) { var a = h / 24 * 2 * Math.PI - Math.PI / 2; s += txt((cx + (r + 22) * Math.cos(a)).toFixed(1), (cy + (r + 22) * Math.sin(a) + 4).toFixed(1), [h + 'h', h + 'h', h + 'h'], { cls: 'sm' }); });
  s += '<line x1="' + cx + '" y1="' + cy + '" x2="' + cx + '" y2="' + (cy - r + 12) + '" stroke="#1d2320" stroke-width="3" stroke-linecap="round"><animateTransform attributeName="transform" type="rotate" from="0 ' + cx + ' ' + cy + '" to="360 ' + cx + ' ' + cy + '" dur="12s" repeatCount="indefinite"/></line><circle cx="' + cx + '" cy="' + cy + '" r="5" fill="#1d2320"/>';
  s += '<rect x="215" y="40" width="14" height="14" rx="3" fill="#f2b230"/>' + txt(234, 51, ['Soleil ≈ 12 h', 'Sun ≈ 12 h', 'Jua ≈ 12 h'], { a: 'start', cls: 'sm' }) +
    '<rect x="215" y="65" width="14" height="14" rx="3" fill="#e07b00"/>' + txt(234, 76, ['Lampe + 4 h', 'Lamp + 4 h', 'Taa + 4 h'], { a: 'start', cls: 'sm' }) +
    '<rect x="215" y="90" width="14" height="14" rx="3" fill="#2b3a55"/>' + txt(234, 101, ['Nuit (repos)', 'Night (rest)', 'Usiku (pumziko)'], { a: 'start', cls: 'sm' }) +
    txt(262, 135, ['= 16 h de lumière', '= 16 h of light', '= 16 h za mwanga'], { cls: 'b' }) + txt(262, 150, ['(maximum)', '(maximum)', '(juu kabisa)'], { cls: 'sm' });
  return wrap(s + '</svg>');
};

/* Feed by age */
ANIM.feedstages = function () {
  var X = function (wk) { return 20 + wk * 13.5; };
  var seg = function (a, b, col, lab, emo, d) {
    return '<rect x="' + X(a) + '" y="70" height="30" fill="' + col + '" width="0"><animate attributeName="width" from="0" to="' + (X(b) - X(a)) + '" begin="' + d + 's" dur="1s" fill="freeze"/></rect>' +
      '<text x="' + ((X(a) + X(b)) / 2) + '" y="55" text-anchor="middle" font-size="22">' + emo + '</text>' + txt((X(a) + X(b)) / 2, 118, lab, { cls: 'b' });
  };
  var s = '<svg viewBox="0 0 320 175" class="asvg">' + seg(0, 7, '#ffd84a', ['Poussin', 'Starter', 'Vifaranga'], '🐣', 0) + seg(7, 16.5, '#9fd3b2', ['Croissance', 'Grower', 'Ukuaji'], '🐥', 1) + seg(16.5, 21, '#c9774a', ['Ponte', 'Layer', 'Kutaga'], '🐔', 2);
  [0, 6, 8, 16, 18, 21].forEach(function (w) { s += '<line x1="' + X(w) + '" x2="' + X(w) + '" y1="100" y2="106" stroke="#888"/>' + txt(X(w), 140, [String(w), String(w), String(w)], { cls: 'sm' }); });
  s += txt(300, 160, ['semaines (passages selon l’étiquette)', 'weeks (switch dates per the label)', 'wiki (badilisha kufuata lebo)'], { a: 'end', cls: 'sm' });
  return wrap(s + '</svg>');
};

/* Farm map: dirty zone outside, footbath at the single gate, clean zone inside */
ANIM.biosec = function () {
  var path = 'M10,170 H140 V130 H160 V95';
  var s = '<svg viewBox="0 0 320 200" class="asvg">' +
    '<rect x="2" y="2" width="316" height="196" rx="10" fill="#fde4e4" opacity=".6"/>' + txt(60, 20, ['Zone sale', 'Dirty zone', 'Eneo chafu'], { cls: 'b r' }) +
    '<text x="20" y="60" font-size="20">🐓🦆</text><text x="20" y="110" font-size="20">🚚</text><text x="250" y="190" font-size="18">🏪</text>' + txt(255, 160, ['marché', 'market', 'soko'], { cls: 'sm' }) +
    '<rect x="100" y="30" width="160" height="110" rx="8" fill="#e3f4e9" stroke="#1f8a4c" stroke-width="4" stroke-dasharray="8 4"/>' + txt(215, 48, ['Zone propre', 'Clean zone', 'Eneo safi'], { cls: 'b g' }) +
    '<rect x="160" y="60" width="80" height="45" rx="4" fill="#fff" stroke="#6b746f" stroke-width="2"/>' + hen(185, 85, .55) + hen(215, 88, .55, true) +
    '<rect x="135" y="128" width="30" height="16" rx="3" fill="#2e7bc4"/>' + txt(150, 158, ['pédiluve', 'footbath', 'bafu la miguu'], { cls: 'sm' }) +
    '<path d="' + path + '" fill="none" stroke="#999" stroke-dasharray="3 4"/>' +
    '<text font-size="18">🚶<animateMotion dur="6s" repeatCount="indefinite" path="' + path + '"/></text>';
  for (var i = 0; i < 3; i++) s += '<circle r="4" fill="#c62828"><animateMotion dur="6s" begin="' + (i * 0.25) + 's" repeatCount="indefinite" keyPoints="0;0.62;0.62" keyTimes="0;0.6;1" calcMode="linear" path="' + path + '"/><animate attributeName="opacity" values="1;1;0;0" keyTimes="0;0.58;0.62;1" dur="6s" begin="' + (i * 0.25) + 's" repeatCount="indefinite"/></circle>';
  return wrap(s + txt(160, 195, ['Les microbes restent au pédiluve', 'Germs stay at the footbath', 'Vijidudu vinabaki kwenye bafu la miguu'], { cls: 'sm' }) + '</svg>');
};

/* ---------- in-lesson calculators (block {t:'calc', k:'...'}) ---------- */
var CALC = {};
CALC.vaxwater = {
  html: function () {
    var f = C.activeFlocks()[0], birds = f ? C.alive(f) : 300, age = f ? C.ageDays(f) : 21;
    return '<div class="card calc" data-calc="vaxwater"><h3>🧮 ' + bi(['Combien d’eau pour le vaccin ?', 'How much water for the vaccine?', 'Maji kiasi gani kwa chanjo?']) + '</h3>' +
      '<div class="row2"><div class="field"><label>' + bi(['Nombre d’oiseaux', 'Number of birds', 'Idadi ya kuku']) + '</label><input type="number" inputmode="numeric" data-in="birds" value="' + birds + '"></div>' +
      '<div class="field"><label>' + bi(['Âge (jours)', 'Age (days)', 'Umri (siku)']) + '</label><input type="number" inputmode="numeric" data-in="age" value="' + age + '"></div></div><div class="calc-res"></div></div>';
  },
  run: function (v) {
    var L = Math.min(v.age, 40) * v.birds / 1000, milk = L * 2.5, vials = Math.ceil(v.birds / 1000);
    return '<div class="live st-green"><b>💧 ≈ ' + L.toFixed(1) + ' L</b> ' + bi(['d’eau propre, sans chlore', 'of clean, chlorine-free water', 'ya maji safi, bila klorini']) + '<br>🥛 ≈ ' + Math.round(milk) + ' g ' + bi(['de lait écrémé en poudre', 'of skimmed milk powder', 'ya unga wa maziwa bila mafuta']) +
      '<br>💉 ' + vials + ' ' + bi(['flacon(s) de 1 000 doses', 'vial(s) of 1,000 doses', 'chupa ya dozi 1,000']) + '</div><p class="hint">' + bi(['Règle courante des fabricants : 1 litre pour 1 000 oiseaux par jour d’âge, au maximum 40 L pour 1 000. C’est l’eau bue en 1–2 heures. Suivez toujours la notice du vaccin.', 'Common makers’ rule: 1 litre per 1,000 birds per day of age, at most 40 L per 1,000. That is what they drink in 1–2 hours. Always follow the vaccine leaflet.', 'Kanuni ya kawaida ya watengenezaji: lita 1 kwa kuku 1,000 kwa kila siku ya umri, si zaidi ya 40 L kwa kuku 1,000. Ni maji wanayokunywa kwa saa 1–2. Fuata daima karatasi ya maelekezo ya chanjo.']) + '</p>';
  }
};
CALC.water = {
  html: function () {
    var birds = C.activeFlocks().reduce(function (s, f) { return s + C.alive(f); }, 0) || 300;
    return '<div class="card calc" data-calc="water"><h3>🧮 ' + bi(['Combien d’eau par jour ?', 'How much water per day?', 'Maji kiasi gani kwa siku?']) + '</h3>' +
      '<div class="row2"><div class="field"><label>' + bi(['Pondeuses', 'Layers', 'Kuku wa mayai']) + '</label><input type="number" inputmode="numeric" data-in="birds" value="' + birds + '"></div>' +
      '<div class="field"><label>' + bi(['Il fait chaud ?', 'Is it hot?', 'Kuna joto?']) + '</label><select data-in="hot"><option value="0">' + bi(['Non', 'No', 'Hapana']) + '</option><option value="1">' + bi(['Oui (>30 °C)', 'Yes (>30 °C)', 'Ndiyo (>30 °C)']) + '</option></select></div></div><div class="calc-res"></div></div>';
  },
  run: function (v) {
    var L = v.birds * 0.115 * 2 * (v.hot ? 1.5 : 1);
    return '<div class="live st-green"><b>💧 ≈ ' + Math.round(L) + ' L ' + bi(['par jour', 'per day', 'kwa siku']) + '</b> (' + Math.ceil(L / 20) + ' ' + bi(['bidons de 20 L', 'jerrycans of 20 L', 'madumu ya 20 L']) + ')</div><p class="hint">' + bi(['Estimation : une poule boit environ 2 fois le poids de l’aliment qu’elle mange, et bien plus quand il fait chaud.', 'Estimate: a hen drinks about 2 times the weight of feed she eats, and much more when hot.', 'Makadirio: kuku anakunywa karibu mara 2 ya uzito wa chakula anachokula, na zaidi sana kukiwa na joto.']) + '</p>';
  }
};
function runCalc(box) {
  var k = box.getAttribute('data-calc'), v = {};
  UI.$$('[data-in]', box).forEach(function (el) { v[el.getAttribute('data-in')] = +el.value || 0; });
  box.querySelector('.calc-res').innerHTML = CALC[k].run(v);
}
document.addEventListener('input', function (e) { var box = e.target.closest('[data-calc]'); if (box) runCalc(box); });
document.addEventListener('change', function (e) { var box = e.target.closest('[data-calc]'); if (box) runCalc(box); });
