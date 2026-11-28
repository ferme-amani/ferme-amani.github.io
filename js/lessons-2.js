/* Course modules 4–5. Every text is [français, English]. */

LESSONS[4] = {
  min: 12,
  goals: [
    ['Litière profonde ou cages ?', 'Deep litter or cages?', 'Matandiko mazito au vizimba?'],
    ['La place qu’il faut pour chaque oiseau', 'How much space each bird needs', 'Nafasi ambayo kila ndege anahitaji'],
    ['Air, lumière et orientation du poulailler', 'Air, light and which way the house faces', 'Hewa, mwanga na upande banda linaelekea'],
    ['Le matériel et les matériaux locaux', 'Equipment and local materials', 'Vifaa na vitu vya kujenga vya hapa']
  ],
  body: [
    { t: 'h', x: ['Litière profonde ou cages ?', 'Deep litter or cages?', 'Matandiko mazito au vizimba?'] },
    { t: 'table', head: ['', ['🪵 Litière profonde (au sol)', '🪵 Deep litter (on the floor)', '🪵 Matandiko mazito (chini sakafuni)'], ['🔲 Cages', '🔲 Cages', '🔲 Vizimba']],
      rows: [
        [['Coût', 'Cost', 'Gharama'], ['Bas, matériaux locaux', 'Low, local materials', 'Ndogo, vitu vya hapa'], ['Élevé', 'High', 'Kubwa']],
        [['Œufs', 'Eggs', 'Mayai'], ['Parfois sales : il faut des nids', 'Sometimes dirty: nests needed', 'Mara nyingine machafu: viota vinahitajika'], ['Propres', 'Clean', 'Safi']],
        [['Les poules', 'The hens', 'Kuku'], ['Bougent, grattent', 'Move, scratch', 'Wanatembea, wanachakura'], ['Peu de mouvement', 'Little movement', 'Hawatembei sana']],
        [['Risque', 'Risk', 'Hatari'], ['Litière mouillée → {{coccidiosis|coccidiose}}', 'Wet litter → {{coccidiosis}}', 'Matandiko yenye maji → {{coccidiosis|koksidiosisi}}'], ['Pannes, matériel cher', 'Breakdowns, costly equipment', 'Kuharibika, vifaa vya bei kubwa']]
      ] },
    { t: 'p', x: ['**Notre conseil** : commencez en {{deep_litter|litière profonde}}. C’est moins cher, se construit avec des matériaux locaux, et convient à 200–500 poules.', '**Our advice**: start with {{deep_litter}}. It is cheaper, built with local materials, and suits 200–500 hens.', '**Shauri letu**: anza na {{deep_litter|matandiko mazito}}. Ni bei ndogo, yanajengwa kwa vitu vya hapa, na yanafaa kuku 200–500.'] },
    { t: 'h', x: ['La place pour chaque oiseau', 'Space for each bird', 'Nafasi kwa kila ndege'] },
    { t: 'table', head: [['Âge', 'Age', 'Umri'], ['Oiseaux par m² (environ)', 'Birds per m² (approx.)', 'Ndege kwa m² (karibu)']],
      rows: [
        [['Poussins, 1res semaines (dans le cercle)', 'Chicks, first weeks (in the ring)', 'Vifaranga, wiki za kwanza (ndani ya duara)'], '20 – 30'],
        [['Poulettes 6–18 semaines', 'Pullets 6–18 weeks', 'Vijike wiki 6–18'], '8 – 10'],
        [['Pondeuses, litière profonde', 'Layers, deep litter', 'Kuku wa mayai, matandiko mazito'], ['4 – 5 (moins s’il fait chaud)', '4 – 5 (fewer if hot)', '4 – 5 (wachache zaidi kama kuna joto)']]
      ],
      note: ['Chiffres approximatifs des guides de vulgarisation ; ils changent selon le climat et la race. Exemple : 300 pondeuses ÷ 4,5 ≈ 65 m², soit environ 6 m × 11 m.', 'Approximate figures from extension guides; they change with climate and breed. Example: 300 layers ÷ 4.5 ≈ 65 m², about 6 m × 11 m.', 'Hesabu za karibu kutoka kwa vitabu vya mafunzo ya wakulima; zinabadilika kufuatana na hali ya hewa na aina ya kuku. Mfano: kuku wa mayai 300 ÷ 4,5 ≈ 65 m², karibu m 6 × m 11.'] },
    { t: 'h', x: ['L’air et le soleil', 'Air and sun', 'Hewa na jua'] },
    { t: 'ul', x: [
      ['Placez le poulailler avec les **longs côtés vers le nord et le sud** (axe est–ouest). Le soleil du matin et du soir n’entre pas dedans.', 'Place the house with the **long sides facing north and south** (east–west axis). Morning and evening sun stays out.', 'Weka banda **pande ndefu zikielekea kaskazini na kusini** (mstari mashariki–magharibi). Jua la asubuhi na la jioni haliingii ndani.'],
      ['**Pas trop large** (environ 6 à 8 m), pour que l’air traverse.', '**Not too wide** (about 6 to 8 m), so air can cross.', '**Lisiwe pana sana** (karibu m 6 hadi 8), ili hewa ipite.'],
      ['Un **mur bas** (50–60 cm) en briques, puis du **grillage** jusqu’au toit.', 'A **low wall** (50–60 cm) of bricks, then **wire mesh** up to the roof.', '**Ukuta mfupi** (cm 50–60) wa matofali, kisha **wavu wa chuma** hadi kwenye paa.'],
      ['Un toit qui **dépasse d’environ 1 m** pour garder la pluie dehors.', 'A roof that **overhangs about 1 m** to keep rain out.', 'Paa **linalozidi ukuta kwa karibu m 1** ili mvua isiingie.'],
      ['Une odeur forte d’{{ammonia|ammoniac}} (qui pique les yeux) = pas assez d’air ou litière trop mouillée.', 'A strong {{ammonia}} smell (stings the eyes) = not enough air or litter too wet.', 'Harufu kali ya {{ammonia|amonia}} (inayouma macho) = hewa haitoshi au matandiko yana maji mengi.']
    ] },
    { t: 'anim', k: 'house', cap: ['Touchez les boutons pour voir le modèle des hauts plateaux et celui de la plaine chaude.', 'Tap the buttons to see the highland model and the hot-plain model.', 'Gusa vitufe uone mfano wa milimani na mfano wa tambarare yenye joto.'] },
    { t: 'local', x: ['**Bukavu, Kabare, Walungu** (hauts plateaux, environ 1 500 m) : les nuits sont fraîches et la pluie vient avec le vent. Mettez des **rideaux** (sacs ou bâches) du côté du vent : fermés la nuit et sous la pluie, ouverts le jour. Évitez les courants d’air à la hauteur des oiseaux. **Uvira / Ruzizi** (plus bas et chaud) : toit plus haut, ouverture au faîte, arbres pour l’ombre, beaucoup d’eau fraîche ; le {{heat_stress|stress thermique}} fait baisser la ponte.',
      '**Bukavu, Kabare, Walungu** (highlands, about 1,500 m): nights are cool and rain comes with wind. Put **curtains** (sacks or tarps) on the windy side: closed at night and in rain, open in the day. Avoid draughts at bird height. **Uvira / Ruzizi** (lower and hot): higher roof, an opening at the ridge, trees for shade, lots of cool water; {{heat_stress}} lowers laying.',
      '**Bukavu, Kabare, Walungu** (milimani, karibu m 1 500): usiku kuna baridi na mvua inakuja na upepo. Weka **mapazia** (magunia au turubai) upande wa upepo: yafunge usiku na wakati wa mvua, yafungue mchana. Epuka upepo unaopita kwenye kimo cha ndege. **Uvira / Ruzizi** (chini zaidi na joto): paa la juu zaidi, nafasi wazi juu kwenye kilele cha paa, miti kwa kivuli, maji mengi ya baridi; {{heat_stress|joto kali}} linapunguza utagaji.'] },
    { t: 'h', x: ['La lumière', 'Light', 'Mwanga'] },
    { t: 'p', x: ['Près de l’équateur, le jour dure **environ 12 heures** toute l’année. Les guides des races donnent au maximum **16 heures de lumière** par jour pour les pondeuses. On ajoute donc une lampe **le matin avant le lever du soleil** (et/ou le soir), avec une minuterie. Une lampe solaire suffit. On verra les détails au module 7.',
      'Near the equator, the day lasts **about 12 hours** all year. Breed guides give at most **16 hours of light** per day for layers. So we add a lamp **in the morning before sunrise** (and/or in the evening), with a timer. A solar lamp is enough. Details in module 7.',
      'Karibu na ikweta, mchana unadumu **karibu saa 12** mwaka mzima. Vitabu vya aina za kuku vinatoa **saa 16 za mwanga** kwa siku, si zaidi, kwa kuku wa mayai. Kwa hiyo tunaongeza taa **asubuhi kabla jua halijachomoza** (na/au jioni), na saa ya kuwasha na kuzima. Taa ya jua (sola) inatosha. Maelezo zaidi katika somo la 7.'] },
    { t: 'warn', x: ['Ne diminuez jamais les heures de lumière pendant la ponte : la ponte chute.', 'Never reduce light hours during lay: laying drops.', 'Usipunguze kamwe saa za mwanga wakati kuku wanataga: utagaji unashuka.'] },
    { t: 'h', x: ['Le matériel', 'Equipment', 'Vifaa'] },
    { t: 'table', head: [['Matériel', 'Equipment', 'Kifaa'], ['Combien (environ)', 'How many (approx.)', 'Ngapi (karibu)']],
      rows: [
        [['Mangeoire ronde suspendue', 'Hanging round feeder', 'Chombo cha chakula cha duara kinachoning’inia'], ['1 pour 25–30 poules', '1 per 25–30 hens', '1 kwa kuku 25–30']],
        [['Abreuvoir 4–8 L', 'Drinker 4–8 L', 'Chombo cha maji L 4–8'], ['1 pour 25–30 oiseaux', '1 per 25–30 birds', '1 kwa ndege 25–30']],
        [['{{nest_box|Nid}} (≈ 30 × 30 × 35 cm, sombre)', '{{nest_box|Nest}} (≈ 30 × 30 × 35 cm, dark)', '{{nest_box|Kiota}} (≈ 30 × 30 × 35 cm, chenye giza)'], ['1 pour 4–5 poules', '1 per 4–5 hens', '1 kwa kuku 4–5']],
        [['{{perch|Perchoir}}', '{{perch}}', '{{perch|Kituo cha kulala}}'], ['15–20 cm par poule', '15–20 cm per hen', 'cm 15–20 kwa kila kuku']],
        [['{{footbath|Pédiluve}} à la porte', '{{footbath}} at the door', '{{footbath|Dawa ya miguu}} mlangoni'], '1'],
        [['Balance, thermomètre, seaux', 'Scale, thermometer, buckets', 'Mizani, kipimajoto, ndoo'], '1 +']
      ],
      note: ['Ce sont des repères courants, à adapter selon le modèle du fabricant. Mieux vaut un peu trop de mangeoires et d’abreuvoirs que pas assez.', 'These are common guidelines; adapt them to the maker’s model. Better slightly too many feeders and drinkers than too few.', 'Hizi ni hesabu za kawaida; zibadilishe kufuatana na aina ya kifaa cha mtengenezaji. Ni afadhali vyombo vya chakula na vya maji vizidi kidogo kuliko vikose.'] },
    { t: 'h', x: ['Construire avec les matériaux locaux', 'Building with local materials', 'Kujenga kwa vitu vya hapa'] },
    { t: 'ul', x: [
      ['Fondation et mur bas : pierres ou briques cuites.', 'Foundation and low wall: stones or fired bricks.', 'Msingi na ukuta mfupi: mawe au matofali ya kuchomwa.'],
      ['Poteaux : eucalyptus traité.', 'Posts: treated eucalyptus.', 'Nguzo: mikaratusi iliyotiwa dawa.'],
      ['Grillage à petites mailles (contre les oiseaux sauvages, rats et serpents).', 'Small-mesh wire (against wild birds, rats and snakes).', 'Wavu wenye matundu madogo (kuzuia ndege wa porini, panya na nyoka).'],
      ['Toit : tôles. En zone chaude, ajoutez un plafond ou de l’herbe sèche dessous pour garder le frais.', 'Roof: iron sheets. In hot areas, add a ceiling or dry grass underneath to keep it cool.', 'Paa: mabati. Mahali penye joto, ongeza dari au nyasi kavu chini yake ili ndani pabaki baridi.'],
      ['Sol en ciment : plus facile à laver, et les rats ne creusent pas.', 'Cement floor: easier to wash, and rats cannot dig in.', 'Sakafu ya saruji: ni rahisi kuosha, na panya hawawezi kuchimba.'],
      ['{{litter|Litière}} de 5 à 10 cm : copeaux de bois, balles de riz ou herbe sèche coupée. Jamais moisie.', '{{litter|Litter}} 5 to 10 cm deep: wood shavings, rice husks or chopped dry grass. Never mouldy.', '{{litter|Matandiko}} ya kina cha cm 5 hadi 10: maranda ya mbao, maganda ya mchele au nyasi kavu iliyokatwa. Kamwe yasiwe na ukungu.'],
      ['Un magasin fermé pour l’aliment, avec les sacs sur des palettes (pas sur le sol).', 'A closed store for feed, with bags on pallets (not on the floor).', 'Stoo iliyofungwa kwa chakula, magunia juu ya mbao (si chini sakafuni).']
    ] },
    { t: 'h', x: ['La sécurité', 'Security', 'Usalama'] },
    { t: 'p', x: ['Une clôture, une porte qui ferme à clé, et si possible quelqu’un qui dort près du poulailler. Bouchez tous les trous contre les rats et les serpents.', 'A fence, a lockable door, and if possible someone who sleeps near the house. Close every hole against rats and snakes.', 'Uzio, mlango unaofungwa kwa ufunguo, na kama inawezekana mtu anayelala karibu na banda. Ziba kila tundu ili panya na nyoka wasiingie.'] }
  ],
  tips: [
    ['Construisez le poulailler pour votre prochain lot aussi : prévoyez la place pour grandir.', 'Build the house for your next flock too: plan space to grow.', 'Jenga banda ukifikiria pia kundi lako lijalo: panga nafasi ya kukua.'],
    ['Mettez les nids dans un coin sombre, à environ 50 cm du sol, avant les premiers œufs.', 'Put nests in a dark corner, about 50 cm off the floor, before the first eggs.', 'Weka viota kwenye pembe yenye giza, karibu cm 50 juu ya sakafu, kabla ya mayai ya kwanza.'],
    ['Placez les abreuvoirs sur des briques pour garder la litière sèche.', 'Put drinkers on bricks to keep the litter dry.', 'Weka vyombo vya maji juu ya matofali ili matandiko yabaki makavu.']
  ],
  mistakes: [
    ['Un poulailler fermé de tous les côtés (pas d’air).', 'A house closed on every side (no air).', 'Banda lililofungwa pande zote (hakuna hewa).'],
    ['Les longs côtés face au soleil levant et couchant.', 'Long sides facing the rising and setting sun.', 'Pande ndefu zinaelekea jua linalochomoza na linalotua.'],
    ['Trop d’oiseaux pour la place.', 'Too many birds for the space.', 'Ndege wengi mno kwa nafasi iliyopo.'],
    ['Pas de magasin : l’aliment prend l’humidité et moisit.', 'No store: feed takes in moisture and goes mouldy.', 'Hakuna stoo: chakula kinapata unyevu na kuota ukungu.']
  ],
  checklist: [
    ['J’ai calculé la surface (m²) pour mes oiseaux', 'I calculated the area (m²) for my birds', 'Nimehesabu eneo (m²) kwa ndege wangu'],
    ['Les longs côtés sont nord et sud', 'The long sides face north and south', 'Pande ndefu zinaelekea kaskazini na kusini'],
    ['Il y a du grillage et un mur bas', 'There is wire mesh and a low wall', 'Kuna wavu wa chuma na ukuta mfupi'],
    ['J’ai les rideaux (zone fraîche) ou l’ombre (zone chaude)', 'I have curtains (cool area) or shade (hot area)', 'Nina mapazia (mahali penye baridi) au kivuli (mahali penye joto)'],
    ['Nids, perchoirs, mangeoires, abreuvoirs, pédiluve sont prêts', 'Nests, perches, feeders, drinkers, footbath are ready', 'Viota, vituo vya kulala, vyombo vya chakula, vyombo vya maji, dawa ya miguu viko tayari'],
    ['Le magasin à aliment est fermé et sec', 'The feed store is closed and dry', 'Stoo ya chakula imefungwa na ni kavu']
  ],
  quiz: [
    { q: ['Combien de pondeuses environ par m² en litière profonde ?', 'About how many layers per m² on deep litter?', 'Kuku wa mayai wapata wangapi kwa m² kwenye matandiko mazito?'], a: [['1', '1', '1'], ['4 à 5', '4 to 5', '4 hadi 5'], ['15', '15', '15']], c: 1,
      why: ['Environ 4 à 5 ; moins quand il fait chaud.', 'About 4 to 5; fewer when it is hot.', 'Karibu 4 hadi 5; wachache zaidi wakati wa joto.'] },
    { q: ['Dans quel sens placer le poulailler ?', 'Which way should the house face?', 'Banda linapaswa kuelekea upande gani?'], a: [['Longs côtés nord et sud', 'Long sides north and south', 'Pande ndefu kaskazini na kusini'], ['Longs côtés est et ouest', 'Long sides east and west', 'Pande ndefu mashariki na magharibi'], ['Peu importe', 'It does not matter', 'Haijalishi']], c: 0,
      why: ['Ainsi le soleil du matin et du soir n’entre pas.', 'That way morning and evening sun does not come in.', 'Hivyo jua la asubuhi na la jioni haliingii ndani.'] },
    { q: ['Combien d’heures de lumière au maximum pour des pondeuses ?', 'How many hours of light at most for layers?', 'Saa ngapi za mwanga, si zaidi, kwa kuku wa mayai?'], a: [['12', '12', '12'], ['16', '16', '16'], ['24', '24', '24']], c: 1,
      why: ['Les guides des races donnent environ 16 heures au maximum. Jamais 24 h.', 'Breed guides give about 16 hours at most. Never 24 h.', 'Vitabu vya aina za kuku vinatoa karibu saa 16, si zaidi. Kamwe saa 24.'] },
    { q: ['Une forte odeur d’ammoniac veut dire…', 'A strong ammonia smell means…', 'Harufu kali ya amonia inamaanisha…'], a: [['Tout va bien', 'All is well', 'Kila kitu kiko sawa'], ['Pas assez d’air ou litière mouillée', 'Not enough air or wet litter', 'Hewa haitoshi au matandiko yana maji']], c: 1,
      why: ['L’ammoniac abîme les poumons et les yeux des poules. Aérez et changez la litière mouillée.', 'Ammonia damages hens’ lungs and eyes. Ventilate and replace wet litter.', 'Amonia inaharibu mapafu na macho ya kuku. Ingiza hewa na ubadilishe matandiko yenye maji.'] }
  ],
  sources: [SRC.fao2004, SRC.isa, SRC.lohmann, SRC.hyline]
};

