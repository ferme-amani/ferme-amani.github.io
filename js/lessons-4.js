/* Course modules 9–11. Every text is [français, English]. */

LESSONS[9] = {
  min: 9,
  goals: [
    ['Combien d’eau il faut', 'How much water is needed'],
    ['Nettoyer les abreuvoirs', 'Cleaning drinkers'],
    ['L’hygiène de tous les jours', 'Everyday hygiene'],
    ['Nettoyer entre deux lots', 'Cleaning between flocks']
  ],
  body: [
    { t: 'h', x: ['L’eau, l’aliment le plus important', 'Water, the most important feed'] },
    { t: 'p', x: ['Une poule peut vivre plusieurs jours sans manger, mais sans eau la ponte s’arrête vite. Une poule boit environ **2 fois** le poids de l’aliment qu’elle mange, et beaucoup plus quand il fait chaud (estimation courante).',
      'A hen can live several days without food, but without water laying stops quickly. A hen drinks about **2 times** the weight of feed she eats, and much more when it is hot (common estimate).'] },
    { t: 'calc', k: 'water' },
    { t: 'ul', x: [
      ['Il faut de l’eau **propre** et **toujours** disponible, du matin au soir.', 'Water must be **clean** and **always** available, morning to night.'],
      ['Gardez les abreuvoirs à l’ombre ; l’eau chaude est moins bue.', 'Keep drinkers in the shade; warm water is drunk less.'],
      ['Si l’eau vient d’un puits ou d’une rivière douteuse, demandez à l’agrovet comment la traiter.', 'If water comes from a doubtful well or river, ask the agrovet how to treat it.']
    ] },
    { t: 'local', x: ['Bukavu a beaucoup de pluie : récupérez l’eau du toit dans un réservoir **fermé** (contre les moustiques et la saleté). Nettoyez le réservoir régulièrement.', 'Bukavu gets a lot of rain: collect water from the roof into a **covered** tank (against mosquitoes and dirt). Clean the tank regularly.'] },
    { t: 'h', x: ['Nettoyer les abreuvoirs chaque jour', 'Clean drinkers every day'] },
    { t: 'anim', k: 'steps', items: [['🪣', ['Vider l’eau d’hier', 'Empty yesterday’s water']], ['🧽', ['Frotter (la couche glissante)', 'Scrub (the slimy layer)']], ['🚿', ['Rincer à l’eau propre', 'Rinse with clean water']], ['💧', ['Remplir d’eau fraîche', 'Fill with fresh water']]] },
    { t: 'p', x: ['Une fois par semaine, désinfectez-les avec un produit de l’agrovet, puis rincez bien. **Pas de désinfectant ni de chlore les jours de vaccin dans l’eau** : cela tue le vaccin.', 'Once a week, disinfect them with an agrovet product, then rinse well. **No disinfectant or chlorine on water-vaccine days**: it kills the vaccine.'] },
    { t: 'h', x: ['L’hygiène de tous les jours', 'Everyday hygiene'] },
    { t: 'ul', x: [
      ['Lavez-vous les mains avant et après le travail.', 'Wash your hands before and after work.'],
      ['Des bottes et des habits **réservés** au poulailler.', 'Boots and clothes **only** for the poultry house.'],
      ['Enlevez la litière mouillée et les fientes autour des abreuvoirs.', 'Remove wet litter and droppings around drinkers.'],
      ['Changez la litière des nids quand elle est sale.', 'Change nest litter when it is dirty.'],
      ['Retirez tout de suite les oiseaux morts.', 'Remove dead birds at once.'],
      ['Luttez contre les rats et les mouches (pièges, fumier bien stocké).', 'Fight rats and flies (traps, manure stored properly).']
    ] },
    { t: 'h', x: ['Le grand nettoyage entre deux lots', 'The big clean between flocks'] },
    { t: 'ol', x: [
      ['Sortez tout le matériel et **toute** la litière (le fumier se vend).', 'Take out all equipment and **all** the litter (manure can be sold).'],
      ['Balayez, puis lavez murs, sol, grillage avec de l’eau et du savon.', 'Sweep, then wash walls, floor and wire with water and soap.'],
      ['Désinfectez avec un produit de l’agrovet (suivez la notice). Lavez aussi mangeoires, abreuvoirs, nids.', 'Disinfect with an agrovet product (follow the label). Also wash feeders, drinkers, nests.'],
      ['Laissez **sécher et vide** environ 2 semaines avant le lot suivant (vide sanitaire, pratique courante).', 'Leave it **dry and empty** for about 2 weeks before the next flock (rest period, common practice).'],
      ['Mettez une litière neuve et sèche.', 'Put down new, dry litter.']
    ] }
  ],
  tips: [
    ['Mettez les abreuvoirs sur des briques ou une petite planche : la litière reste sèche.', 'Put drinkers on bricks or a small board: litter stays dry.'],
    ['Comptez les abreuvoirs : si les poules se bousculent pour boire, il en manque.', 'Count drinkers: if hens push to drink, there are not enough.']
  ],
  mistakes: [
    ['Ajouter de l’eau sur l’eau sale d’hier.', 'Adding water on top of yesterday’s dirty water.'],
    ['Abreuvoirs vides l’après-midi (le moment où les poules boivent beaucoup).', 'Empty drinkers in the afternoon (when hens drink a lot).'],
    ['Mettre un nouveau lot dans un poulailler pas nettoyé.', 'Putting a new flock into an uncleaned house.']
  ],
  checklist: [
    ['Les abreuvoirs sont lavés chaque matin', 'Drinkers are washed every morning'],
    ['L’eau ne manque jamais, même l’après-midi', 'Water never runs out, even in the afternoon'],
    ['J’ai des bottes réservées au poulailler', 'I have boots only for the poultry house'],
    ['Le réservoir d’eau est fermé', 'The water tank is covered']
  ],
  quiz: [
    { q: ['Une poule boit environ…', 'A hen drinks about…'], a: [['la moitié du poids de son aliment', 'half the weight of her feed'], ['2 fois le poids de son aliment', '2 times the weight of her feed']], c: 1,
      why: ['Et beaucoup plus quand il fait chaud.', 'And much more when it is hot.'] },
    { q: ['Le jour du vaccin dans l’eau, on peut mettre du chlore ?', 'On a water-vaccine day, can you add chlorine?'], a: [['Oui', 'Yes'], ['Non, il tue le vaccin', 'No, it kills the vaccine']], c: 1,
      why: ['Chlore et désinfectants détruisent les vaccins vivants.', 'Chlorine and disinfectants destroy live vaccines.'] },
    { q: ['Après le départ d’un lot, on laisse le poulailler vide…', 'After a flock leaves, you leave the house empty…'], a: [['1 heure', '1 hour'], ['environ 2 semaines, propre et sec', 'about 2 weeks, clean and dry']], c: 1,
      why: ['Le vide sanitaire casse le cycle des microbes.', 'The rest period breaks the germs’ cycle.'] }
  ],
  sources: [SRC.fao2004, SRC.faoBio, SRC.hyline]
};

