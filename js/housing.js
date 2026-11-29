/* Poultry house structure: an animated diagram (built part by part, or seen from above) and a shared
   "parts of the house" section added to the layer course (module 4) and the meat-chicken course (module 104).
   Sizes repeat the figures already given in those lessons (extension guides, Ross handbook). Text is [fr, en, sw]. */

var HOUSE_PARTS = [
  ['Sol en ciment, un peu plus haut que le terrain', 'Cement floor, a little higher than the ground', 'Sakafu ya saruji, juu kidogo ya ardhi'],
  ['Mur bas en briques (50–60 cm)', 'Low brick wall (50–60 cm)', 'Ukuta mfupi wa matofali (cm 50–60)'],
  ['Poteaux (eucalyptus traité)', 'Posts (treated eucalyptus)', 'Nguzo (mikaratusi iliyotiwa dawa)'],
  ['Grillage fin, enterré au pied du mur', 'Fine wire mesh, buried at the foot of the wall', 'Wavu wa matundu madogo, umezikwa chini ya ukuta'],
  ['Toit en tôles qui dépasse d’environ 1 m', 'Iron-sheet roof overhanging about 1 m', 'Paa la mabati linalozidi kwa karibu m 1'],
  ['Rideau côté vent : s’ouvre par le haut', 'Curtain on the windy side: opens from the top', 'Pazia upande wa upepo: linafunguka juu'],
  ['Litière sèche de 5–10 cm', 'Dry litter 5–10 cm deep', 'Matandiko makavu cm 5–10'],
  ['Largeur 6–8 m pour que l’air traverse', 'Width 6–8 m so air can cross', 'Upana m 6–8 ili hewa ipite']
];

ANIM.housebuild = function (b) {
  var side0 = (b && b.side) || (C.mode() === 'broiler' ? 'broiler' : 'layer');
  var v = (b && b.v) || 'build|' + side0 + '|' + ((b && b.birds) || C.houseBirds(side0));
  var parts = v.split('|'), view = parts[0], side = parts[1] || 'layer', birds = +parts[2] || C.houseBirds(side), P = C.housePlan(birds, side);
  var btn = function (k, l) { return '<button class="chip' + (view === k ? ' on' : '') + '" data-act="animVariant" data-k="housebuild" data-v="' + k + '|' + side + '|' + birds + '">' + esc(bi(l)) + '</button>'; };
  var tabs = '<div class="chips anim-tabs">' + btn('build', ['🔨 Construction', '🔨 How it is built', '🔨 Ujenzi']) + btn('top', ['🧭 Vu de dessus', '🧭 Seen from above', '🧭 Kutoka juu']) + '</div>';
  var head = '<p class="hint center">🏠 ' + esc(t('hp_for', { n: C.num(birds), k: t(side === 'broiler' ? 'hp_chickens' : 'hp_hens'), w: hm(P.W), l: hm(P.L) })) + '</p>';
  return '<div class="anim-in">' + tabs + head + (view === 'top' ? houseTop(side, P) : houseBuild(side, P)) + '</div>';
};