LESSONS[5] = {
  min: 12,
  goals: [
    ['Préparer l’endroit chaud pour les poussins', 'Prepare the warm area for chicks', 'Kutayarisha mahali penye joto kwa vifaranga'],
    ['La bonne température semaine par semaine', 'The right temperature week by week', 'Joto linalofaa wiki kwa wiki'],
    ['Lire le comportement des poussins', 'Read the chicks’ behaviour', 'Kusoma tabia ya vifaranga'],
    ['La première eau et le premier aliment', 'The first water and first feed', 'Maji ya kwanza na chakula cha kwanza']
  ],
  body: [
    { t: 'h', x: ['C’est quoi le démarrage ?', 'What is brooding?', 'Kulea vifaranga kwa joto ni nini?'] },
    { t: 'p', x: ['Un poussin ne sait pas se garder au chaud seul pendant ses premières semaines. Le {{brooding|démarrage}} (ou « chauffage ») lui donne la chaleur de sa mère. Ces 6 semaines décident de la santé de tout le lot.',
      'A chick cannot keep itself warm alone in its first weeks. {{brooding|Brooding}} gives it the warmth of its mother. These 6 weeks decide the health of the whole flock.',
      'Kifaranga hawezi kujipatia joto peke yake katika wiki zake za kwanza. {{brooding|Kulea kwa joto}} kunampa joto la mama yake. Wiki hizi 6 ndizo zinaamua afya ya kundi lote.'] },
    { t: 'h', x: ['Préparer 1 à 2 jours avant l’arrivée', 'Prepare 1 to 2 days before arrival', 'Tayarisha siku 1 hadi 2 kabla hawajafika'] },
    { t: 'ol', x: [
      ['Nettoyez, désinfectez et laissez **sécher** le poulailler.', 'Clean, disinfect and let the house **dry**.', 'Safisha, piga dawa ya kuua vijidudu na acha banda **likauke**.'],
      ['Mettez 5 à 10 cm de {{litter|litière}} sèche.', 'Spread 5 to 10 cm of dry {{litter}}.', 'Tandaza cm 5 hadi 10 za {{litter|matandiko}} makavu.'],
      ['Installez un {{guard_ring|cercle de garde}} : carton ou contreplaqué de 45–50 cm de haut, en rond (pas de coins où les poussins s’écrasent).', 'Set up a {{guard_ring}}: cardboard or plywood 45–50 cm high, in a circle (no corners where chicks pile up).', 'Weka {{guard_ring|duara la kuzuia}}: karatasi ngumu (katoni) au mbao nyembamba (plywood) za kimo cha cm 45–50, kwa umbo la duara (bila pembe ambapo vifaranga wanarundikana).'],
      ['Allumez le chauffage **24 à 48 heures avant** (conseil du guide Hy-Line), pour que le sol soit chaud.', 'Turn the heater on **24 to 48 hours before** (Hy-Line guide advice), so the floor is warm.', 'Washa kifaa cha joto **saa 24 hadi 48 kabla** (shauri la kitabu cha Hy-Line), ili sakafu iwe na joto.'],
      ['Remplissez les abreuvoirs à l’avance : l’eau doit être à la température de la pièce, pas froide.', 'Fill drinkers in advance: water should be at room temperature, not cold.', 'Jaza vyombo vya maji mapema: maji yawe na joto la chumba, si baridi.'],
      ['Couvrez une partie de la litière avec du papier et mettez-y un peu d’aliment poussin.', 'Cover part of the litter with paper and put some chick feed on it.', 'Funika sehemu ya matandiko kwa karatasi na uweke juu yake chakula kidogo cha vifaranga.']
    ] },
    { t: 'h', x: ['La température', 'Temperature', 'Joto'] },
    { t: 'table', head: [['Âge', 'Age', 'Umri'], ['Température à la hauteur des poussins (au sol)', 'Temperature at chick height (floor)', 'Joto kwenye kimo cha vifaranga (sakafuni)']],
      rows: [
        [['Jours 0–3', 'Days 0–3', 'Siku 0–3'], '35 – 36 °C'], [['Jours 4–7', 'Days 4–7', 'Siku 4–7'], '33 – 35 °C'], [['Semaine 2', 'Week 2', 'Wiki 2'], '31 – 33 °C'],
        [['Semaine 3', 'Week 3', 'Wiki 3'], '29 – 31 °C'], [['Semaine 4', 'Week 4', 'Wiki 4'], '26 – 27 °C'], [['Semaine 5', 'Week 5', 'Wiki 5'], '23 – 25 °C'], [['Semaine 6', 'Week 6', 'Wiki 6'], '21 °C']
      ],
      note: ['Chiffres du guide Hy-Line Brown pour l’élevage au sol. Les autres guides sont proches.', 'Figures from the Hy-Line Brown guide for floor rearing. Other guides are similar.', 'Hesabu kutoka kitabu cha Hy-Line Brown kwa ufugaji sakafuni. Vitabu vingine vinakaribiana.'] },
    { t: 'p', x: ['Le meilleur thermomètre, ce sont **les poussins**. Regardez-les plusieurs fois par jour, et la nuit aussi :', 'The best thermometer is **the chicks**. Look at them several times a day, and at night too:', 'Kipimajoto bora ni **vifaranga wenyewe**. Waangalie mara nyingi kwa siku, na usiku pia:'] },
    { t: 'anim', k: 'brooder', cap: ['Vu de dessus : le cercle de garde avec le chauffage au milieu.', 'Seen from above: the guard ring with the heater in the middle.', 'Ukiangalia kutoka juu: duara la kuzuia na kifaa cha joto katikati.'] },
    { t: 'ul', x: [
      ['❄️ **Serrés sous le chauffage**, ils crient : trop froid. Baissez la lampe ou ajoutez de la chaleur.', '❄️ **Huddled under the heater**, crying: too cold. Lower the lamp or add heat.', '❄️ **Wamejibana chini ya kifaa cha joto**, wanalia: baridi mno. Shusha taa au ongeza joto.'],
      ['🔥 **Loin du chauffage**, bec ouvert, ailes écartées : trop chaud. Montez la lampe ou réduisez.', '🔥 **Far from the heater**, beaks open, wings out: too hot. Raise the lamp or reduce heat.', '🔥 **Mbali na kifaa cha joto**, midomo wazi, mabawa yamenyooshwa: joto mno. Pandisha taa au punguza joto.'],
      ['💨 **Tous d’un côté** : courant d’air de l’autre côté. Fermez le trou ou le rideau.', '💨 **All on one side**: a draught from the other side. Close the gap or curtain.', '💨 **Wote upande mmoja**: upepo unaingia kutoka upande mwingine. Ziba tundu au funga pazia.'],
      ['✅ **Bien répartis**, certains mangent, d’autres dorment, piaillement calme : parfait.', '✅ **Spread out**, some eating, some sleeping, calm cheeping: just right.', '✅ **Wametawanyika vizuri**, wengine wanakula, wengine wanalala, wanalia kwa utulivu: sawa kabisa.']
    ] },
    { t: 'h', x: ['Les sources de chaleur', 'Heat sources', 'Vyanzo vya joto'] },
    { t: 'p', x: ['Lampe électrique (infrarouge), éleveuse à gaz, ou brasero à charbon / réchaud à pétrole quand il n’y a pas de courant.', 'Electric (infrared) lamp, gas brooder, or charcoal brazier / kerosene stove when there is no power.', 'Taa ya umeme (infrared), kifaa cha joto cha gesi, au jiko la makaa / jiko la mafuta ya taa wakati hakuna umeme.'] },
    { t: 'warn', x: ['Le charbon et le pétrole produisent du {{co|monoxyde de carbone}} : un gaz invisible, sans odeur, qui **tue les poussins et les personnes**. Laissez toujours une ouverture en haut pour l’air. Gardez le feu loin de la litière (risque d’incendie). Ne dormez jamais dans une pièce fermée avec un brasero.',
      'Charcoal and kerosene produce {{co|carbon monoxide}}: an invisible gas with no smell that **kills chicks and people**. Always leave an opening at the top for air. Keep fire away from the litter (fire risk). Never sleep in a closed room with a brazier.',
      'Makaa na mafuta ya taa yanatoa {{co|monoksidi ya kaboni}}: gesi isiyoonekana, isiyo na harufu, ambayo **inaua vifaranga na watu**. Acha kila mara nafasi wazi juu kwa hewa. Weka moto mbali na matandiko (hatari ya moto). Usilale kamwe ndani ya chumba kilichofungwa pamoja na jiko la makaa.'] },
    { t: 'local', x: ['**Hauts plateaux (Bukavu, Kabare)** : les nuits sont fraîches. Prévoyez du chauffage pendant au moins 4 à 6 semaines, surtout la nuit et en saison des pluies, et achetez le charbon à l’avance. **Plaine de la Ruzizi** : le chauffage n’est souvent nécessaire que la nuit et les premières semaines ; attention à la surchauffe à midi.',
      '**Highlands (Bukavu, Kabare)**: nights are cool. Plan heating for at least 4 to 6 weeks, especially at night and in the rainy season, and buy charcoal in advance. **Ruzizi plain**: heating is often needed only at night and in the first weeks; watch for overheating at midday.',
      '**Milimani (Bukavu, Kabare)**: usiku kuna baridi. Panga joto kwa angalau wiki 4 hadi 6, hasa usiku na wakati wa masika, na ununue makaa mapema. **Tambarare ya Ruzizi**: mara nyingi joto linahitajika usiku tu na katika wiki za kwanza; angalia joto lisizidi mchana.'] },
    { t: 'h', x: ['La première eau et le premier aliment', 'The first water and first feed', 'Maji ya kwanza na chakula cha kwanza'] },
    { t: 'ol', x: [
      ['**L’eau d’abord.** Trempez doucement le bec de quelques poussins dans l’eau : les autres les imitent.', '**Water first.** Gently dip the beak of a few chicks in the water: the others copy them.', '**Maji kwanza.** Chovya polepole midomo ya vifaranga wachache ndani ya maji: wengine wanawaiga.'],
      ['Certains agrovets vendent des vitamines ou électrolytes pour les premiers jours. C’est facultatif ; suivez la notice.', 'Some agrovets sell vitamins or electrolytes for the first days. It is optional; follow the label.', 'Agrovet zingine zinauza vitamini au chumvi za mwili (electrolytes) kwa siku za kwanza. Si lazima; fuata maelezo kwenye pakiti.'],
      ['Puis l’{{starter|aliment poussin}} (miettes) sur le papier et dans des plateaux plats. Toujours disponible.', 'Then {{starter|chick feed}} (crumbs) on the paper and in flat trays. Always available.', 'Kisha {{starter|chakula cha vifaranga}} (chembechembe) juu ya karatasi na ndani ya sahani bapa. Kiwepo kila wakati.'],
      ['Après quelques heures, touchez le {{crop|jabot}} de quelques poussins : il doit être plein et mou.', 'After a few hours, feel the {{crop}} of a few chicks: it should be full and soft.', 'Baada ya saa chache, gusa {{crop|kifuko cha chakula}} cha vifaranga wachache: kiwe kimejaa na laini.']
    ] },
    { t: 'h', x: ['La lumière', 'Light', 'Mwanga'] },
    { t: 'p', x: ['Les premiers jours, gardez une lumière longue (le guide Hy-Line donne 22 h les 3 premiers jours) pour que les poussins trouvent l’eau et l’aliment. **Jamais 24 h.** Puis réduisez un peu chaque semaine, jusqu’à la lumière du jour vers la 6e semaine.',
      'In the first days keep long light (the Hy-Line guide gives 22 h for the first 3 days) so chicks find water and feed. **Never 24 h.** Then reduce a little each week, down to daylight around week 6.',
      'Siku za kwanza weka mwanga muda mrefu (kitabu cha Hy-Line kinatoa saa 22 kwa siku 3 za kwanza) ili vifaranga wapate maji na chakula. **Kamwe saa 24.** Kisha punguza kidogo kila wiki, hadi mwanga wa mchana peke yake karibu wiki ya 6.'] },
    { t: 'h', x: ['Semaine par semaine', 'Week by week', 'Wiki kwa wiki'] },
    { t: 'table', head: [['Semaine', 'Week', 'Wiki'], ['À faire', 'To do', 'Kufanya']],
      rows: [
        ['1', ['Regarder les poussins 5 fois par jour. Agrandir le cercle vers le jour 4–5. Vaccin du jour 7 (voir Santé).', 'Check chicks 5 times a day. Enlarge the ring around day 4–5. Day-7 vaccine (see Health).', 'Angalia vifaranga mara 5 kwa siku. Panua duara karibu siku ya 4–5. Chanjo ya siku ya 7 (tazama Afya).']],
        ['2', ['Agrandir encore. Monter mangeoires et abreuvoirs à la hauteur du dos. Gumboro (voir Santé).', 'Enlarge again. Raise feeders and drinkers to back height. Gumboro (see Health).', 'Panua tena. Pandisha vyombo vya chakula na vya maji hadi kimo cha mgongo. Gumboro (tazama Afya).']],
        ['3', ['Enlever le cercle si les poussins sont bien. Plus de place. Rappel Newcastle.', 'Remove the ring if chicks are fine. More space. Newcastle booster.', 'Ondoa duara kama vifaranga wako vizuri. Nafasi zaidi. Chanjo ya kurudia ya Newcastle.']],
        ['4 – 6', ['Baisser la chaleur. Peser 10 poussins chaque semaine. Garder la litière sèche.', 'Lower the heat. Weigh 10 chicks every week. Keep litter dry.', 'Punguza joto. Pima uzito wa vifaranga 10 kila wiki. Weka matandiko makavu.']]
      ],
      note: ['Les dates exactes des vaccins sont créées automatiquement dans l’application quand vous ajoutez votre lot.', 'The exact vaccine dates are created automatically in the app when you add your flock.', 'Tarehe kamili za chanjo zinaundwa zenyewe ndani ya programu unapoongeza kundi lako.'] },
    { t: 'tool', href: '#/health', x: ['💉 Voir mon calendrier de vaccins', '💉 See my vaccine schedule', '💉 Tazama ratiba yangu ya chanjo'] },
    { t: 'h', x: ['La litière', 'Litter', 'Matandiko'] },
    { t: 'p', x: ['Autour des abreuvoirs, la litière se mouille. Enlevez chaque jour les parties mouillées et ajoutez de la litière sèche. La litière mouillée apporte la {{coccidiosis|coccidiose}}.', 'Around drinkers, litter gets wet. Every day remove wet parts and add dry litter. Wet litter brings {{coccidiosis}}.', 'Karibu na vyombo vya maji, matandiko yanapata maji. Kila siku ondoa sehemu zenye maji na uongeze matandiko makavu. Matandiko yenye maji yanaleta {{coccidiosis|koksidiosisi}}.'] }
  ],
  tips: [
    ['Mettez le thermomètre à la hauteur des poussins, pas en haut du mur.', 'Put the thermometer at chick height, not high on the wall.', 'Weka kipimajoto kwenye kimo cha vifaranga, si juu ukutani.'],
    ['Allez voir les poussins une dernière fois tard le soir : la nuit est le moment le plus froid.', 'Check the chicks one last time late at night: night is the coldest time.', 'Angalia vifaranga mara ya mwisho usiku sana: usiku ndio wakati wa baridi zaidi.'],
    ['Ayez toujours une source de chaleur de secours (charbon) en cas de coupure de courant.', 'Always have a backup heat source (charcoal) in case of a power cut.', 'Kuwa kila mara na chanzo cha joto cha akiba (makaa) kama umeme ukikatika.']
  ],
  mistakes: [
    ['Allumer le chauffage seulement quand les poussins arrivent.', 'Turning the heater on only when chicks arrive.', 'Kuwasha kifaa cha joto pale tu vifaranga wanapofika.'],
    ['Donner de l’eau très froide.', 'Giving very cold water.', 'Kuwapa maji ya baridi sana.'],
    ['Un cercle avec des coins : les poussins s’entassent et s’étouffent.', 'A ring with corners: chicks pile up and suffocate.', 'Duara lenye pembe: vifaranga wanarundikana na kukosa pumzi.'],
    ['Fermer complètement le poulailler avec un brasero dedans.', 'Closing the house completely with a brazier inside.', 'Kufunga banda kabisa wakati jiko la makaa liko ndani.']
  ],
  checklist: [
    ['Le poulailler est propre, désinfecté et sec', 'The house is clean, disinfected and dry', 'Banda ni safi, limepigwa dawa na ni kavu'],
    ['Litière de 5–10 cm et cercle de garde en place', '5–10 cm litter and guard ring in place', 'Matandiko ya cm 5–10 na duara la kuzuia viko tayari'],
    ['Chauffage allumé 24–48 h avant', 'Heater on 24–48 h before', 'Kifaa cha joto kimewashwa saa 24–48 kabla'],
    ['Thermomètre à la hauteur des poussins', 'Thermometer at chick height', 'Kipimajoto kwenye kimo cha vifaranga'],
    ['Eau à température de la pièce, aliment poussin prêt', 'Room-temperature water, chick feed ready', 'Maji yenye joto la chumba, chakula cha vifaranga tayari'],
    ['Chauffage de secours prévu', 'Backup heating planned', 'Joto la akiba limepangwa']
  ],
  quiz: [
    { q: ['Les poussins sont serrés sous la lampe et crient. Que se passe-t-il ?', 'Chicks are huddled under the lamp and crying. What is happening?', 'Vifaranga wamejibana chini ya taa na wanalia. Kuna nini?'], a: [['Ils ont trop chaud', 'They are too hot', 'Wana joto mno'], ['Ils ont trop froid', 'They are too cold', 'Wana baridi mno'], ['Ils ont faim', 'They are hungry', 'Wana njaa']], c: 1,
      why: ['Serrés sous la chaleur = froid. Ajoutez de la chaleur.', 'Huddled under the heat = cold. Add heat.', 'Wamejibana chini ya joto = baridi. Ongeza joto.'] },
    { q: ['Quelle température au sol les 3 premiers jours ?', 'What floor temperature in the first 3 days?', 'Joto gani sakafuni katika siku 3 za kwanza?'], a: [['20 °C', '20 °C', '20 °C'], ['35–36 °C', '35–36 °C', '35–36 °C'], ['45 °C', '45 °C', '45 °C']], c: 1,
      why: ['Le guide Hy-Line donne 35–36 °C au sol les premiers jours.', 'The Hy-Line guide gives 35–36 °C at floor level in the first days.', 'Kitabu cha Hy-Line kinatoa 35–36 °C sakafuni katika siku za kwanza.'] },
    { q: ['Que donner en premier à l’arrivée ?', 'What to give first on arrival?', 'Uwape nini kwanza wanapofika?'], a: [['De l’eau', 'Water', 'Maji'], ['Des grains de maïs', 'Maize grains', 'Punje za mahindi'], ['Rien pendant 1 jour', 'Nothing for 1 day', 'Hakuna kitu kwa siku 1']], c: 0,
      why: ['L’eau d’abord, puis l’aliment poussin en miettes.', 'Water first, then chick feed crumbs.', 'Maji kwanza, kisha chakula cha vifaranga cha chembechembe.'] },
    { q: ['Pourquoi le brasero à charbon est-il dangereux dans un poulailler fermé ?', 'Why is a charcoal brazier dangerous in a closed house?', 'Kwa nini jiko la makaa ni hatari ndani ya banda lililofungwa?'], a: [['Il fait trop de lumière', 'It makes too much light', 'Linatoa mwanga mwingi mno'], ['Il produit un gaz invisible qui tue', 'It makes an invisible gas that kills', 'Linatoa gesi isiyoonekana inayoua']], c: 1,
      why: ['Le monoxyde de carbone tue sans odeur. Gardez toujours une ouverture pour l’air.', 'Carbon monoxide kills without a smell. Always keep an opening for air.', 'Monoksidi ya kaboni inaua bila harufu. Acha kila mara nafasi wazi kwa hewa.'] }
  ],
  sources: [SRC.hyline, SRC.isa, SRC.lohmann, SRC.fao2004]
};
