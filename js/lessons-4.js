/* Course modules 9–11. Every text is [français, English]. */

LESSONS[9] = {
  min: 9,
  goals: [
    ['Combien d’eau il faut', 'How much water is needed', 'Maji kiasi gani yanahitajika'],
    ['Nettoyer les abreuvoirs', 'Cleaning drinkers', 'Kusafisha vyombo vya maji'],
    ['L’hygiène de tous les jours', 'Everyday hygiene', 'Usafi wa kila siku'],
    ['Nettoyer entre deux lots', 'Cleaning between flocks', 'Kusafisha kati ya makundi mawili']
  ],
  body: [
    { t: 'h', x: ['L’eau, l’aliment le plus important', 'Water, the most important feed', 'Maji, chakula muhimu kuliko vyote'] },
    { t: 'p', x: ['Une poule peut vivre plusieurs jours sans manger, mais sans eau la ponte s’arrête vite. Une poule boit environ **2 fois** le poids de l’aliment qu’elle mange, et beaucoup plus quand il fait chaud (estimation courante).',
      'A hen can live several days without food, but without water laying stops quickly. A hen drinks about **2 times** the weight of feed she eats, and much more when it is hot (common estimate).',
      'Kuku anaweza kuishi siku kadhaa bila kula, lakini bila maji anaacha kutaga haraka. Kuku anakunywa karibu **mara 2** uzito wa chakula anachokula, na zaidi sana wakati wa joto (makadirio ya kawaida).'] },
    { t: 'calc', k: 'water' },
    { t: 'ul', x: [
      ['Il faut de l’eau **propre** et **toujours** disponible, du matin au soir.', 'Water must be **clean** and **always** available, morning to night.', 'Maji yanapaswa kuwa **safi** na kupatikana **kila wakati**, asubuhi hadi jioni.'],
      ['Gardez les abreuvoirs à l’ombre ; l’eau chaude est moins bue.', 'Keep drinkers in the shade; warm water is drunk less.', 'Weka vyombo vya maji kivulini; maji ya moto hayanywewi sana.'],
      ['Si l’eau vient d’un puits ou d’une rivière douteuse, demandez à l’agrovet comment la traiter.', 'If water comes from a doubtful well or river, ask the agrovet how to treat it.', 'Kama maji yanatoka kwenye kisima au mto usio na uhakika, uliza agrovet jinsi ya kuyatibu.']
    ] },
    { t: 'local', x: ['Bukavu a beaucoup de pluie : récupérez l’eau du toit dans un réservoir **fermé** (contre les moustiques et la saleté). Nettoyez le réservoir régulièrement.', 'Bukavu gets a lot of rain: collect water from the roof into a **covered** tank (against mosquitoes and dirt). Clean the tank regularly.', 'Bukavu kuna mvua nyingi: kusanya maji ya paa ndani ya tangi **lililofunikwa** (kuzuia mbu na uchafu). Safisha tangi mara kwa mara.'] },
    { t: 'h', x: ['Nettoyer les abreuvoirs chaque jour', 'Clean drinkers every day', 'Safisha vyombo vya maji kila siku'] },
    { t: 'anim', k: 'steps', items: [['🪣', ['Vider l’eau d’hier', 'Empty yesterday’s water', 'Mwaga maji ya jana']], ['🧽', ['Frotter (la couche glissante)', 'Scrub (the slimy layer)', 'Sugua (utelezi ndani)']], ['🚿', ['Rincer à l’eau propre', 'Rinse with clean water', 'Suuza kwa maji safi']], ['💧', ['Remplir d’eau fraîche', 'Fill with fresh water', 'Jaza maji mapya']]] },
    { t: 'p', x: ['Une fois par semaine, désinfectez-les avec un produit de l’agrovet, puis rincez bien. **Pas de désinfectant ni de chlore les jours de vaccin dans l’eau** : cela tue le vaccin.', 'Once a week, disinfect them with an agrovet product, then rinse well. **No disinfectant or chlorine on water-vaccine days**: it kills the vaccine.', 'Mara moja kwa wiki, viue vijidudu kwa dawa ya agrovet, kisha suuza vizuri. **Hakuna dawa ya kuua vijidudu wala klorini siku za chanjo ndani ya maji**: zinaua chanjo.'] },
    { t: 'h', x: ['L’hygiène de tous les jours', 'Everyday hygiene', 'Usafi wa kila siku'] },
    { t: 'ul', x: [
      ['Lavez-vous les mains avant et après le travail.', 'Wash your hands before and after work.', 'Nawa mikono kabla na baada ya kazi.'],
      ['Des bottes et des habits **réservés** au poulailler.', 'Boots and clothes **only** for the poultry house.', 'Buti na nguo **za banda tu**.'],
      ['Enlevez la litière mouillée et les fientes autour des abreuvoirs.', 'Remove wet litter and droppings around drinkers.', 'Ondoa matandiko yaliyolowa na mavi karibu na vyombo vya maji.'],
      ['Changez la litière des nids quand elle est sale.', 'Change nest litter when it is dirty.', 'Badilisha matandiko ya viota yakiwa machafu.'],
      ['Retirez tout de suite les oiseaux morts.', 'Remove dead birds at once.', 'Ondoa kuku waliokufa mara moja.'],
      ['Luttez contre les rats et les mouches (pièges, fumier bien stocké).', 'Fight rats and flies (traps, manure stored properly).', 'Pigana na panya na nzi (mitego, mbolea iliyohifadhiwa vizuri).']
    ] },
    { t: 'h', x: ['Le grand nettoyage entre deux lots', 'The big clean between flocks', 'Usafi mkubwa kati ya makundi mawili'] },
    { t: 'ol', x: [
      ['Sortez tout le matériel et **toute** la litière (le fumier se vend).', 'Take out all equipment and **all** the litter (manure can be sold).', 'Toa vifaa vyote na matandiko **yote** (mbolea inauzwa).'],
      ['Balayez, puis lavez murs, sol, grillage avec de l’eau et du savon.', 'Sweep, then wash walls, floor and wire with water and soap.', 'Fagia, kisha osha kuta, sakafu na wavu kwa maji na sabuni.'],
      ['Désinfectez avec un produit de l’agrovet (suivez la notice). Lavez aussi mangeoires, abreuvoirs, nids.', 'Disinfect with an agrovet product (follow the label). Also wash feeders, drinkers, nests.', 'Ua vijidudu kwa dawa ya agrovet (fuata maelekezo). Osha pia vyombo vya chakula, vya maji na viota.'],
      ['Laissez **sécher et vide** environ 2 semaines avant le lot suivant (vide sanitaire, pratique courante).', 'Leave it **dry and empty** for about 2 weeks before the next flock (rest period, common practice).', 'Acha banda **likauke na kuwa tupu** karibu wiki 2 kabla ya kundi linalofuata (kipindi cha kupumzika, desturi ya kawaida).'],
      ['Mettez une litière neuve et sèche.', 'Put down new, dry litter.', 'Weka matandiko mapya na makavu.']
    ] }
  ],
  tips: [
    ['Mettez les abreuvoirs sur des briques ou une petite planche : la litière reste sèche.', 'Put drinkers on bricks or a small board: litter stays dry.', 'Weka vyombo vya maji juu ya matofali au ubao mdogo: matandiko yanabaki makavu.'],
    ['Comptez les abreuvoirs : si les poules se bousculent pour boire, il en manque.', 'Count drinkers: if hens push to drink, there are not enough.', 'Hesabu vyombo vya maji: kuku wakisukumana ili kunywa, havitoshi.']
  ],
  mistakes: [
    ['Ajouter de l’eau sur l’eau sale d’hier.', 'Adding water on top of yesterday’s dirty water.', 'Kuongeza maji juu ya maji machafu ya jana.'],
    ['Abreuvoirs vides l’après-midi (le moment où les poules boivent beaucoup).', 'Empty drinkers in the afternoon (when hens drink a lot).', 'Vyombo vya maji vitupu mchana (wakati kuku wanakunywa sana).'],
    ['Mettre un nouveau lot dans un poulailler pas nettoyé.', 'Putting a new flock into an uncleaned house.', 'Kuweka kundi jipya ndani ya banda lisilosafishwa.']
  ],
  checklist: [
    ['Les abreuvoirs sont lavés chaque matin', 'Drinkers are washed every morning', 'Vyombo vya maji vinaoshwa kila asubuhi'],
    ['L’eau ne manque jamais, même l’après-midi', 'Water never runs out, even in the afternoon', 'Maji hayakosekani kamwe, hata mchana'],
    ['J’ai des bottes réservées au poulailler', 'I have boots only for the poultry house', 'Nina buti za banda tu'],
    ['Le réservoir d’eau est fermé', 'The water tank is covered', 'Tangi la maji limefunikwa']
  ],
  quiz: [
    { q: ['Une poule boit environ…', 'A hen drinks about…', 'Kuku anakunywa karibu…'], a: [['la moitié du poids de son aliment', 'half the weight of her feed', 'nusu ya uzito wa chakula chake'], ['2 fois le poids de son aliment', '2 times the weight of her feed', 'mara 2 uzito wa chakula chake']], c: 1,
      why: ['Et beaucoup plus quand il fait chaud.', 'And much more when it is hot.', 'Na zaidi sana wakati wa joto.'] },
    { q: ['Le jour du vaccin dans l’eau, on peut mettre du chlore ?', 'On a water-vaccine day, can you add chlorine?', 'Siku ya chanjo ndani ya maji, unaweza kuweka klorini?'], a: [['Oui', 'Yes', 'Ndiyo'], ['Non, il tue le vaccin', 'No, it kills the vaccine', 'Hapana, inaua chanjo']], c: 1,
      why: ['Chlore et désinfectants détruisent les vaccins vivants.', 'Chlorine and disinfectants destroy live vaccines.', 'Klorini na dawa za kuua vijidudu zinaharibu chanjo hai.'] },
    { q: ['Après le départ d’un lot, on laisse le poulailler vide…', 'After a flock leaves, you leave the house empty…', 'Kundi likiondoka, unaacha banda tupu…'], a: [['1 heure', '1 hour', 'saa 1'], ['environ 2 semaines, propre et sec', 'about 2 weeks, clean and dry', 'karibu wiki 2, safi na kavu']], c: 1,
      why: ['Le vide sanitaire casse le cycle des microbes.', 'The rest period breaks the germs’ cycle.', 'Kipindi cha kupumzika kinavunja mzunguko wa vijidudu.'] }
  ],
  sources: [SRC.fao2004, SRC.faoBio, SRC.hyline]
};