function appear(i, inner) { return '<g opacity="0">' + inner + '<animate attributeName="opacity" from="0" to="1" begin="' + (0.3 + i * 0.75).toFixed(2) + 's" dur=".5s" fill="freeze"/></g>'; }
function num(n, x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="8" fill="#1f8a4c"/><text x="' + x + '" y="' + (y + 3.5) + '" text-anchor="middle" class="at w b" style="font-size:10px">' + n + '</text>'; }

function houseBuild(side, P) {
  var G = 196, s = '<svg viewBox="0 0 320 250" class="asvg"><defs><pattern id="hmesh" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M0,0 L5,5 M5,0 L0,5" stroke="#8d948f" stroke-width=".6"/></pattern>' +
    '<pattern id="hbrick" width="12" height="7" patternUnits="userSpaceOnUse"><rect width="12" height="7" fill="#c9774a"/><path d="M0,6.5 H12 M6,0 V3.5 M0,3.5 H12 M0,0 V3.5" stroke="#f3e5bf" stroke-width=".8"/></pattern></defs>';
  s += '<rect x="0" y="' + G + '" width="320" height="8" fill="#b7a27a"/>';
  // 1 floor slab
  s += appear(0, '<rect x="34" y="' + (G - 8) + '" width="252" height="8" fill="#9aa39a"/>' + num(1, 160, G + 2));
  // 2 low walls
  s += appear(1, '<rect x="34" y="' + (G - 36) + '" width="12" height="28" fill="url(#hbrick)"/><rect x="274" y="' + (G - 36) + '" width="12" height="28" fill="url(#hbrick)"/>' + num(2, 296, G - 22) +
    txt(270, G - 22, ['50–60 cm', '50–60 cm', 'cm 50–60'], { cls: 'sm', a: 'end' }));
  // 3 posts
  s += appear(2, '<rect x="37" y="86" width="6" height="' + (G - 36 - 86) + '" fill="#8a6a45"/><rect x="277" y="86" width="6" height="' + (G - 36 - 86) + '" fill="#8a6a45"/>' + num(3, 52, 100));
  // 4 mesh (and buried part)
  s += appear(3, '<rect x="36" y="90" width="8" height="' + (G - 36 - 90) + '" fill="url(#hmesh)"/><rect x="276" y="90" width="8" height="' + (G - 36 - 90) + '" fill="url(#hmesh)"/>' +
    '<rect x="276" y="' + G + '" width="8" height="8" fill="url(#hmesh)"/><rect x="36" y="' + G + '" width="8" height="8" fill="url(#hmesh)"/>' + num(4, 290, 140));
  // 5 roof with overhang
  s += appear(4, '<path d="M8,94 L160,42 L312,94" fill="none" stroke="#6b746f" stroke-width="6" stroke-linejoin="round"/>' + num(5, 160, 30) +
    '<path d="M8,80 H36" stroke="#555" stroke-width="1"/><path d="M8,76 v8 M36,76 v8" stroke="#555"/>' + txt(22, 72, ['≈ 1 m', '≈ 1 m', '≈ m 1'], { cls: 'sm' }));
  // 6 curtain on the windy side, opening from the top
  s += appear(5, '<rect x="26" y="92" width="7" height="' + (G - 36 - 92) + '" fill="#b9935e"><animate attributeName="y" values="92;118;118;92" dur="6s" begin="5s" repeatCount="indefinite"/><animate attributeName="height" values="' + (G - 36 - 92) + ';' + (G - 36 - 118) + ';' + (G - 36 - 118) + ';' + (G - 36 - 92) + '" dur="6s" begin="5s" repeatCount="indefinite"/></rect>' + num(6, 16, 174) +
    '<path d="M0,0 h14 m-5,-4 l5,4 l-5,4" stroke="#2e7bc4" stroke-width="2" fill="none" transform="translate(2,130)"/>' + txt(4, 124, ['vent', 'wind', 'upepo'], { cls: 'sm', a: 'start' }));
  // 7 litter
  s += appear(6, '<rect x="46" y="' + (G - 14) + '" width="228" height="6" fill="#e6cf95"/>' + num(7, 200, G - 24));
  // interior: layers or meat chickens
  var inside = '';
  if (side === 'broiler') {
    inside = '<ellipse cx="96" cy="' + (G - 14) + '" rx="40" ry="5" fill="none" stroke="#8a6a45" stroke-width="3"/><path d="M96,130 v24" stroke="#555"/><circle cx="96" cy="158" r="7" fill="#e07b00"><animate attributeName="opacity" values=".6;1;.6" dur="1.4s" repeatCount="indefinite"/></circle>' +
      [70, 84, 104, 118].map(function (x, i) { return '<circle cx="' + x + '" cy="' + (G - 17 - (i % 2) * 2) + '" r="3.2" fill="#ffd84a" stroke="#c9a000" stroke-width=".6"/>'; }).join('') +
      '<rect x="176" y="150" width="8" height="26" fill="#8d948f"/><path d="M168,176 h24" stroke="#6b746f" stroke-width="4"/><path d="M216,176 q8,-14 16,0 z" fill="#2e7bc4"/>' +
      hen(150, G - 22, .55) + hen(205, G - 22, .55, true) + hen(250, G - 22, .55) +
      '<text x="96" y="112" class="at sm" text-anchor="middle">' + esc(bi(['démarrage', 'brooding', 'kulelea'])) + '</text><text x="96" y="123" class="at sm b" text-anchor="middle">≈ ' + hm(P.brood) + ' m²</text>';
  } else {
    inside = '<rect x="236" y="134" width="36" height="12" fill="#8a6a45"/><rect x="238" y="122" width="10" height="12" fill="#6b4a2b"/><rect x="250" y="122" width="10" height="12" fill="#6b4a2b"/><rect x="262" y="122" width="10" height="12" fill="#6b4a2b"/>' +
      '<text x="254" y="106" class="at sm" text-anchor="middle">' + esc(bi(['nids', 'nests', 'viota'])) + '</text><text x="254" y="117" class="at sm b" text-anchor="middle">' + P.nests[0] + '–' + P.nests[1] + '</text>' + '<path d="M60,182 L80,140 M100,182 L80,140 M66,170 H94 M72,156 H88" stroke="#8a6a45" stroke-width="3"/>' + '<text x="80" y="122" class="at sm" text-anchor="middle">' + esc(bi(['perchoirs', 'perches', 'vitulio'])) + '</text><text x="80" y="133" class="at sm b" text-anchor="middle">' + hm(P.perch[0]) + '–' + hm(P.perch[1]) + ' m</text>' +
      '<rect x="150" y="150" width="8" height="26" fill="#8d948f"/><path d="M142,176 h24" stroke="#6b746f" stroke-width="4"/>' + hen(120, G - 22, .6) + hen(195, G - 22, .6, true) +
      '<path d="M190,70 v34" stroke="#555"/><circle cx="190" cy="108" r="5" fill="#fff6b0" stroke="#8a7a1a"><animate attributeName="fill" values="#fff6b0;#d9d6c8;#fff6b0" dur="4s" repeatCount="indefinite"/></circle><text x="200" y="111" class="at sm" text-anchor="start">' + esc(bi(['lampe', 'lamp', 'taa'])) + '</text>';
  }
  s += appear(7, inside);
  // 8 width
  s += appear(8, '<path d="M40,' + (G + 16) + ' H280" stroke="#555" stroke-width="1"/><path d="M40,' + (G + 12) + ' v8 M280,' + (G + 12) + ' v8" stroke="#555"/>' + num(8, 160, G + 16) + '<text x="200" y="' + (G + 30) + '" class="at sm b" text-anchor="middle">' + hm(P.W) + ' m</text>');
  // air moving above the birds once built
  s += [0, 1].map(function (i) { return '<path d="M0,0 h12 m-4,-4 l4,4 l-4,4" stroke="#2e7bc4" stroke-width="2" fill="none" opacity="0"><animate attributeName="opacity" from="0" to=".9" begin="' + (7 + i * 1.7) + 's" dur=".3s" fill="freeze"/><animateMotion dur="3.5s" begin="' + (7 + i * 1.7) + 's" repeatCount="indefinite" path="M40,' + (104 + i * 12) + ' H280"/></path>'; }).join('');
  s += txt(160, 246, ['L’air passe au-dessus des oiseaux, pas sur eux', 'Air passes above the birds, not onto them', 'Hewa inapita juu ya kuku, si juu yao moja kwa moja'], { cls: 'sm' });
  var legend = '<ol class="house-legend">' + HOUSE_PARTS.map(function (p, i) { return '<li>' + esc(i === 7 ? t('hp_width_l', { w: hm(P.W), l: hm(P.L) }) : bi(p)) + '</li>'; }).join('') + '</ol>';
  return s + '</svg>' + legend;
}

function houseTop(side, P) {
  var s = '<svg viewBox="0 0 320 250" class="asvg">';
  /* the house is drawn to scale: its length runs east–west */
  var k = Math.min(170 / P.L, 70 / P.W), hw = P.L * k, hh = P.W * k, hx = 160 - hw / 2 - 10, hy = 125 - hh / 2;
  // fence
  s += '<rect x="20" y="40" width="280" height="170" rx="6" fill="none" stroke="#8a6a45" stroke-width="2" stroke-dasharray="6 4"/>' + txt(26, 54, ['clôture', 'fence', 'uzio'], { cls: 'sm', a: 'start' });
  // house: long sides north and south
  s += '<rect x="' + hx + '" y="' + hy + '" width="' + hw + '" height="' + hh + '" fill="#f3e5bf" stroke="#6b746f" stroke-width="3"/>' +
    '<text x="' + (hx + hw / 2) + '" y="' + (hy + hh / 2 + 4) + '" class="at sm b" text-anchor="middle">' + hm(P.W) + ' × ' + hm(P.L) + ' m</text>' +
    '<text x="' + (hx + hw / 2) + '" y="' + (hy + hh + 14) + '" class="at sm" text-anchor="middle">' + hm(P.L) + ' m</text>' +
    '<text x="' + (hx - 4) + '" y="' + (hy + hh / 2 + 3) + '" class="at sm" text-anchor="end">' + hm(P.W) + ' m</text>';
  if (side !== 'broiler') s += '<rect x="' + (hx + hw - 10) + '" y="' + (hy + 3) + '" width="6" height="' + Math.max(6, hh - 6) + '" fill="#6b4a2b"/>';
  // store, door, footbath
  s += '<rect x="' + (hx + hw) + '" y="' + (hy + hh / 2 - 14) + '" width="22" height="28" fill="#e1e3dd" stroke="#6b746f" stroke-width="2"/>' + '<text x="' + (hx + hw + 11) + '" y="' + (hy + hh / 2 - 18) + '" class="at sm" text-anchor="middle">' + esc(bi(['magasin', 'store', 'stoo'])) + '</text>' +
    '<rect x="' + (hx + 12) + '" y="' + (hy + hh) + '" width="16" height="4" fill="#1f8a4c"/><rect x="' + (hx + 12) + '" y="' + (hy + hh + 5) + '" width="16" height="6" rx="2" fill="#2e7bc4" opacity=".6"/>' +
    '<text x="' + (hx + 20) + '" y="' + (hy + hh + 24) + '" class="at sm" text-anchor="middle">' + esc(bi(['porte + pédiluve', 'door + footbath', 'mlango + dawa ya miguu'])) + '</text>';
  if (side === 'broiler') { var bw = Math.sqrt(P.brood) * k; s += '<rect x="' + (hx + 4) + '" y="' + (hy + 4) + '" width="' + Math.min(hw - 8, bw) + '" height="' + Math.min(hh - 8, bw) + '" fill="none" stroke="#e07b00" stroke-width="2" stroke-dasharray="3 2"/>'; }
  // compass
  s += '<path d="M290,20 v-12 m-4,5 l4,-5 l4,5" stroke="#111" stroke-width="2" fill="none"/>' + txt(290, 34, ['N', 'N', 'K'], { cls: 'sm b' });
  // sun: morning in the east (right), evening in the west (left): it only reaches the short ends
  s += '<path d="M40,232 Q160,190 280,232" fill="none" stroke="#f2b230" stroke-dasharray="3 3"/>' +
    '<circle r="9" fill="#f2b230"><animateMotion dur="8s" repeatCount="indefinite" path="M290,226 Q160,186 30,226"/></circle>' +
    txt(300, 244, ['Est (matin)', 'East (morning)', 'Mashariki (asubuhi)'], { cls: 'sm', a: 'end' }) + txt(20, 244, ['Ouest (soir)', 'West (evening)', 'Magharibi (jioni)'], { cls: 'sm', a: 'start' });
  // wind on the long side
  s += [0, 1, 2].map(function (i) { return '<path d="M0,0 v12 m-4,-5 l4,5 l4,-5" stroke="#2e7bc4" stroke-width="2" fill="none"><animateMotion dur="2.5s" begin="-' + (i * 0.8) + 's" repeatCount="indefinite" path="M' + (110 + i * 50) + ',58 V88"/></path>'; }).join('') +
    txt(160, 34, ['vent → rideaux de ce côté', 'wind → curtains on this side', 'upepo → mapazia upande huu'], { cls: 'sm' });
  s += txt(160, 203, ['Terrain plus haut, l’eau de pluie part loin du poulailler', 'Higher ground, rain water flows away from the house', 'Ardhi ya juu, maji ya mvua yanatoka mbali na banda'], { cls: 'sm' });
  return s + '</svg>';
}

/* ---------- the shared lesson section ---------- */
function houseSection(side) {
  var B = side === 'broiler';
  return [
    { t: 'h', x: ['Les parties du poulailler, une par une', 'The parts of the house, one by one', 'Sehemu za banda, moja moja'] },
    { t: 'p', x: ['Un bon poulailler n’a pas besoin d’être cher. Il doit faire **quatre choses** : garder les oiseaux **au sec**, laisser passer **l’air sans courant d’air** sur eux, les protéger du **froid de la nuit**, et tenir dehors **rats, chiens, voleurs et microbes**. Chaque partie sert à l’une de ces choses.',
      'A good house does not need to be expensive. It must do **four things**: keep the birds **dry**, let **air through without a draught** on them, protect them from the **night cold**, and keep out **rats, dogs, thieves and germs**. Each part does one of these jobs.',
      'Banda zuri halihitaji kuwa ghali. Lazima lifanye **mambo manne**: kuwaweka kuku **wakavu**, kupitisha **hewa bila upepo** juu yao, kuwalinda na **baridi ya usiku**, na kuzuia **panya, mbwa, wezi na vijidudu**. Kila sehemu inafanya moja ya kazi hizi.'] },
    { t: 'anim', k: 'housebuild', side: side, cap: ['Regardez le poulailler se construire partie par partie, puis touchez « Vu de dessus » pour voir comment le placer.', 'Watch the house being built part by part, then tap “Seen from above” to see how to place it.', 'Tazama banda likijengwa sehemu kwa sehemu, kisha gusa “Kutoka juu” uone jinsi ya kuliweka.'] },
    { t: 'table', head: [['Partie', 'Part', 'Sehemu'], ['À quoi ça sert', 'What it is for', 'Kazi yake'], ['À éviter', 'Avoid', 'Epuka']],
      rows: [
        [['1. Terrain et sol', '1. Site and floor', '1. Mahali na sakafu'], ['Sol en ciment un peu plus haut que le terrain : on lave facilement, les rats ne creusent pas, l’eau de pluie n’entre pas.', 'Cement floor a little higher than the ground: easy to wash, rats cannot dig, rain water stays out.', 'Sakafu ya saruji juu kidogo ya ardhi: rahisi kuosha, panya hawachimbi, maji ya mvua hayaingii.'], ['Un coin bas où l’eau stagne.', 'A low spot where water collects.', 'Mahali pa chini panapokusanya maji.']],
        [['2. Mur bas', '2. Low wall', '2. Ukuta mfupi'], ['50–60 cm de briques : coupe le vent à hauteur des oiseaux et garde la litière dedans.', '50–60 cm of bricks: stops wind at bird height and keeps the litter inside.', 'cm 50–60 za matofali: unazuia upepo kwenye usawa wa kuku na kubakiza matandiko ndani.'], ['Un mur plein jusqu’au toit : l’air ne passe plus.', 'A solid wall up to the roof: air can no longer pass.', 'Ukuta mzima hadi paa: hewa haipiti tena.']],
        [['3–4. Poteaux et grillage', '3–4. Posts and mesh', '3–4. Nguzo na wavu'], ['Grillage à petites mailles, enterré au pied du mur : contre oiseaux sauvages, rats, serpents et voleurs.', 'Small-mesh wire, buried at the foot of the wall: against wild birds, rats, snakes and thieves.', 'Wavu wenye matundu madogo, umezikwa chini ya ukuta: dhidi ya ndege wa porini, panya, nyoka na wezi.'], ['De grands trous : les oiseaux sauvages apportent les maladies.', 'Big holes: wild birds bring disease.', 'Matundu makubwa: ndege wa porini wanaleta magonjwa.']],
        [['5. Toit', '5. Roof', '5. Paa'], ['Tôles sans fuite, qui dépassent d’environ 1 m : la pluie et le soleil restent dehors.', 'Sheets with no leaks, overhanging about 1 m: rain and sun stay out.', 'Mabati yasiyovuja, yanayozidi kwa karibu m 1: mvua na jua vinabaki nje.'], ['Une fuite au-dessus de la litière : litière mouillée = maladies.', 'A leak above the litter: wet litter = disease.', 'Kuvuja juu ya matandiko: matandiko yenye maji = magonjwa.']],
        [['6. Rideaux', '6. Curtains', '6. Mapazia'], ['Sacs ou bâches du côté du vent, qu’on ouvre **par le haut** : l’air sort au-dessus des oiseaux. Fermés la nuit et sous la pluie.', 'Sacks or tarps on the windy side, opened **from the top**: air leaves above the birds. Closed at night and in rain.', 'Magunia au turubai upande wa upepo, yanayofunguliwa **juu**: hewa inatoka juu ya kuku. Yafungwe usiku na wakati wa mvua.'], ['Tout fermer le jour : l’{{ammonia|ammoniac}} monte.', 'Closing everything by day: {{ammonia}} builds up.', 'Kufunga kila kitu mchana: {{ammonia|amonia}} inaongezeka.']],
        [['7. Litière', '7. Litter', '7. Matandiko'], ['5–10 cm de copeaux, balles de riz ou herbe sèche : garde les pattes au chaud, boit l’humidité.', '5–10 cm of shavings, rice husks or dry grass: keeps feet warm, soaks up moisture.', 'cm 5–10 za vumbi la mbao, maganda ya mpunga au majani makavu: yanaweka miguu na joto, yananyonya unyevu.'], ['Litière moisie ou mouillée près des abreuvoirs.', 'Mouldy litter, or wet litter by the drinkers.', 'Matandiko yenye ukungu au maji karibu na vyombo vya maji.']],
        [['8. Largeur et orientation', '8. Width and direction', '8. Upana na mwelekeo'], ['6–8 m de large, longs côtés au nord et au sud : l’air traverse et le soleil du matin et du soir n’entre pas.', '6–8 m wide, long sides north and south: air crosses and the morning and evening sun stays out.', 'Upana m 6–8, pande ndefu kaskazini na kusini: hewa inapita na jua la asubuhi na jioni haliingii.'], ['Un poulailler très large : le milieu reste humide et sent mauvais.', 'A very wide house: the middle stays damp and smelly.', 'Banda pana sana: katikati panabaki na unyevu na harufu.']],
        [['Porte et magasin', 'Door and store', 'Mlango na stoo'], ['Une seule porte qui ferme à clé, un {{footbath|pédiluve}} devant, un magasin fermé pour l’aliment (sacs sur palettes).', 'One lockable door, a {{footbath}} in front, a closed store for feed (bags on pallets).', 'Mlango mmoja unaofungwa kwa ufunguo, {{footbath|dawa ya miguu}} mbele yake, stoo iliyofungwa kwa chakula (magunia juu ya mbao).'], ['Aliment posé par terre dans le poulailler.', 'Feed left on the floor inside the house.', 'Chakula kimewekwa chini ndani ya banda.']]
      ],
      note: ['Les tailles reprennent les repères de ce cours (guides de vulgarisation, guide Ross). Adaptez-les à votre terrain avec un maçon de confiance.', 'Sizes repeat the guidelines in this course (extension guides, Ross guide). Adapt them to your land with a builder you trust.', 'Vipimo vinarudia miongozo ya somo hili (miongozo ya ugani, mwongozo wa Ross). Virekebishe kwa shamba lako na fundi unayemwamini.'] },
    { t: 'h', x: [B ? 'À l’intérieur, pour des poulets de chair' : 'À l’intérieur, pour des pondeuses', B ? 'Inside, for meat chickens' : 'Inside, for layers', B ? 'Ndani, kwa kuku wa nyama' : 'Ndani, kwa kuku wa mayai'] },
    { t: 'ul', x: B ? [
      ['Un **coin de démarrage** fermé par une {{guard_ring|garde}}, avec la source de chaleur au milieu. On l’agrandit chaque jour.', 'A **brooding corner** closed with a {{guard_ring|chick guard}}, with the heat source in the middle. Make it bigger every day.', '**Kona ya kulelea** iliyozungushiwa {{guard_ring|kizuizi}}, na chanzo cha joto katikati. Ipanue kila siku.'],
      ['Mangeoires et abreuvoirs **en alternance** dans tout le poulailler.', 'Feeders and drinkers **alternated** across the whole house.', 'Vyombo vya chakula na vya maji **kwa kupishana** banda lote.'],
      ['**Pas de perchoirs ni de nids** : les poulets de chair restent au sol.', '**No perches or nests**: meat chickens stay on the floor.', '**Hakuna vitulio wala viota**: kuku wa nyama wanabaki sakafuni.'],
      ['Taille pour le **dernier jour** : environ 10 poulets par m² à la fin.', 'Size for the **last day**: about 10 chickens per m² at the end.', 'Ukubwa wa **siku ya mwisho**: karibu kuku 10 kwa m² mwishoni.']
    ] : [
      ['Des {{nest_box|nids}} dans un coin sombre, à environ 50 cm du sol : 1 pour 4–5 poules.', '{{nest_box|Nests}} in a dark corner, about 50 cm off the floor: 1 per 4–5 hens.', '{{nest_box|Viota}} kwenye pembe yenye giza, karibu cm 50 juu ya sakafu: 1 kwa kuku 4–5.'],
      ['Des {{perch|perchoirs}} pour dormir : 15–20 cm par poule.', '{{perch|Perches}} to sleep on: 15–20 cm per hen.', '{{perch|Vitulio}} vya kulala: cm 15–20 kwa kila kuku.'],
      ['Mangeoires et abreuvoirs répartis, abreuvoirs posés sur des briques.', 'Feeders and drinkers spread out, drinkers on bricks.', 'Vyombo vya chakula na vya maji vimetawanywa, vya maji juu ya matofali.'],
      ['Environ 4–5 pondeuses par m² : 300 poules ≈ 65 m² (≈ 6 m × 11 m).', 'About 4–5 layers per m²: 300 hens ≈ 65 m² (≈ 6 m × 11 m).', 'Karibu kuku 4–5 wa mayai kwa m²: kuku 300 ≈ m² 65 (≈ m 6 × m 11).']
    ] },
    { t: 'anim', k: 'houseinside', side: side, cap: B ? ['Vu de dessus, à l’échelle de votre nombre de poulets. Touchez « Jour 1 » puis « Semaine 4 » : le poulailler change quand les poussins grandissent.', 'Seen from above, to scale for your number of chickens. Tap “Day 1” then “Week 4”: the house changes as the chicks grow.', 'Kutoka juu, kwa kipimo cha idadi ya kuku wako. Gusa “Siku ya 1” kisha “Wiki ya 4”: banda linabadilika vifaranga wakikua.']
      : ['Vu de dessus, à l’échelle de votre nombre de poules. Touchez « La nuit » : les poules dorment sur les perchoirs, pas dans les nids.', 'Seen from above, to scale for your number of hens. Tap “At night”: hens sleep on the perches, not in the nests.', 'Kutoka juu, kwa kipimo cha idadi ya kuku wako. Gusa “Usiku”: kuku wanalala kwenye vitulio, si kwenye viota.'] },
    { t: 'table', head: [['Zone', 'Area', 'Eneo'], ['Où', 'Where', 'Wapi'], ['Pourquoi', 'Why', 'Kwa nini']],
      rows: B ? [
        [['Démarrage', 'Brooding', 'Kulelea'], ['Un bout du poulailler, loin de la porte', 'One end of the house, away from the door', 'Upande mmoja wa banda, mbali na mlango'], ['Moins de courants d’air et de passages ; on chauffe un petit espace.', 'Fewer draughts and less coming and going; you heat a small space.', 'Upepo mdogo na watu wachache kupita; unapasha joto nafasi ndogo.']],
        [['Mangeoires et eau', 'Feeders and water', 'Chakula na maji'], ['En lignes sur toute la longueur, en alternance', 'In lines along the whole length, alternated', 'Kwa mistari urefu wote, kwa kupishana'], ['Aucun poulet ne marche loin : ils mangent et boivent plus, ils grandissent mieux.', 'No chicken walks far: they eat and drink more and grow better.', 'Hakuna kuku anayetembea mbali: wanakula na kunywa zaidi, wanakua vizuri.']],
        [['Près de la porte', 'By the door', 'Karibu na mlango'], ['Pédiluve dehors, rien d’autre dedans', 'Footbath outside, nothing else inside', 'Dawa ya miguu nje, hakuna kingine ndani'], ['On entre sans marcher au milieu des oiseaux.', 'You come in without walking through the birds.', 'Unaingia bila kupita katikati ya kuku.']],
        [['Magasin', 'Store', 'Stoo'], ['À l’extérieur, collé au poulailler', 'Outside, against the house', 'Nje, karibu na banda'], ['L’aliment reste sec et loin des rats.', 'Feed stays dry and away from rats.', 'Chakula kinabaki kikavu na mbali na panya.']]
      ] : [
        [['Nids', 'Nests', 'Viota'], ['Le long du mur le plus sombre, à environ 50 cm du sol', 'Along the darkest wall, about 50 cm off the floor', 'Kando ya ukuta wenye giza zaidi, karibu cm 50 juu ya sakafu'], ['Les poules pondent dans le noir et au calme : œufs propres, moins d’œufs au sol.', 'Hens lay in the dark and quiet: clean eggs, fewer floor eggs.', 'Kuku wanataga gizani na kimya: mayai safi, mayai machache sakafuni.']],
        [['Perchoirs', 'Perches', 'Vitulio'], ['À l’autre bout, plus hauts que les nids', 'At the other end, higher than the nests', 'Upande mwingine, juu kuliko viota'], ['Les poules dorment sur le plus haut : elles ne salissent pas les nids la nuit.', 'Hens sleep on the highest spot: they do not dirty the nests at night.', 'Kuku wanalala mahali pa juu zaidi: hawachafui viota usiku.']],
        [['Mangeoires et eau', 'Feeders and water', 'Chakula na maji'], ['Au milieu, en alternance', 'In the middle, alternated', 'Katikati, kwa kupishana'], ['Aucune poule ne marche loin ; abreuvoirs sur briques pour garder la litière sèche.', 'No hen walks far; drinkers on bricks keep the litter dry.', 'Hakuna kuku anayetembea mbali; vyombo vya maji juu ya matofali vinaweka matandiko makavu.']],
        [['Porte et magasin', 'Door and store', 'Mlango na stoo'], ['Porte du côté des perchoirs ; magasin dehors, côté nids', 'Door on the perch side; store outside, on the nest side', 'Mlango upande wa vitulio; stoo nje, upande wa viota'], ['On ramasse les œufs sans traverser tout le troupeau ; l’aliment reste sec.', 'You collect eggs without crossing the whole flock; feed stays dry.', 'Unakusanya mayai bila kupita kundi lote; chakula kinabaki kikavu.']]
      ],
      note: ['Le dessin et les nombres suivent le nombre d’oiseaux de votre projet ou du calculateur (Plus → Plan du poulailler pour le changer).', 'The drawing and numbers follow the number of birds in your project or planner (More → House plan to change it).', 'Mchoro na namba zinafuata idadi ya kuku katika mradi wako au kikokotoo (Zaidi → Mpango wa banda kubadilisha).'] },
    { t: 'h', x: ['Construire dans le bon ordre', 'Building in the right order', 'Kujenga kwa mpangilio sahihi'] },
    { t: 'anim', k: 'steps', items: [
      ['📍', ['Choisir un terrain haut et sec, tracer l’axe est–ouest', 'Choose high, dry ground, mark the east–west line', 'Chagua ardhi ya juu na kavu, chora mstari mashariki–magharibi']],
      ['🧱', ['Fondation, sol en ciment, mur bas', 'Foundation, cement floor, low wall', 'Msingi, sakafu ya saruji, ukuta mfupi']],
      ['🪵', ['Poteaux et toit qui dépasse', 'Posts and an overhanging roof', 'Nguzo na paa linalozidi']],
      ['🕸️', ['Grillage enterré, rideaux côté vent', 'Buried mesh, curtains on the windy side', 'Wavu uliozikwa, mapazia upande wa upepo']],
      ['🚪', ['Porte à clé, pédiluve, magasin', 'Lockable door, footbath, store', 'Mlango wa ufunguo, dawa ya miguu, stoo']],
      [B ? '🔥' : '🪺', B ? ['Litière, matériel, tester le chauffage la nuit avant', 'Litter, equipment, test the heating the night before', 'Matandiko, vifaa, jaribu joto usiku kabla'] : ['Litière, nids, perchoirs, matériel', 'Litter, nests, perches, equipment', 'Matandiko, viota, vitulio, vifaa']]
    ], cap: ['Notez chaque achat de matériaux dans l’application (Dépense → Matériel) : vous saurez ce que le poulailler a coûté.', 'Record every materials purchase in the app (Expense → Equipment): you will know what the house cost.', 'Andika kila ununuzi wa vifaa kwenye programu (Matumizi → Vifaa): utajua banda liligharimu kiasi gani.'] },
    { t: 'tool', href: '#/house', x: ['🏠 Calculer mon poulailler (taille, nids, matériel…)', '🏠 Work out my house (size, nests, equipment…)', '🏠 Hesabu banda langu (ukubwa, viota, vifaa…)'] },
    { t: 'tip', x: ['Avant de payer le maçon, **visitez un poulailler qui marche bien** près de chez vous, le jour **et** à la tombée de la nuit : regardez où vont le vent, la pluie et le soleil. Restez à l’extérieur (biosécurité).', 'Before paying the builder, **visit a house that works well** near you, by day **and** at dusk: see where wind, rain and sun go. Stay outside (biosecurity).', 'Kabla ya kumlipa fundi, **tembelea banda linalofanya kazi vizuri** karibu nawe, mchana **na** jioni: angalia upepo, mvua na jua vinakwenda wapi. Baki nje (kinga ya magonjwa).'] }
  ];
}
/* insert the section right after the existing "air" part of each housing lesson */
(function () {
  function insert(id, side, after) {
    var L = LESSONS[id]; if (!L) return;
    var i = L.body.findIndex(after);
    Array.prototype.splice.apply(L.body, [i >= 0 ? i + 1 : L.body.length, 0].concat(houseSection(side)));
    L.min = (L.min || 10) + 4;
    L.checklist = (L.checklist || []).concat([
      ['J’ai regardé l’animation du poulailler et je sais à quoi sert chaque partie', 'I watched the house animation and know what each part is for', 'Nimetazama mchoro wa banda na najua kazi ya kila sehemu'],
      ['Mon poulailler a les longs côtés au nord et au sud, et des rideaux côté vent', 'My house has its long sides north and south, and curtains on the windy side', 'Banda langu lina pande ndefu kaskazini na kusini, na mapazia upande wa upepo']
    ]);
  }
  insert(4, 'layer', function (b) { return b.t === 'local'; });
  insert(104, 'broiler', function (b) { return b.t === 'ul'; });
})();

/* ================= house plan for a number of birds =================
   Rules = the figures already taught in the course:
   layers 4–5 hens/m² (4 in hot zones), nests 1 per 4–5 hens, perch 15–20 cm/hen, feeders and drinkers 1 per 25–30;
   meat chickens ≈ 10/m² at the end (8 in hot zones, Ross: 20–25 kg/m², 16–18 in the hottest season), brooding 40 chicks/m² on day 1,
   tube feeder 1 per 70, pans 1 per 45–80, bell drinkers 8 and mini drinkers 12 per 1 000 chicks, nipples 1 per 10–12;
   width 6–8 m so air crosses (narrower for small houses), roof overhang ≈ 1 m, low wall 50–60 cm, litter 5–10 cm. */
(function (W) { Object.keys(W).forEach(function (k) { STR.fr[k] = W[k][0]; STR.en[k] = W[k][1]; STR.sw[k] = W[k][2]; }); })({
  house_plan: ['Plan du poulailler', 'House plan', 'Mpango wa banda'],
  hp_for: ['Pour {n} {k} : {w} m × {l} m', 'For {n} {k}: {w} m × {l} m', 'Kwa {k} {n}: m {w} × m {l}'],
  hp_hens: ['pondeuses', 'layers', 'kuku wa mayai'],
  hp_chickens: ['poulets de chair', 'meat chickens', 'kuku wa nyama'],
  hp_width_l: ['Largeur {w} m (l’air traverse), longueur {l} m', 'Width {w} m (air crosses), length {l} m', 'Upana m {w} (hewa inapita), urefu m {l}'],
  hp_intro: ['Entrez le nombre d’oiseaux : les mesures, le dessin et la liste du matériel s’adaptent.', 'Enter the number of birds: the sizes, the drawing and the equipment list adapt.', 'Weka idadi ya kuku: vipimo, mchoro na orodha ya vifaa vinabadilika.'],
  hp_birds: ['Nombre d’oiseaux (au maximum, le dernier jour)', 'Number of birds (the most, on the last day)', 'Idadi ya kuku (wengi zaidi, siku ya mwisho)'],
  hp_from: ['Nombre pris de : {s}', 'Number taken from: {s}', 'Idadi imechukuliwa kutoka: {s}'],
  hp_src_project: ['votre projet « {p} »', 'your project “{p}”', 'mradi wako “{p}”'],
  hp_src_plan: ['le calculateur', 'the planner', 'kikokotoo'],
  hp_src_flocks: ['vos oiseaux vivants', 'your live birds', 'kuku wako walio hai'],
  hp_src_default: ['un exemple', 'an example', 'mfano'],
  hp_size: ['Taille', 'Size', 'Ukubwa'],
  hp_floor: ['Surface au sol', 'Floor area', 'Eneo la sakafu'],
  hp_dims: ['Largeur × longueur', 'Width × length', 'Upana × urefu'],
  hp_density: ['Oiseaux par m²', 'Birds per m²', 'Kuku kwa m²'],
  hp_build: ['Construction (quantités)', 'Building (quantities)', 'Ujenzi (kiasi)'],
  hp_wall: ['Mur bas 50–60 cm, tout autour', 'Low wall 50–60 cm, all round', 'Ukuta mfupi cm 50–60, kuzunguka'],
  hp_mesh: ['Grillage fin (au-dessus du mur, tout autour)', 'Fine mesh (above the wall, all round)', 'Wavu wa matundu madogo (juu ya ukuta, kuzunguka)'],
  hp_roof: ['Toit avec 1 m de débord (à plat, sans la pente)', 'Roof with 1 m overhang (flat, slope not counted)', 'Paa lenye kuzidi m 1 (bapa, bila mteremko)'],
  hp_curtain: ['Rideaux (les 2 longs côtés)', 'Curtains (both long sides)', 'Mapazia (pande zote ndefu)'],
  hp_litter: ['Litière 5–10 cm', 'Litter 5–10 cm', 'Matandiko cm 5–10'],
  hp_inside: ['À l’intérieur', 'Inside', 'Ndani'],
  hp_nests: ['Nids (30 × 30 × 35 cm, coin sombre)', 'Nests (30 × 30 × 35 cm, dark corner)', 'Viota (cm 30 × 30 × 35, pembe ya giza)'],
  hp_perch: ['Perchoirs (15–20 cm par poule)', 'Perches (15–20 cm per hen)', 'Vitulio (cm 15–20 kwa kuku)'],
  hp_feeders: ['Mangeoires rondes suspendues', 'Hanging round feeders', 'Vyombo vya chakula vya duara vinavyoning’inia'],
  hp_drinkers: ['Abreuvoirs 4–8 L', 'Drinkers 4–8 L', 'Vyombo vya maji L 4–8'],
  hp_tube: ['Mangeoires tube (38 cm)', 'Tube feeders (38 cm)', 'Vyombo vya chakula vya bomba (cm 38)'],
  hp_pans: ['ou assiettes', 'or pans', 'au sahani'],
  hp_bell: ['Abreuvoirs cloche (démarrage)', 'Bell drinkers (brooding)', 'Vyombo vya maji vya kengele (mwanzo)'],
  hp_mini: ['ou mini-abreuvoirs', 'or mini drinkers', 'au vyombo vidogo vya maji'],
  hp_nipples: ['ou tétines', 'or nipples', 'au chuchu'],
  hp_brood: ['Aire de démarrage le jour 1 (40 poussins/m²)', 'Brooding area on day 1 (40 chicks/m²)', 'Eneo la kulelea siku ya 1 (vifaranga 40/m²)'],
  hp_guard: ['Garde (carton/tôle) autour', 'Chick guard (card/sheet) around it', 'Kizuizi (kadibodi/bati) kuzunguka'],
  hp_heaters: ['Chauffages pour poussins (≈ 1 pour 300, estimation)', 'Heaters for chicks (≈ 1 per 300, estimate)', 'Vifaa vya joto vya vifaranga (≈ 1 kwa 300, makadirio)'],
  hp_lamps: ['Lampes au milieu (≈ tous les 3 m, estimation)', 'Lamps along the middle (≈ every 3 m, estimate)', 'Taa katikati (≈ kila m 3, makadirio)'],
  hp_lh_note: ['« 1 chauffage pour 300 poussins » est le chiffre d’un vendeur de foyer à charbon au Kenya : vérifiez avec votre vendeur. Gardez un chauffage de secours (coupures de courant).', '“1 heater per 300 chicks” is a figure from a charcoal-brooder seller in Kenya: check with your seller. Keep a backup heater (power cuts).', '“Kifaa 1 kwa vifaranga 300” ni namba ya muuzaji wa jiko la mkaa Kenya: hakikisha na muuzaji wako. Kuwa na kifaa cha akiba (umeme ukikatika).'],
  hp_always: ['Toujours : 1 pédiluve, 1 thermomètre, 1 balance, seaux, un magasin fermé pour l’aliment.', 'Always: 1 footbath, 1 thermometer, 1 scale, buckets, a closed feed store.', 'Kila mara: dawa ya miguu 1, kipimajoto 1, mizani 1, ndoo, stoo iliyofungwa ya chakula.'],
  hp_long: ['Très long poulailler : pensez à 2 bâtiments séparés (un pour chaque lot, tout plein – tout vide).', 'A very long house: think of 2 separate buildings (one per flock, all in – all out).', 'Banda refu sana: fikiria majengo 2 tofauti (moja kwa kila kundi, wote ndani – wote nje).'],
  hp_hot: ['Zone chaude : moins d’oiseaux par m².', 'Hot zone: fewer birds per m².', 'Eneo la joto: kuku wachache kwa m².'],
  hp_note: ['Mesures calculées avec les repères du cours (guides de vulgarisation, guide Ross), arrondies vers le haut. Montrez ce plan à votre maçon et adaptez-le au terrain.', 'Sizes worked out from the course guidelines (extension guides, Ross guide), rounded up. Show this plan to your builder and adapt it to the land.', 'Vipimo vimehesabiwa kwa miongozo ya somo (miongozo ya ugani, mwongozo wa Ross), vimezungushwa juu. Mwonyeshe fundi wako mpango huu na uurekebishe kwa shamba.'],
  hp_add_steps: ['Ajouter les étapes de construction au projet', 'Add the building steps to the project', 'Ongeza hatua za ujenzi kwenye mradi'],
  hp_new_project: ['Créer le projet « Construire le poulailler »', 'Create the project “Build the house”', 'Tengeneza mradi “Kujenga banda”'],
  hp_proj_name: ['Construire le poulailler ({n} {k})', 'Build the house ({n} {k})', 'Kujenga banda ({k} {n})'],
  hp_steps_added: ['Étapes ajoutées ✓', 'Steps added ✓', 'Hatua zimeongezwa ✓'],
  hp_see: ['Voir le plan du poulailler pour {n} oiseaux', 'See the house plan for {n} birds', 'Ona mpango wa banda kwa kuku {n}'],
  proj_birds: ['Nombre d’oiseaux (si le projet concerne un poulailler ou un lot)', 'Number of birds (if the project is about a house or a flock)', 'Idadi ya kuku (ikiwa mradi unahusu banda au kundi)'],
  proj_kind: ['Pour', 'For', 'Kwa']
});
function hm(v) { return C.num(v, Math.round(v) === v ? 0 : 1).replace('.', I18N.lang === 'en' ? '.' : ','); }
function up(v, step) { step = step || 0.5; return Math.ceil(v / step - 1e-9) * step; }

/* where the number of birds comes from: an open project with a number → the planner → live birds → an example */
C.houseSource = function (side) {
  var pr = DB.all('projects').filter(function (p) { return +p.birds > 0 && (p.kind || 'layer') === side && !(p.steps || []).every(function (s) { return s.done; }); }).slice(-1)[0];
  if (pr) return { n: +pr.birds, src: t('hp_src_project', { p: pr.name }), project: pr };
  var plan = side === 'broiler' ? DB.settings.bplan : DB.settings.plan;
  if (plan && +plan.birds > 0) return { n: +plan.birds, src: t('hp_src_plan') };
  var alive = DB.all('flocks').filter(function (f) { return f.status !== 'closed' && C.kindOf(f) === side; }).reduce(function (s, f) { return s + C.alive(f); }, 0);
  if (alive) return { n: alive, src: t('hp_src_flocks') };
  return { n: side === 'broiler' ? 150 : 300, src: t('hp_src_default') };
};
C.houseBirds = function (side) { return C.houseSource(side).n; };
C.housePlan = function (birds, side) {
  birds = Math.max(1, Math.round(+birds || 1));
  var zone = REF.zones.find(function (z) { return z.key === DB.settings.zone; }) || REF.zones[0], hot = zone.climate === 'hot', B = side === 'broiler';
  var dens = B ? (hot ? 8 : 10) : (hot ? 4 : 4.5), area = birds / dens;
  var Wd = Math.min(8, Math.max(3, up(Math.sqrt(area / 1.8)))), L = Math.max(Wd, up(area / Wd));
  var P = { birds: birds, side: side, hot: hot, dens: dens, W: Wd, L: L, area: Wd * L, per: 2 * (Wd + L) };
  P.roof = (Wd + 2) * (L + 2); P.curtain = 2 * L; P.litter = [P.area * 0.05, P.area * 0.1];
  if (B) {
    P.tube = Math.ceil(birds / 70); P.pans = [Math.ceil(birds / 80), Math.ceil(birds / 45)];
    P.bell = Math.max(1, Math.ceil(birds * 8 / 1000)); P.mini = Math.max(1, Math.ceil(birds * 12 / 1000)); P.nipples = Math.ceil(birds / 12);
    P.brood = up(birds / 40); P.guard = up(2 * Math.sqrt(Math.PI * P.brood));
  } else {
    P.nests = [Math.ceil(birds / 5), Math.ceil(birds / 4)]; P.perch = [up(birds * 0.15), up(birds * 0.2)];
    P.feeders = [Math.ceil(birds / 30), Math.ceil(birds / 25)]; P.drinkers = [Math.ceil(birds / 30), Math.ceil(birds / 25)];
  }
  /* heat for chicks: ≈ 1 charcoal brooder per 300 chicks (a Kenyan seller's figure: an estimate, check with your seller);
     lamps: along the middle, about every 3 m (estimate), 2 lines when the house is wider than 6 m */
  if (!B) { P.brood = up(birds / 40); P.mini = Math.max(1, Math.ceil(birds * 12 / 1000)); }
  P.heaters = Math.max(1, Math.ceil(birds / 300));
  P.guard = up(P.heaters * 2 * Math.sqrt(Math.PI * P.brood / P.heaters));   // one guard ring around each heater
  P.lampRows = Wd > 6 ? 2 : 1; P.lampPer = Math.max(1, Math.round(L / 3)); P.lamps = P.lampRows * P.lampPer;
  P.long = L > 25;
  return P;
};

/* ---------- the plan screen: #/house or #/house/<projectId> ---------- */
ST.houseSide = null; ST.houseBirds = null;
S.house = function (pid) {
  var pr = pid && pid !== 'plan' && DB.get('projects', pid), side = (pr && pr.kind) || ST.houseSide || C.mode();
  var plan = side === 'broiler' ? DB.settings.bplan : DB.settings.plan;
  /* opened from the planner: use the planner's number; from a project: the project's number */
  var src = pr && +pr.birds ? { n: +pr.birds, src: t('hp_src_project', { p: pr.name }), project: pr }
    : (pid === 'plan' && plan && +plan.birds > 0 ? { n: +plan.birds, src: t('hp_src_plan') } : C.houseSource(side));
  var birds = ST.houseBirds || src.n;
  var h = UI.header('🏠 ' + t('house_plan'), pr ? '#/projects' : (pid === 'plan' ? '#/plan' : '#/more')) + '<p class="muted">' + t('hp_intro') + '</p>';
  h += '<div class="card">' + (C.farmType() === 'both' && !pr ? '<div class="chips">' + ['layer', 'broiler'].map(function (k) { return '<button class="chip' + (side === k ? ' on' : '') + '" data-act="houseSide" data-v="' + k + '">' + FT_ICONS[k] + ' ' + t('ft_' + k) + '</button>'; }).join('') + '</div>' : '') +
    '<div class="field"><label>' + t('hp_birds') + '</label><input class="green-in" type="number" inputmode="numeric" min="1" id="house-birds" value="' + birds + '"><div class="hint">' + (ST.houseBirds ? '✏️' : 'ℹ️ ' + esc(t('hp_from', { s: src.src }))) + '</div></div></div>';
  h += '<div id="house-out">' + houseOut(birds, side, pr) + '</div>';
  APP.afterRender = function (root) {
    var inp = root.querySelector('#house-birds');
    inp.addEventListener('input', function () { var n = Math.round(+inp.value); if (n > 0) { ST.houseBirds = n; root.querySelector('#house-out').innerHTML = houseOut(n, side, pr); } });
  };
  return h + UI.lessonLink(side === 'broiler' ? 104 : 4);
};
function houseOut(birds, side, pr) {
  var P = C.housePlan(birds, side), B = side === 'broiler', r = function (l, v) { return '<div class="res"><span>' + l + '</span><b>' + v + '</b></div>'; };
  var h = '<figure class="anim">' + ANIM.housebuild({ side: side, birds: birds }) + '</figure>';
  h += '<div class="card"><h3>📐 ' + t('hp_size') + '</h3>' + r(t('hp_dims'), hm(P.W) + ' m × ' + hm(P.L) + ' m') + r(t('hp_floor'), hm(P.area) + ' m²') + r(t('hp_density'), hm(P.birds / P.area)) +
    (P.hot ? '<p class="hint">☀️ ' + t('hp_hot') + '</p>' : '') + (P.long ? '<div class="note st-orange">' + t('hp_long') + '</div>' : '') + '</div>';
  h += '<div class="card"><h3>🧱 ' + t('hp_build') + '</h3>' + r(t('hp_wall'), hm(P.per - 1) + ' m') + r(t('hp_mesh'), hm(P.per) + ' m') + r(t('hp_roof'), '≈ ' + hm(P.roof) + ' m²') +
    r(t('hp_curtain'), hm(P.curtain) + ' m') + r(t('hp_litter'), hm(up(P.litter[0], 0.5)) + '–' + hm(up(P.litter[1], 0.5)) + ' m³') + '</div>';
  h += '<div class="card"><h3>' + (B ? '🍗 ' : '🥚 ') + t('hp_inside') + '</h3>' + (B ?
    r(t('hp_brood'), hm(P.brood) + ' m²') + r(t('hp_guard'), '≈ ' + hm(P.guard) + ' m') + r(t('hp_tube'), P.tube) + r(t('hp_pans'), P.pans[0] + '–' + P.pans[1]) + r(t('hp_bell'), P.bell) + r(t('hp_mini'), P.mini) + r(t('hp_nipples'), P.nipples) :
    r(t('hp_nests'), P.nests[0] + '–' + P.nests[1]) + r(t('hp_perch'), hm(P.perch[0]) + '–' + hm(P.perch[1]) + ' m') + r(t('hp_feeders'), P.feeders[0] + '–' + P.feeders[1]) + r(t('hp_drinkers'), P.drinkers[0] + '–' + P.drinkers[1])) +
    r('🔥 ' + t('hp_heaters'), P.heaters) + r('💡 ' + t('hp_lamps'), P.lamps) + '<p class="hint">ℹ️ ' + t('hp_lh_note') + '</p>' +
    '<p class="hint">🧰 ' + t('hp_always') + '</p></div>' +
    '<figure class="anim">' + ANIM.houseinside({ side: side, birds: birds }) + '</figure><p class="hint">ℹ️ ' + t('hp_note') + '</p>';
  h += pr ? '<button class="btn green big" data-act="houseSteps" data-id="' + pr.id + '" data-side="' + side + '">＋ ' + t('hp_add_steps') + '</button>'
    : '<button class="btn green big" data-act="houseProject" data-side="' + side + '" data-n="' + birds + '">🎯 ' + t('hp_new_project') + '</button>';
  return h;
}
function houseStepTexts(side) {
  var st = houseSection(side).filter(function (b) { return b.k === 'steps'; })[0];
  return st.items.map(function (it) { return bi(it[1]); });
}
ACT.houseSide = function (el) { ST.houseSide = el.getAttribute('data-v'); ST.houseBirds = null; APP.route(); };
ACT.houseSteps = function (el) {
  var p = DB.get('projects', el.getAttribute('data-id')), steps = (p.steps || []).slice(), have = steps.map(function (s) { return s.text; });
  houseStepTexts(el.getAttribute('data-side')).forEach(function (s) { if (have.indexOf(s) < 0) steps.push({ text: s, done: false }); });
  DB.update('projects', p.id, { steps: steps }); UI.toast(t('hp_steps_added'));
};
ACT.houseProject = function (el) {
  var side = el.getAttribute('data-side'), n = +el.getAttribute('data-n');
  var p = DB.add('projects', { name: t('hp_proj_name', { n: n, k: t(side === 'broiler' ? 'hp_chickens' : 'hp_hens') }), birds: n, kind: side, amount: 0, cur: C.cur(), rate: +DB.settings.rate, saved: 0, deadline: C.addDays(C.today(), 90),
    steps: houseStepTexts(side).map(function (s) { return { text: s, done: false }; }) });
  ST.houseBirds = null; UI.toast(t('saved')); location.hash = '#/house/' + p.id;
};
/* a fresh visit to the plan starts again from the project / planner number */
window.addEventListener('hashchange', function () { if (!/^#\/house/.test(location.hash)) ST.houseBirds = null; });

/* ================= inside layout (top view, to scale, adapts to the number of birds) ================= */
(function (W) { Object.keys(W).forEach(function (k) { STR.fr[k] = W[k][0]; STR.en[k] = W[k][1]; STR.sw[k] = W[k][2]; }); })({
  hi_day: ['☀️ Le jour', '☀️ Daytime', '☀️ Mchana'],
  hi_night: ['🌙 La nuit', '🌙 At night', '🌙 Usiku'],
  hi_day1: ['🐣 Jour 1', '🐣 Day 1', '🐣 Siku ya 1'],
  hi_grown: ['🍗 Semaine 4 et après', '🍗 Week 4 onwards', '🍗 Wiki ya 4 na kuendelea'],
  hi_feeder: ['mangeoire', 'feeder', 'chombo cha chakula'],
  hi_drinker: ['abreuvoir (sur briques)', 'drinker (on bricks)', 'chombo cha maji (juu ya matofali)'],
  hi_nests: ['nids (coin sombre)', 'nests (dark corner)', 'viota (pembe ya giza)'],
  hi_perches: ['perchoirs', 'perches', 'vitulio'],
  hi_door: ['porte + pédiluve', 'door + footbath', 'mlango + dawa ya miguu'],
  hi_store: ['magasin', 'store', 'stoo'],
  hi_curtain: ['rideaux (côtés longs)', 'curtains (long sides)', 'mapazia (pande ndefu)'],
  hi_guard: ['garde + chauffage', 'chick guard + heat', 'kizuizi + joto'],
  hi_paper: ['papier avec aliment', 'paper with feed', 'karatasi yenye chakula'],
  hi_tube: ['mangeoire tube', 'tube feeder', 'chombo cha bomba'],
  hi_nipple: ['ligne de tétines', 'nipple line', 'mstari wa chuchu'],
  hi_counts_l: ['{f} mangeoires · {d} abreuvoirs · {n} nids · {p} m de perchoirs', '{f} feeders · {d} drinkers · {n} nests · {p} m of perches', 'vyombo vya chakula {f} · vya maji {d} · viota {n} · vitulio m {p}'],
  hi_counts_b1: ['Aire de démarrage ≈ {a} m² · garde ≈ {g} m · {m} mini-abreuvoirs', 'Brooding area ≈ {a} m² · guard ≈ {g} m · {m} mini drinkers', 'Eneo la kulelea ≈ m² {a} · kizuizi ≈ m {g} · vyombo vidogo vya maji {m}'],
  hi_counts_b2: ['{f} mangeoires tube · {n} tétines (ou abreuvoirs équivalents)', '{f} tube feeders · {n} nipples (or the same in drinkers)', 'vyombo vya bomba {f} · chuchu {n} (au vyombo vya maji sawa)'],
  hi_chicks: ['🐣 Poussins', '🐣 Chicks', '🐣 Vifaranga'],
  hi_dawn: ['🌅 Avant l’aube (lampes)', '🌅 Before dawn (lamps)', '🌅 Kabla ya alfajiri (taa)'],
  hi_lamp: ['lampe', 'lamp', 'taa'],
  hi_heater: ['chauffage', 'heater', 'kifaa cha joto'],
  hi_guard2: ['garde', 'chick guard', 'kizuizi'],
  hi_counts_lh: ['Lampes : {l} · chauffages pour poussins : {h}', 'Lamps: {l} · heaters for chicks: {h}', 'Taa: {l} · vifaa vya joto vya vifaranga: {h}'],
  hi_n_dawn: ['Les lampes s’allument avant le lever du soleil (minuteur) : 16 h de lumière au maximum. Pas de lampe au-dessus des nids : ils restent sombres.', 'Lamps come on before sunrise (timer): at most 16 h of light. No lamp above the nests: they stay dark.', 'Taa zinawaka kabla jua halijachomoza (kipima muda): saa 16 za mwanga zaidi. Hakuna taa juu ya viota: vinabaki gizani.'],
  hi_n_night: ['La nuit : lampes éteintes, les poules dorment sur les perchoirs.', 'At night: lamps off, hens sleep on the perches.', 'Usiku: taa zimezimwa, kuku wanalala kwenye vitulio.'],
  hi_n_brood: ['Un chauffage au milieu de chaque garde. Charbon : laissez toujours une ouverture en haut (monoxyde de carbone) et gardez le feu loin de la litière.', 'One heater in the middle of each chick guard. Charcoal: always leave an opening at the top (carbon monoxide) and keep fire away from the litter.', 'Kifaa kimoja cha joto katikati ya kila kizuizi. Mkaa: acha nafasi juu kila mara (monoksidi ya kaboni) na weka moto mbali na matandiko.'],
  hi_drawn: ['Dessin simplifié : quand il y en a beaucoup, tous ne sont pas dessinés.', 'Simplified drawing: when there are many, not all are drawn.', 'Mchoro rahisi: vikiwa vingi, si vyote vimechorwa.']
});

ANIM.houseinside = function (b) {
  var side0 = (b && b.side) || (C.mode() === 'broiler' ? 'broiler' : 'layer');
  var v = (b && b.v) || side0 + '|' + (side0 === 'broiler' ? 'day1' : 'day') + '|' + ((b && b.birds) || C.houseBirds(side0));
  var p = v.split('|'), side = p[0], view = p[1], birds = +p[2] || C.houseBirds(side), P = C.housePlan(birds, side), B = side === 'broiler';
  var views = B ? [['day1', 'hi_day1'], ['grown', 'hi_grown']] : [['chicks', 'hi_chicks'], ['day', 'hi_day'], ['dawn', 'hi_dawn'], ['night', 'hi_night']];
  var tabs = '<div class="chips anim-tabs">' + views.map(function (x) { return '<button class="chip' + (view === x[0] ? ' on' : '') + '" data-act="animVariant" data-k="houseinside" data-v="' + side + '|' + x[0] + '|' + birds + '">' + esc(t(x[1])) + '</button>'; }).join('') + '</div>';
  return '<div class="anim-in">' + tabs + '<p class="hint center">🏠 ' + esc(t('hp_for', { n: C.num(birds), k: t(B ? 'hp_chickens' : 'hp_hens'), w: hm(P.W), l: hm(P.L) })) + '</p>' + insideSvg(P, view) + '</div>';
};

function insideSvg(P, view) {
  var B = P.side === 'broiler', k = Math.min(246 / P.L, 140 / P.W), hw = P.L * k, hh = P.W * k, hx = 160 - hw / 2 + 16, hy = 6 + (140 - hh) / 2;
  var s = '<svg viewBox="0 0 320 172" class="asvg">', counts = '', icons = 0, MAX = 36, seed = Math.round(P.birds) + 7;
  var rnd = function () { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
  // walls, litter, curtains on the long sides, door + footbath (west), store (east)
  s += '<rect x="' + hx + '" y="' + hy + '" width="' + hw + '" height="' + hh + '" fill="#f3e5bf" stroke="#c9774a" stroke-width="4"/>' +
    '<path d="M' + hx + ',' + (hy - 5) + ' H' + (hx + hw) + ' M' + hx + ',' + (hy + hh + 5) + ' H' + (hx + hw) + '" stroke="#b9935e" stroke-width="3" stroke-dasharray="6 3"/>' +
    '<rect x="' + (hx - 4) + '" y="' + (hy + hh - 22) + '" width="5" height="16" fill="#1f8a4c"/><rect x="' + (hx - 16) + '" y="' + (hy + hh - 22) + '" width="10" height="16" rx="2" fill="#2e7bc4" opacity=".6"/>' +
    '<rect x="' + (hx + hw + 2) + '" y="' + (hy + hh / 2 - 12) + '" width="12" height="24" fill="#e1e3dd" stroke="#6b746f"/>' +
    '<text x="' + (hx + hw / 2) + '" y="' + (hy + hh + 18) + '" class="at sm" text-anchor="middle">' + hm(P.L) + ' m</text>' +
    '<text x="' + (hx - 20) + '" y="' + (hy + hh / 2) + '" class="at sm" text-anchor="end">' + hm(P.W) + ' m</text>';
  function feeder(x, y, d) { icons++; return '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="4.5" fill="#e07b00" stroke="#8a4518" opacity="0"><animate attributeName="opacity" from="0" to="1" begin="' + d.toFixed(2) + 's" dur=".3s" fill="freeze"/></circle>'; }
  function drinker(x, y, d) { icons++; return '<rect x="' + (x - 4).toFixed(1) + '" y="' + (y - 4).toFixed(1) + '" width="8" height="8" rx="2" fill="#2e7bc4" opacity="0"><animate attributeName="opacity" from="0" to="1" begin="' + d.toFixed(2) + 's" dur=".3s" fill="freeze"/></rect>'; }
  function bird(x, y, r, c, move) {
    var dx = (rnd() - .5) * 14, dy = (rnd() - .5) * 8;
    return '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + r + '" fill="' + c + '">' + (move ? '<animateTransform attributeName="transform" type="translate" values="0,0;' + dx.toFixed(1) + ',' + dy.toFixed(1) + ';0,0" dur="' + (3 + rnd() * 3).toFixed(1) + 's" repeatCount="indefinite"/>' : '') + '</circle>';
  }
  /* spread items evenly over a zone, alternating feeder / drinker */
  function grid(x0, x1, nF, nD) {
    var shownF = Math.min(nF, MAX / 2), shownD = Math.min(nD, MAX / 2), n = shownF + shownD, rows = P.W <= 4 ? 1 : (P.W <= 6.5 ? 2 : 3), cols = Math.ceil(n / rows), out = '', i = 0, f = 0, d = 0;
    for (var r = 0; r < rows; r++) for (var c = 0; c < cols && i < n; c++, i++) {
      var x = x0 + (c + .5) * (x1 - x0) / cols, y = hy + (r + .5) * hh / rows, wantF = (r + c) % 2 === 0;
      if ((wantF && f < shownF) || d >= shownD) { out += feeder(x, y, .3 + i * .06); f++; } else { out += drinker(x, y, .3 + i * .06); d++; }
    }
    return out;
  }
  /* brooding: one chick guard per heater, at the far end from the door, to scale (drawn up to 8) */
  function brood(col) {
    var nd = Math.min(P.heaters, 8), a = P.brood / nd, r = Math.max(9, Math.sqrt(a / Math.PI) * k), out = '';
    r = Math.min(r, hh / 2 - 4);
    var rowsFit = Math.max(1, Math.floor((hh - 4) / (2 * r + 6))), rows = Math.min(nd, rowsFit), cols = Math.ceil(nd / rows), centres = [];
    for (var i = 0; i < nd; i++) { var c = Math.floor(i / rows), rr = i % rows, inRow = Math.min(rows, nd - c * rows);
      centres.push([hx + hw - 6 - r - c * (2 * r + 6), hy + (rr + .5) * hh / inRow]); }
    centres.forEach(function (o, i) {
      out += '<circle cx="' + o[0].toFixed(1) + '" cy="' + o[1].toFixed(1) + '" r="' + r.toFixed(1) + '" fill="#fff3c4" stroke="#8a6a45" stroke-width="2.5"/>' +
        '<rect x="' + (o[0] - r * .55).toFixed(1) + '" y="' + (o[1] + r * .3).toFixed(1) + '" width="' + (r * .45).toFixed(1) + '" height="' + (r * .3).toFixed(1) + '" fill="#fff" stroke="#ccc"/>';
      for (var m = 0; m < 3; m++) { var an = (m / 3) * Math.PI * 2 + .5; out += drinker(o[0] + Math.cos(an) * r * .65, o[1] + Math.sin(an) * r * .65, .3 + (i * 3 + m) * .06); }
      for (var c2 = 0; c2 < Math.max(4, Math.round(18 / nd)); c2++) { var a2 = rnd() * Math.PI * 2, d2 = r * (.3 + rnd() * .45); out += bird(o[0] + Math.cos(a2) * d2, o[1] + Math.sin(a2) * d2, 2.1, col, true); }
      out += '<circle cx="' + o[0].toFixed(1) + '" cy="' + o[1].toFixed(1) + '" r="9" fill="#d23c1e" opacity=".18"><animate attributeName="r" values="7;11;7" dur="1.6s" repeatCount="indefinite"/></circle><circle cx="' + o[0].toFixed(1) + '" cy="' + o[1].toFixed(1) + '" r="4.5" fill="#d23c1e" stroke="#7a1d0c"/>';
    });
    /* the label goes left of the guards, drawn last (over the lamps) with a light halo; no room → only the legend names it */
    var west = Math.min.apply(null, centres.map(function (o) { return o[0]; })) - r;
    guardLabel = west - hx > 80 ? '<text x="' + (west - 6).toFixed(1) + '" y="' + (hy + hh / 2 + 4) + '" class="at sm" text-anchor="end" style="paint-order:stroke;stroke:#f3e5bf;stroke-width:4px">' + esc(t('hi_guard2')) + ' →</text>' : '';
    return out;
  }
  /* lamps along the middle; lit (with a glow) when they are used */
  function lamps(lit) {
    var out = '';
    for (var rw = 0; rw < P.lampRows; rw++) for (var i = 0; i < Math.min(P.lampPer, 14); i++) {
      var x = hx + (i + .5) * hw / Math.min(P.lampPer, 14), y = hy + (rw + 1) * hh / (P.lampRows + 1);
      if (!B && x > hx + hw * 0.9) x = hx + hw * 0.86;   // never above the nests
      out += (lit ? '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="13" fill="#ffe680" opacity=".35"><animate attributeName="opacity" values=".2;.45;.2" dur="2.4s" repeatCount="indefinite"/></circle>' : '') +
        '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="3.4" fill="' + (lit ? '#fff6b0' : '#d9d6c8') + '" stroke="#8a7a1a" stroke-width="1"/>';
    }
    return out;
  }
  var guardLabel = '', guardKey = ['#8a6a45', 'hi_guard2', 'ring'];
  var key = [], note = '', lampKey = ['#fff6b0', 'hi_lamp', 'c'], heatKey = ['#d23c1e', 'hi_heater', 'c'];
  if (!B && view === 'chicks') {
    // layer chicks: brooding at the far end, the rest of the house waits
    s += brood('#e9c46a') + lamps(true);
    s += guardLabel;
    key = [guardKey, heatKey, ['#2e7bc4', 'hi_drinker'], ['#ffffff', 'hi_paper'], lampKey];
    counts = esc(t('hi_counts_b1', { a: hm(P.brood), g: hm(P.guard), m: P.mini }));
    note = t('hi_n_brood');
  } else if (!B) {
    var px1 = hx + hw * 0.2, nx0 = hx + hw - Math.max(10, hw * 0.08);
    // perches at the west end (a ladder of bars), nests along the dark east wall
    for (var j = 0; j < 5; j++) s += '<line x1="' + (hx + 6 + j * (px1 - hx - 12) / 4).toFixed(1) + '" y1="' + (hy + 6) + '" x2="' + (hx + 6 + j * (px1 - hx - 12) / 4).toFixed(1) + '" y2="' + (hy + hh - 6) + '" stroke="#8a6a45" stroke-width="3"/>';
    var nn = Math.min(P.nests[0], 24);
    for (var q = 0; q < nn; q++) { var ny = hy + 4 + q * (hh - 8) / nn; s += '<rect x="' + (nx0 + 2) + '" y="' + ny.toFixed(1) + '" width="' + (hx + hw - nx0 - 5) + '" height="' + Math.max(2, (hh - 8) / nn - 1).toFixed(1) + '" fill="#6b4a2b"/>'; }
    s += grid(px1 + 6, nx0 - 4, P.feeders[0], P.drinkers[0]);
    // hens: by day around feeders and water, at night on the perches
    for (var h = 0; h < 14; h++) {
      if (view === 'night') s += bird(hx + 8 + rnd() * (px1 - hx - 16), hy + 6 + rnd() * (hh - 12), 3.2, '#b45f28', false);
      else s += bird(px1 + 10 + rnd() * (nx0 - px1 - 20), hy + 6 + rnd() * (hh - 12), 3.2, '#b45f28', true);
    }
    if (view === 'night') s += '<rect x="' + hx + '" y="' + hy + '" width="' + hw + '" height="' + hh + '" fill="#1d2a44" opacity=".25"/>';
    if (view === 'dawn') s += '<rect x="' + hx + '" y="' + hy + '" width="' + hw + '" height="' + hh + '" fill="#2a3a66" opacity=".18"/>';
    s += lamps(view === 'dawn');
    key = [['#e07b00', 'hi_feeder', 'c'], ['#2e7bc4', 'hi_drinker'], ['#6b4a2b', 'hi_nests'], ['#8a6a45', 'hi_perches'], lampKey];
    note = view === 'dawn' ? t('hi_n_dawn') : (view === 'night' ? t('hi_n_night') : '');
    counts = esc(t('hi_counts_l', { f: P.feeders[0] + '–' + P.feeders[1], d: P.drinkers[0] + '–' + P.drinkers[1], n: P.nests[0] + '–' + P.nests[1], p: hm(P.perch[0]) + '–' + hm(P.perch[1]) }));
  } else if (view === 'day1') {
    // day 1: only the warm chick guards are used; the rest waits (litter ready)
    s += brood('#ffd84a') + lamps(true);
    s += guardLabel;
    key = [guardKey, heatKey, ['#2e7bc4', 'hi_drinker'], ['#ffffff', 'hi_paper'], lampKey];
    counts = esc(t('hi_counts_b1', { a: hm(P.brood), g: hm(P.guard), m: P.mini }));
    note = t('hi_n_brood');
  } else {
    // from week 4: whole house, tube feeders in rows, nipple lines between them
    var rows = P.W <= 4 ? 1 : 2, nf = Math.min(P.tube, MAX), per = Math.ceil(nf / rows);
    for (var rw = 0; rw < rows; rw++) {
      var fy = hy + (rw + .5) * hh / rows, ly = rows === 1 ? hy + hh * .78 : hy + (rw === 0 ? hh * .5 : hh * .5) + (rw === 0 ? -3 : 3);
      for (var c3 = 0; c3 < per; c3++) s += feeder(hx + 10 + (c3 + .5) * (hw - 20) / per, fy, .3 + (rw * per + c3) * .05);
      if (rw === 0 || rows === 1) s += '<line x1="' + (hx + 8) + '" y1="' + ly + '" x2="' + (hx + hw - 8) + '" y2="' + ly + '" stroke="#2e7bc4" stroke-width="2" stroke-dasharray="1 5" stroke-linecap="round"/>';
    }
    for (var c4 = 0; c4 < 22; c4++) s += bird(hx + 8 + rnd() * (hw - 16), hy + 6 + rnd() * (hh - 12), 3.4, '#f7f2e8', true).replace('<circle', '<circle stroke="#b9935e" stroke-width=".8"');
    s += lamps(false);
    key = [['#e07b00', 'hi_tube', 'c'], ['#2e7bc4', 'hi_nipple'], lampKey];
    counts = esc(t('hi_counts_b2', { f: P.tube, n: P.nipples }));
  }
  s += '</svg>';
  key = key.concat([['#2e7bc4', 'hi_door', 'door'], ['#e1e3dd', 'hi_store'], ['#b9935e', 'hi_curtain', 'dash']]);
  var legend = '<div class="hi-key">' + key.map(function (x) {
    if (x[2] === 'ring') return '<span><i style="border:2.5px solid ' + x[0] + ';border-radius:50%;background:#fff3c4"></i>' + esc(t(x[1])) + '</span>';
    var sw = x[2] === 'c' ? '<i style="background:' + x[0] + ';border-radius:50%"></i>' : (x[2] === 'dash' ? '<i style="border-top:3px dashed ' + x[0] + ';height:0;margin-top:6px"></i>' : '<i style="background:' + x[0] + ';border:1px solid #bbb"></i>');
    return '<span>' + sw + esc(t(x[1])) + '</span>';
  }).join('') + '</div>';
  counts += '<br>' + esc(t('hi_counts_lh', { l: P.lamps, h: P.heaters }));
  return s + '<p class="hint center"><b>' + counts + '</b></p>' + legend + (note ? '<p class="hint center">' + esc(note) + '</p>' : '') + ((B ? P.tube : P.feeders[0] + P.drinkers[0]) > MAX / 2 || (!B && P.nests[0] > 24) ? '<p class="hint center">' + t('hi_drawn') + '</p>' : '');
}