LESSONS[10] = {
  min: 10,
  goals: [
    ['Comprendre comment les maladies entrent', 'Understand how diseases get in'],
    ['Les règles d’or de la biosécurité', 'The golden rules of biosecurity'],
    ['Visiteurs, plateaux, nouveaux oiseaux', 'Visitors, trays, new birds']
  ],
  body: [
    { t: 'h', x: ['Mieux vaut empêcher que soigner', 'Prevention is better than cure'] },
    { t: 'p', x: ['La {{biosecurity|biosécurité}}, ce sont des gestes simples pour que les microbes **n’entrent pas** dans la ferme. C’est beaucoup moins cher que de soigner, et pour certaines maladies (Newcastle, grippe aviaire) il n’existe pas de traitement.',
      '{{biosecurity|Biosecurity}} means simple habits that keep germs **out** of the farm. It is much cheaper than treatment, and for some diseases (Newcastle, avian influenza) there is no cure.'] },
    { t: 'h', x: ['Comment les maladies arrivent', 'How diseases arrive'] },
    { t: 'ul', x: [
      ['Par les **chaussures, habits et mains** des visiteurs (et les vôtres après le marché).', 'On visitors’ **shoes, clothes and hands** (and yours after the market).'],
      ['Par d’**autres oiseaux** : poules du voisinage, canards, oiseaux sauvages.', 'From **other birds**: neighbours’ chickens, ducks, wild birds.'],
      ['Par de **nouveaux oiseaux** malades ou porteurs.', 'From **new birds** that are sick or carriers.'],
      ['Par le **matériel** : plateaux du marché, sacs, cageots, véhicules.', 'On **equipment**: market trays, sacks, crates, vehicles.'],
      ['Par les rats, les mouches, l’eau et l’aliment sales.', 'Through rats, flies, dirty water and feed.']
    ] },
    { t: 'anim', k: 'biosec', cap: ['Une seule entrée, avec un pédiluve. Dehors c’est la zone sale ; autour du poulailler, la zone propre.', 'One single entrance, with a footbath. Outside is the dirty zone; around the house, the clean zone.'] },
    { t: 'h', x: ['Les règles d’or', 'The golden rules'] },
    { t: 'ol', x: [
      ['**Une clôture et une seule porte.**', '**A fence and a single gate.**'],
      ['**Un {{footbath|pédiluve}}** à l’entrée du poulailler. Changez le désinfectant souvent (quand il est sale ou sec).', '**A {{footbath}}** at the house entrance. Change the disinfectant often (when dirty or dry).'],
      ['**Peu de visiteurs.** Ceux qui entrent mettent des bottes de la ferme et se lavent les mains. Personne qui vient d’une autre ferme le même jour.', '**Few visitors.** Those who enter wear farm boots and wash hands. Nobody coming from another farm the same day.'],
      ['**Pas d’autres oiseaux** dans la ferme. Grillage pour les oiseaux sauvages. Les ouvriers ne gardent pas de poules chez eux, ou se changent en arrivant.', '**No other birds** on the farm. Wire mesh against wild birds. Workers do not keep chickens at home, or they change clothes on arrival.'],
      ['**{{all_in|Tout plein, tout vide}}** : un seul âge par poulailler.', '**{{all_in}}**: one age per house.'],
      ['**Nouveaux oiseaux à part** pendant 2 semaines (quand la ferme a déjà des oiseaux).', '**New birds kept apart** for 2 weeks (when the farm already has birds).'],
      ['**Oiseaux morts** : brûlés ou enterrés profondément, jamais vendus ni jetés.', '**Dead birds**: burned or buried deep, never sold or thrown away.'],
      ['**Plateaux** : n’apportez pas dans le poulailler les plateaux en carton revenus du marché. Utilisez des plateaux neufs, ou des plateaux en plastique lavés.', '**Trays**: do not bring cardboard trays back from the market into the house. Use new ones, or washed plastic trays.'],
      ['**Véhicules** et motos restent dehors.', '**Vehicles** and motorbikes stay outside.']
    ] },
    { t: 'local', x: ['La FAO a signalé de la grippe aviaire H5N8 en RDC et en Ouganda, et la maladie de Newcastle est courante dans la région. Les marchés où l’on mélange des oiseaux de partout sont des lieux à risque : après le marché, changez de chaussures et d’habits avant d’aller au poulailler.',
      'FAO has reported H5N8 avian influenza in DRC and Uganda, and Newcastle disease is common in the region. Markets that mix birds from everywhere are risky places: after the market, change shoes and clothes before going to the house.'] },
    { t: 'h', x: ['L’ordre de travail', 'Order of work'] },
    { t: 'p', x: ['Commencez toujours par les **plus jeunes** oiseaux, puis les plus âgés, et finissez par les malades (s’il y en a). Jamais dans l’autre sens.', 'Always start with the **youngest** birds, then the older ones, and finish with sick birds (if any). Never the other way round.'] }
  ],
  tips: [
    ['Mettez une affiche à la porte : « Entrée interdite – Biosécurité ».', 'Put a sign on the door: “No entry – Biosecurity”.'],
    ['Gardez une paire de bottes et un seau d’eau savonneuse à l’entrée.', 'Keep a pair of boots and a bucket of soapy water at the entrance.']
  ],
  mistakes: [
    ['Laisser les clients entrer dans le poulailler pour choisir leurs œufs.', 'Letting customers into the house to pick their eggs.'],
    ['Pédiluve sec ou plein de boue (il ne sert plus à rien).', 'A dry or muddy footbath (it no longer works).'],
    ['Acheter quelques poules au marché pour « compléter » le lot.', 'Buying a few market hens to “top up” the flock.']
  ],
  checklist: [
    ['La ferme a une clôture et une seule porte', 'The farm has a fence and one gate'],
    ['Le pédiluve est propre et plein', 'The footbath is clean and full'],
    ['J’ai des bottes et habits réservés', 'I have boots and clothes kept for the farm'],
    ['Pas d’autres oiseaux dans la ferme', 'No other birds on the farm'],
    ['Je ne rapporte pas les plateaux du marché dans le poulailler', 'I do not bring market trays into the house']
  ],
  quiz: [
    { q: ['Pourquoi la biosécurité est-elle si importante pour Newcastle ?', 'Why is biosecurity so important for Newcastle?'], a: [['Il n’y a pas de traitement', 'There is no cure'], ['C’est une petite maladie', 'It is a minor disease']], c: 0,
      why: ['On ne soigne pas Newcastle : on la prévient (vaccin + biosécurité).', 'Newcastle cannot be cured: it is prevented (vaccine + biosecurity).'] },
    { q: ['Dans quel ordre visiter les poulaillers ?', 'In which order should you visit the houses?'], a: [['Des plus vieux aux plus jeunes', 'Oldest to youngest'], ['Des plus jeunes aux plus vieux, malades en dernier', 'Youngest to oldest, sick last']], c: 1,
      why: ['Les jeunes sont les plus fragiles : on ne leur apporte pas les microbes des autres.', 'The young are most fragile: do not carry other birds’ germs to them.'] },
    { q: ['Les plateaux en carton revenus du marché…', 'Cardboard trays back from the market…'], a: [['vont directement dans le poulailler', 'go straight into the house'], ['ne rentrent pas dans le poulailler', 'do not go into the house']], c: 1,
      why: ['Ils ont touché des œufs et des mains de partout et peuvent porter des microbes.', 'They have touched eggs and hands from everywhere and can carry germs.'] }
  ],
  sources: [SRC.faoBio, SRC.fao2004, SRC.faoHpai, SRC.alders]
};

