/* Course modules 1–3. Every text is [français, English]. */
var SRC = {
  isa: 'ISA (Hendrix Genetics). ISA Brown – product guide (cage). isa-poultry.com',
  lohmann: 'Lohmann Breeders. Lohmann Brown-Classic – management guide, performance data (2021). lohmann-breeders.com',
  hyline: 'Hy-Line International. Hy-Line Brown – commercial layers management guide (2018). hyline.com',
  fao2004: 'FAO (2004). Small-scale poultry production – Technical guide. Sonaiya E.B. & Swan S.E.J. FAO Animal Production and Health Manual 1.',
  bukavu: 'Bishamamba & Masumbuko (2026). Poultry farming in Bukavu city, South Kivu, DRC: constraints and opportunities. Journal of Applied Biosciences 216 (survey of 60 farmers).',
  acpFeed: 'ACP (28 March 2026). Sud-Kivu : hausse de prix des aliments pour les volailles à Kamanyola. acp.cd',
  acpEggs: 'ACP (September 2026). Kinshasa: increase in the price of a tray of eggs at markets. acp.cd',
  reach: 'REACH / Mercy Corps (August 2025). Feasibility analysis of mobile money for cash transfers in eastern DRC. reliefweb.int',
  border: 'KT Press (May 2026). Rwanda closes border crossings with DR Congo amid Ebola outbreak. ktpress.rw',
  kenyaBudget: 'Example of a 300-layer farm budget, Kenya (undated farm-media article, biznakenya.com) — used only as an order of magnitude.'
};

