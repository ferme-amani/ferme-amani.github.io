/* Lightweight lesson animations: inline SVG + SMIL/CSS. No images, no video (a few KB each). */
var ANIM = {};

function hen(x, y, s, flip) {
  s = s || 1;
  return '<g transform="translate(' + x + ',' + y + ') scale(' + (flip ? -s : s) + ',' + s + ')">' +
    '<ellipse cx="0" cy="0" rx="14" ry="10" fill="#b45f28"/><path d="M-12,-2 L-22,-12 L-18,4 Z" fill="#8a4518"/>' +
    '<circle cx="11" cy="-9" r="6.5" fill="#b45f28"/><path d="M17,-10 L22,-8 L17,-6 Z" fill="#f2b230"/>' +
    '<path d="M8,-15 q2,-5 4,0 q2,-5 4,0" fill="#d93030"/><circle cx="13" cy="-10" r="1.2" fill="#111"/>' +
    '<line x1="-3" y1="9" x2="-3" y2="15" stroke="#f2b230" stroke-width="2"/><line x1="4" y1="9" x2="4" y2="15" stroke="#f2b230" stroke-width="2"/></g>';
}
function wrap(svg, buttons) { return '<div class="anim-in">' + (buttons || '') + svg + '</div>'; }
function txt(x, y, s, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '" class="at' + (o.cls ? ' ' + o.cls : '') + '" text-anchor="' + (o.a || 'middle') + '">' + esc(bi(s)) + '</text>'; }

/* 1. How the business makes money: feed → hen → eggs → cash → feed */
ANIM.money = function () {
  var path = 'M70,48 H250 Q272,48 272,70 V130 Q272,152 250,152 H70 Q48,152 48,130 V70 Q48,48 70,48 Z';
  var dots = [0, 1.5, 3, 4.5].map(function (b) {
    return '<circle r="5" fill="#1f8a4c"><animateMotion dur="6s" begin="' + b + 's" repeatCount="indefinite" path="' + path + '"/></circle>';
  }).join('');
  var node = function (x, y, emo, lab) { return '<g><circle cx="' + x + '" cy="' + y + '" r="27" fill="#fff" stroke="#1f8a4c" stroke-width="3"/><text x="' + x + '" y="' + (y + 9) + '" text-anchor="middle" font-size="26">' + emo + '</text>' + txt(x, y + (y < 100 ? -34 : 46), lab) + '</g>'; };
  return wrap('<svg viewBox="0 0 320 210" class="asvg"><path d="' + path + '" fill="none" stroke="#cfe8d8" stroke-width="6"/>' + dots +
    node(48, 48, '🌽', ['1. Aliment', '1. Feed', '1. Chakula']) + node(272, 48, '🐔', ['2. Poule', '2. Hen', '2. Kuku']) +
    node(272, 152, '🥚', ['3. Œufs', '3. Eggs', '3. Mayai']) + node(48, 152, '💵', ['4. Argent', '4. Money', '4. Pesa']) +
    txt(160, 105, ['On rachète de l’aliment', 'We buy feed again', 'Tunanunua chakula tena'], { cls: 'sm' }) + txt(160, 120, ['avec l’argent des œufs', 'with the egg money', 'kwa pesa ya mayai'], { cls: 'sm' }) + '</svg>');
};

