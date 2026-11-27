/* Course modules 4–5. Every text is [français, English]. */

LESSONS[4] = {
  min: 12,
  goals: [
    ['Litière profonde ou cages ?', 'Deep litter or cages?'],
    ['La place qu’il faut pour chaque oiseau', 'How much space each bird needs'],
    ['Air, lumière et orientation du poulailler', 'Air, light and which way the house faces'],
    ['Le matériel et les matériaux locaux', 'Equipment and local materials']
  ],
  body: [
    { t: 'h', x: ['Litière profonde ou cages ?', 'Deep litter or cages?'] },
    { t: 'table', head: ['', ['🪵 Litière profonde (au sol)', '🪵 Deep litter (on the floor)'], ['🔲 Cages', '🔲 Cages']],
      rows: [
        [['Coût', 'Cost'], ['Bas, matériaux locaux', 'Low, local materials'], ['Élevé', 'High']],
        [['Œufs', 'Eggs'], ['Parfois sales : il faut des nids', 'Sometimes dirty: nests needed'], ['Propres', 'Clean']],
        [['Les poules', 'The hens'], ['Bougent, grattent', 'Move, scratch'], ['Peu de mouvement', 'Little movement']],
        [['Risque', 'Risk'], ['Litière mouillée → {{coccidiosis|coccidiose}}', 'Wet litter → {{coccidiosis}}'], ['Pannes, matériel cher', 'Breakdowns, costly equipment']]
      ] },
    { t: 'p', x: ['**Notre conseil** : commencez en {{deep_litter|litière profonde}}. C’est moins cher, se construit avec des matériaux locaux, et convient à 200–500 poules.', '**Our advice**: start with {{deep_litter}}. It is cheaper, built with local materials, and suits 200–500 hens.'] },
    { t: 'h', x: ['La place pour chaque oiseau', 'Space for each bird'] },
    { t: 'table', head: [['Âge', 'Age'], ['Oiseaux par m² (environ)', 'Birds per m² (approx.)']],
      rows: [
        [['Poussins, 1res semaines (dans le cercle)', 'Chicks, first weeks (in the ring)'], '20 – 30'],
        [['Poulettes 6–18 semaines', 'Pullets 6–18 weeks'], '8 – 10'],
        [['Pondeuses, litière profonde', 'Layers, deep litter'], ['4 – 5 (moins s’il fait chaud)', '4 – 5 (fewer if hot)']]
      ],
      note: ['Chiffres approximatifs des guides de vulgarisation ; ils changent selon le climat et la race. Exemple : 300 pondeuses ÷ 4,5 ≈ 65 m², soit environ 6 m × 11 m.', 'Approximate figures from extension guides; they change with climate and breed. Example: 300 layers ÷ 4.5 ≈ 65 m², about 6 m × 11 m.'] },
    { t: 'h', x: ['L’air et le soleil', 'Air and sun'] },
    { t: 'ul', x: [
      ['Placez le poulailler avec les **longs côtés vers le nord et le sud** (axe est–ouest). Le soleil du matin et du soir n’entre pas dedans.', 'Place the house with the **long sides facing north and south** (east–west axis). Morning and evening sun stays out.'],
      ['**Pas trop large** (environ 6 à 8 m), pour que l’air traverse.', '**Not too wide** (about 6 to 8 m), so air can cross.'],
      ['Un **mur bas** (50–60 cm) en briques, puis du **grillage** jusqu’au toit.', 'A **low wall** (50–60 cm) of bricks, then **wire mesh** up to the roof.'],
      ['Un toit qui **dépasse d’environ 1 m** pour garder la pluie dehors.', 'A roof that **overhangs about 1 m** to keep rain out.'],
      ['Une odeur forte d’{{ammonia|ammoniac}} (qui pique les yeux) = pas assez d’air ou litière trop mouillée.', 'A strong {{ammonia}} smell (stings the eyes) = not enough air or litter too wet.']
    ] },
    { t: 'anim', k: 'house', cap: ['Touchez les boutons pour voir le modèle des hauts plateaux et celui de la plaine chaude.', 'Tap the buttons to see the highland model and the hot-plain model.'] },
    { t: 'local', x: ['**Bukavu, Kabare, Walungu** (hauts plateaux, environ 1 500 m) : les nuits sont fraîches et la pluie vient avec le vent. Mettez des **rideaux** (sacs ou bâches) du côté du vent : fermés la nuit et sous la pluie, ouverts le jour. Évitez les courants d’air à la hauteur des oiseaux. **Uvira / Ruzizi** (plus bas et chaud) : toit plus haut, ouverture au faîte, arbres pour l’ombre, beaucoup d’eau fraîche ; le {{heat_stress|stress thermique}} fait baisser la ponte.',
      '**Bukavu, Kabare, Walungu** (highlands, about 1,500 m): nights are cool and rain comes with wind. Put **curtains** (sacks or tarps) on the windy side: closed at night and in rain, open in the day. Avoid draughts at bird height. **Uvira / Ruzizi** (lower and hot): higher roof, an opening at the ridge, trees for shade, lots of cool water; {{heat_stress}} lowers laying.'] },
    { t: 'h', x: ['La lumière', 'Light'] },
    { t: 'p', x: ['Près de l’équateur, le jour dure **environ 12 heures** toute l’année. Les guides des races donnent au maximum **16 heures de lumière** par jour pour les pondeuses. On ajoute donc une lampe **le matin avant le lever du soleil** (et/ou le soir), avec une minuterie. Une lampe solaire suffit. On verra les détails au module 7.',
      'Near the equator, the day lasts **about 12 hours** all year. Breed guides give at most **16 hours of light** per day for layers. So we add a lamp **in the morning before sunrise** (and/or in the evening), with a timer. A solar lamp is enough. Details in module 7.'] },
    { t: 'warn', x: ['Ne diminuez jamais les heures de lumière pendant la ponte : la ponte chute.', 'Never reduce light hours during lay: laying drops.'] },
    { t: 'h', x: ['Le matériel', 'Equipment'] },
    { t: 'table', head: [['Matériel', 'Equipment'], ['Combien (environ)', 'How many (approx.)']],
      rows: [
        [['Mangeoire ronde suspendue', 'Hanging round feeder'], ['1 pour 25–30 poules', '1 per 25–30 hens']],
        [['Abreuvoir 4–8 L', 'Drinker 4–8 L'], ['1 pour 25–30 oiseaux', '1 per 25–30 birds']],
        [['{{nest_box|Nid}} (≈ 30 × 30 × 35 cm, sombre)', '{{nest_box|Nest}} (≈ 30 × 30 × 35 cm, dark)'], ['1 pour 4–5 poules', '1 per 4–5 hens']],
        [['{{perch|Perchoir}}', '{{perch}}'], ['15–20 cm par poule', '15–20 cm per hen']],
        [['{{footbath|Pédiluve}} à la porte', '{{footbath}} at the door'], '1'],
        [['Balance, thermomètre, seaux', 'Scale, thermometer, buckets'], '1 +']
      ],
      note: ['Ce sont des repères courants, à adapter selon le modèle du fabricant. Mieux vaut un peu trop de mangeoires et d’abreuvoirs que pas assez.', 'These are common guidelines; adapt them to the maker’s model. Better slightly too many feeders and drinkers than too few.'] },
    { t: 'h', x: ['Construire avec les matériaux locaux', 'Building with local materials'] },
    { t: 'ul', x: [
      ['Fondation et mur bas : pierres ou briques cuites.', 'Foundation and low wall: stones or fired bricks.'],
      ['Poteaux : eucalyptus traité.', 'Posts: treated eucalyptus.'],
      ['Grillage à petites mailles (contre les oiseaux sauvages, rats et serpents).', 'Small-mesh wire (against wild birds, rats and snakes).'],
      ['Toit : tôles. En zone chaude, ajoutez un plafond ou de l’herbe sèche dessous pour garder le frais.', 'Roof: iron sheets. In hot areas, add a ceiling or dry grass underneath to keep it cool.'],
      ['Sol en ciment : plus facile à laver, et les rats ne creusent pas.', 'Cement floor: easier to wash, and rats cannot dig in.'],
      ['{{litter|Litière}} de 5 à 10 cm : copeaux de bois, balles de riz ou herbe sèche coupée. Jamais moisie.', '{{litter|Litter}} 5 to 10 cm deep: wood shavings, rice husks or chopped dry grass. Never mouldy.'],
      ['Un magasin fermé pour l’aliment, avec les sacs sur des palettes (pas sur le sol).', 'A closed store for feed, with bags on pallets (not on the floor).']
    ] },
    { t: 'h', x: ['La sécurité', 'Security'] },
    { t: 'p', x: ['Une clôture, une porte qui ferme à clé, et si possible quelqu’un qui dort près du poulailler. Bouchez tous les trous contre les rats et les serpents.', 'A fence, a lockable door, and if possible someone who sleeps near the house. Close every hole against rats and snakes.'] }
  ],
  tips: [
    ['Construisez le poulailler pour votre prochain lot aussi : prévoyez la place pour grandir.', 'Build the house for your next flock too: plan space to grow.'],
    ['Mettez les nids dans un coin sombre, à environ 50 cm du sol, avant les premiers œufs.', 'Put nests in a dark corner, about 50 cm off the floor, before the first eggs.'],
    ['Placez les abreuvoirs sur des briques pour garder la litière sèche.', 'Put drinkers on bricks to keep the litter dry.']
  ],
  mistakes: [
    ['Un poulailler fermé de tous les côtés (pas d’air).', 'A house closed on every side (no air).'],
    ['Les longs côtés face au soleil levant et couchant.', 'Long sides facing the rising and setting sun.'],
    ['Trop d’oiseaux pour la place.', 'Too many birds for the space.'],
    ['Pas de magasin : l’aliment prend l’humidité et moisit.', 'No store: feed takes in moisture and goes mouldy.']
  ],
  checklist: [
    ['J’ai calculé la surface (m²) pour mes oiseaux', 'I calculated the area (m²) for my birds'],
    ['Les longs côtés sont nord et sud', 'The long sides face north and south'],
    ['Il y a du grillage et un mur bas', 'There is wire mesh and a low wall'],
    ['J’ai les rideaux (zone fraîche) ou l’ombre (zone chaude)', 'I have curtains (cool area) or shade (hot area)'],
    ['Nids, perchoirs, mangeoires, abreuvoirs, pédiluve sont prêts', 'Nests, perches, feeders, drinkers, footbath are ready'],
    ['Le magasin à aliment est fermé et sec', 'The feed store is closed and dry']
  ],
  quiz: [
    { q: ['Combien de pondeuses environ par m² en litière profonde ?', 'About how many layers per m² on deep litter?'], a: [['1', '1'], ['4 à 5', '4 to 5'], ['15', '15']], c: 1,
      why: ['Environ 4 à 5 ; moins quand il fait chaud.', 'About 4 to 5; fewer when it is hot.'] },
    { q: ['Dans quel sens placer le poulailler ?', 'Which way should the house face?'], a: [['Longs côtés nord et sud', 'Long sides north and south'], ['Longs côtés est et ouest', 'Long sides east and west'], ['Peu importe', 'It does not matter']], c: 0,
      why: ['Ainsi le soleil du matin et du soir n’entre pas.', 'That way morning and evening sun does not come in.'] },
    { q: ['Combien d’heures de lumière au maximum pour des pondeuses ?', 'How many hours of light at most for layers?'], a: [['12', '12'], ['16', '16'], ['24', '24']], c: 1,
      why: ['Les guides des races donnent environ 16 heures au maximum. Jamais 24 h.', 'Breed guides give about 16 hours at most. Never 24 h.'] },
    { q: ['Une forte odeur d’ammoniac veut dire…', 'A strong ammonia smell means…'], a: [['Tout va bien', 'All is well'], ['Pas assez d’air ou litière mouillée', 'Not enough air or wet litter']], c: 1,
      why: ['L’ammoniac abîme les poumons et les yeux des poules. Aérez et changez la litière mouillée.', 'Ammonia damages hens’ lungs and eyes. Ventilate and replace wet litter.'] }
  ],
  sources: [SRC.fao2004, SRC.isa, SRC.lohmann, SRC.hyline]
};