LESSONS[1] = {
  min: 8,
  goals: [
    ['Ce qu’est une ferme de poules pondeuses', 'What a layer farm is'],
    ['D’où vient l’argent et où il part', 'Where the money comes from and where it goes'],
    ['Ce qu’on peut attendre de façon réaliste', 'What you can realistically expect'],
    ['Les grands risques à connaître', 'The big risks to know']
  ],
  body: [
    { t: 'h', x: ['C’est quoi une ferme de pondeuses ?', 'What is a layer farm?'] },
    { t: 'p', x: ['Une ferme de pondeuses garde des poules pour **vendre leurs œufs**. On utilise des {{layer|pondeuses}} : des poules {{hybrid|hybrides}} choisies pour pondre beaucoup. Par exemple : ISA Brown, Lohmann Brown ou Hy-Line Brown.',
      'A layer farm keeps hens to **sell their eggs**. We use {{layer|layers}}: {{hybrid}} hens chosen to lay a lot. For example: ISA Brown, Lohmann Brown or Hy-Line Brown.'] },
    { t: 'p', x: ['Une poule n’a **pas besoin de coq** pour pondre. Les œufs sans coq ne donnent pas de poussins : ce sont des œufs de table.',
      'A hen does **not need a rooster** to lay. Eggs without a rooster do not give chicks: they are table eggs.'] },
    { t: 'p', x: ['Selon les guides des races, la moitié du lot pond vers **140–145 jours** (environ 20 semaines). Ensuite la ponte monte jusqu’au {{peak|pic}}, puis baisse lentement. Après environ 72 à 80 semaines d’âge, beaucoup de fermiers vendent les poules : ce sont les {{spent_hen|poules de réforme}}.',
      'According to breed guides, half of the flock is laying at about **140–145 days** (around 20 weeks). Then laying goes up to the {{peak}}, and slowly goes down. After about 72 to 80 weeks of age, many farmers sell the hens: they are {{spent_hen|spent hens}}.'] },
    { t: 'h', x: ['Comment l’entreprise gagne de l’argent', 'How the business makes money'] },
    { t: 'anim', k: 'money', cap: ['Le cycle : l’argent des œufs rachète l’aliment. Ce qui reste est le bénéfice.', 'The cycle: egg money buys feed again. What is left is the profit.'] },
    { t: 'ul', x: [
      ['**Argent qui entre** : les œufs (presque tout), les poules de réforme, le {{manure|fumier}}.', '**Money in**: eggs (almost all of it), spent hens, {{manure}}.'],
      ['**Argent qui sort** : surtout l’**aliment**, puis la main-d’œuvre, les vaccins et médicaments, le transport, le loyer, l’énergie.', '**Money out**: mostly **feed**, then labour, vaccines and medicine, transport, rent, energy.']
    ] },
    { t: 'p', x: ['L’aliment est presque toujours la plus grosse dépense : souvent autour de **70 à 80 %** des coûts de chaque mois. C’est une estimation tirée de budgets de fermes d’Afrique de l’Est ; votre application vous montrera votre vrai chiffre.',
      'Feed is almost always the biggest cost: often around **70 to 80%** of monthly costs. This is an estimate from East African farm budgets; your app will show your real number.'] },
    { t: 'h', x: ['Un exemple simple', 'A simple example'] },
    { t: 'table', head: [['Pour 300 poules', 'For 300 hens'], ['Par jour', 'Per day'], ['Par mois', 'Per month']],
      rows: [
        [['Œufs (ponte 75 %)', 'Eggs (75% laying)'], '≈ 225', '≈ 6 800'],
        [['Plateaux de 30', 'Trays of 30'], '≈ 7,5', '≈ 225'],
        [['Aliment (≈ 115 g/poule)', 'Feed (≈ 115 g/hen)'], '≈ 35 kg', ['≈ 21 sacs de 50 kg', '≈ 21 bags of 50 kg']]
      ],
      note: ['Exemple de calcul. 75 % est une moyenne réaliste en petite ferme (estimation). Les guides des races donnent 105–115 g d’aliment par poule et par jour.', 'Example calculation. 75% is a realistic small-farm average (estimate). Breed guides give 105–115 g of feed per hen per day.'] },
    { t: 'h', x: ['Ce qu’il faut attendre, honnêtement', 'What to expect, honestly'] },
    { t: 'ul', x: [
      ['Ce n’est **pas un enrichissement rapide**. Au début, on dépense beaucoup avant de gagner.', 'It is **not get-rich-quick**. At the start you spend a lot before you earn.'],
      ['Les poules ont besoin de soins **chaque jour**, dimanche compris.', 'Hens need care **every day**, Sundays included.'],
      ['Le bénéfice dépend surtout de deux prix : **le prix de l’aliment** et **le prix du plateau**.', 'Profit depends mostly on two prices: **the feed price** and **the tray price**.'],
      ['La première année est une année d’apprentissage. Notez tout, vous progresserez vite.', 'The first year is a learning year. Write everything down; you will improve fast.']
    ] },
    { t: 'h', x: ['Les grands risques', 'The big risks'] },
    { t: 'ul', x: [
      ['**Les maladies** : la maladie de {{newcastle|Newcastle}} peut tuer beaucoup d’oiseaux en quelques jours. La vaccination et la {{biosecurity|biosécurité}} protègent.', '**Disease**: {{newcastle|Newcastle disease}} can kill many birds in a few days. Vaccination and {{biosecurity}} protect.'],
      ['**Le prix de l’aliment** peut monter vite.', '**Feed prices** can rise quickly.'],
      ['**Le prix des œufs** peut baisser quand beaucoup de fermes vendent.', '**Egg prices** can drop when many farms sell.'],
      ['**Le vol et l’insécurité.**', '**Theft and insecurity.**'],
      ['**Les clients qui ne paient pas** (crédit).', '**Customers who do not pay** (credit).']
    ] },
    { t: 'local', x: ['Une enquête de 2026 auprès de 60 éleveurs de Bukavu montre que **tous** ont eu des problèmes de maladies, et **92 %** des problèmes d’aliment. Environ 90 % de l’aliment concentré vient du Rwanda, de l’Ouganda ou du Burundi : quand une frontière ferme, l’aliment manque. À Kamanyola, un sac d’aliment est passé de 20 $ à 25–29 $ en mars 2026.',
      'A 2026 survey of 60 poultry farmers in Bukavu found that **all** had disease problems and **92%** had feed problems. About 90% of feed concentrate comes from Rwanda, Uganda or Burundi: when a border closes, feed runs short. In Kamanyola, a bag of feed went from $20 to $25–29 in March 2026.'] }
  ],
  tips: [
    ['Visitez une ferme de pondeuses près de Bukavu avant d’acheter vos oiseaux. Posez beaucoup de questions.', 'Visit a layer farm near Bukavu before buying your birds. Ask many questions.'],
    ['Commencez petit (200 à 300 poules) et notez tout dès le premier jour.', 'Start small (200 to 300 hens) and record everything from day one.'],
    ['Gardez de côté l’argent de 3 mois d’aliment.', 'Keep aside the money for 3 months of feed.']
  ],
  mistakes: [
    ['Acheter les oiseaux avant que le poulailler soit prêt.', 'Buying birds before the house is ready.'],
    ['Dépenser tout l’argent pour les oiseaux et ne plus avoir de quoi acheter l’aliment.', 'Spending all the money on birds and having nothing left for feed.'],
    ['Croire qu’une poule donne un œuf par jour toute l’année.', 'Believing a hen gives one egg every day all year.'],
    ['Mélanger des oiseaux d’âges différents.', 'Mixing birds of different ages.']
  ],
  checklist: [
    ['J’ai visité une ferme de pondeuses', 'I visited a layer farm'],
    ['Je sais à qui je vais vendre mes œufs', 'I know who I will sell my eggs to'],
    ['Je connais un vétérinaire ou un agrovet', 'I know a vet or an agrovet'],
    ['J’ai un plan pour acheter l’aliment régulièrement', 'I have a plan to buy feed regularly'],
    ['J’ai mis de côté l’argent de 3 mois d’aliment', 'I have set aside money for 3 months of feed']
  ],
  quiz: [
    { q: ['Quelle est en général la plus grosse dépense ?', 'What is usually the biggest cost?'], a: [['L’aliment', 'Feed'], ['Les vaccins', 'Vaccines'], ['Les plateaux', 'Trays']], c: 0,
      why: ['L’aliment représente souvent 70 à 80 % des coûts de chaque mois.', 'Feed is often 70 to 80% of monthly costs.'] },
    { q: ['Vers quel âge les poules hybrides commencent-elles à pondre ?', 'At what age do hybrid hens start laying?'], a: [['8 semaines', '8 weeks'], ['Vers 18–20 semaines', 'Around 18–20 weeks'], ['1 an', '1 year']], c: 1,
      why: ['Les guides des races indiquent 50 % de ponte vers 140–145 jours (≈ 20 semaines).', 'Breed guides show 50% laying at about 140–145 days (≈ 20 weeks).'] },
    { q: ['300 poules qui pondent à 75 % donnent environ combien de plateaux par jour ?', '300 hens laying at 75% give about how many trays per day?'], a: [['2', '2'], ['7 à 8', '7 to 8'], ['30', '30']], c: 1,
      why: ['300 × 0,75 = 225 œufs ; 225 ÷ 30 = 7,5 plateaux.', '300 × 0.75 = 225 eggs; 225 ÷ 30 = 7.5 trays.'] },
    { q: ['Faut-il un coq pour que les poules pondent ?', 'Do hens need a rooster to lay?'], a: [['Oui, toujours', 'Yes, always'], ['Non', 'No']], c: 1,
      why: ['Les poules pondent sans coq. Les œufs de table n’ont pas besoin d’être fécondés.', 'Hens lay without a rooster. Table eggs do not need to be fertilised.'] }
  ],
  sources: [SRC.isa, SRC.lohmann, SRC.hyline, SRC.fao2004, SRC.bukavu, SRC.acpFeed]
};