/* 2. Break-even: money goes down at the start, comes back up with eggs */
ANIM.breakeven = function () {
  var d = 'M30,70 L60,150 L95,165 L130,150 L300,25';
  return wrap('<svg viewBox="0 0 320 200" class="asvg">' +
    '<line x1="30" y1="70" x2="305" y2="70" stroke="#888" stroke-dasharray="4 3"/>' + txt(306, 66, ['0', '0', '0'], { a: 'end', cls: 'sm' }) +
    '<rect x="30" y="70" width="275" height="110" fill="#fde4e4" opacity=".6"/><rect x="30" y="10" width="275" height="60" fill="#e3f4e9" opacity=".7"/>' +
    txt(300, 175, ['Argent perdu', 'Money lost', 'Pesa iliyopotea'], { a: 'end', cls: 'sm r' }) + txt(300, 22, ['Bénéfice', 'Profit', 'Faida'], { a: 'end', cls: 'sm g' }) +
    '<path d="' + d + '" fill="none" stroke="#1f8a4c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="420" stroke-dashoffset="420">' +
    '<animate attributeName="stroke-dashoffset" from="420" to="0" dur="4s" fill="freeze" repeatCount="indefinite"/></path>' +
    '<circle cx="190" cy="70" r="7" fill="#f2b230" opacity="0"><animate attributeName="opacity" values="0;0;1;1" keyTimes="0;.6;.65;1" dur="4s" repeatCount="indefinite"/></circle>' +
    txt(190, 92, ['Point mort', 'Break-even', 'Mtaji umerudi'], { cls: 'b' }) +
    txt(70, 190, ['Achat oiseaux, poulailler', 'Birds, house', 'Kuku, banda'], { cls: 'sm' }) + txt(240, 190, ['Vente des œufs →', 'Selling eggs →', 'Kuuza mayai →'], { cls: 'sm' }) + '</svg>');
};

/* 3. Day-old chicks vs point-of-lay pullets: when do eggs start? */
ANIM.timeline = function () {
  var X = function (w) { return 20 + w * 9.5; };
  var bar = function (y, from, grey, lab) {
    return '<rect x="' + X(from) + '" y="' + y + '" height="24" rx="5" fill="#cfd4cc" width="0"><animate attributeName="width" from="0" to="' + (X(grey) - X(from)) + '" dur="2.5s" fill="freeze"/></rect>' +
      '<rect x="' + X(grey) + '" y="' + y + '" height="24" rx="5" fill="#f2b230" width="0"><animate attributeName="width" from="0" to="' + (X(30) - X(grey)) + '" begin="2.5s" dur="1.5s" fill="freeze"/></rect>' +
      txt(X(from), y - 6, lab, { a: 'start', cls: 'b' });
  };
  var ticks = [0, 6, 12, 18, 24, 30].map(function (w) { return '<line x1="' + X(w) + '" x2="' + X(w) + '" y1="150" y2="156" stroke="#888"/>' + txt(X(w), 168, [String(w), String(w), String(w)], { cls: 'sm' }); }).join('');
  return wrap('<svg viewBox="0 0 320 185" class="asvg">' + bar(30, 0, 19, ['🐣 Poussins d’un jour', '🐣 Day-old chicks', '🐣 Vifaranga wa siku moja']) + bar(95, 17, 19, ['🐔 Poulettes prêtes', '🐔 Point-of-lay pullets', '🐔 Vijike tayari kutaga']) +
    '<text x="' + X(8) + '" y="47" class="at sm">' + esc(bi(['on paie, pas d’œufs', 'paying, no eggs', 'unalipa, hakuna mayai'])) + '</text>' +
    '<text x="' + X(24) + '" y="112" class="at sm">🥚🥚🥚</text><text x="' + X(24) + '" y="47" class="at sm">🥚🥚🥚</text>' +
    '<line x1="20" x2="305" y1="150" y2="150" stroke="#888"/>' + ticks + txt(300, 182, ['semaines d’âge', 'weeks of age', 'wiki za umri'], { a: 'end', cls: 'sm' }) + '</svg>');
};

