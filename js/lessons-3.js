/* Course modules 6–8. Every text is [français, English]. */
SRC.alders = 'Alders R. & Spradbrow P. (2001). Controlling Newcastle disease in village chickens: a field manual. ACIAR Monograph 82.';
SRC.faoBio = 'FAO (2008). Biosecurity for highly pathogenic avian influenza: issues and options. FAO Animal Production and Health Paper 165.';
SRC.faoPDR = 'FAO (2013). Poultry Development Review. Rome: FAO.';
SRC.faoHpai = 'FAO. Sub-Saharan Africa HPAI situation updates (H5N8 reported in DRC and Uganda). fao.org/animal-health';

LESSONS[6] = {
  min: 10,
  goals: [
    ['Changer d’aliment au bon moment', 'Change feed at the right time'],
    ['Peser les poulettes et juger le lot', 'Weigh pullets and judge the flock'],
    ['Gérer la lumière pendant la croissance', 'Manage light while they grow'],
    ['Préparer le passage à la ponte', 'Prepare for the start of lay']
  ],
  body: [
    { t: 'h', x: ['Pourquoi cette période compte', 'Why this period matters'] },
    { t: 'p', x: ['De 6 à 18 semaines, la {{pullet|poulette}} construit son corps : os, muscles, et l’organe qui fera les œufs. Une poulette trop légère au début de la ponte pondra **moins** et plus petit pendant toute sa vie.',
      'From 6 to 18 weeks, the {{pullet}} builds her body: bones, muscles, and the organ that will make eggs. A pullet that is too light at the start of lay will lay **fewer** and smaller eggs all her life.'] },
    { t: 'h', x: ['L’aliment', 'Feed'] },
    { t: 'anim', k: 'feedstages', cap: ['Poussin → croissance → ponte. Les semaines exactes sont sur l’étiquette du sac ou dans le guide de la race.', 'Starter → grower → layer. Exact weeks are on the bag label or in the breed guide.'] },
    { t: 'ul', x: [
      ['Vers 6–8 semaines : passez de l’{{starter|aliment poussin}} à l’{{grower_feed|aliment croissance}}. Mélangez les deux pendant 3–4 jours.', 'At about 6–8 weeks: change from {{starter|chick feed}} to {{grower_feed}}. Mix both for 3–4 days.'],
      ['**Ne donnez pas d’aliment ponte trop tôt** : il est très riche en {{calcium}}, ce qui peut abîmer les reins des jeunes poulettes.', '**Do not give layer feed too early**: it is very rich in {{calcium}}, which can harm young pullets’ kidneys.'],
      ['Passez à l’{{layer_feed|aliment ponte}} quand les premiers œufs arrivent (vers 18 semaines), ou à l’âge indiqué par le fabricant.', 'Change to {{layer_feed}} when the first eggs appear (around 18 weeks), or at the age the maker says.']
    ] },
    { t: 'h', x: ['Peser chaque semaine', 'Weigh every week'] },
    { t: 'ol', x: [
      ['Chaque semaine, le même jour et à la même heure, attrapez **10 oiseaux au hasard** (pas seulement les plus faciles).', 'Every week, on the same day and time, catch **10 birds at random** (not just the easy ones).'],
      ['Pesez-les avec une balance suspendue dans un sac.', 'Weigh them with a hanging scale in a bag.'],
      ['Calculez la moyenne et comparez avec le guide de la race ou le tableau de votre fournisseur d’aliment.', 'Work out the average and compare it with the breed guide or your feed supplier’s chart.'],
      ['Comptez combien sont proches de la moyenne (± 10 %). C’est l’{{uniformity|homogénéité}}.', 'Count how many are close to the average (± 10%). That is {{uniformity}}.']
    ] },
    { t: 'anim', k: 'uniformity', cap: ['Un bon lot : au moins 8 oiseaux sur 10 près de la moyenne (objectif courant des guides : 80 % ou plus).', 'A good flock: at least 8 birds out of 10 near the average (common guide target: 80% or more).'] },
    { t: 'p', x: ['Repère des guides : environ **1,4 à 1,5 kg vers 17–18 semaines** pour les races brunes. Si les oiseaux sont trop légers : plus de place aux mangeoires, vérifiez la qualité de l’aliment, cherchez des vers ou une maladie.',
      'Guide benchmark: about **1.4 to 1.5 kg at 17–18 weeks** for brown breeds. If birds are too light: more feeder space, check feed quality, look for worms or disease.'] },
    { t: 'h', x: ['La lumière pendant la croissance', 'Light while growing'] },
    { t: 'p', x: ['Pendant la croissance, **n’augmentez pas** les heures de lumière : sinon les poulettes pondent trop tôt, des œufs trop petits. Près de l’équateur, le jour naturel (≈ 12 h) convient. On augmente la lumière seulement quand les poulettes ont le bon poids (le guide Hy-Line dit environ 1,35–1,40 kg).',
      'While growing, **do not increase** light hours: otherwise pullets lay too early, with eggs that are too small. Near the equator, natural daylight (≈ 12 h) is fine. Increase light only when pullets reach the right weight (the Hy-Line guide says about 1.35–1.40 kg).'] },
    { t: 'h', x: ['Préparer la ponte (semaines 14–18)', 'Getting ready to lay (weeks 14–18)'] },
    { t: 'ul', x: [
      ['Installez les **perchoirs** tôt (dès 4–6 semaines) : les poules apprennent à dormir en hauteur, pas dans les nids.', 'Put up **perches** early (from 4–6 weeks): hens learn to sleep up high, not in the nests.'],
      ['Mettez les **nids** en place vers 16 semaines, avant les premiers œufs.', 'Put **nests** in place around 16 weeks, before the first eggs.'],
      ['Si vous changez de poulailler, faites-le **avant 16–17 semaines**, en une seule fois, pour limiter le stress.', 'If you move them to another house, do it **before 16–17 weeks**, all at once, to limit stress.'],
      ['{{deworming|Déparasitage}} et vaccins selon le calendrier (onglet Santé).', '{{deworming|Deworming}} and vaccines according to the schedule (Health tab).']
    ] },
    { t: 'tool', href: '#/form/feeduse', x: ['🌽 Noter l’aliment donné aujourd’hui', '🌽 Record today’s feed'] }
  ],
  tips: [
    ['Pesez toujours dans le même ordre et à la même heure (avant le repas du matin).', 'Always weigh in the same order and at the same time (before the morning feed).'],
    ['Mettez assez de mangeoires : quand elles sont trop peu, les plus faibles ne mangent pas.', 'Provide enough feeders: when there are too few, the weakest do not eat.']
  ],
  mistakes: [
    ['Donner de l’aliment ponte à des poulettes de 10 semaines.', 'Giving layer feed to 10-week-old pullets.'],
    ['Ajouter de la lumière à des poulettes trop légères.', 'Adding light to pullets that are too light.'],
    ['Ne jamais peser : on découvre le problème trop tard.', 'Never weighing: you find the problem too late.']
  ],
  checklist: [
    ['J’ai une balance et je pèse 10 oiseaux par semaine', 'I have a scale and weigh 10 birds a week'],
    ['J’ai changé l’aliment au bon âge', 'I changed feed at the right age'],
    ['Perchoirs et nids sont en place', 'Perches and nests are in place'],
    ['Je n’augmente pas la lumière avant le bon poids', 'I do not increase light before the right weight']
  ],
  quiz: [
    { q: ['Pourquoi ne pas donner d’aliment ponte aux jeunes poulettes ?', 'Why not give layer feed to young pullets?'], a: [['Trop cher', 'Too expensive'], ['Trop de calcium : risque pour les reins', 'Too much calcium: risk for the kidneys'], ['Elles n’aiment pas le goût', 'They do not like the taste']], c: 1,
      why: ['L’aliment ponte est fait pour fabriquer des coquilles ; trop tôt, ce calcium fait du mal.', 'Layer feed is made for building shells; too early, that calcium does harm.'] },
    { q: ['Combien d’oiseaux peser chaque semaine ?', 'How many birds should you weigh each week?'], a: [['1', '1'], ['Environ 10, au hasard', 'About 10, at random'], ['Tous', 'All of them']], c: 1,
      why: ['10 oiseaux au hasard donnent une bonne idée du lot.', '10 random birds give a good idea of the flock.'] },
    { q: ['Que veut dire « bonne homogénéité » ?', 'What does “good uniformity” mean?'], a: [['Tous les oiseaux ont la même couleur', 'All birds are the same colour'], ['La plupart ont un poids proche de la moyenne', 'Most weigh close to the average']], c: 1,
      why: ['Objectif courant : 80 % ou plus des oiseaux à ± 10 % de la moyenne.', 'Common target: 80% or more of birds within ± 10% of the average.'] },
    { q: ['Pendant la croissance, la lumière doit…', 'While growing, light should…'], a: [['Augmenter chaque semaine', 'Increase every week'], ['Ne pas augmenter', 'Not increase'], ['Durer 24 h', 'Last 24 h']], c: 1,
      why: ['Plus de lumière trop tôt = ponte trop tôt et petits œufs.', 'More light too early = laying too early and small eggs.'] }
  ],
  sources: [SRC.hyline, SRC.lohmann, SRC.isa, SRC.fao2004]
};