LESSONS[2] = {
  min: 10,
  goals: [
    ['Choisir combien de poules commencer', 'Choose how many hens to start with'],
    ['Lister les coûts de départ et de chaque mois', 'List start-up and monthly costs'],
    ['Comprendre le point mort', 'Understand break-even'],
    ['Trouver des clients avant d’avoir des œufs', 'Find customers before you have eggs']
  ],
  body: [
    { t: 'h', x: ['Commencer petit, puis grandir', 'Start small, then grow'] },
    { t: 'p', x: ['Pour un premier lot, nous conseillons **200 à 300 poules**. C’est assez pour gagner de l’argent, et assez petit pour apprendre sans tout perdre. Des conseillers au Kenya parlent souvent de 300 à 500 poules ; nous prenons le bas de cette fourchette parce que vous débutez et que l’aliment au Sud-Kivu est incertain en 2026.',
      'For a first flock we advise **200 to 300 hens**. It is enough to earn money, and small enough to learn without losing everything. Advisers in Kenya often talk about 300 to 500 hens; we take the low end because you are starting out and feed supply in South Kivu is uncertain in 2026.'] },
    { t: 'h', x: ['Coûts de départ (payés une fois)', 'Start-up costs (paid once)'] },
    { t: 'ul', x: [
      ['Location du terrain (souvent une avance de plusieurs mois)', 'Land lease (often an advance of several months)'],
      ['Construction du poulailler', 'Building the house'],
      ['Matériel : mangeoires, abreuvoirs, nids, perchoirs, lampes, seaux, pédiluve, balance', 'Equipment: feeders, drinkers, nests, perches, lamps, buckets, footbath, scale'],
      ['Les oiseaux et leur transport', 'The birds and their transport'],
      ['Le premier stock d’aliment, de litière, de vaccins et de médicaments', 'The first stock of feed, litter, vaccines and medicine']
    ] },
    { t: 'h', x: ['Coûts de chaque mois', 'Monthly costs'] },
    { t: 'ul', x: [
      ['**Aliment** (le plus gros)', '**Feed** (the biggest)'],
      ['Main-d’œuvre, loyer', 'Labour, rent'],
      ['Vaccins, médicaments, litière', 'Vaccines, medicine, litter'],
      ['Transport vers les clients, plateaux', 'Transport to customers, trays'],
      ['Énergie (électricité, charbon, solaire) et frais de mobile money', 'Energy (electricity, charcoal, solar) and mobile money fees']
    ] },
    { t: 'local', x: ['Les prix sont en dollars **et** en francs congolais. Notez toujours la monnaie et mettez à jour le taux de change dans l’application. Les frais du mobile money ne sont pas petits : une étude de 2025 dans l’est de la RDC a trouvé des frais totaux (avec le change) jusqu’à environ 6 %. Demandez le prix avant d’envoyer.',
      'Prices are in dollars **and** Congolese francs. Always note the currency and update the exchange rate in the app. Mobile money fees are not small: a 2025 study in eastern DRC found total fees (including exchange) up to about 6%. Ask the price before sending.'] },
    { t: 'h', x: ['Le point mort', 'Break-even'] },
    { t: 'p', x: ['Le {{break_even|point mort}}, c’est le moment où tout l’argent gagné égale tout l’argent dépensé. Avant ce moment, vous remboursez encore votre investissement. Après, vous gagnez vraiment.',
      '{{break_even|Break-even}} is the moment when all the money earned equals all the money spent. Before that, you are still paying back your investment. After it, you really earn.'] },
    { t: 'anim', k: 'breakeven', cap: ['L’argent baisse au début (achats), puis remonte avec la vente des œufs.', 'Money goes down at the start (purchases), then comes back up with egg sales.'] },
    { t: 'ol', x: [
      ['**Bénéfice du mois** = argent des œufs − coûts du mois.', '**Monthly profit** = egg money − monthly costs.'],
      ['**Mois pour récupérer l’argent** ≈ coûts de départ ÷ bénéfice du mois (+ les mois sans œufs).', '**Months to get money back** ≈ start-up costs ÷ monthly profit (+ the months without eggs).']
    ] },
    { t: 'p', x: ['Exemple : vous dépensez 3 000 $ au départ et gagnez 500 $ par mois. 3 000 ÷ 500 = **6 mois** pour récupérer votre argent.', 'Example: you spend $3,000 at the start and earn $500 per month. 3,000 ÷ 500 = **6 months** to get your money back.'] },
    { t: 'tool', href: '#/plan', x: ['🧮 Essayer avec mes chiffres', '🧮 Try with my numbers'] },
    { t: 'warn', x: ['Les prix déjà écrits dans le calculateur sont des **estimations** (prix observés à Kinshasa, Kamanyola, au Rwanda, en Ouganda et au Kenya en 2025–2026). Allez au marché de Kadutu ou de Nyawera et mettez les **vrais prix de Bukavu**.',
      'The prices already in the calculator are **estimates** (prices seen in Kinshasa, Kamanyola, Rwanda, Uganda and Kenya in 2025–2026). Go to Kadutu or Nyawera market and enter **real Bukavu prices**.'] },
    { t: 'h', x: ['Où vendre les œufs ? Cherchez AVANT d’acheter les oiseaux', 'Where to sell eggs? Look BEFORE buying birds'] },
    { t: 'ul', x: [
      ['Boutiques et alimentations du quartier', 'Neighbourhood shops'],
      ['Hôtels, restaurants, boulangeries, pâtisseries', 'Hotels, restaurants, bakeries, pastry shops'],
      ['Écoles, hôpitaux, couvents, internats : grosses commandes régulières', 'Schools, hospitals, convents, boarding schools: big regular orders'],
      ['Vendeuses du marché (en gros)', 'Market sellers (wholesale)'],
      ['Voisins et collègues (au détail)', 'Neighbours and colleagues (retail)']
    ] },
    { t: 'p', x: ['Trouvez **3 à 5 clients réguliers** avant les premiers œufs. Les œufs ne se gardent que quelques semaines : une ferme avec des œufs et sans clients perd vite de l’argent.',
      'Find **3 to 5 regular customers** before the first eggs. Eggs only keep a few weeks: a farm with eggs and no customers loses money fast.'] },
    { t: 'h', x: ['Une réserve de sécurité', 'A safety reserve'] },
    { t: 'p', x: ['Gardez l’argent de **3 mois d’aliment** et un petit fonds pour les médicaments. Si une frontière ferme ou si les prix montent, vos poules continueront à manger.',
      'Keep the money for **3 months of feed** and a small fund for medicine. If a border closes or prices rise, your hens keep eating.'] }
  ],
  tips: [
    ['Demandez les prix à 3 fournisseurs différents avant d’acheter.', 'Ask 3 different suppliers for prices before buying.'],
    ['Allez voir les clients avec un plateau d’échantillon et votre numéro de téléphone.', 'Visit customers with a sample tray and your phone number.'],
    ['Séparez l’argent de la ferme et l’argent de la maison.', 'Keep farm money separate from household money.']
  ],
  mistakes: [
    ['Oublier le transport, les plateaux et les frais de mobile money dans le budget.', 'Forgetting transport, trays and mobile money fees in the budget.'],
    ['Vendre à crédit à tout le monde.', 'Selling on credit to everyone.'],
    ['Prendre l’argent des œufs pour la maison sans le noter.', 'Taking egg money for the household without writing it down.'],
    ['Commencer sans réserve d’argent.', 'Starting without a money reserve.']
  ],
  checklist: [
    ['J’ai listé tous mes coûts de départ', 'I listed all my start-up costs'],
    ['J’ai demandé les prix à 3 endroits', 'I asked prices in 3 places'],
    ['J’ai fait le calcul dans l’application', 'I did the calculation in the app'],
    ['J’ai 3 clients intéressés', 'I have 3 interested customers'],
    ['J’ai une réserve pour 3 mois d’aliment', 'I have a reserve for 3 months of feed']
  ],
  quiz: [
    { q: ['Que veut dire « point mort » ?', 'What does “break-even” mean?'], a: [['Le jour où les poules meurent', 'The day the hens die'], ['Quand l’argent gagné égale l’argent dépensé', 'When money earned equals money spent'], ['Quand on arrête la ferme', 'When you stop the farm']], c: 1,
      why: ['Après le point mort, vous commencez à gagner vraiment.', 'After break-even, you really start to earn.'] },
    { q: ['Que faire avant d’acheter les oiseaux ?', 'What should you do before buying birds?'], a: [['Trouver des clients', 'Find customers'], ['Acheter des plateaux seulement', 'Only buy trays'], ['Rien', 'Nothing']], c: 0,
      why: ['Les œufs se gardent peu de temps : il faut des acheteurs prêts.', 'Eggs do not keep long: you need buyers ready.'] },
    { q: ['Départ 3 000 $, bénéfice 500 $ par mois. Combien de mois pour récupérer l’argent ?', 'Start $3,000, profit $500 per month. How many months to get the money back?'], a: [['3', '3'], ['6', '6'], ['15', '15']], c: 1,
      why: ['3 000 ÷ 500 = 6 mois.', '3,000 ÷ 500 = 6 months.'] },
    { q: ['Pourquoi garder une réserve de 3 mois d’aliment ?', 'Why keep a reserve for 3 months of feed?'], a: [['Pour les jours de fête', 'For holidays'], ['Parce que les prix et les frontières peuvent changer', 'Because prices and borders can change'], ['Ce n’est pas utile', 'It is not useful']], c: 1,
      why: ['L’aliment vient surtout de l’étranger ; une hausse ou une fermeture de frontière peut arriver vite.', 'Feed comes mostly from abroad; a price rise or a border closure can happen fast.'] }
  ],
  sources: [SRC.fao2004, SRC.kenyaBudget, SRC.acpEggs, SRC.acpFeed, SRC.reach, SRC.bukavu]
};

