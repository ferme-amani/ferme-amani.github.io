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
  var v = (b && b.v) || 'build|' + ((b && b.side) || (C.mode() === 'broiler' ? 'broiler' : 'layer'));
  var view = v.split('|')[0], side = v.split('|')[1] || 'layer', btn = function (k, l) { return '<button class="chip' + (view === k ? ' on' : '') + '" data-act="animVariant" data-k="housebuild" data-v="' + k + '|' + side + '">' + esc(bi(l)) + '</button>'; };
  var tabs = '<div class="chips anim-tabs">' + btn('build', ['🔨 Construction', '🔨 How it is built', '🔨 Ujenzi']) + btn('top', ['🧭 Vu de dessus', '🧭 Seen from above', '🧭 Kutoka juu']) + '</div>';
  return '<div class="anim-in">' + tabs + (view === 'top' ? houseTop(side) : houseBuild(side)) + '</div>';
};

function appear(i, inner) { return '<g opacity="0">' + inner + '<animate attributeName="opacity" from="0" to="1" begin="' + (0.3 + i * 0.75).toFixed(2) + 's" dur=".5s" fill="freeze"/></g>'; }
function num(n, x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="8" fill="#1f8a4c"/><text x="' + x + '" y="' + (y + 3.5) + '" text-anchor="middle" class="at w b" style="font-size:10px">' + n + '</text>'; }

function houseBuild(side) {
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
    '<rect x="276" y="' + G + '" width="8" height="8" fill="url(#hmesh)"/><rect x="36" y="' + G + '" width="8" height="8" fill="url(#hmesh)"/>' + num(4, 268, 112));
  // 5 roof with overhang
  s += appear(4, '<path d="M8,94 L160,42 L312,94" fill="none" stroke="#6b746f" stroke-width="6" stroke-linejoin="round"/>' + num(5, 160, 30) +
    '<path d="M8,104 H36" stroke="#555" stroke-width="1"/><path d="M8,100 v8 M36,100 v8" stroke="#555"/>' + txt(22, 118, ['≈ 1 m', '≈ 1 m', '≈ m 1'], { cls: 'sm' }));
  // 6 curtain on the windy side, opening from the top
  s += appear(5, '<rect x="26" y="92" width="7" height="' + (G - 36 - 92) + '" fill="#b9935e"><animate attributeName="y" values="92;118;118;92" dur="6s" begin="5s" repeatCount="indefinite"/><animate attributeName="height" values="' + (G - 36 - 92) + ';' + (G - 36 - 118) + ';' + (G - 36 - 118) + ';' + (G - 36 - 92) + '" dur="6s" begin="5s" repeatCount="indefinite"/></rect>' + num(6, 16, 140) +
    '<path d="M0,0 h14 m-5,-4 l5,4 l-5,4" stroke="#2e7bc4" stroke-width="2" fill="none" transform="translate(2,80)"/>' + txt(4, 74, ['vent', 'wind', 'upepo'], { cls: 'sm', a: 'start' }));
  // 7 litter
  s += appear(6, '<rect x="46" y="' + (G - 14) + '" width="228" height="6" fill="#e6cf95"/>' + num(7, 200, G - 24));
  // interior: layers or meat chickens
  var inside = '';
  if (side === 'broiler') {
    inside = '<ellipse cx="96" cy="' + (G - 14) + '" rx="40" ry="5" fill="none" stroke="#8a6a45" stroke-width="3"/><path d="M96,130 v24" stroke="#555"/><circle cx="96" cy="158" r="7" fill="#e07b00"><animate attributeName="opacity" values=".6;1;.6" dur="1.4s" repeatCount="indefinite"/></circle>' +
      [70, 84, 104, 118].map(function (x, i) { return '<circle cx="' + x + '" cy="' + (G - 17 - (i % 2) * 2) + '" r="3.2" fill="#ffd84a" stroke="#c9a000" stroke-width=".6"/>'; }).join('') +
      '<rect x="176" y="150" width="8" height="26" fill="#8d948f"/><path d="M168,176 h24" stroke="#6b746f" stroke-width="4"/><path d="M216,176 q8,-14 16,0 z" fill="#2e7bc4"/>' +
      hen(150, G - 22, .55) + hen(205, G - 22, .55, true) + hen(250, G - 22, .55) +
      txt(96, 124, ['coin de démarrage', 'brooding corner', 'kona ya kulelea'], { cls: 'sm' });
  } else {
    inside = '<rect x="236" y="134" width="36" height="12" fill="#8a6a45"/><rect x="238" y="122" width="10" height="12" fill="#6b4a2b"/><rect x="250" y="122" width="10" height="12" fill="#6b4a2b"/><rect x="262" y="122" width="10" height="12" fill="#6b4a2b"/>' +
      txt(254, 116, ['nids', 'nests', 'viota'], { cls: 'sm' }) + '<path d="M60,182 L80,140 M100,182 L80,140 M66,170 H94 M72,156 H88" stroke="#8a6a45" stroke-width="3"/>' + txt(80, 134, ['perchoir', 'perch', 'kitulio'], { cls: 'sm' }) +
      '<rect x="150" y="150" width="8" height="26" fill="#8d948f"/><path d="M142,176 h24" stroke="#6b746f" stroke-width="4"/>' + hen(120, G - 22, .6) + hen(195, G - 22, .6, true);
  }
  s += appear(7, inside);
  // 8 width
  s += appear(8, '<path d="M40,' + (G + 16) + ' H280" stroke="#555" stroke-width="1"/><path d="M40,' + (G + 12) + ' v8 M280,' + (G + 12) + ' v8" stroke="#555"/>' + num(8, 160, G + 16) + txt(200, G + 30, ['6–8 m', '6–8 m', 'm 6–8'], { cls: 'sm b' }));
  // air moving above the birds once built
  s += [0, 1].map(function (i) { return '<path d="M0,0 h12 m-4,-4 l4,4 l-4,4" stroke="#2e7bc4" stroke-width="2" fill="none" opacity="0"><animate attributeName="opacity" from="0" to=".9" begin="' + (7 + i * 1.7) + 's" dur=".3s" fill="freeze"/><animateMotion dur="3.5s" begin="' + (7 + i * 1.7) + 's" repeatCount="indefinite" path="M40,' + (104 + i * 12) + ' H280"/></path>'; }).join('');
  s += txt(160, 246, ['L’air passe au-dessus des oiseaux, pas sur eux', 'Air passes above the birds, not onto them', 'Hewa inapita juu ya kuku, si juu yao moja kwa moja'], { cls: 'sm' });
  var legend = '<ol class="house-legend">' + HOUSE_PARTS.map(function (p) { return '<li>' + esc(bi(p)) + '</li>'; }).join('') + '</ol>';
  return s + '</svg>' + legend;
}