LESSONS[10] = {
  min: 10,
  goals: [
    ['Comprendre comment les maladies entrent', 'Understand how diseases get in', 'Kuelewa jinsi magonjwa yanavyoingia'],
    ['Les règles d’or de la biosécurité', 'The golden rules of biosecurity', 'Kanuni kuu za kinga ya magonjwa'],
    ['Visiteurs, plateaux, nouveaux oiseaux', 'Visitors, trays, new birds', 'Wageni, trei, kuku wapya']
  ],
  body: [
    { t: 'h', x: ['Mieux vaut empêcher que soigner', 'Prevention is better than cure', 'Kinga ni bora kuliko tiba'] },
    { t: 'p', x: ['La {{biosecurity|biosécurité}}, ce sont des gestes simples pour que les microbes **n’entrent pas** dans la ferme. C’est beaucoup moins cher que de soigner, et pour certaines maladies (Newcastle, grippe aviaire) il n’existe pas de traitement.',
      '{{biosecurity|Biosecurity}} means simple habits that keep germs **out** of the farm. It is much cheaper than treatment, and for some diseases (Newcastle, avian influenza) there is no cure.',
      '{{biosecurity|Kinga ya magonjwa}} ni tabia rahisi zinazozuia vijidudu **visiingie** shambani. Ni rahisi zaidi kuliko kutibu, na kwa magonjwa mengine (Newcastle, mafua ya ndege) hakuna dawa.'] },
    { t: 'h', x: ['Comment les maladies arrivent', 'How diseases arrive', 'Jinsi magonjwa yanavyofika'] },
    { t: 'ul', x: [
      ['Par les **chaussures, habits et mains** des visiteurs (et les vôtres après le marché).', 'On visitors’ **shoes, clothes and hands** (and yours after the market).', 'Kupitia **viatu, nguo na mikono** ya wageni (na yako baada ya soko).'],
      ['Par d’**autres oiseaux** : poules du voisinage, canards, oiseaux sauvages.', 'From **other birds**: neighbours’ chickens, ducks, wild birds.', 'Kutoka kwa **ndege wengine**: kuku wa majirani, bata, ndege wa porini.'],
      ['Par de **nouveaux oiseaux** malades ou porteurs.', 'From **new birds** that are sick or carriers.', 'Kutoka kwa **kuku wapya** walio wagonjwa au wanaobeba ugonjwa.'],
      ['Par le **matériel** : plateaux du marché, sacs, cageots, véhicules.', 'On **equipment**: market trays, sacks, crates, vehicles.', 'Kupitia **vifaa**: trei za soko, magunia, makreti, magari.'],
      ['Par les rats, les mouches, l’eau et l’aliment sales.', 'Through rats, flies, dirty water and feed.', 'Kupitia panya, nzi, maji na chakula vichafu.']
    ] },
    { t: 'anim', k: 'biosec', cap: ['Une seule entrée, avec un pédiluve. Dehors c’est la zone sale ; autour du poulailler, la zone propre.', 'One single entrance, with a footbath. Outside is the dirty zone; around the house, the clean zone.', 'Mlango mmoja tu, wenye beseni la kuosha miguu. Nje ni eneo chafu; karibu na banda, eneo safi.'] },
    { t: 'h', x: ['Les règles d’or', 'The golden rules', 'Kanuni kuu'] },
    { t: 'ol', x: [
      ['**Une clôture et une seule porte.**', '**A fence and a single gate.**', '**Uzio na mlango mmoja tu.**'],
      ['**Un {{footbath|pédiluve}}** à l’entrée du poulailler. Changez le désinfectant souvent (quand il est sale ou sec).', '**A {{footbath}}** at the house entrance. Change the disinfectant often (when dirty or dry).', '**{{footbath|Beseni la kuosha miguu}}** mlangoni pa banda. Badilisha dawa ya kuua vijidudu mara nyingi (ikiwa chafu au imekauka).'],
      ['**Peu de visiteurs.** Ceux qui entrent mettent des bottes de la ferme et se lavent les mains. Personne qui vient d’une autre ferme le même jour.', '**Few visitors.** Those who enter wear farm boots and wash hands. Nobody coming from another farm the same day.', '**Wageni wachache.** Wanaoingia wanavaa buti za shamba na kunawa mikono. Hakuna mtu aliyetoka shamba lingine siku hiyo hiyo.'],
      ['**Pas d’autres oiseaux** dans la ferme. Grillage pour les oiseaux sauvages. Les ouvriers ne gardent pas de poules chez eux, ou se changent en arrivant.', '**No other birds** on the farm. Wire mesh against wild birds. Workers do not keep chickens at home, or they change clothes on arrival.', '**Hakuna ndege wengine** shambani. Wavu kuzuia ndege wa porini. Wafanyakazi hawafugi kuku nyumbani, au wanabadilisha nguo wakifika.'],
      ['**{{all_in|Tout plein, tout vide}}** : un seul âge par poulailler.', '**{{all_in}}**: one age per house.', '**{{all_in|Wote ndani, wote nje}}**: umri mmoja tu kwa kila banda.'],
      ['**Nouveaux oiseaux à part** pendant 2 semaines (quand la ferme a déjà des oiseaux).', '**New birds kept apart** for 2 weeks (when the farm already has birds).', '**Kuku wapya wawekwe peke yao** kwa wiki 2 (ikiwa shamba tayari lina kuku).'],
      ['**Oiseaux morts** : brûlés ou enterrés profondément, jamais vendus ni jetés.', '**Dead birds**: burned or buried deep, never sold or thrown away.', '**Kuku waliokufa**: wachomwe au wazikwe chini sana, wasiuzwe wala kutupwa kamwe.'],
      ['**Plateaux** : n’apportez pas dans le poulailler les plateaux en carton revenus du marché. Utilisez des plateaux neufs, ou des plateaux en plastique lavés.', '**Trays**: do not bring cardboard trays back from the market into the house. Use new ones, or washed plastic trays.', '**Trei**: usilete ndani ya banda trei za karatasi zilizorudi kutoka sokoni. Tumia trei mpya, au trei za plastiki zilizooshwa.'],
      ['**Véhicules** et motos restent dehors.', '**Vehicles** and motorbikes stay outside.', '**Magari** na pikipiki zibaki nje.']
    ] },
    { t: 'local', x: ['La FAO a signalé de la grippe aviaire H5N8 en RDC et en Ouganda, et la maladie de Newcastle est courante dans la région. Les marchés où l’on mélange des oiseaux de partout sont des lieux à risque : après le marché, changez de chaussures et d’habits avant d’aller au poulailler.',
      'FAO has reported H5N8 avian influenza in DRC and Uganda, and Newcastle disease is common in the region. Markets that mix birds from everywhere are risky places: after the market, change shoes and clothes before going to the house.',
      'FAO imeripoti mafua ya ndege H5N8 huko DRC na Uganda, na ugonjwa wa Newcastle ni wa kawaida katika eneo hili. Masoko yanayochanganya ndege kutoka kila mahali ni mahali pa hatari: baada ya soko, badilisha viatu na nguo kabla ya kwenda bandani.'] },
    { t: 'h', x: ['L’ordre de travail', 'Order of work', 'Mpangilio wa kazi'] },
    { t: 'p', x: ['Commencez toujours par les **plus jeunes** oiseaux, puis les plus âgés, et finissez par les malades (s’il y en a). Jamais dans l’autre sens.', 'Always start with the **youngest** birds, then the older ones, and finish with sick birds (if any). Never the other way round.', 'Anza kila mara na kuku **wadogo zaidi**, kisha wakubwa, na umalize na wagonjwa (kama wapo). Kamwe usifanye kinyume.'] }
  ],
  tips: [
    ['Mettez une affiche à la porte : « Entrée interdite – Biosécurité ».', 'Put a sign on the door: “No entry – Biosecurity”.', 'Weka tangazo mlangoni: “Hakuna kuingia – Kinga ya magonjwa”.'],
    ['Gardez une paire de bottes et un seau d’eau savonneuse à l’entrée.', 'Keep a pair of boots and a bucket of soapy water at the entrance.', 'Weka jozi ya buti na ndoo ya maji ya sabuni mlangoni.']
  ],
  mistakes: [
    ['Laisser les clients entrer dans le poulailler pour choisir leurs œufs.', 'Letting customers into the house to pick their eggs.', 'Kuruhusu wateja kuingia bandani kuchagua mayai yao.'],
    ['Pédiluve sec ou plein de boue (il ne sert plus à rien).', 'A dry or muddy footbath (it no longer works).', 'Beseni la miguu lililokauka au lenye matope (halifanyi kazi tena).'],
    ['Acheter quelques poules au marché pour « compléter » le lot.', 'Buying a few market hens to “top up” the flock.', 'Kununua kuku wachache sokoni ili “kuongeza” kundi.']
  ],
  checklist: [
    ['La ferme a une clôture et une seule porte', 'The farm has a fence and one gate', 'Shamba lina uzio na mlango mmoja'],
    ['Le pédiluve est propre et plein', 'The footbath is clean and full', 'Beseni la miguu ni safi na limejaa'],
    ['J’ai des bottes et habits réservés', 'I have boots and clothes kept for the farm', 'Nina buti na nguo za shamba tu'],
    ['Pas d’autres oiseaux dans la ferme', 'No other birds on the farm', 'Hakuna ndege wengine shambani'],
    ['Je ne rapporte pas les plateaux du marché dans le poulailler', 'I do not bring market trays into the house', 'Siletei trei za soko ndani ya banda']
  ],
  quiz: [
    { q: ['Pourquoi la biosécurité est-elle si importante pour Newcastle ?', 'Why is biosecurity so important for Newcastle?', 'Kwa nini kinga ya magonjwa ni muhimu sana kwa Newcastle?'], a: [['Il n’y a pas de traitement', 'There is no cure', 'Hakuna dawa ya kuponya'], ['C’est une petite maladie', 'It is a minor disease', 'Ni ugonjwa mdogo']], c: 0,
      why: ['On ne soigne pas Newcastle : on la prévient (vaccin + biosécurité).', 'Newcastle cannot be cured: it is prevented (vaccine + biosecurity).', 'Newcastle haiponywi: inazuiwa (chanjo + kinga ya magonjwa).'] },
    { q: ['Dans quel ordre visiter les poulaillers ?', 'In which order should you visit the houses?', 'Utembelee mabanda kwa mpangilio gani?'], a: [['Des plus vieux aux plus jeunes', 'Oldest to youngest', 'Kutoka wakubwa hadi wadogo'], ['Des plus jeunes aux plus vieux, malades en dernier', 'Youngest to oldest, sick last', 'Kutoka wadogo hadi wakubwa, wagonjwa mwisho']], c: 1,
      why: ['Les jeunes sont les plus fragiles : on ne leur apporte pas les microbes des autres.', 'The young are most fragile: do not carry other birds’ germs to them.', 'Wadogo ndio dhaifu zaidi: usiwaletee vijidudu vya kuku wengine.'] },
    { q: ['Les plateaux en carton revenus du marché…', 'Cardboard trays back from the market…', 'Trei za karatasi zilizorudi kutoka sokoni…'], a: [['vont directement dans le poulailler', 'go straight into the house', 'zinaingia moja kwa moja bandani'], ['ne rentrent pas dans le poulailler', 'do not go into the house', 'haziingii bandani']], c: 1,
      why: ['Ils ont touché des œufs et des mains de partout et peuvent porter des microbes.', 'They have touched eggs and hands from everywhere and can carry germs.', 'Zimegusa mayai na mikono kutoka kila mahali na zinaweza kubeba vijidudu.'] }
  ],
  sources: [SRC.faoBio, SRC.fao2004, SRC.faoHpai, SRC.alders]
};