LESSONS[11] = {
  min: 13,
  goals: [
    ['À quoi sert un vaccin', 'What a vaccine does'],
    ['Le calendrier de vaccination', 'The vaccination schedule'],
    ['Garder les vaccins au froid', 'Keeping vaccines cold'],
    ['Vacciner dans l’eau, dans l’œil, dans l’aile', 'Vaccinating in water, in the eye, in the wing']
  ],
  body: [
    { t: 'h', x: ['À quoi sert un vaccin ?', 'What does a vaccine do?'] },
    { t: 'p', x: ['Un {{vaccine|vaccin}} apprend au corps de l’oiseau à se défendre contre une maladie. Il **protège**, il ne **soigne pas**. On vaccine donc **avant** la maladie, et seulement des oiseaux en bonne santé.',
      'A {{vaccine}} teaches the bird’s body to defend itself against a disease. It **protects**; it does **not cure**. So we vaccinate **before** the disease, and only healthy birds.'] },
    { t: 'h', x: ['Le calendrier (exemple)', 'The schedule (example)'] },
    { t: 'table', head: [['Âge', 'Age'], ['Vaccin', 'Vaccine'], ['Comment', 'How']],
      rows: [
        [['Jour 1', 'Day 1'], ['{{marek|Marek}}', '{{marek|Marek’s}}'], ['Au couvoir', 'At the hatchery']],
        [['Jour 7', 'Day 7'], ['{{newcastle|Newcastle}} + bronchite', '{{newcastle|Newcastle}} + bronchitis'], ['Œil ou eau', 'Eye or water']],
        [['Jour 12', 'Day 12'], ['{{gumboro|Gumboro}} 1', '{{gumboro|Gumboro}} 1'], ['Eau', 'Water']],
        [['Jour 21', 'Day 21'], ['Newcastle (La Sota)', 'Newcastle (La Sota)'], ['Eau', 'Water']],
        [['Jour 26', 'Day 26'], ['Gumboro 2', 'Gumboro 2'], ['Eau', 'Water']],
        [['Semaine 6', 'Week 6'], ['Variole aviaire', 'Fowl pox'], ['Aile', 'Wing']],
        [['Semaine 8', 'Week 8'], ['Typhose aviaire', 'Fowl typhoid'], ['Injection', 'Injection']],
        [['Semaines 9, 16', 'Weeks 9, 16'], ['Newcastle (+ bronchite)', 'Newcastle (+ bronchitis)'], ['Eau', 'Water']],
        [['Pendant la ponte', 'During lay'], ['Newcastle environ tous les 3 mois', 'Newcastle about every 3 months'], ['Eau', 'Water']]
      ],
      note: ['C’est un **EXEMPLE** courant en Afrique de l’Est. Le bon calendrier dépend des maladies de votre zone et des vaccins disponibles : **faites-le valider par un vétérinaire local**. L’application crée ces dates pour chaque lot (onglet Santé).', 'This is a common **EXAMPLE** in East Africa. The right schedule depends on the diseases in your area and the vaccines available: **have it checked by a local vet**. The app creates these dates for each flock (Health tab).'] },
    { t: 'tool', href: '#/health', x: ['💉 Voir mes vaccins à faire', '💉 See my vaccines due'] },
    { t: 'h', x: ['La chaîne du froid', 'The cold chain'] },
    { t: 'p', x: ['Un vaccin qui a chauffé ne protège plus, même s’il a l’air normal. C’est la {{cold_chain|chaîne du froid}} :', 'A vaccine that got warm no longer protects, even if it looks normal. This is the {{cold_chain}}:'] },
    { t: 'anim', k: 'steps', items: [['🏪', ['Agrovet avec un frigo (2–8 °C)', 'Agrovet with a fridge (2–8 °C)']], ['🧊', ['Glacière avec glace, à l’ombre', 'Cool box with ice, in the shade']], ['🏠', ['À la ferme : frigo ou glacière', 'At the farm: fridge or cool box']], ['⏱️', ['Utiliser dans 1–2 h après mélange', 'Use within 1–2 h of mixing']]] },
    { t: 'ul', x: [
      ['Vérifiez la **date d’expiration**.', 'Check the **expiry date**.'],
      ['Ne mettez pas le flacon au soleil ni directement sur la glace s’il n’est pas fait pour congeler (lisez la notice).', 'Do not put the vial in the sun, or directly on ice unless it is made to be frozen (read the leaflet).'],
      ['Achetez le vaccin **le jour même** ou la veille, pas une semaine avant.', 'Buy the vaccine **the same day** or the day before, not a week ahead.']
    ] },
    { t: 'h', x: ['Vacciner dans l’eau de boisson', 'Vaccinating in drinking water'] },
    { t: 'anim', k: 'steps', items: [['⏰', ['Enlever l’eau 1–2 h avant (moins s’il fait chaud)', 'Remove water 1–2 h before (less if hot)']], ['🚫', ['Abreuvoirs rincés à l’eau seule : ni savon ni chlore', 'Drinkers rinsed with water only: no soap or chlorine']], ['🥛', ['Lait écrémé en poudre dans l’eau, attendre 10–20 min', 'Skimmed milk powder in the water, wait 10–20 min']], ['💉', ['Ouvrir le flacon sous l’eau, bien mélanger', 'Open the vial under water, mix well']], ['🐔', ['Assez d’abreuvoirs pour que tous boivent en 1–2 h', 'Enough drinkers so all drink within 1–2 h']], ['💧', ['Quand tout est bu, eau normale', 'When all is drunk, normal water']]] },
    { t: 'calc', k: 'vaxwater' },
    { t: 'p', x: ['Le lait écrémé protège le vaccin contre les restes de chlore dans l’eau. Faites la vaccination **le matin**, au frais.', 'Skimmed milk protects the vaccine from traces of chlorine in the water. Vaccinate **in the morning**, while it is cool.'] },
    { t: 'h', x: ['Dans l’œil, dans l’aile, par injection', 'In the eye, in the wing, by injection'] },
    { t: 'ul', x: [
      ['**Goutte dans l’œil** : une goutte par oiseau ; tenez-le jusqu’à ce qu’il cligne et que la goutte soit absorbée.', '**Eye drop**: one drop per bird; hold it until it blinks and the drop is absorbed.'],
      ['**Variole (dans l’aile)** : on pique la peau fine de l’aile avec l’aiguille double trempée dans le vaccin, sans toucher les plumes ni les vaisseaux. 7–10 jours après, une petite croûte doit apparaître : c’est le signe que le vaccin a pris.', '**Fowl pox (wing web)**: prick the thin wing skin with the double needle dipped in vaccine, avoiding feathers and blood vessels. 7–10 days later a small scab should appear: the sign the vaccine took.'],
      ['**Injection** : à faire par une personne formée (vétérinaire ou technicien).', '**Injection**: to be done by a trained person (vet or technician).']
    ] },
    { t: 'warn', x: ['Ne vaccinez pas des oiseaux malades ou stressés (chaleur, transport). Brûlez ou enterrez les flacons vides. Notez chaque vaccin fait dans l’application.', 'Do not vaccinate sick or stressed birds (heat, transport). Burn or bury empty vials. Record each vaccine given in the app.'] }
  ],
  tips: [
    ['Le flacon a souvent 1 000 doses : même pour 300 oiseaux, on utilise le flacon entier dans l’eau calculée, puis on jette le reste.', 'A vial often has 1,000 doses: even for 300 birds, use the whole vial in the calculated water, then discard what is left.'],
    ['Demandez au vétérinaire de vous montrer la goutte dans l’œil et la piqûre dans l’aile la première fois.', 'Ask the vet to show you the eye drop and wing stab the first time.']
  ],
  mistakes: [
    ['Transporter le vaccin dans une poche ou au soleil.', 'Carrying vaccine in a pocket or in the sun.'],
    ['Mettre le vaccin dans de l’eau chlorée ou des abreuvoirs désinfectés le matin même.', 'Putting vaccine into chlorinated water or drinkers disinfected that morning.'],
    ['Trop d’eau : les oiseaux ne finissent pas et prennent une dose trop faible.', 'Too much water: birds do not finish and get too low a dose.'],
    ['Sauter un rappel parce que « les poules vont bien ».', 'Skipping a booster because “the hens are fine”.']
  ],
  checklist: [
    ['Un vétérinaire a validé mon calendrier', 'A vet has checked my schedule'],
    ['J’ai une glacière et des blocs de glace', 'I have a cool box and ice packs'],
    ['J’ai du lait écrémé en poudre', 'I have skimmed milk powder'],
    ['J’ai assez d’abreuvoirs pour tous les oiseaux en même temps', 'I have enough drinkers for all birds at once'],
    ['Je marque chaque vaccin « fait » dans l’application', 'I mark each vaccine “done” in the app']
  ],
  quiz: [
    { q: ['Un vaccin sert à…', 'A vaccine is used to…'], a: [['soigner un oiseau malade', 'cure a sick bird'], ['protéger avant la maladie', 'protect before disease']], c: 1,
      why: ['Il prépare les défenses du corps ; il ne soigne pas.', 'It prepares the body’s defences; it does not cure.'] },
    { q: ['Le matin du vaccin, on lave les abreuvoirs avec…', 'On vaccine morning, you wash drinkers with…'], a: [['du désinfectant', 'disinfectant'], ['de l’eau seule', 'water only'], ['du savon', 'soap']], c: 1,
      why: ['Savon, chlore et désinfectants tuent le vaccin vivant.', 'Soap, chlorine and disinfectants kill a live vaccine.'] },
    { q: ['Pourquoi enlever l’eau 1–2 h avant ?', 'Why remove water 1–2 h before?'], a: [['Pour que les oiseaux aient soif et boivent tous vite', 'So birds are thirsty and all drink quickly'], ['Pour économiser l’eau', 'To save water']], c: 0,
      why: ['Chaque oiseau doit boire sa dose avant que le vaccin ne s’abîme.', 'Each bird must drink its dose before the vaccine spoils.'] },
    { q: ['À quelle température garder la plupart des vaccins ?', 'At what temperature are most vaccines kept?'], a: [['2–8 °C (frigo)', '2–8 °C (fridge)'], ['Température de la pièce', 'Room temperature']], c: 0,
      why: ['C’est la chaîne du froid, de l’agrovet jusqu’à l’utilisation.', 'That is the cold chain, from agrovet to use.'] }
  ],
  sources: [SRC.alders, SRC.fao2004, SRC.hyline, 'Vaccine manufacturers’ leaflets (water volume rule: 1 L per 1,000 birds per day of age, max. 40 L).']
};