LESSONS[7] = {
  min: 11,
  goals: [
    ['La courbe de ponte normale', 'The normal laying curve'],
    ['La lumière et le calcium', 'Light and calcium'],
    ['Ramasser les œufs', 'Collecting eggs'],
    ['Reconnaître une poule qui pond', 'Recognise a hen that is laying']
  ],
  body: [
    { t: 'h', x: ['La courbe de ponte', 'The laying curve'] },
    { t: 'anim', k: 'layingcurve', cap: ['Courbe approximative des guides des races (conditions idéales). La vôtre est dans Troupeau → votre lot.', 'Approximate curve from breed guides (ideal conditions). Yours is in Flock → your flock.'] },
    { t: 'ul', x: [
      ['Les premiers œufs arrivent vers 18–19 semaines. Ils sont **petits** au début ; ils grossissent avec l’âge.', 'The first eggs come at about 18–19 weeks. They are **small** at first; they get bigger with age.'],
      ['La ponte monte vite jusqu’au {{peak|pic}}, vers 25–30 semaines. Les guides donnent 94–97 % au pic, dans des conditions idéales.', 'Laying rises fast to the {{peak}}, around 25–30 weeks. Guides give 94–97% at peak, in ideal conditions.'],
      ['Ensuite elle baisse lentement, de peu chaque semaine.', 'Then it falls slowly, a little each week.'],
      ['Une **chute brutale** n’est pas normale : voyez l’aide rapide.', 'A **sudden drop** is not normal: see quick help.']
    ] },
    { t: 'table', head: [['Guide', 'Guide'], ['Œufs par poule (total)', 'Eggs per hen (total)']],
      rows: [
        ['Lohmann Brown-Classic', ['≈ 324 à 72 sem. ; ≈ 367 à 80 sem.', '≈ 324 by 72 wks; ≈ 367 by 80 wks']],
        ['Hy-Line Brown', ['≈ 408–421 à 90 sem.', '≈ 408–421 by 90 wks']],
        ['ISA Brown', ['≈ 476 à 100 sem.', '≈ 476 by 100 wks']]
      ],
      note: ['Chiffres des guides, en conditions idéales (bâtiments contrôlés). Dans une petite ferme, comptez nettement moins : votre application calcule votre vrai chiffre.', 'Guide figures, in ideal conditions (controlled houses). On a small farm, expect clearly less: your app calculates your real figure.'] },
    { t: 'h', x: ['La lumière', 'Light'] },
    { t: 'anim', k: 'lightclock', cap: ['Exemple : lampe de 4 h à 6 h et de 18 h à 20 h = 16 h de lumière.', 'Example: lamp from 4 to 6 am and 6 to 8 pm = 16 h of light.'] },
    { t: 'ul', x: [
      ['Quand les poulettes ont le bon poids, ajoutez la lumière **petit à petit** (environ 30 min à 1 h par semaine) jusqu’à **16 h**.', 'When pullets reach the right weight, add light **step by step** (about 30 min to 1 h a week) up to **16 h**.'],
      ['Allumez et éteignez **aux mêmes heures** chaque jour. Une minuterie aide beaucoup.', 'Switch on and off **at the same times** every day. A timer helps a lot.'],
      ['**Jamais** moins de lumière pendant la ponte, jamais 24 h.', '**Never** less light during lay, never 24 h.'],
      ['Une petite ampoule suffit (lumière assez forte pour lire un journal à hauteur des poules).', 'A small bulb is enough (light strong enough to read a newspaper at hen height).']
    ] },
    { t: 'local', x: ['Avec les coupures fréquentes, un petit kit **solaire** avec batterie est souvent plus sûr que le réseau pour la lampe du matin.', 'With frequent power cuts, a small **solar** kit with a battery is often more reliable than the grid for the morning lamp.'] },
    { t: 'h', x: ['Le calcium', 'Calcium'] },
    { t: 'p', x: ['Une coquille est faite de {{calcium}}. Une poule le prend dans l’**aliment ponte**. Beaucoup d’éleveurs ajoutent aussi des coquilles d’huîtres ou du calcaire en grains dans une petite mangeoire **l’après-midi** : la coquille se forme pendant la nuit.',
      'A shell is made of {{calcium}}. A hen takes it from **layer feed**. Many farmers also put oyster shell or limestone grit in a small feeder **in the afternoon**: the shell forms during the night.'] },
    { t: 'h', x: ['Ramasser les œufs', 'Collecting eggs'] },
    { t: 'ul', x: [
      ['**3 fois par jour** (matin, midi, après-midi), plus souvent quand il fait chaud.', '**3 times a day** (morning, midday, afternoon), more often when hot.'],
      ['Mains propres, plateau ou panier propre.', 'Clean hands, clean tray or basket.'],
      ['Séparez tout de suite les œufs cassés, fêlés et sales.', 'Separate broken, cracked and dirty eggs at once.'],
      ['Notez le nombre dans l’application chaque jour.', 'Record the number in the app every day.']
    ] },
    { t: 'tool', href: '#/form/eggs', x: ['🥚 Noter les œufs d’aujourd’hui', '🥚 Record today’s eggs'] },
    { t: 'h', x: ['Poule qui pond ou poule qui ne pond pas ?', 'Laying hen or non-laying hen?'] },
    { t: 'table', head: ['', ['🟢 Pond', '🟢 Laying'], ['🔴 Ne pond pas', '🔴 Not laying']],
      rows: [
        [['{{comb|Crête}}', '{{comb}}'], ['Rouge vif, grande, douce', 'Bright red, large, soft'], ['Pâle, petite, sèche', 'Pale, small, dry']],
        [['{{vent|Cloaque}}', '{{vent}}'], ['Large, humide', 'Wide, moist'], ['Petit, sec', 'Small, dry']],
        [['Os du bassin', 'Pelvic bones'], ['2–3 doigts d’écart', '2–3 fingers apart'], ['1 doigt', '1 finger']]
      ],
      note: ['Méthode simple utilisée dans les petits élevages pour trier les poules. Les poules qui ne pondent pas longtemps peuvent être vendues ({{culling|réforme}}).', 'A simple method used on small farms to sort hens. Hens that stop laying for a long time can be sold ({{culling}}).'] }
  ],
  tips: [
    ['Comparez chaque semaine votre courbe à celle du guide dans l’application.', 'Compare your curve with the guide curve in the app every week.'],
    ['Si vos poules pondent par terre, ramassez vite ces œufs et rendez les nids plus sombres et plus attirants.', 'If hens lay on the floor, pick those eggs up fast and make the nests darker and more attractive.']
  ],
  mistakes: [
    ['Éteindre la lampe pour économiser : la ponte chute.', 'Turning off the lamp to save money: laying drops.'],
    ['Laisser les œufs toute la journée dans les nids (casse, saleté, poules qui mangent les œufs).', 'Leaving eggs in the nests all day (breakage, dirt, egg-eating).'],
    ['Paniquer quand les premiers œufs sont petits : c’est normal.', 'Panicking when the first eggs are small: that is normal.']
  ],
  checklist: [
    ['La lampe et la minuterie marchent', 'The lamp and timer work'],
    ['Je donne 16 h de lumière au maximum, aux mêmes heures', 'I give at most 16 h of light, at the same times'],
    ['Je ramasse les œufs 3 fois par jour', 'I collect eggs 3 times a day'],
    ['Je note les œufs chaque jour dans l’application', 'I record eggs every day in the app'],
    ['Il y a du calcium en plus l’après-midi', 'There is extra calcium in the afternoon']
  ],
  quiz: [
    { q: ['Vers quel âge la ponte est-elle au plus haut ?', 'Around what age is laying highest?'], a: [['10 semaines', '10 weeks'], ['25–30 semaines', '25–30 weeks'], ['80 semaines', '80 weeks']], c: 1,
      why: ['Le pic arrive vers 25–30 semaines, puis la ponte baisse lentement.', 'The peak comes around 25–30 weeks, then laying slowly falls.'] },
    { q: ['Combien d’heures de lumière au maximum pendant la ponte ?', 'At most how many hours of light during lay?'], a: [['12', '12'], ['16', '16'], ['24', '24']], c: 1,
      why: ['Environ 16 h, jamais 24 h, et jamais moins une fois la ponte commencée.', 'About 16 h, never 24 h, and never less once laying has started.'] },
    { q: ['Pourquoi donner le calcium en plus l’après-midi ?', 'Why give extra calcium in the afternoon?'], a: [['La coquille se forme la nuit', 'The shell forms at night'], ['Il fait plus chaud', 'It is hotter'], ['C’est moins cher', 'It is cheaper']], c: 0,
      why: ['La poule fabrique la coquille pendant la nuit.', 'The hen builds the shell during the night.'] },
    { q: ['Une poule avec une crête pâle et sèche…', 'A hen with a pale, dry comb…'], a: [['pond beaucoup', 'lays a lot'], ['ne pond probablement pas', 'is probably not laying']], c: 1,
      why: ['Crête rouge vif = ponte ; pâle et sèche = pas de ponte (ou malade).', 'Bright red comb = laying; pale and dry = not laying (or sick).'] }
  ],
  sources: [SRC.isa, SRC.lohmann, SRC.hyline, SRC.fao2004]
};