LESSONS[3] = {
  min: 10,
  goals: [
    ['Poussins d’un jour ou poulettes prêtes à pondre ?', 'Day-old chicks or point-of-lay pullets?'],
    ['Quelle race choisir', 'Which breed to choose'],
    ['Choisir un fournisseur sérieux', 'Choose a trustworthy supplier'],
    ['Reconnaître des oiseaux en bonne santé', 'Recognise healthy birds']
  ],
  body: [
    { t: 'h', x: ['Deux façons de commencer', 'Two ways to start'] },
    { t: 'anim', k: 'timeline', cap: ['Avec des poussins, on attend environ 5 mois avant les œufs. Avec des poulettes, les œufs arrivent en quelques semaines.', 'With chicks you wait about 5 months for eggs. With pullets, eggs come in a few weeks.'] },
    { t: 'table', head: ['', ['🐣 Poussins d’un jour', '🐣 Day-old chicks'], ['🐔 Poulettes prêtes à pondre', '🐔 Point-of-lay pullets']],
      rows: [
        [['Prix par oiseau', 'Price per bird'], ['Bas', 'Low'], ['Élevé', 'High']],
        [['Premiers œufs', 'First eggs'], ['≈ 5 mois', '≈ 5 months'], ['≈ 2–4 semaines', '≈ 2–4 weeks']],
        [['Risque pour une débutante', 'Risk for a beginner'], ['Plus grand (chauffage, morts)', 'Higher (heating, deaths)'], ['Plus petit', 'Lower']],
        [['Travail', 'Work'], ['Beaucoup', 'A lot'], ['Moins', 'Less']],
        [['Vaccins', 'Vaccines'], ['Vous les faites vous-même', 'You do them yourself'], ['Déjà faits : demandez la carte', 'Already done: ask for the card']]
      ] },
    { t: 'p', x: ['**Notre conseil** : pour le premier lot, des {{pol|poulettes prêtes à pondre}} de 16–18 semaines, chez un fournisseur sérieux. Plus tard, quand vous connaissez le métier, ajoutez un lot de {{doc|poussins d’un jour}}.',
      '**Our advice**: for the first flock, {{pol|point-of-lay pullets}} of 16–18 weeks, from a serious supplier. Later, when you know the work, add a flock of {{doc|day-old chicks}}.'] },
    { t: 'h', x: ['Quelle race ?', 'Which breed?'] },
    { t: 'ul', x: [
      ['**Pondeuses hybrides brunes** (ISA Brown, Lohmann Brown, Hy-Line Brown) : beaucoup d’œufs à coquille brune. Les guides donnent un pic de 94 à 97 % dans des conditions idéales. Elles ont besoin d’un **bon aliment complet**.', '**Brown hybrid layers** (ISA Brown, Lohmann Brown, Hy-Line Brown): many brown-shelled eggs. Guides give a peak of 94 to 97% in ideal conditions. They need **good complete feed**.'],
      ['**Races mixtes** (Kuroiler, Sasso) : plus rustiques, bonne viande, mais beaucoup **moins d’œufs**.', '**Dual-purpose breeds** (Kuroiler, Sasso): hardier, good meat, but far **fewer eggs**.'],
      ['**Poules locales** : très résistantes, mais pondent peu. Pas pour une entreprise d’œufs.', '**Local hens**: very hardy, but lay little. Not for an egg business.']
    ] },
    { t: 'warn', x: ['Ne faites pas couver les œufs de vos hybrides. Les poussins issus d’hybrides ne gardent pas les qualités des parents. Pour un nouveau lot, rachetez des poussins au couvoir.', 'Do not hatch your hybrids’ eggs. Chicks from hybrids do not keep the parents’ qualities. For a new flock, buy chicks from a hatchery again.'] },
    { t: 'h', x: ['Choisir un fournisseur sérieux', 'Choosing a trustworthy supplier'] },
    { t: 'ul', x: [
      ['Un {{hatchery|couvoir}} connu, recommandé par d’autres éleveurs.', 'A known {{hatchery}}, recommended by other farmers.'],
      ['Une **carte de vaccination** : Marek au couvoir pour les poussins ; pour les poulettes, tous les vaccins avec les dates.', 'A **vaccination card**: Marek’s at the hatchery for chicks; for pullets, every vaccine with dates.'],
      ['Des oiseaux **du même âge**, livrés ensemble.', 'Birds **of the same age**, delivered together.'],
      ['Un reçu écrit, avec le nombre et le prix.', 'A written receipt with the number and price.'],
      ['Ne jamais acheter au marché des oiseaux d’origine inconnue : ils peuvent apporter des maladies.', 'Never buy birds of unknown origin at the market: they can bring disease.']
    ] },
    { t: 'local', x: ['En mai 2026, le Rwanda a fermé les postes de Rusizi à cause d’Ebola (les marchandises essentielles passaient encore). Avant de commander, demandez au fournisseur si les oiseaux peuvent passer et prévoyez le transport. Le passage Uvira–Bujumbura a rouvert en février 2026 : le Burundi peut être une autre source.',
      'In May 2026 Rwanda closed the Rusizi crossings because of Ebola (essential goods could still pass). Before ordering, ask the supplier whether birds can cross and plan transport. The Uvira–Bujumbura crossing reopened in February 2026: Burundi can be another source.'] },
    { t: 'h', x: ['Des poussins en bonne santé', 'Healthy chicks'] },
    { t: 'ul', x: [
      ['Vifs, debout, yeux brillants', 'Lively, standing, bright eyes'],
      ['{{navel|Nombril}} sec et fermé', 'Dry, closed {{navel}}'],
      ['{{vent|Cloaque}} propre (pas collé)', 'Clean {{vent}} (not pasted)'],
      ['Pattes et bec droits, tailles semblables', 'Straight legs and beak, similar sizes'],
      ['Petit piaillement calme (des cris forts = froid ou problème)', 'Soft, calm cheeping (loud cries = cold or a problem)']
    ] },
    { t: 'h', x: ['Des poulettes en bonne santé (16–18 semaines)', 'Healthy pullets (16–18 weeks)'] },
    { t: 'ul', x: [
      ['**Poids** : les guides donnent environ **1,4 à 1,5 kg** vers 17–18 semaines. Pesez 10 oiseaux.', '**Weight**: guides give about **1.4 to 1.5 kg** at 17–18 weeks. Weigh 10 birds.'],
      ['Tailles semblables ({{uniformity|homogénéité}})', 'Similar sizes ({{uniformity}})'],
      ['{{comb|Crête}} qui commence à rougir', '{{comb}} starting to turn red'],
      ['Plumes propres, pas de poux ni d’acariens', 'Clean feathers, no lice or mites'],
      ['Pas de toux, pas d’écoulement du nez ou des yeux', 'No coughing, no discharge from nose or eyes']
    ] },
    { t: 'h', x: ['Le jour du transport', 'Transport day'] },
    { t: 'ol', x: [
      ['Le poulailler est prêt **la veille** (et chauffé pour des poussins).', 'The house is ready **the day before** (and heated for chicks).'],
      ['Voyagez aux heures fraîches, dans des cartons ou cages aérés, pas trop pleins.', 'Travel in cool hours, in airy boxes or crates, not too full.'],
      ['À l’arrivée : de l’eau propre tout de suite, puis l’aliment.', 'On arrival: clean water at once, then feed.'],
      ['Comptez les oiseaux morts à l’arrivée et notez-les dans l’application avec le fournisseur.', 'Count birds dead on arrival and record them in the app with the supplier.']
    ] }
  ],
  tips: [
    ['Demandez au fournisseur de remplacer les oiseaux morts à l’arrivée. Mettez-le par écrit.', 'Ask the supplier to replace birds dead on arrival. Put it in writing.'],
    ['Tous les oiseaux d’un lot arrivent le même jour et partent le même jour : c’est la règle « {{all_in|tout plein, tout vide}} ».', 'All birds of a flock arrive the same day and leave the same day: the “{{all_in}}” rule.'],
    ['Pour les lots suivants, gardez les nouveaux oiseaux à part pendant 2 semaines.', 'For later flocks, keep new birds apart for 2 weeks.']
  ],
  mistakes: [
    ['Acheter le moins cher sans carte de vaccination.', 'Buying the cheapest birds without a vaccination card.'],
    ['Mélanger des âges différents dans le même poulailler.', 'Mixing different ages in the same house.'],
    ['Accepter des oiseaux qui ont l’air malades « pour faire plaisir ».', 'Accepting birds that look sick “to be polite”.']
  ],
  checklist: [
    ['J’ai choisi : poussins ou poulettes', 'I chose: chicks or pullets'],
    ['J’ai le nom et le téléphone de 2 fournisseurs', 'I have the name and phone of 2 suppliers'],
    ['Le fournisseur donne une carte de vaccination', 'The supplier gives a vaccination card'],
    ['J’ai une balance pour peser 10 oiseaux', 'I have a scale to weigh 10 birds'],
    ['Le transport est prévu', 'Transport is planned']
  ],
  quiz: [
    { q: ['Pour une débutante, quel départ est le moins risqué ?', 'For a beginner, which start is less risky?'], a: [['Poussins d’un jour', 'Day-old chicks'], ['Poulettes prêtes à pondre', 'Point-of-lay pullets']], c: 1,
      why: ['Pas de démarrage au chaud, moins de morts, et les œufs arrivent vite.', 'No brooding, fewer deaths, and eggs come quickly.'] },
    { q: ['Que demander toujours au fournisseur ?', 'What should you always ask the supplier for?'], a: [['La carte de vaccination', 'The vaccination card'], ['Une photo', 'A photo'], ['Rien', 'Nothing']], c: 0,
      why: ['Sans carte, vous ne savez pas quels vaccins ont été faits.', 'Without a card you do not know which vaccines were done.'] },
    { q: ['Combien pèse environ une poulette brune de 18 semaines selon les guides ?', 'About how much does an 18-week brown pullet weigh, according to guides?'], a: [['0,5 kg', '0.5 kg'], ['1,4–1,5 kg', '1.4–1.5 kg'], ['3 kg', '3 kg']], c: 1,
      why: ['Lohmann et Hy-Line donnent environ 1,4 à 1,5 kg à 17–18 semaines.', 'Lohmann and Hy-Line give about 1.4 to 1.5 kg at 17–18 weeks.'] },
    { q: ['Un poussin en bonne santé a…', 'A healthy chick has…'], a: [['un nombril humide et ouvert', 'a wet, open navel'], ['un nombril sec et fermé', 'a dry, closed navel']], c: 1,
      why: ['Un nombril mal fermé laisse entrer les microbes.', 'A badly closed navel lets germs in.'] }
  ],
  sources: [SRC.isa, SRC.lohmann, SRC.hyline, SRC.fao2004, SRC.border, SRC.bukavu]
};