LESSONS[11] = {
  min: 13,
  goals: [
    ['À quoi sert un vaccin', 'What a vaccine does', 'Chanjo inafanya nini'],
    ['Le calendrier de vaccination', 'The vaccination schedule', 'Ratiba ya chanjo'],
    ['Garder les vaccins au froid', 'Keeping vaccines cold', 'Kuweka chanjo kwenye baridi'],
    ['Vacciner dans l’eau, dans l’œil, dans l’aile', 'Vaccinating in water, in the eye, in the wing', 'Kuchanja kwenye maji, kwenye jicho, kwenye bawa']
  ],
  body: [
    { t: 'h', x: ['À quoi sert un vaccin ?', 'What does a vaccine do?', 'Chanjo inafanya nini?'] },
    { t: 'p', x: ['Un {{vaccine|vaccin}} apprend au corps de l’oiseau à se défendre contre une maladie. Il **protège**, il ne **soigne pas**. On vaccine donc **avant** la maladie, et seulement des oiseaux en bonne santé.',
      'A {{vaccine}} teaches the bird’s body to defend itself against a disease. It **protects**; it does **not cure**. So we vaccinate **before** the disease, and only healthy birds.',
      '{{vaccine|Chanjo}} inafundisha mwili wa kuku kujikinga dhidi ya ugonjwa. **Inakinga**; **haiponyi**. Kwa hiyo tunachanja **kabla** ya ugonjwa, na kuku wenye afya tu.'] },
    { t: 'h', x: ['Le calendrier (exemple)', 'The schedule (example)', 'Ratiba (mfano)'] },
    { t: 'table', head: [['Âge', 'Age', 'Umri'], ['Vaccin', 'Vaccine', 'Chanjo'], ['Comment', 'How', 'Jinsi']],
      rows: [
        [['Jour 1', 'Day 1', 'Siku 1'], ['{{marek|Marek}}', '{{marek|Marek’s}}', '{{marek|Marek}}'], ['Au couvoir', 'At the hatchery', 'Kwenye kituo cha kutotoa']],
        [['Jour 7', 'Day 7', 'Siku 7'], ['{{newcastle|Newcastle}} + bronchite', '{{newcastle|Newcastle}} + bronchitis', '{{newcastle|Newcastle}} + bronchitis'], ['Œil ou eau', 'Eye or water', 'Jicho au maji']],
        [['Jour 12', 'Day 12', 'Siku 12'], ['{{gumboro|Gumboro}} 1', '{{gumboro|Gumboro}} 1', '{{gumboro|Gumboro}} 1'], ['Eau', 'Water', 'Maji']],
        [['Jour 21', 'Day 21', 'Siku 21'], ['Newcastle (La Sota)', 'Newcastle (La Sota)', 'Newcastle (La Sota)'], ['Eau', 'Water', 'Maji']],
        [['Jour 26', 'Day 26', 'Siku 26'], ['Gumboro 2', 'Gumboro 2', 'Gumboro 2'], ['Eau', 'Water', 'Maji']],
        [['Semaine 6', 'Week 6', 'Wiki 6'], ['Variole aviaire', 'Fowl pox', 'Ndui ya kuku'], ['Aile', 'Wing', 'Bawa']],
        [['Semaine 8', 'Week 8', 'Wiki 8'], ['Typhose aviaire', 'Fowl typhoid', 'Homa ya matumbo ya kuku'], ['Injection', 'Injection', 'Sindano']],
        [['Semaines 9, 16', 'Weeks 9, 16', 'Wiki 9, 16'], ['Newcastle (+ bronchite)', 'Newcastle (+ bronchitis)', 'Newcastle (+ bronchitis)'], ['Eau', 'Water', 'Maji']],
        [['Pendant la ponte', 'During lay', 'Wakati wa kutaga'], ['Newcastle environ tous les 3 mois', 'Newcastle about every 3 months', 'Newcastle karibu kila miezi 3'], ['Eau', 'Water', 'Maji']]
      ],
      note: ['C’est un **EXEMPLE** courant en Afrique de l’Est. Le bon calendrier dépend des maladies de votre zone et des vaccins disponibles : **faites-le valider par un vétérinaire local**. L’application crée ces dates pour chaque lot (onglet Santé).', 'This is a common **EXAMPLE** in East Africa. The right schedule depends on the diseases in your area and the vaccines available: **have it checked by a local vet**. The app creates these dates for each flock (Health tab).', 'Huu ni **MFANO** wa kawaida Afrika Mashariki. Ratiba sahihi inategemea magonjwa ya eneo lako na chanjo zinazopatikana: **iangaliwe na daktari wa mifugo wa hapa**. Programu inaunda tarehe hizi kwa kila kundi (kichupo cha Afya).'] },
    { t: 'tool', href: '#/health', x: ['💉 Voir mes vaccins à faire', '💉 See my vaccines due', '💉 Ona chanjo zangu zinazofuata'] },
    { t: 'h', x: ['La chaîne du froid', 'The cold chain', 'Mnyororo wa baridi'] },
    { t: 'p', x: ['Un vaccin qui a chauffé ne protège plus, même s’il a l’air normal. C’est la {{cold_chain|chaîne du froid}} :', 'A vaccine that got warm no longer protects, even if it looks normal. This is the {{cold_chain}}:', 'Chanjo iliyopata joto haikingi tena, hata ikionekana kawaida. Huu ndio {{cold_chain|mnyororo wa baridi}}:'] },
    { t: 'anim', k: 'steps', items: [['🏪', ['Agrovet avec un frigo (2–8 °C)', 'Agrovet with a fridge (2–8 °C)', 'Agrovet yenye friji (2–8 °C)']], ['🧊', ['Glacière avec glace, à l’ombre', 'Cool box with ice, in the shade', 'Sanduku la baridi lenye barafu, kivulini']], ['🏠', ['À la ferme : frigo ou glacière', 'At the farm: fridge or cool box', 'Shambani: friji au sanduku la baridi']], ['⏱️', ['Utiliser dans 1–2 h après mélange', 'Use within 1–2 h of mixing', 'Tumia ndani ya saa 1–2 baada ya kuchanganya']]] },
    { t: 'ul', x: [
      ['Vérifiez la **date d’expiration**.', 'Check the **expiry date**.', 'Angalia **tarehe ya mwisho wa matumizi**.'],
      ['Ne mettez pas le flacon au soleil ni directement sur la glace s’il n’est pas fait pour congeler (lisez la notice).', 'Do not put the vial in the sun, or directly on ice unless it is made to be frozen (read the leaflet).', 'Usiweke chupa juani, wala moja kwa moja juu ya barafu isipokuwa imetengenezwa kugandishwa (soma karatasi ya maelekezo).'],
      ['Achetez le vaccin **le jour même** ou la veille, pas une semaine avant.', 'Buy the vaccine **the same day** or the day before, not a week ahead.', 'Nunua chanjo **siku hiyo hiyo** au siku moja kabla, si wiki moja kabla.']
    ] },
    { t: 'h', x: ['Vacciner dans l’eau de boisson', 'Vaccinating in drinking water', 'Kuchanja kwenye maji ya kunywa'] },
    { t: 'anim', k: 'steps', items: [['⏰', ['Enlever l’eau 1–2 h avant (moins s’il fait chaud)', 'Remove water 1–2 h before (less if hot)', 'Ondoa maji saa 1–2 kabla (muda mfupi zaidi kukiwa na joto)']], ['🚫', ['Abreuvoirs rincés à l’eau seule : ni savon ni chlore', 'Drinkers rinsed with water only: no soap or chlorine', 'Vyombo vya maji visuzwe kwa maji tu: bila sabuni wala klorini']], ['🥛', ['Lait écrémé en poudre dans l’eau, attendre 10–20 min', 'Skimmed milk powder in the water, wait 10–20 min', 'Unga wa maziwa yasiyo na mafuta ndani ya maji, subiri dakika 10–20']], ['💉', ['Ouvrir le flacon sous l’eau, bien mélanger', 'Open the vial under water, mix well', 'Fungua chupa ndani ya maji, changanya vizuri']], ['🐔', ['Assez d’abreuvoirs pour que tous boivent en 1–2 h', 'Enough drinkers so all drink within 1–2 h', 'Vyombo vya maji vya kutosha ili wote wanywe ndani ya saa 1–2']], ['💧', ['Quand tout est bu, eau normale', 'When all is drunk, normal water', 'Yakiisha kunywewa yote, maji ya kawaida']]] },
    { t: 'calc', k: 'vaxwater' },
    { t: 'p', x: ['Le lait écrémé protège le vaccin contre les restes de chlore dans l’eau. Faites la vaccination **le matin**, au frais.', 'Skimmed milk protects the vaccine from traces of chlorine in the water. Vaccinate **in the morning**, while it is cool.', 'Maziwa yasiyo na mafuta yanakinga chanjo dhidi ya mabaki ya klorini ndani ya maji. Chanja **asubuhi**, wakati kuna baridi.'] },
    { t: 'h', x: ['Dans l’œil, dans l’aile, par injection', 'In the eye, in the wing, by injection', 'Kwenye jicho, kwenye bawa, kwa sindano'] },
    { t: 'ul', x: [
      ['**Goutte dans l’œil** : une goutte par oiseau ; tenez-le jusqu’à ce qu’il cligne et que la goutte soit absorbée.', '**Eye drop**: one drop per bird; hold it until it blinks and the drop is absorbed.', '**Tone kwenye jicho**: tone moja kwa kila kuku; mshike hadi apepese jicho na tone liingie.'],
      ['**Variole (dans l’aile)** : on pique la peau fine de l’aile avec l’aiguille double trempée dans le vaccin, sans toucher les plumes ni les vaisseaux. 7–10 jours après, une petite croûte doit apparaître : c’est le signe que le vaccin a pris.', '**Fowl pox (wing web)**: prick the thin wing skin with the double needle dipped in vaccine, avoiding feathers and blood vessels. 7–10 days later a small scab should appear: the sign the vaccine took.', '**Ndui ya kuku (ngozi ya bawa)**: choma ngozi nyembamba ya bawa kwa sindano mbili iliyochovywa kwenye chanjo, bila kugusa manyoya wala mishipa ya damu. Siku 7–10 baadaye kigaga kidogo kinapaswa kuonekana: ni ishara kwamba chanjo imefanya kazi.'],
      ['**Injection** : à faire par une personne formée (vétérinaire ou technicien).', '**Injection**: to be done by a trained person (vet or technician).', '**Sindano**: ifanywe na mtu aliyefundishwa (daktari wa mifugo au fundi).']
    ] },
    { t: 'warn', x: ['Ne vaccinez pas des oiseaux malades ou stressés (chaleur, transport). Brûlez ou enterrez les flacons vides. Notez chaque vaccin fait dans l’application.', 'Do not vaccinate sick or stressed birds (heat, transport). Burn or bury empty vials. Record each vaccine given in the app.', 'Usichanje kuku wagonjwa au wenye msongo (joto, safari). Choma au zika chupa tupu. Andika kila chanjo uliyotoa kwenye programu.'] }
  ],
  tips: [
    ['Le flacon a souvent 1 000 doses : même pour 300 oiseaux, on utilise le flacon entier dans l’eau calculée, puis on jette le reste.', 'A vial often has 1,000 doses: even for 300 birds, use the whole vial in the calculated water, then discard what is left.', 'Chupa mara nyingi ina dozi 1,000: hata kwa kuku 300, tumia chupa nzima ndani ya maji uliyopima, kisha tupa kilichobaki.'],
    ['Demandez au vétérinaire de vous montrer la goutte dans l’œil et la piqûre dans l’aile la première fois.', 'Ask the vet to show you the eye drop and wing stab the first time.', 'Muombe daktari wa mifugo akuonyeshe tone la jicho na kuchoma bawa mara ya kwanza.']
  ],
  mistakes: [
    ['Transporter le vaccin dans une poche ou au soleil.', 'Carrying vaccine in a pocket or in the sun.', 'Kubeba chanjo mfukoni au juani.'],
    ['Mettre le vaccin dans de l’eau chlorée ou des abreuvoirs désinfectés le matin même.', 'Putting vaccine into chlorinated water or drinkers disinfected that morning.', 'Kuweka chanjo ndani ya maji yenye klorini au vyombo vya maji vilivyouawa vijidudu asubuhi hiyo hiyo.'],
    ['Trop d’eau : les oiseaux ne finissent pas et prennent une dose trop faible.', 'Too much water: birds do not finish and get too low a dose.', 'Maji mengi mno: kuku hawamalizi na wanapata dozi ndogo mno.'],
    ['Sauter un rappel parce que « les poules vont bien ».', 'Skipping a booster because “the hens are fine”.', 'Kuruka chanjo ya kurudia kwa sababu “kuku wako salama”.']
  ],
  checklist: [
    ['Un vétérinaire a validé mon calendrier', 'A vet has checked my schedule', 'Daktari wa mifugo ameangalia ratiba yangu'],
    ['J’ai une glacière et des blocs de glace', 'I have a cool box and ice packs', 'Nina sanduku la baridi na vipande vya barafu'],
    ['J’ai du lait écrémé en poudre', 'I have skimmed milk powder', 'Nina unga wa maziwa yasiyo na mafuta'],
    ['J’ai assez d’abreuvoirs pour tous les oiseaux en même temps', 'I have enough drinkers for all birds at once', 'Nina vyombo vya maji vya kutosha kwa kuku wote kwa wakati mmoja'],
    ['Je marque chaque vaccin « fait » dans l’application', 'I mark each vaccine “done” in the app', 'Ninaweka alama “imefanyika” kwa kila chanjo kwenye programu']
  ],
  quiz: [
    { q: ['Un vaccin sert à…', 'A vaccine is used to…', 'Chanjo inatumika…'], a: [['soigner un oiseau malade', 'cure a sick bird', 'kuponya kuku mgonjwa'], ['protéger avant la maladie', 'protect before disease', 'kukinga kabla ya ugonjwa']], c: 1,
      why: ['Il prépare les défenses du corps ; il ne soigne pas.', 'It prepares the body’s defences; it does not cure.', 'Inaandaa kinga ya mwili; haiponyi.'] },
    { q: ['Le matin du vaccin, on lave les abreuvoirs avec…', 'On vaccine morning, you wash drinkers with…', 'Asubuhi ya chanjo, unaosha vyombo vya maji kwa…'], a: [['du désinfectant', 'disinfectant', 'dawa ya kuua vijidudu'], ['de l’eau seule', 'water only', 'maji tu'], ['du savon', 'soap', 'sabuni']], c: 1,
      why: ['Savon, chlore et désinfectants tuent le vaccin vivant.', 'Soap, chlorine and disinfectants kill a live vaccine.', 'Sabuni, klorini na dawa za kuua vijidudu zinaua chanjo hai.'] },
    { q: ['Pourquoi enlever l’eau 1–2 h avant ?', 'Why remove water 1–2 h before?', 'Kwa nini kuondoa maji saa 1–2 kabla?'], a: [['Pour que les oiseaux aient soif et boivent tous vite', 'So birds are thirsty and all drink quickly', 'Ili kuku wawe na kiu na wote wanywe haraka'], ['Pour économiser l’eau', 'To save water', 'Ili kuokoa maji']], c: 0,
      why: ['Chaque oiseau doit boire sa dose avant que le vaccin ne s’abîme.', 'Each bird must drink its dose before the vaccine spoils.', 'Kila kuku lazima anywe dozi yake kabla chanjo haijaharibika.'] },
    { q: ['À quelle température garder la plupart des vaccins ?', 'At what temperature are most vaccines kept?', 'Chanjo nyingi zinawekwa kwenye joto gani?'], a: [['2–8 °C (frigo)', '2–8 °C (fridge)', '2–8 °C (friji)'], ['Température de la pièce', 'Room temperature', 'Joto la chumbani']], c: 0,
      why: ['C’est la chaîne du froid, de l’agrovet jusqu’à l’utilisation.', 'That is the cold chain, from agrovet to use.', 'Huo ndio mnyororo wa baridi, kutoka agrovet hadi matumizi.'] }
  ],
  sources: [SRC.alders, SRC.fao2004, SRC.hyline, 'Vaccine manufacturers’ leaflets (water volume rule: 1 L per 1,000 birds per day of age, max. 40 L).']
};