/* 4. House cross-section with moving air; variant cool (highlands) / hot (Ruzizi plain) */
ANIM.house = function (o) {
  var zone = REF.zones.find(function (z) { return z.key === DB.settings.zone; }) || REF.zones[0];
  var v = (o && o.v) || zone.climate;
  var hot = v === 'hot';
  var roofY = hot ? 30 : 50, wallTop = hot ? 80 : 95;
  var air = [0, 1, 2].map(function (i) {
    var y = 120 + i * 14;
    return '<path d="M0,0 h14 m-5,-4 l5,4 l-5,4" stroke="#2e7bc4" stroke-width="2" fill="none"><animateMotion dur="3s" begin="' + i + 's" repeatCount="indefinite" path="M10,' + y + ' H300"/></path>';
  }).join('');
  var up = hot ? [0, 1].map(function (i) { return '<path d="M0,0 v-12 m-4,5 l4,-5 l4,5" stroke="#e07b00" stroke-width="2" fill="none"><animateMotion dur="2.5s" begin="' + i * 1.2 + 's" repeatCount="indefinite" path="M' + (155 + i * 10) + ',120 V20"/></path>'; }).join('') : '';
  var svg = '<svg viewBox="0 0 320 210" class="asvg">' +
    (hot ? '<circle cx="290" cy="22" r="13" fill="#f2b230"/>' : '<circle cx="292" cy="20" r="10" fill="#cfd4cc"/><circle cx="297" cy="16" r="10" fill="#fff"/>') +
    // roof
    '<path d="M30,' + (wallTop + 2) + ' L160,' + roofY + ' L290,' + (wallTop + 2) + '" fill="none" stroke="#6b746f" stroke-width="6" stroke-linejoin="round"/>' +
    (hot ? '<rect x="150" y="' + (roofY - 14) + '" width="20" height="8" fill="#6b746f"/>' : '') +
    // posts, low walls, mesh
    '<rect x="50" y="' + wallTop + '" width="6" height="' + (180 - wallTop) + '" fill="#8a6a45"/><rect x="264" y="' + wallTop + '" width="6" height="' + (180 - wallTop) + '" fill="#8a6a45"/>' +
    '<rect x="50" y="150" width="220" height="30" fill="#c9774a" opacity=".85"/>' + txt(160, 170, ['mur bas en briques', 'low brick wall', 'ukuta mfupi wa matofali'], { cls: 'sm w' }) +
    '<rect x="50" y="' + wallTop + '" width="6" height="55" fill="url(#mesh)"/>' +
    '<defs><pattern id="mesh" width="6" height="6" patternUnits="userSpaceOnUse"><path d="M0,0 L6,6 M6,0 L0,6" stroke="#999" stroke-width=".6"/></pattern></defs>' +
    '<rect x="44" y="' + wallTop + '" width="6" height="55" fill="url(#mesh)"/><rect x="270" y="' + wallTop + '" width="6" height="55" fill="url(#mesh)"/>' +
    (!hot ? '<rect x="38" y="' + wallTop + '" width="6" height="34" fill="#b9935e"><animate attributeName="height" values="10;34;34;10" dur="6s" repeatCount="indefinite"/></rect>' + txt(36, wallTop - 6, ['rideau', 'curtain', 'pazia'], { a: 'start', cls: 'sm' }) : '') +
    // litter + hens
    '<rect x="56" y="140" width="208" height="10" fill="#e6cf95"/>' + txt(160, 196, ['litière 5–10 cm', 'litter 5–10 cm', 'matandiko 5–10 cm'], { cls: 'sm' }) +
    hen(100, 128, .9) + hen(160, 126, .9, true) + hen(215, 128, .9) +
    air + up +
    txt(160, 14, hot ? ['Plaine chaude : toit haut, ouvert, ombre', 'Hot plain: high roof, open, shade', 'Bonde la joto: paa juu, wazi, kivuli'] : ['Hauts plateaux : abrité du vent la nuit', 'Highlands: sheltered from wind at night', 'Milimani: kinga ya upepo usiku'], { cls: 'b' }) + '</svg>';
  var btn = function (k, l) { return '<button class="chip' + (v === k ? ' on' : '') + '" data-act="animVariant" data-k="house" data-v="' + k + '">' + esc(bi(l)) + '</button>'; };
  return wrap(svg, '<div class="chips anim-tabs">' + btn('cool', ['⛰️ Bukavu / Kabare', '⛰️ Bukavu / Kabare', '⛰️ Bukavu / Kabare']) + btn('hot', ['☀️ Uvira / Ruzizi', '☀️ Uvira / Ruzizi', '☀️ Uvira / Ruzizi']) + '</div>');
};