LESSONS[5] = {
  min: 12,
  goals: [
    ['Préparer l’endroit chaud pour les poussins', 'Prepare the warm area for chicks'],
    ['La bonne température semaine par semaine', 'The right temperature week by week'],
    ['Lire le comportement des poussins', 'Read the chicks’ behaviour'],
    ['La première eau et le premier aliment', 'The first water and first feed']
  ],
  body: [
    { t: 'h', x: ['C’est quoi le démarrage ?', 'What is brooding?'] },
    { t: 'p', x: ['Un poussin ne sait pas se garder au chaud seul pendant ses premières semaines. Le {{brooding|démarrage}} (ou « chauffage ») lui donne la chaleur de sa mère. Ces 6 semaines décident de la santé de tout le lot.',
      'A chick cannot keep itself warm alone in its first weeks. {{brooding|Brooding}} gives it the warmth of its mother. These 6 weeks decide the health of the whole flock.'] },
    { t: 'h', x: ['Préparer 1 à 2 jours avant l’arrivée', 'Prepare 1 to 2 days before arrival'] },
    { t: 'ol', x: [
      ['Nettoyez, désinfectez et laissez **sécher** le poulailler.', 'Clean, disinfect and let the house **dry**.'],
      ['Mettez 5 à 10 cm de {{litter|litière}} sèche.', 'Spread 5 to 10 cm of dry {{litter}}.'],
      ['Installez un {{guard_ring|cercle de garde}} : carton ou contreplaqué de 45–50 cm de haut, en rond (pas de coins où les poussins s’écrasent).', 'Set up a {{guard_ring}}: cardboard or plywood 45–50 cm high, in a circle (no corners where chicks pile up).'],
      ['Allumez le chauffage **24 à 48 heures avant** (conseil du guide Hy-Line), pour que le sol soit chaud.', 'Turn the heater on **24 to 48 hours before** (Hy-Line guide advice), so the floor is warm.'],
      ['Remplissez les abreuvoirs à l’avance : l’eau doit être à la température de la pièce, pas froide.', 'Fill drinkers in advance: water should be at room temperature, not cold.'],
      ['Couvrez une partie de la litière avec du papier et mettez-y un peu d’aliment poussin.', 'Cover part of the litter with paper and put some chick feed on it.']
    ] },
    { t: 'h', x: ['La température', 'Temperature'] },
    { t: 'table', head: [['Âge', 'Age'], ['Température à la hauteur des poussins (au sol)', 'Temperature at chick height (floor)']],
      rows: [
        [['Jours 0–3', 'Days 0–3'], '35 – 36 °C'], [['Jours 4–7', 'Days 4–7'], '33 – 35 °C'], [['Semaine 2', 'Week 2'], '31 – 33 °C'],
        [['Semaine 3', 'Week 3'], '29 – 31 °C'], [['Semaine 4', 'Week 4'], '26 – 27 °C'], [['Semaine 5', 'Week 5'], '23 – 25 °C'], [['Semaine 6', 'Week 6'], '21 °C']
      ],
      note: ['Chiffres du guide Hy-Line Brown pour l’élevage au sol. Les autres guides sont proches.', 'Figures from the Hy-Line Brown guide for floor rearing. Other guides are similar.'] },
    { t: 'p', x: ['Le meilleur thermomètre, ce sont **les poussins**. Regardez-les plusieurs fois par jour, et la nuit aussi :', 'The best thermometer is **the chicks**. Look at them several times a day, and at night too:'] },
    { t: 'anim', k: 'brooder', cap: ['Vu de dessus : le cercle de garde avec le chauffage au milieu.', 'Seen from above: the guard ring with the heater in the middle.'] },
    { t: 'ul', x: [
      ['❄️ **Serrés sous le chauffage**, ils crient : trop froid. Baissez la lampe ou ajoutez de la chaleur.', '❄️ **Huddled under the heater**, crying: too cold. Lower the lamp or add heat.'],
      ['🔥 **Loin du chauffage**, bec ouvert, ailes écartées : trop chaud. Montez la lampe ou réduisez.', '🔥 **Far from the heater**, beaks open, wings out: too hot. Raise the lamp or reduce heat.'],
      ['💨 **Tous d’un côté** : courant d’air de l’autre côté. Fermez le trou ou le rideau.', '💨 **All on one side**: a draught from the other side. Close the gap or curtain.'],
      ['✅ **Bien répartis**, certains mangent, d’autres dorment, piaillement calme : parfait.', '✅ **Spread out**, some eating, some sleeping, calm cheeping: just right.']
    ] },
    { t: 'h', x: ['Les sources de chaleur', 'Heat sources'] },
    { t: 'p', x: ['Lampe électrique (infrarouge), éleveuse à gaz, ou brasero à charbon / réchaud à pétrole quand il n’y a pas de courant.', 'Electric (infrared) lamp, gas brooder, or charcoal brazier / kerosene stove when there is no power.'] },
    { t: 'warn', x: ['Le charbon et le pétrole produisent du {{co|monoxyde de carbone}} : un gaz invisible, sans odeur, qui **tue les poussins et les personnes**. Laissez toujours une ouverture en haut pour l’air. Gardez le feu loin de la litière (risque d’incendie). Ne dormez jamais dans une pièce fermée avec un brasero.',
      'Charcoal and kerosene produce {{co|carbon monoxide}}: an invisible gas with no smell that **kills chicks and people**. Always leave an opening at the top for air. Keep fire away from the litter (fire risk). Never sleep in a closed room with a brazier.'] },
    { t: 'local', x: ['**Hauts plateaux (Bukavu, Kabare)** : les nuits sont fraîches. Prévoyez du chauffage pendant au moins 4 à 6 semaines, surtout la nuit et en saison des pluies, et achetez le charbon à l’avance. **Plaine de la Ruzizi** : le chauffage n’est souvent nécessaire que la nuit et les premières semaines ; attention à la surchauffe à midi.',
      '**Highlands (Bukavu, Kabare)**: nights are cool. Plan heating for at least 4 to 6 weeks, especially at night and in the rainy season, and buy charcoal in advance. **Ruzizi plain**: heating is often needed only at night and in the first weeks; watch for overheating at midday.'] },
    { t: 'h', x: ['La première eau et le premier aliment', 'The first water and first feed'] },
    { t: 'ol', x: [
      ['**L’eau d’abord.** Trempez doucement le bec de quelques poussins dans l’eau : les autres les imitent.', '**Water first.** Gently dip the beak of a few chicks in the water: the others copy them.'],
      ['Certains agrovets vendent des vitamines ou électrolytes pour les premiers jours. C’est facultatif ; suivez la notice.', 'Some agrovets sell vitamins or electrolytes for the first days. It is optional; follow the label.'],
      ['Puis l’{{starter|aliment poussin}} (miettes) sur le papier et dans des plateaux plats. Toujours disponible.', 'Then {{starter|chick feed}} (crumbs) on the paper and in flat trays. Always available.'],
      ['Après quelques heures, touchez le {{crop|jabot}} de quelques poussins : il doit être plein et mou.', 'After a few hours, feel the {{crop}} of a few chicks: it should be full and soft.']
    ] },
    { t: 'h', x: ['La lumière', 'Light'] },
    { t: 'p', x: ['Les premiers jours, gardez une lumière longue (le guide Hy-Line donne 22 h les 3 premiers jours) pour que les poussins trouvent l’eau et l’aliment. **Jamais 24 h.** Puis réduisez un peu chaque semaine, jusqu’à la lumière du jour vers la 6e semaine.',
      'In the first days keep long light (the Hy-Line guide gives 22 h for the first 3 days) so chicks find water and feed. **Never 24 h.** Then reduce a little each week, down to daylight around week 6.'] },
    { t: 'h', x: ['Semaine par semaine', 'Week by week'] },
    { t: 'table', head: [['Semaine', 'Week'], ['À faire', 'To do']],
      rows: [
        ['1', ['Regarder les poussins 5 fois par jour. Agrandir le cercle vers le jour 4–5. Vaccin du jour 7 (voir Santé).', 'Check chicks 5 times a day. Enlarge the ring around day 4–5. Day-7 vaccine (see Health).']],
        ['2', ['Agrandir encore. Monter mangeoires et abreuvoirs à la hauteur du dos. Gumboro (voir Santé).', 'Enlarge again. Raise feeders and drinkers to back height. Gumboro (see Health).']],
        ['3', ['Enlever le cercle si les poussins sont bien. Plus de place. Rappel Newcastle.', 'Remove the ring if chicks are fine. More space. Newcastle booster.']],
        ['4 – 6', ['Baisser la chaleur. Peser 10 poussins chaque semaine. Garder la litière sèche.', 'Lower the heat. Weigh 10 chicks every week. Keep litter dry.']]
      ],
      note: ['Les dates exactes des vaccins sont créées automatiquement dans l’application quand vous ajoutez votre lot.', 'The exact vaccine dates are created automatically in the app when you add your flock.'] },
    { t: 'tool', href: '#/health', x: ['💉 Voir mon calendrier de vaccins', '💉 See my vaccine schedule'] },
    { t: 'h', x: ['La litière', 'Litter'] },
    { t: 'p', x: ['Autour des abreuvoirs, la litière se mouille. Enlevez chaque jour les parties mouillées et ajoutez de la litière sèche. La litière mouillée apporte la {{coccidiosis|coccidiose}}.', 'Around drinkers, litter gets wet. Every day remove wet parts and add dry litter. Wet litter brings {{coccidiosis}}.'] }
  ],
  tips: [
    ['Mettez le thermomètre à la hauteur des poussins, pas en haut du mur.', 'Put the thermometer at chick height, not high on the wall.'],
    ['Allez voir les poussins une dernière fois tard le soir : la nuit est le moment le plus froid.', 'Check the chicks one last time late at night: night is the coldest time.'],
    ['Ayez toujours une source de chaleur de secours (charbon) en cas de coupure de courant.', 'Always have a backup heat source (charcoal) in case of a power cut.']
  ],
  mistakes: [
    ['Allumer le chauffage seulement quand les poussins arrivent.', 'Turning the heater on only when chicks arrive.'],
    ['Donner de l’eau très froide.', 'Giving very cold water.'],
    ['Un cercle avec des coins : les poussins s’entassent et s’étouffent.', 'A ring with corners: chicks pile up and suffocate.'],
    ['Fermer complètement le poulailler avec un brasero dedans.', 'Closing the house completely with a brazier inside.']
  ],
  checklist: [
    ['Le poulailler est propre, désinfecté et sec', 'The house is clean, disinfected and dry'],
    ['Litière de 5–10 cm et cercle de garde en place', '5–10 cm litter and guard ring in place'],
    ['Chauffage allumé 24–48 h avant', 'Heater on 24–48 h before'],
    ['Thermomètre à la hauteur des poussins', 'Thermometer at chick height'],
    ['Eau à température de la pièce, aliment poussin prêt', 'Room-temperature water, chick feed ready'],
    ['Chauffage de secours prévu', 'Backup heating planned']
  ],
  quiz: [
    { q: ['Les poussins sont serrés sous la lampe et crient. Que se passe-t-il ?', 'Chicks are huddled under the lamp and crying. What is happening?'], a: [['Ils ont trop chaud', 'They are too hot'], ['Ils ont trop froid', 'They are too cold'], ['Ils ont faim', 'They are hungry']], c: 1,
      why: ['Serrés sous la chaleur = froid. Ajoutez de la chaleur.', 'Huddled under the heat = cold. Add heat.'] },
    { q: ['Quelle température au sol les 3 premiers jours ?', 'What floor temperature in the first 3 days?'], a: [['20 °C', '20 °C'], ['35–36 °C', '35–36 °C'], ['45 °C', '45 °C']], c: 1,
      why: ['Le guide Hy-Line donne 35–36 °C au sol les premiers jours.', 'The Hy-Line guide gives 35–36 °C at floor level in the first days.'] },
    { q: ['Que donner en premier à l’arrivée ?', 'What to give first on arrival?'], a: [['De l’eau', 'Water'], ['Des grains de maïs', 'Maize grains'], ['Rien pendant 1 jour', 'Nothing for 1 day']], c: 0,
      why: ['L’eau d’abord, puis l’aliment poussin en miettes.', 'Water first, then chick feed crumbs.'] },
    { q: ['Pourquoi le brasero à charbon est-il dangereux dans un poulailler fermé ?', 'Why is a charcoal brazier dangerous in a closed house?'], a: [['Il fait trop de lumière', 'It makes too much light'], ['Il produit un gaz invisible qui tue', 'It makes an invisible gas that kills']], c: 1,
      why: ['Le monoxyde de carbone tue sans odeur. Gardez toujours une ouverture pour l’air.', 'Carbon monoxide kills without a smell. Always keep an opening for air.'] }
  ],
  sources: [SRC.hyline, SRC.isa, SRC.lohmann, SRC.fao2004]
};