function houseTop(side) {
  var s = '<svg viewBox="0 0 320 250" class="asvg">';
  // fence
  s += '<rect x="20" y="40" width="280" height="170" rx="6" fill="none" stroke="#8a6a45" stroke-width="2" stroke-dasharray="6 4"/>' + txt(26, 54, ['clôture', 'fence', 'uzio'], { cls: 'sm', a: 'start' });
  // house: long sides north and south
  s += '<rect x="70" y="95" width="180" height="60" fill="#f3e5bf" stroke="#6b746f" stroke-width="4"/>' + txt(160, 122, side === 'broiler' ? ['Poulailler (poulets de chair)', 'House (meat chickens)', 'Banda (kuku wa nyama)'] : ['Poulailler (pondeuses)', 'House (layers)', 'Banda (kuku wa mayai)'], { cls: 'b' }) +
    txt(160, 138, ['côté long au nord et au sud', 'long sides north and south', 'pande ndefu kaskazini na kusini'], { cls: 'sm' });
  // store, door, footbath
  s += '<rect x="250" y="105" width="30" height="40" fill="#e1e3dd" stroke="#6b746f" stroke-width="2"/>' + txt(268, 90, ['magasin', 'store', 'stoo'], { cls: 'sm' }) +
    '<rect x="96" y="155" width="20" height="5" fill="#1f8a4c"/><rect x="96" y="162" width="20" height="8" rx="2" fill="#2e7bc4" opacity=".6"/>' + txt(106, 182, ['porte + pédiluve', 'door + footbath', 'mlango + dawa ya miguu'], { cls: 'sm' });
  if (side === 'broiler') s += '<rect x="76" y="101" width="40" height="22" fill="none" stroke="#e07b00" stroke-width="2" stroke-dasharray="3 2"/>';
  // compass
  s += '<path d="M290,20 v-12 m-4,5 l4,-5 l4,5" stroke="#111" stroke-width="2" fill="none"/>' + txt(290, 34, ['N', 'N', 'K'], { cls: 'sm b' });
  // sun: morning in the east (right), evening in the west (left): it only reaches the short ends
  s += '<path d="M40,232 Q160,190 280,232" fill="none" stroke="#f2b230" stroke-dasharray="3 3"/>' +
    '<circle r="9" fill="#f2b230"><animateMotion dur="8s" repeatCount="indefinite" path="M290,226 Q160,186 30,226"/></circle>' +
    txt(300, 244, ['Est (matin)', 'East (morning)', 'Mashariki (asubuhi)'], { cls: 'sm', a: 'end' }) + txt(20, 244, ['Ouest (soir)', 'West (evening)', 'Magharibi (jioni)'], { cls: 'sm', a: 'start' });
  // wind on the long side
  s += [0, 1, 2].map(function (i) { return '<path d="M0,0 v12 m-4,-5 l4,5 l4,-5" stroke="#2e7bc4" stroke-width="2" fill="none"><animateMotion dur="2.5s" begin="-' + (i * 0.8) + 's" repeatCount="indefinite" path="M' + (110 + i * 50) + ',58 V88"/></path>'; }).join('') +
    txt(160, 34, ['vent → rideaux de ce côté', 'wind → curtains on this side', 'upepo → mapazia upande huu'], { cls: 'sm' });
  s += txt(160, 194, ['Terrain plus haut, l’eau de pluie part loin du poulailler', 'Higher ground, rain water flows away from the house', 'Ardhi ya juu, maji ya mvua yanatoka mbali na banda'], { cls: 'sm' });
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
    { t: 'h', x: ['Construire dans le bon ordre', 'Building in the right order', 'Kujenga kwa mpangilio sahihi'] },
    { t: 'anim', k: 'steps', items: [
      ['📍', ['Choisir un terrain haut et sec, tracer l’axe est–ouest', 'Choose high, dry ground, mark the east–west line', 'Chagua ardhi ya juu na kavu, chora mstari mashariki–magharibi']],
      ['🧱', ['Fondation, sol en ciment, mur bas', 'Foundation, cement floor, low wall', 'Msingi, sakafu ya saruji, ukuta mfupi']],
      ['🪵', ['Poteaux et toit qui dépasse', 'Posts and an overhanging roof', 'Nguzo na paa linalozidi']],
      ['🕸️', ['Grillage enterré, rideaux côté vent', 'Buried mesh, curtains on the windy side', 'Wavu uliozikwa, mapazia upande wa upepo']],
      ['🚪', ['Porte à clé, pédiluve, magasin', 'Lockable door, footbath, store', 'Mlango wa ufunguo, dawa ya miguu, stoo']],
      [B ? '🔥' : '🪺', B ? ['Litière, matériel, tester le chauffage la nuit avant', 'Litter, equipment, test the heating the night before', 'Matandiko, vifaa, jaribu joto usiku kabla'] : ['Litière, nids, perchoirs, matériel', 'Litter, nests, perches, equipment', 'Matandiko, viota, vitulio, vifaa']]
    ], cap: ['Notez chaque achat de matériaux dans l’application (Dépense → Matériel) : vous saurez ce que le poulailler a coûté.', 'Record every materials purchase in the app (Expense → Equipment): you will know what the house cost.', 'Andika kila ununuzi wa vifaa kwenye programu (Matumizi → Vifaa): utajua banda liligharimu kiasi gani.'] },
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