/* 5. Reading chick behaviour under the heater (top view of the brooder ring) */
ANIM.brooder = function () {
  function panel(cx, cy, mode, lab) {
    var s = '<circle cx="' + cx + '" cy="' + cy + '" r="52" fill="#f3e5bf" stroke="#8a6a45" stroke-width="3"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="11" fill="#f2b230" opacity=".5"><animate attributeName="r" values="9;15;9" dur="1.6s" repeatCount="indefinite"/></circle><circle cx="' + cx + '" cy="' + cy + '" r="6" fill="#e07b00"/>';
    var seed = cx * 7 + cy, rnd = function () { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
    for (var i = 0; i < 22; i++) {
      var a = rnd() * Math.PI * 2, r;
      if (mode === 'cold') r = 10 + rnd() * 10;
      else if (mode === 'hot') r = 40 + rnd() * 7;
      else if (mode === 'draft') { a = Math.PI * (0.6 + rnd() * 0.8); r = 18 + rnd() * 26; }
      else r = 16 + rnd() * 30;
      var x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r;
      s += '<circle class="ck" cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="3.6" fill="#ffd84a" stroke="#c9a000" stroke-width=".6" style="animation-delay:' + (rnd() * 1.5).toFixed(2) + 's"/>';
    }
    if (mode === 'draft') s += '<path d="M0,0 h14 m-5,-4 l5,4 l-5,4" stroke="#2e7bc4" stroke-width="2" fill="none" transform="translate(' + (cx + 56) + ',' + cy + ') scale(-1,1)"><animate attributeName="opacity" values="0;1;0" dur="1.5s" repeatCount="indefinite"/></path>';
    return s + txt(cx, cy + 70, lab, { cls: 'b' });
  }
  return wrap('<svg viewBox="0 0 320 300" class="asvg">' +
    panel(80, 65, 'cold', ['❄️ Trop froid : serrés', '❄️ Too cold: huddled', '❄️ Baridi sana: wamebanana']) + panel(240, 65, 'hot', ['🔥 Trop chaud : au bord', '🔥 Too hot: at the edge', '🔥 Joto sana: pembeni']) +
    panel(80, 210, 'draft', ['💨 Courant d’air : d’un côté', '💨 Draught: on one side', '💨 Upepo: upande mmoja']) + panel(240, 210, 'good', ['✅ Parfait : bien répartis', '✅ Just right: spread out', '✅ Sawa: wametawanyika']) + '</svg>');
};

/* For later modules: laying curve over the cycle */
ANIM.layingcurve = function () {
  var pts = REF.layerCurve.map(function (p) { return (20 + (p[0] - 17) * 3.9).toFixed(1) + ',' + (170 - p[1] * 1.5).toFixed(1); }).join(' ');
  return wrap('<svg viewBox="0 0 320 200" class="asvg"><line x1="20" y1="170" x2="310" y2="170" stroke="#888"/>' +
    '<polyline points="' + pts + '" fill="none" stroke="#1f8a4c" stroke-width="4" stroke-dasharray="600" stroke-dashoffset="600"><animate attributeName="stroke-dashoffset" from="600" to="0" dur="4s" fill="freeze"/></polyline>' +
    txt(20, 185, ['17 sem.', '17 wks', 'wiki 17'], { a: 'start', cls: 'sm' }) + txt(305, 185, ['90 sem.', '90 wks', 'wiki 90'], { a: 'end', cls: 'sm' }) + txt(95, 20, ['pic ≈ 25–30 sem.', 'peak ≈ 25–30 wks', 'kilele ≈ wiki 25–30'], { cls: 'sm' }) + '</svg>');
};