LESSONS[8] = {
  min: 12,
  goals: [
    ['Le bon aliment à chaque âge', 'The right feed at each age'],
    ['Acheter l’aliment ou le mélanger soi-même ?', 'Buy feed or mix it yourself?'],
    ['Bien stocker et éviter l’aliment moisi', 'Store well and avoid mouldy feed'],
    ['Ne pas gaspiller', 'Avoid waste']
  ],
  body: [
    { t: 'h', x: ['Le bon aliment à chaque âge', 'The right feed at each age'] },
    { t: 'table', head: [['Aliment', 'Feed'], ['Âge (environ)', 'Age (approx.)'], ['Pourquoi', 'Why']],
      rows: [
        [['{{starter|Poussin}} (miettes)', '{{starter}} (crumbs)'], ['0 – 6/8 sem.', '0 – 6/8 wks'], ['Le plus riche en protéines, pour grandir vite', 'Richest in protein, for fast growth']],
        [['{{grower_feed|Croissance}}', '{{grower_feed|Grower}}'], ['6/8 – 16/18 sem.', '6/8 – 16/18 wks'], ['Construire le corps sans grossir', 'Build the body without getting fat']],
        [['{{layer_feed|Ponte}}', '{{layer_feed|Layer}}'], ['Dès les premiers œufs', 'From the first eggs'], ['Beaucoup de calcium pour les coquilles', 'Lots of calcium for shells']]
      ],
      note: ['Suivez les âges écrits sur le sac : ils changent un peu selon le fabricant. Certains vendent aussi un aliment « pré-ponte » pour 16–18 semaines.', 'Follow the ages written on the bag: they vary a little by maker. Some also sell a “pre-lay” feed for 16–18 weeks.'] },
    { t: 'p', x: ['Les pondeuses mangent environ **105 à 115 g par jour** selon les guides. Pesez ce que vous donnez et notez-le : l’application calcule les grammes par poule et vous avertit si le stock baisse.',
      'Layers eat about **105 to 115 g a day** according to guides. Weigh what you give and record it: the app calculates grams per hen and warns you when stock is low.'] },
    { t: 'h', x: ['Acheter l’aliment complet ou mélanger ?', 'Buy complete feed or mix?'] },
    { t: 'ul', x: [
      ['**Aliment complet** : on le donne tel quel. Plus simple et plus sûr pour débuter.', '**Complete feed**: give it as it is. Simpler and safer for a beginner.'],
      ['**Concentré + maïs** : on mélange un concentré acheté avec du maïs moulu ou du son. Respectez **exactement** la proportion écrite sur le sac du concentré.', '**Concentrate + maize**: mix a bought concentrate with ground maize or bran. Follow **exactly** the ratio written on the concentrate bag.'],
      ['**Formule maison complète** : moins chère parfois, mais il est facile de faire un aliment mal équilibré. Faites-vous aider par un nutritionniste ou un agronome.', '**Full home formula**: sometimes cheaper, but it is easy to make an unbalanced feed. Get help from a nutritionist or agronomist.']
    ] },
    { t: 'h', x: ['Les ingrédients locaux', 'Local ingredients'] },
    { t: 'ul', x: [
      ['**Maïs, son de maïs** : énergie. Le maïs doit être **sec et sans moisissure**.', '**Maize, maize bran**: energy. Maize must be **dry and free of mould**.'],
      ['**Soja** : protéines. Il doit être **grillé ou cuit** ; le soja cru gêne la digestion.', '**Soya**: protein. It must be **roasted or cooked**; raw soya hurts digestion.'],
      ['**Poisson séché** (ndagala / sambaza) : protéines. Propre, sec, pas trop salé, pas pourri.', '**Dried fish** (ndagala / sambaza): protein. Clean, dry, not too salty, not rotten.'],
      ['**Tourteau de coton** : à limiter chez les pondeuses (il peut colorer le jaune).', '**Cottonseed cake**: limit it for layers (it can discolour the yolk).'],
      ['**Coquilles, calcaire** : calcium. Plus un prémix vitamines-minéraux et un peu de sel.', '**Shells, limestone**: calcium. Plus a vitamin-mineral premix and a little salt.']
    ] },
    { t: 'local', x: ['À Bukavu, environ 90 % du concentré vient du Rwanda, d’Ouganda ou du Burundi (enquête 2026). Le maïs de Kabare et Walungu est moins cher juste après la récolte : achetez alors du maïs **bien sec**, si vous avez un bon magasin. Gardez toujours une réserve d’aliment.',
      'In Bukavu, about 90% of concentrate comes from Rwanda, Uganda or Burundi (2026 survey). Maize from Kabare and Walungu is cheaper just after harvest: buy **well-dried** maize then, if you have a good store. Always keep a feed reserve.'] },
    { t: 'h', x: ['L’aliment moisi est un poison', 'Mouldy feed is poison'] },
    { t: 'warn', x: ['Les moisissures du maïs et de l’aliment fabriquent des **aflatoxines** : elles abîment le foie, font baisser la ponte et peuvent tuer. Ne donnez **jamais** un aliment qui sent le moisi, qui a des grumeaux, des taches vertes, noires ou grises.',
      'Moulds on maize and feed make **aflatoxins**: they damage the liver, lower laying and can kill. **Never** feed anything that smells mouldy, has lumps, or green, black or grey patches.'] },
    { t: 'h', x: ['Bien stocker', 'Storing well'] },
    { t: 'ul', x: [
      ['Magasin sec, fermé, avec un bon toit.', 'A dry, closed store with a good roof.'],
      ['Sacs sur des **palettes**, à 30 cm du mur.', 'Bags on **pallets**, 30 cm from the wall.'],
      ['Premier arrivé, premier utilisé. Utilisez l’aliment en un mois environ.', 'First in, first used. Use feed within about a month.'],
      ['Contre les rats : pièges, chat, et pas de trous.', 'Against rats: traps, a cat, and no holes.']
    ] },
    { t: 'h', x: ['Ne pas gaspiller', 'Avoid waste'] },
    { t: 'ul', x: [
      ['Remplissez les mangeoires au **tiers ou à la moitié** seulement.', 'Fill feeders only **one-third to half** full.'],
      ['Réglez la hauteur au niveau du **dos** des oiseaux.', 'Set the height at the level of the birds’ **backs**.'],
      ['Herbe, feuilles et restes propres : un peu, en plus, jamais à la place de l’aliment.', 'Grass, leaves and clean scraps: a little, as extra, never instead of feed.']
    ] },
    { t: 'tool', href: '#/feed', x: ['🌽 Voir mon stock d’aliment', '🌽 See my feed stock'] }
  ],
  tips: [
    ['Ouvrez et sentez chaque sac à l’achat. Refusez un sac humide ou qui sent le moisi.', 'Open and smell each bag when buying. Refuse a damp or mouldy-smelling bag.'],
    ['Changez d’aliment progressivement (mélange sur 3–4 jours).', 'Change feed gradually (mix over 3–4 days).'],
    ['Notez le prix de chaque sac : l’application calcule le coût par œuf.', 'Record each bag’s price: the app calculates cost per egg.']
  ],
  mistakes: [
    ['Donner du maïs seul : il manque de protéines et de calcium.', 'Feeding maize alone: it lacks protein and calcium.'],
    ['Changer brusquement de marque.', 'Suddenly changing brand.'],
    ['Acheter trop d’aliment d’un coup sans bon magasin.', 'Buying too much feed at once without a good store.'],
    ['« Juste un peu » d’aliment moisi.', '“Just a little” mouldy feed.']
  ],
  checklist: [
    ['Je donne l’aliment adapté à l’âge', 'I give feed that suits the age'],
    ['Les sacs sont sur des palettes, au sec', 'Bags are on pallets, dry'],
    ['Je vérifie l’odeur et l’aspect de chaque sac', 'I check the smell and look of every bag'],
    ['Les mangeoires sont à la bonne hauteur, à moitié pleines', 'Feeders are at the right height, half full'],
    ['Je note l’aliment donné chaque jour', 'I record feed given every day']
  ],
  quiz: [
    { q: ['Combien une pondeuse mange-t-elle environ par jour ?', 'About how much does a layer eat per day?'], a: [['20 g', '20 g'], ['105–115 g', '105–115 g'], ['500 g', '500 g']], c: 1,
      why: ['Les guides donnent environ 105 à 115 g par jour.', 'Guides give about 105 to 115 g per day.'] },
    { q: ['Le soja doit être…', 'Soya must be…'], a: [['cru', 'raw'], ['grillé ou cuit', 'roasted or cooked']], c: 1,
      why: ['Le soja cru contient des substances qui gênent la digestion.', 'Raw soya contains substances that hurt digestion.'] },
    { q: ['Un sac sent le moisi. Que faire ?', 'A bag smells mouldy. What do you do?'], a: [['Le mélanger avec du bon aliment', 'Mix it with good feed'], ['Ne pas le donner du tout', 'Not feed it at all'], ['Le donner aux poussins', 'Give it to the chicks']], c: 1,
      why: ['Les aflatoxines restent dangereuses même mélangées.', 'Aflatoxins stay dangerous even when mixed.'] },
    { q: ['Jusqu’où remplir une mangeoire ?', 'How full should a feeder be?'], a: [['Jusqu’au bord', 'To the brim'], ['Au tiers ou à la moitié', 'One-third to half']], c: 1,
      why: ['Une mangeoire trop pleine fait tomber l’aliment par terre.', 'An over-full feeder spills feed on the floor.'] }
  ],
  sources: [SRC.isa, SRC.lohmann, SRC.hyline, SRC.fao2004, SRC.faoPDR, SRC.bukavu]
};
