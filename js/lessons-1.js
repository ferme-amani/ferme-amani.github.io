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
    ['Ce qu’est une ferme de poules pondeuses', 'What a layer farm is', 'Shamba la kuku wa mayai ni nini'],
    ['D’où vient l’argent et où il part', 'Where the money comes from and where it goes', 'Pesa inatoka wapi na inaenda wapi'],
    ['Ce qu’on peut attendre de façon réaliste', 'What you can realistically expect', 'Unaweza kutarajia nini kwa kweli'],
    ['Les grands risques à connaître', 'The big risks to know', 'Hatari kubwa za kujua']
  ],
  body: [
    { t: 'h', x: ['C’est quoi une ferme de pondeuses ?', 'What is a layer farm?', 'Shamba la kuku wa mayai ni nini?'] },
    { t: 'p', x: ['Une ferme de pondeuses garde des poules pour **vendre leurs œufs**. On utilise des {{layer|pondeuses}} : des poules {{hybrid|hybrides}} choisies pour pondre beaucoup. Par exemple : ISA Brown, Lohmann Brown ou Hy-Line Brown.',
      'A layer farm keeps hens to **sell their eggs**. We use {{layer|layers}}: {{hybrid}} hens chosen to lay a lot. For example: ISA Brown, Lohmann Brown or Hy-Line Brown.',
      'Shamba la kuku wa mayai linafuga kuku ili **kuuza mayai yao**. Tunatumia {{layer|kuku wanaotaga}}: kuku {{hybrid|chotara}} waliochaguliwa kutaga sana. Kwa mfano: ISA Brown, Lohmann Brown au Hy-Line Brown.'] },
    { t: 'p', x: ['Une poule n’a **pas besoin de coq** pour pondre. Les œufs sans coq ne donnent pas de poussins : ce sont des œufs de table.',
      'A hen does **not need a rooster** to lay. Eggs without a rooster do not give chicks: they are table eggs.',
      'Kuku **haitaji jogoo** ili kutaga. Mayai bila jogoo hayatoi vifaranga: ni mayai ya kula.'] },
    { t: 'p', x: ['Selon les guides des races, la moitié du lot pond vers **140–145 jours** (environ 20 semaines). Ensuite la ponte monte jusqu’au {{peak|pic}}, puis baisse lentement. Après environ 72 à 80 semaines d’âge, beaucoup de fermiers vendent les poules : ce sont les {{spent_hen|poules de réforme}}.',
      'According to breed guides, half of the flock is laying at about **140–145 days** (around 20 weeks). Then laying goes up to the {{peak}}, and slowly goes down. After about 72 to 80 weeks of age, many farmers sell the hens: they are {{spent_hen|spent hens}}.',
      'Kufuatana na miongozo ya aina za kuku, nusu ya kundi inaanza kutaga karibu **siku 140–145** (karibu wiki 20). Kisha utagaji unapanda hadi {{peak|kilele}}, halafu unashuka polepole. Baada ya karibu wiki 72 hadi 80 za umri, wafugaji wengi wanauza kuku: hao ni {{spent_hen|kuku waliochoka kutaga}}.'] },
    { t: 'h', x: ['Comment l’entreprise gagne de l’argent', 'How the business makes money', 'Biashara inapata pesa namna gani'] },
    { t: 'anim', k: 'money', cap: ['Le cycle : l’argent des œufs rachète l’aliment. Ce qui reste est le bénéfice.', 'The cycle: egg money buys feed again. What is left is the profit.', 'Mzunguko: pesa ya mayai inanunua chakula tena. Kinachobaki ni faida.'] },
    { t: 'ul', x: [
      ['**Argent qui entre** : les œufs (presque tout), les poules de réforme, le {{manure|fumier}}.', '**Money in**: eggs (almost all of it), spent hens, {{manure}}.', '**Pesa inayoingia**: mayai (karibu yote), kuku waliochoka kutaga, {{manure|mbolea}}.'],
      ['**Argent qui sort** : surtout l’**aliment**, puis la main-d’œuvre, les vaccins et médicaments, le transport, le loyer, l’énergie.', '**Money out**: mostly **feed**, then labour, vaccines and medicine, transport, rent, energy.', '**Pesa inayotoka**: zaidi **chakula**, kisha wafanyakazi, chanjo na dawa, usafiri, kodi ya nyumba, nishati.']
    ] },
    { t: 'p', x: ['L’aliment est presque toujours la plus grosse dépense : souvent autour de **70 à 80 %** des coûts de chaque mois. C’est une estimation tirée de budgets de fermes d’Afrique de l’Est ; votre application vous montrera votre vrai chiffre.',
      'Feed is almost always the biggest cost: often around **70 to 80%** of monthly costs. This is an estimate from East African farm budgets; your app will show your real number.',
      'Chakula ni karibu kila mara gharama kubwa zaidi: mara nyingi karibu **70 hadi 80%** ya gharama za kila mwezi. Hii ni makadirio kutoka bajeti za mashamba ya Afrika Mashariki; programu yako itakuonyesha namba yako ya kweli.'] },
    { t: 'h', x: ['Un exemple simple', 'A simple example', 'Mfano rahisi'] },
    { t: 'table', head: [['Pour 300 poules', 'For 300 hens', 'Kwa kuku 300'], ['Par jour', 'Per day', 'Kwa siku'], ['Par mois', 'Per month', 'Kwa mwezi']],
      rows: [
        [['Œufs (ponte 75 %)', 'Eggs (75% laying)', 'Mayai (utagaji 75%)'], '≈ 225', '≈ 6 800'],
        [['Plateaux de 30', 'Trays of 30', 'Trei za mayai 30'], '≈ 7,5', '≈ 225'],
        [['Aliment (≈ 115 g/poule)', 'Feed (≈ 115 g/hen)', 'Chakula (≈ 115 g/kuku)'], '≈ 35 kg', ['≈ 21 sacs de 50 kg', '≈ 21 bags of 50 kg', '≈ magunia 21 ya kg 50']]
      ],
      note: ['Exemple de calcul. 75 % est une moyenne réaliste en petite ferme (estimation). Les guides des races donnent 105–115 g d’aliment par poule et par jour.', 'Example calculation. 75% is a realistic small-farm average (estimate). Breed guides give 105–115 g of feed per hen per day.', 'Mfano wa hesabu. 75% ni wastani wa kweli kwa shamba dogo (makadirio). Miongozo ya aina za kuku inatoa g 105–115 za chakula kwa kuku mmoja kwa siku.'] },
    { t: 'h', x: ['Ce qu’il faut attendre, honnêtement', 'What to expect, honestly', 'Unachopaswa kutarajia, kwa ukweli'] },
    { t: 'ul', x: [
      ['Ce n’est **pas un enrichissement rapide**. Au début, on dépense beaucoup avant de gagner.', 'It is **not get-rich-quick**. At the start you spend a lot before you earn.', 'Hii **si njia ya kutajirika haraka**. Mwanzoni unatumia pesa nyingi kabla ya kupata.'],
      ['Les poules ont besoin de soins **chaque jour**, dimanche compris.', 'Hens need care **every day**, Sundays included.', 'Kuku wanahitaji utunzaji **kila siku**, hata Jumapili.'],
      ['Le bénéfice dépend surtout de deux prix : **le prix de l’aliment** et **le prix du plateau**.', 'Profit depends mostly on two prices: **the feed price** and **the tray price**.', 'Faida inategemea zaidi bei mbili: **bei ya chakula** na **bei ya trei**.'],
      ['La première année est une année d’apprentissage. Notez tout, vous progresserez vite.', 'The first year is a learning year. Write everything down; you will improve fast.', 'Mwaka wa kwanza ni mwaka wa kujifunza. Andika kila kitu; utaendelea haraka.']
    ] },
    { t: 'h', x: ['Les grands risques', 'The big risks', 'Hatari kubwa'] },
    { t: 'ul', x: [
      ['**Les maladies** : la maladie de {{newcastle|Newcastle}} peut tuer beaucoup d’oiseaux en quelques jours. La vaccination et la {{biosecurity|biosécurité}} protègent.', '**Disease**: {{newcastle|Newcastle disease}} can kill many birds in a few days. Vaccination and {{biosecurity}} protect.', '**Magonjwa**: {{newcastle|ugonjwa wa Newcastle}} unaweza kuua kuku wengi kwa siku chache. Chanjo na {{biosecurity|kinga ya magonjwa}} vinalinda.'],
      ['**Le prix de l’aliment** peut monter vite.', '**Feed prices** can rise quickly.', '**Bei ya chakula** inaweza kupanda haraka.'],
      ['**Le prix des œufs** peut baisser quand beaucoup de fermes vendent.', '**Egg prices** can drop when many farms sell.', '**Bei ya mayai** inaweza kushuka mashamba mengi yanapouza.'],
      ['**Le vol et l’insécurité.**', '**Theft and insecurity.**', '**Wizi na ukosefu wa usalama.**'],
      ['**Les clients qui ne paient pas** (crédit).', '**Customers who do not pay** (credit).', '**Wateja wasiolipa** (deni).']
    ] },
    { t: 'local', x: ['Une enquête de 2026 auprès de 60 éleveurs de Bukavu montre que **tous** ont eu des problèmes de maladies, et **92 %** des problèmes d’aliment. Environ 90 % de l’aliment concentré vient du Rwanda, de l’Ouganda ou du Burundi : quand une frontière ferme, l’aliment manque. À Kamanyola, un sac d’aliment est passé de 20 $ à 25–29 $ en mars 2026.',
      'A 2026 survey of 60 poultry farmers in Bukavu found that **all** had disease problems and **92%** had feed problems. About 90% of feed concentrate comes from Rwanda, Uganda or Burundi: when a border closes, feed runs short. In Kamanyola, a bag of feed went from $20 to $25–29 in March 2026.',
      'Utafiti wa 2026 kwa wafugaji 60 wa kuku wa Bukavu ulionyesha kwamba **wote** walikuwa na shida za magonjwa, na **92%** walikuwa na shida za chakula. Karibu 90% ya chakula cha konsantre kinatoka Rwanda, Uganda au Burundi: mpaka ukifungwa, chakula kinakosekana. Kamanyola, gunia la chakula lilipanda kutoka $20 hadi $25–29 mwezi wa tatu 2026.'] }
  ],
  tips: [
    ['Visitez une ferme de pondeuses près de Bukavu avant d’acheter vos oiseaux. Posez beaucoup de questions.', 'Visit a layer farm near Bukavu before buying your birds. Ask many questions.', 'Tembelea shamba la kuku wa mayai karibu na Bukavu kabla ya kununua kuku wako. Uliza maswali mengi.'],
    ['Commencez petit (200 à 300 poules) et notez tout dès le premier jour.', 'Start small (200 to 300 hens) and record everything from day one.', 'Anza kidogo (kuku 200 hadi 300) na uandike kila kitu tangu siku ya kwanza.'],
    ['Gardez de côté l’argent de 3 mois d’aliment.', 'Keep aside the money for 3 months of feed.', 'Weka pembeni pesa ya chakula cha miezi 3.']
  ],
  mistakes: [
    ['Acheter les oiseaux avant que le poulailler soit prêt.', 'Buying birds before the house is ready.', 'Kununua kuku kabla banda halijakuwa tayari.'],
    ['Dépenser tout l’argent pour les oiseaux et ne plus avoir de quoi acheter l’aliment.', 'Spending all the money on birds and having nothing left for feed.', 'Kutumia pesa yote kwa kuku na kukosa pesa ya kununua chakula.'],
    ['Croire qu’une poule donne un œuf par jour toute l’année.', 'Believing a hen gives one egg every day all year.', 'Kuamini kwamba kuku anatoa yai moja kila siku mwaka mzima.'],
    ['Mélanger des oiseaux d’âges différents.', 'Mixing birds of different ages.', 'Kuchanganya kuku wa umri tofauti.']
  ],
  checklist: [
    ['J’ai visité une ferme de pondeuses', 'I visited a layer farm', 'Nimetembelea shamba la kuku wa mayai'],
    ['Je sais à qui je vais vendre mes œufs', 'I know who I will sell my eggs to', 'Ninajua nitauzia nani mayai yangu'],
    ['Je connais un vétérinaire ou un agrovet', 'I know a vet or an agrovet', 'Ninamjua daktari wa mifugo au agrovet'],
    ['J’ai un plan pour acheter l’aliment régulièrement', 'I have a plan to buy feed regularly', 'Nina mpango wa kununua chakula kila mara'],
    ['J’ai mis de côté l’argent de 3 mois d’aliment', 'I have set aside money for 3 months of feed', 'Nimeweka pembeni pesa ya chakula cha miezi 3']
  ],
  quiz: [
    { q: ['Quelle est en général la plus grosse dépense ?', 'What is usually the biggest cost?', 'Kwa kawaida gharama kubwa zaidi ni ipi?'], a: [['L’aliment', 'Feed', 'Chakula'], ['Les vaccins', 'Vaccines', 'Chanjo'], ['Les plateaux', 'Trays', 'Trei']], c: 0,
      why: ['L’aliment représente souvent 70 à 80 % des coûts de chaque mois.', 'Feed is often 70 to 80% of monthly costs.', 'Mara nyingi chakula ni 70 hadi 80% ya gharama za kila mwezi.'] },
    { q: ['Vers quel âge les poules hybrides commencent-elles à pondre ?', 'At what age do hybrid hens start laying?', 'Kuku chotara wanaanza kutaga wakiwa na umri gani?'], a: [['8 semaines', '8 weeks', 'Wiki 8'], ['Vers 18–20 semaines', 'Around 18–20 weeks', 'Karibu wiki 18–20'], ['1 an', '1 year', 'Mwaka 1']], c: 1,
      why: ['Les guides des races indiquent 50 % de ponte vers 140–145 jours (≈ 20 semaines).', 'Breed guides show 50% laying at about 140–145 days (≈ 20 weeks).', 'Miongozo ya aina za kuku inaonyesha utagaji wa 50% karibu siku 140–145 (≈ wiki 20).'] },
    { q: ['300 poules qui pondent à 75 % donnent environ combien de plateaux par jour ?', '300 hens laying at 75% give about how many trays per day?', 'Kuku 300 wanaotaga kwa 75% wanatoa karibu trei ngapi kwa siku?'], a: [['2', '2', '2'], ['7 à 8', '7 to 8', '7 hadi 8'], ['30', '30', '30']], c: 1,
      why: ['300 × 0,75 = 225 œufs ; 225 ÷ 30 = 7,5 plateaux.', '300 × 0.75 = 225 eggs; 225 ÷ 30 = 7.5 trays.', '300 × 0,75 = mayai 225; 225 ÷ 30 = trei 7,5.'] },
    { q: ['Faut-il un coq pour que les poules pondent ?', 'Do hens need a rooster to lay?', 'Je, kuku wanahitaji jogoo ili kutaga?'], a: [['Oui, toujours', 'Yes, always', 'Ndiyo, kila mara'], ['Non', 'No', 'Hapana']], c: 1,
      why: ['Les poules pondent sans coq. Les œufs de table n’ont pas besoin d’être fécondés.', 'Hens lay without a rooster. Table eggs do not need to be fertilised.', 'Kuku wanataga bila jogoo. Mayai ya kula hayahitaji kurutubishwa.'] }
  ],
  sources: [SRC.isa, SRC.lohmann, SRC.hyline, SRC.fao2004, SRC.bukavu, SRC.acpFeed]
};

LESSONS[2] = {
  min: 10,
  goals: [
    ['Choisir combien de poules commencer', 'Choose how many hens to start with', 'Kuchagua idadi ya kuku wa kuanza nao'],
    ['Lister les coûts de départ et de chaque mois', 'List start-up and monthly costs', 'Kuandika gharama za kuanzia na za kila mwezi'],
    ['Comprendre le point mort', 'Understand break-even', 'Kuelewa kurudisha mtaji'],
    ['Trouver des clients avant d’avoir des œufs', 'Find customers before you have eggs', 'Kupata wateja kabla ya kuwa na mayai']
  ],
  body: [
    { t: 'h', x: ['Commencer petit, puis grandir', 'Start small, then grow', 'Anza kidogo, kisha ukue'] },
    { t: 'p', x: ['Pour un premier lot, nous conseillons **200 à 300 poules**. C’est assez pour gagner de l’argent, et assez petit pour apprendre sans tout perdre. Des conseillers au Kenya parlent souvent de 300 à 500 poules ; nous prenons le bas de cette fourchette parce que vous débutez et que l’aliment au Sud-Kivu est incertain en 2026.',
      'For a first flock we advise **200 to 300 hens**. It is enough to earn money, and small enough to learn without losing everything. Advisers in Kenya often talk about 300 to 500 hens; we take the low end because you are starting out and feed supply in South Kivu is uncertain in 2026.',
      'Kwa kundi la kwanza tunashauri **kuku 200 hadi 300**. Ni wengi wa kutosha kupata pesa, na wachache wa kutosha kujifunza bila kupoteza kila kitu. Washauri wa Kenya mara nyingi wanazungumza kuhusu kuku 300 hadi 500; sisi tunachukua idadi ya chini kwa sababu unaanza, na upatikanaji wa chakula Kivu ya Kusini si wa uhakika mwaka 2026.'] },
    { t: 'h', x: ['Coûts de départ (payés une fois)', 'Start-up costs (paid once)', 'Gharama za kuanzia (zinalipwa mara moja)'] },
    { t: 'ul', x: [
      ['Location du terrain (souvent une avance de plusieurs mois)', 'Land lease (often an advance of several months)', 'Kukodi kiwanja (mara nyingi malipo ya mapema ya miezi kadhaa)'],
      ['Construction du poulailler', 'Building the house', 'Kujenga banda'],
      ['Matériel : mangeoires, abreuvoirs, nids, perchoirs, lampes, seaux, pédiluve, balance', 'Equipment: feeders, drinkers, nests, perches, lamps, buckets, footbath, scale', 'Vifaa: vyombo vya chakula, vyombo vya maji, viota, vigingi vya kulala, taa, ndoo, dawa ya kukanyaga miguu, mizani'],
      ['Les oiseaux et leur transport', 'The birds and their transport', 'Kuku na usafiri wao'],
      ['Le premier stock d’aliment, de litière, de vaccins et de médicaments', 'The first stock of feed, litter, vaccines and medicine', 'Akiba ya kwanza ya chakula, matandiko, chanjo na dawa']
    ] },
    { t: 'h', x: ['Coûts de chaque mois', 'Monthly costs', 'Gharama za kila mwezi'] },
    { t: 'ul', x: [
      ['**Aliment** (le plus gros)', '**Feed** (the biggest)', '**Chakula** (kubwa zaidi)'],
      ['Main-d’œuvre, loyer', 'Labour, rent', 'Wafanyakazi, kodi'],
      ['Vaccins, médicaments, litière', 'Vaccines, medicine, litter', 'Chanjo, dawa, matandiko'],
      ['Transport vers les clients, plateaux', 'Transport to customers, trays', 'Usafiri kwenda kwa wateja, trei'],
      ['Énergie (électricité, charbon, solaire) et frais de mobile money', 'Energy (electricity, charcoal, solar) and mobile money fees', 'Nishati (umeme, makala, sola) na gharama za mobile money']
    ] },
    { t: 'local', x: ['Les prix sont en dollars **et** en francs congolais. Notez toujours la monnaie et mettez à jour le taux de change dans l’application. Les frais du mobile money ne sont pas petits : une étude de 2025 dans l’est de la RDC a trouvé des frais totaux (avec le change) jusqu’à environ 6 %. Demandez le prix avant d’envoyer.',
      'Prices are in dollars **and** Congolese francs. Always note the currency and update the exchange rate in the app. Mobile money fees are not small: a 2025 study in eastern DRC found total fees (including exchange) up to about 6%. Ask the price before sending.',
      'Bei ziko kwa dola **na** kwa faranga za Kongo. Andika kila mara aina ya pesa na usasishe kiwango cha kubadilisha pesa katika programu. Gharama za mobile money si ndogo: utafiti wa 2025 mashariki mwa RDC ulikuta gharama zote (pamoja na kubadilisha pesa) hadi karibu 6%. Uliza bei kabla ya kutuma.'] },
    { t: 'h', x: ['Le point mort', 'Break-even', 'Kurudisha mtaji'] },
    { t: 'p', x: ['Le {{break_even|point mort}}, c’est le moment où tout l’argent gagné égale tout l’argent dépensé. Avant ce moment, vous remboursez encore votre investissement. Après, vous gagnez vraiment.',
      '{{break_even|Break-even}} is the moment when all the money earned equals all the money spent. Before that, you are still paying back your investment. After it, you really earn.',
      '{{break_even|Kurudisha mtaji}} ni wakati ambapo pesa yote uliyopata inalingana na pesa yote uliyotumia. Kabla ya wakati huo, bado unarudisha mtaji wako. Baada yake, unapata faida kweli.'] },
    { t: 'anim', k: 'breakeven', cap: ['L’argent baisse au début (achats), puis remonte avec la vente des œufs.', 'Money goes down at the start (purchases), then comes back up with egg sales.', 'Pesa inashuka mwanzoni (manunuzi), kisha inapanda tena kwa kuuza mayai.'] },
    { t: 'ol', x: [
      ['**Bénéfice du mois** = argent des œufs − coûts du mois.', '**Monthly profit** = egg money − monthly costs.', '**Faida ya mwezi** = pesa ya mayai − gharama za mwezi.'],
      ['**Mois pour récupérer l’argent** ≈ coûts de départ ÷ bénéfice du mois (+ les mois sans œufs).', '**Months to get money back** ≈ start-up costs ÷ monthly profit (+ the months without eggs).', '**Miezi ya kurudisha pesa** ≈ gharama za kuanzia ÷ faida ya mwezi (+ miezi isiyo na mayai).']
    ] },
    { t: 'p', x: ['Exemple : vous dépensez 3 000 $ au départ et gagnez 500 $ par mois. 3 000 ÷ 500 = **6 mois** pour récupérer votre argent.', 'Example: you spend $3,000 at the start and earn $500 per month. 3,000 ÷ 500 = **6 months** to get your money back.', 'Mfano: unatumia $3 000 mwanzoni na unapata faida ya $500 kwa mwezi. 3 000 ÷ 500 = **miezi 6** ya kurudisha pesa yako.'] },
    { t: 'tool', href: '#/plan', x: ['🧮 Essayer avec mes chiffres', '🧮 Try with my numbers', '🧮 Jaribu na namba zangu'] },
    { t: 'warn', x: ['Les prix déjà écrits dans le calculateur sont des **estimations** (prix observés à Kinshasa, Kamanyola, au Rwanda, en Ouganda et au Kenya en 2025–2026). Allez au marché de Kadutu ou de Nyawera et mettez les **vrais prix de Bukavu**.',
      'The prices already in the calculator are **estimates** (prices seen in Kinshasa, Kamanyola, Rwanda, Uganda and Kenya in 2025–2026). Go to Kadutu or Nyawera market and enter **real Bukavu prices**.',
      'Bei zilizoandikwa tayari katika kikokotoo ni **makadirio** (bei zilizoonekana Kinshasa, Kamanyola, Rwanda, Uganda na Kenya mwaka 2025–2026). Nenda soko la Kadutu au la Nyawera na uandike **bei za kweli za Bukavu**.'] },
    { t: 'h', x: ['Où vendre les œufs ? Cherchez AVANT d’acheter les oiseaux', 'Where to sell eggs? Look BEFORE buying birds', 'Kuuza mayai wapi? Tafuta KABLA ya kununua kuku'] },
    { t: 'ul', x: [
      ['Boutiques et alimentations du quartier', 'Neighbourhood shops', 'Maduka ya mtaani'],
      ['Hôtels, restaurants, boulangeries, pâtisseries', 'Hotels, restaurants, bakeries, pastry shops', 'Hoteli, mikahawa, maduka ya mikate na keki'],
      ['Écoles, hôpitaux, couvents, internats : grosses commandes régulières', 'Schools, hospitals, convents, boarding schools: big regular orders', 'Shule, hospitali, nyumba za masista, shule za bweni: oda kubwa za kila mara'],
      ['Vendeuses du marché (en gros)', 'Market sellers (wholesale)', 'Wauzaji wa sokoni (kwa jumla)'],
      ['Voisins et collègues (au détail)', 'Neighbours and colleagues (retail)', 'Majirani na wenzako wa kazi (kwa rejareja)']
    ] },
    { t: 'p', x: ['Trouvez **3 à 5 clients réguliers** avant les premiers œufs. Les œufs ne se gardent que quelques semaines : une ferme avec des œufs et sans clients perd vite de l’argent.',
      'Find **3 to 5 regular customers** before the first eggs. Eggs only keep a few weeks: a farm with eggs and no customers loses money fast.',
      'Tafuta **wateja 3 hadi 5 wa kudumu** kabla ya mayai ya kwanza. Mayai yanakaa wiki chache tu: shamba lenye mayai bila wateja linapata hasara haraka.'] },
    { t: 'h', x: ['Une réserve de sécurité', 'A safety reserve', 'Akiba ya usalama'] },
    { t: 'p', x: ['Gardez l’argent de **3 mois d’aliment** et un petit fonds pour les médicaments. Si une frontière ferme ou si les prix montent, vos poules continueront à manger.',
      'Keep the money for **3 months of feed** and a small fund for medicine. If a border closes or prices rise, your hens keep eating.',
      'Weka pesa ya **chakula cha miezi 3** na akiba ndogo ya dawa. Mpaka ukifungwa au bei zikipanda, kuku wako wataendelea kula.'] }
  ],
  tips: [
    ['Demandez les prix à 3 fournisseurs différents avant d’acheter.', 'Ask 3 different suppliers for prices before buying.', 'Uliza bei kwa wauzaji 3 tofauti kabla ya kununua.'],
    ['Allez voir les clients avec un plateau d’échantillon et votre numéro de téléphone.', 'Visit customers with a sample tray and your phone number.', 'Tembelea wateja ukiwa na trei ya mfano na namba yako ya simu.'],
    ['Séparez l’argent de la ferme et l’argent de la maison.', 'Keep farm money separate from household money.', 'Tenganisha pesa ya shamba na pesa ya nyumbani.']
  ],
  mistakes: [
    ['Oublier le transport, les plateaux et les frais de mobile money dans le budget.', 'Forgetting transport, trays and mobile money fees in the budget.', 'Kusahau usafiri, trei na gharama za mobile money katika bajeti.'],
    ['Vendre à crédit à tout le monde.', 'Selling on credit to everyone.', 'Kuuza kwa deni kwa kila mtu.'],
    ['Prendre l’argent des œufs pour la maison sans le noter.', 'Taking egg money for the household without writing it down.', 'Kuchukua pesa ya mayai kwa ajili ya nyumbani bila kuiandika.'],
    ['Commencer sans réserve d’argent.', 'Starting without a money reserve.', 'Kuanza bila akiba ya pesa.']
  ],
  checklist: [
    ['J’ai listé tous mes coûts de départ', 'I listed all my start-up costs', 'Nimeandika gharama zangu zote za kuanzia'],
    ['J’ai demandé les prix à 3 endroits', 'I asked prices in 3 places', 'Nimeuliza bei mahali 3'],
    ['J’ai fait le calcul dans l’application', 'I did the calculation in the app', 'Nimefanya hesabu katika programu'],
    ['J’ai 3 clients intéressés', 'I have 3 interested customers', 'Nina wateja 3 wanaopenda'],
    ['J’ai une réserve pour 3 mois d’aliment', 'I have a reserve for 3 months of feed', 'Nina akiba ya chakula cha miezi 3']
  ],
  quiz: [
    { q: ['Que veut dire « point mort » ?', 'What does “break-even” mean?', '“Kurudisha mtaji” maana yake ni nini?'], a: [['Le jour où les poules meurent', 'The day the hens die', 'Siku ambayo kuku wanakufa'], ['Quand l’argent gagné égale l’argent dépensé', 'When money earned equals money spent', 'Pesa uliyopata inapolingana na pesa uliyotumia'], ['Quand on arrête la ferme', 'When you stop the farm', 'Unaposimamisha shamba']], c: 1,
      why: ['Après le point mort, vous commencez à gagner vraiment.', 'After break-even, you really start to earn.', 'Baada ya kurudisha mtaji, unaanza kupata faida kweli.'] },
    { q: ['Que faire avant d’acheter les oiseaux ?', 'What should you do before buying birds?', 'Unapaswa kufanya nini kabla ya kununua kuku?'], a: [['Trouver des clients', 'Find customers', 'Kutafuta wateja'], ['Acheter des plateaux seulement', 'Only buy trays', 'Kununua trei tu'], ['Rien', 'Nothing', 'Hakuna kitu']], c: 0,
      why: ['Les œufs se gardent peu de temps : il faut des acheteurs prêts.', 'Eggs do not keep long: you need buyers ready.', 'Mayai hayakai muda mrefu: unahitaji wanunuzi walio tayari.'] },
    { q: ['Départ 3 000 $, bénéfice 500 $ par mois. Combien de mois pour récupérer l’argent ?', 'Start $3,000, profit $500 per month. How many months to get the money back?', 'Mwanzo $3 000, faida $500 kwa mwezi. Miezi mingapi ya kurudisha pesa?'], a: [['3', '3', '3'], ['6', '6', '6'], ['15', '15', '15']], c: 1,
      why: ['3 000 ÷ 500 = 6 mois.', '3,000 ÷ 500 = 6 months.', '3 000 ÷ 500 = miezi 6.'] },
    { q: ['Pourquoi garder une réserve de 3 mois d’aliment ?', 'Why keep a reserve for 3 months of feed?', 'Kwa nini kuweka akiba ya chakula cha miezi 3?'], a: [['Pour les jours de fête', 'For holidays', 'Kwa ajili ya sikukuu'], ['Parce que les prix et les frontières peuvent changer', 'Because prices and borders can change', 'Kwa sababu bei na mipaka vinaweza kubadilika'], ['Ce n’est pas utile', 'It is not useful', 'Haina faida']], c: 1,
      why: ['L’aliment vient surtout de l’étranger ; une hausse ou une fermeture de frontière peut arriver vite.', 'Feed comes mostly from abroad; a price rise or a border closure can happen fast.', 'Chakula kinatoka zaidi nchi za nje; kupanda kwa bei au kufungwa kwa mpaka kunaweza kutokea haraka.'] }
  ],
  sources: [SRC.fao2004, SRC.kenyaBudget, SRC.acpEggs, SRC.acpFeed, SRC.reach, SRC.bukavu]
};

LESSONS[3] = {
  min: 10,
  goals: [
    ['Poussins d’un jour ou poulettes prêtes à pondre ?', 'Day-old chicks or point-of-lay pullets?', 'Vifaranga wa siku moja au vijike vilivyo tayari kutaga?'],
    ['Quelle race choisir', 'Which breed to choose', 'Aina gani ya kuku kuchagua'],
    ['Choisir un fournisseur sérieux', 'Choose a trustworthy supplier', 'Kuchagua muuzaji wa kuaminika'],
    ['Reconnaître des oiseaux en bonne santé', 'Recognise healthy birds', 'Kutambua kuku wenye afya nzuri']
  ],
  body: [
    { t: 'h', x: ['Deux façons de commencer', 'Two ways to start', 'Njia mbili za kuanza'] },
    { t: 'anim', k: 'timeline', cap: ['Avec des poussins, on attend environ 5 mois avant les œufs. Avec des poulettes, les œufs arrivent en quelques semaines.', 'With chicks you wait about 5 months for eggs. With pullets, eggs come in a few weeks.', 'Ukianza na vifaranga, unasubiri karibu miezi 5 kupata mayai. Ukianza na vijike, mayai yanakuja baada ya wiki chache.'] },
    { t: 'table', head: ['', ['🐣 Poussins d’un jour', '🐣 Day-old chicks', '🐣 Vifaranga wa siku moja'], ['🐔 Poulettes prêtes à pondre', '🐔 Point-of-lay pullets', '🐔 Vijike vilivyo tayari kutaga']],
      rows: [
        [['Prix par oiseau', 'Price per bird', 'Bei kwa kuku mmoja'], ['Bas', 'Low', 'Chini'], ['Élevé', 'High', 'Juu']],
        [['Premiers œufs', 'First eggs', 'Mayai ya kwanza'], ['≈ 5 mois', '≈ 5 months', '≈ miezi 5'], ['≈ 2–4 semaines', '≈ 2–4 weeks', '≈ wiki 2–4']],
        [['Risque pour une débutante', 'Risk for a beginner', 'Hatari kwa anayeanza'], ['Plus grand (chauffage, morts)', 'Higher (heating, deaths)', 'Kubwa zaidi (kupasha joto, vifo)'], ['Plus petit', 'Lower', 'Ndogo zaidi']],
        [['Travail', 'Work', 'Kazi'], ['Beaucoup', 'A lot', 'Nyingi'], ['Moins', 'Less', 'Kidogo']],
        [['Vaccins', 'Vaccines', 'Chanjo'], ['Vous les faites vous-même', 'You do them yourself', 'Unazifanya mwenyewe'], ['Déjà faits : demandez la carte', 'Already done: ask for the card', 'Zimeshafanywa: omba kadi']]
      ] },
    { t: 'p', x: ['**Notre conseil** : pour le premier lot, des {{pol|poulettes prêtes à pondre}} de 16–18 semaines, chez un fournisseur sérieux. Plus tard, quand vous connaissez le métier, ajoutez un lot de {{doc|poussins d’un jour}}.',
      '**Our advice**: for the first flock, {{pol|point-of-lay pullets}} of 16–18 weeks, from a serious supplier. Later, when you know the work, add a flock of {{doc|day-old chicks}}.',
      '**Ushauri wetu**: kwa kundi la kwanza, {{pol|vijike vilivyo tayari kutaga}} vya wiki 16–18, kutoka kwa muuzaji wa kuaminika. Baadaye, ukishajua kazi, ongeza kundi la {{doc|vifaranga wa siku moja}}.'] },
    { t: 'h', x: ['Quelle race ?', 'Which breed?', 'Aina gani ya kuku?'] },
    { t: 'ul', x: [
      ['**Pondeuses hybrides brunes** (ISA Brown, Lohmann Brown, Hy-Line Brown) : beaucoup d’œufs à coquille brune. Les guides donnent un pic de 94 à 97 % dans des conditions idéales. Elles ont besoin d’un **bon aliment complet**.', '**Brown hybrid layers** (ISA Brown, Lohmann Brown, Hy-Line Brown): many brown-shelled eggs. Guides give a peak of 94 to 97% in ideal conditions. They need **good complete feed**.', '**Kuku chotara wa mayai wa rangi ya kahawia** (ISA Brown, Lohmann Brown, Hy-Line Brown): mayai mengi yenye ganda la kahawia. Miongozo inatoa kilele cha 94 hadi 97% katika hali nzuri kabisa. Wanahitaji **chakula kamili kizuri**.'],
      ['**Races mixtes** (Kuroiler, Sasso) : plus rustiques, bonne viande, mais beaucoup **moins d’œufs**.', '**Dual-purpose breeds** (Kuroiler, Sasso): hardier, good meat, but far **fewer eggs**.', '**Aina za matumizi mawili** (Kuroiler, Sasso): wagumu zaidi, nyama nzuri, lakini **mayai machache** sana.'],
      ['**Poules locales** : très résistantes, mais pondent peu. Pas pour une entreprise d’œufs.', '**Local hens**: very hardy, but lay little. Not for an egg business.', '**Kuku wa kienyeji**: wagumu sana, lakini wanataga kidogo. Si kwa biashara ya mayai.']
    ] },
    { t: 'warn', x: ['Ne faites pas couver les œufs de vos hybrides. Les poussins issus d’hybrides ne gardent pas les qualités des parents. Pour un nouveau lot, rachetez des poussins au couvoir.', 'Do not hatch your hybrids’ eggs. Chicks from hybrids do not keep the parents’ qualities. For a new flock, buy chicks from a hatchery again.', 'Usiatamishe mayai ya kuku wako chotara. Vifaranga wanaotoka kwa chotara hawabaki na sifa za wazazi wao. Kwa kundi jipya, nunua tena vifaranga kwenye kituo cha kutotoa vifaranga.'] },
    { t: 'h', x: ['Choisir un fournisseur sérieux', 'Choosing a trustworthy supplier', 'Kuchagua muuzaji wa kuaminika'] },
    { t: 'ul', x: [
      ['Un {{hatchery|couvoir}} connu, recommandé par d’autres éleveurs.', 'A known {{hatchery}}, recommended by other farmers.', '{{hatchery|Kituo cha kutotoa vifaranga}} kinachojulikana, kilichopendekezwa na wafugaji wengine.'],
      ['Une **carte de vaccination** : Marek au couvoir pour les poussins ; pour les poulettes, tous les vaccins avec les dates.', 'A **vaccination card**: Marek’s at the hatchery for chicks; for pullets, every vaccine with dates.', '**Kadi ya chanjo**: Marek kwenye kituo cha kutotoa kwa vifaranga; kwa vijike, chanjo zote pamoja na tarehe.'],
      ['Des oiseaux **du même âge**, livrés ensemble.', 'Birds **of the same age**, delivered together.', 'Kuku **wa umri mmoja**, wanaoletwa pamoja.'],
      ['Un reçu écrit, avec le nombre et le prix.', 'A written receipt with the number and price.', 'Risiti ya maandishi yenye idadi na bei.'],
      ['Ne jamais acheter au marché des oiseaux d’origine inconnue : ils peuvent apporter des maladies.', 'Never buy birds of unknown origin at the market: they can bring disease.', 'Usinunue kamwe sokoni kuku wasiojulikana wanakotoka: wanaweza kuleta magonjwa.']
    ] },
    { t: 'local', x: ['En mai 2026, le Rwanda a fermé les postes de Rusizi à cause d’Ebola (les marchandises essentielles passaient encore). Avant de commander, demandez au fournisseur si les oiseaux peuvent passer et prévoyez le transport. Le passage Uvira–Bujumbura a rouvert en février 2026 : le Burundi peut être une autre source.',
      'In May 2026 Rwanda closed the Rusizi crossings because of Ebola (essential goods could still pass). Before ordering, ask the supplier whether birds can cross and plan transport. The Uvira–Bujumbura crossing reopened in February 2026: Burundi can be another source.',
      'Mwezi wa tano 2026 Rwanda ilifunga mipaka ya Rusizi kwa sababu ya Ebola (bidhaa za lazima ziliendelea kupita). Kabla ya kuagiza, muulize muuzaji kama kuku wanaweza kuvuka, na upange usafiri. Mpaka wa Uvira–Bujumbura ulifunguliwa tena mwezi wa pili 2026: Burundi inaweza kuwa chanzo kingine.'] },
    { t: 'h', x: ['Des poussins en bonne santé', 'Healthy chicks', 'Vifaranga wenye afya nzuri'] },
    { t: 'ul', x: [
      ['Vifs, debout, yeux brillants', 'Lively, standing, bright eyes', 'Wachangamfu, wamesimama, macho yanang’aa'],
      ['{{navel|Nombril}} sec et fermé', 'Dry, closed {{navel}}', '{{navel|Kitovu}} kikavu na kilichofungwa'],
      ['{{vent|Cloaque}} propre (pas collé)', 'Clean {{vent}} (not pasted)', '{{vent|Tundu la nyuma}} safi (halijaganda kinyesi)'],
      ['Pattes et bec droits, tailles semblables', 'Straight legs and beak, similar sizes', 'Miguu na mdomo ulionyooka, ukubwa unaolingana'],
      ['Petit piaillement calme (des cris forts = froid ou problème)', 'Soft, calm cheeping (loud cries = cold or a problem)', 'Sauti ndogo ya utulivu (kelele kubwa = baridi au shida)']
    ] },
    { t: 'h', x: ['Des poulettes en bonne santé (16–18 semaines)', 'Healthy pullets (16–18 weeks)', 'Vijike wenye afya nzuri (wiki 16–18)'] },
    { t: 'ul', x: [
      ['**Poids** : les guides donnent environ **1,4 à 1,5 kg** vers 17–18 semaines. Pesez 10 oiseaux.', '**Weight**: guides give about **1.4 to 1.5 kg** at 17–18 weeks. Weigh 10 birds.', '**Uzito**: miongozo inatoa karibu **kg 1,4 hadi 1,5** kwenye wiki 17–18. Pima kuku 10.'],
      ['Tailles semblables ({{uniformity|homogénéité}})', 'Similar sizes ({{uniformity}})', 'Ukubwa unaolingana ({{uniformity|ulingano}})'],
      ['{{comb|Crête}} qui commence à rougir', '{{comb}} starting to turn red', '{{comb|Kilemba}} unaoanza kuwa mwekundu'],
      ['Plumes propres, pas de poux ni d’acariens', 'Clean feathers, no lice or mites', 'Manyoya safi, bila chawa wala utitiri'],
      ['Pas de toux, pas d’écoulement du nez ou des yeux', 'No coughing, no discharge from nose or eyes', 'Hakuna kukohoa, hakuna majimaji kutoka puani au machoni']
    ] },
    { t: 'h', x: ['Le jour du transport', 'Transport day', 'Siku ya usafiri'] },
    { t: 'ol', x: [
      ['Le poulailler est prêt **la veille** (et chauffé pour des poussins).', 'The house is ready **the day before** (and heated for chicks).', 'Banda liwe tayari **siku moja kabla** (na lenye joto kwa vifaranga).'],
      ['Voyagez aux heures fraîches, dans des cartons ou cages aérés, pas trop pleins.', 'Travel in cool hours, in airy boxes or crates, not too full.', 'Safiri wakati wa baridi, katika makarton au vizimba vyenye hewa, visivyojaa sana.'],
      ['À l’arrivée : de l’eau propre tout de suite, puis l’aliment.', 'On arrival: clean water at once, then feed.', 'Wakifika: maji safi mara moja, kisha chakula.'],
      ['Comptez les oiseaux morts à l’arrivée et notez-les dans l’application avec le fournisseur.', 'Count birds dead on arrival and record them in the app with the supplier.', 'Hesabu kuku waliokufa wakifika na uwaandike katika programu pamoja na jina la muuzaji.']
    ] }
  ],
  tips: [
    ['Demandez au fournisseur de remplacer les oiseaux morts à l’arrivée. Mettez-le par écrit.', 'Ask the supplier to replace birds dead on arrival. Put it in writing.', 'Mwombe muuzaji abadilishe kuku waliokufa wakifika. Andika makubaliano hayo.'],
    ['Tous les oiseaux d’un lot arrivent le même jour et partent le même jour : c’est la règle « {{all_in|tout plein, tout vide}} ».', 'All birds of a flock arrive the same day and leave the same day: the “{{all_in}}” rule.', 'Kuku wote wa kundi moja wanafika siku moja na wanaondoka siku moja: ni kanuni ya “{{all_in|wote ndani, wote nje}}”.'],
    ['Pour les lots suivants, gardez les nouveaux oiseaux à part pendant 2 semaines.', 'For later flocks, keep new birds apart for 2 weeks.', 'Kwa makundi yanayofuata, weka kuku wapya peke yao kwa wiki 2.']
  ],
  mistakes: [
    ['Acheter le moins cher sans carte de vaccination.', 'Buying the cheapest birds without a vaccination card.', 'Kununua kuku wa bei rahisi zaidi bila kadi ya chanjo.'],
    ['Mélanger des âges différents dans le même poulailler.', 'Mixing different ages in the same house.', 'Kuchanganya kuku wa umri tofauti katika banda moja.'],
    ['Accepter des oiseaux qui ont l’air malades « pour faire plaisir ».', 'Accepting birds that look sick “to be polite”.', 'Kukubali kuku wanaoonekana wagonjwa “ili kumfurahisha muuzaji”.']
  ],
  checklist: [
    ['J’ai choisi : poussins ou poulettes', 'I chose: chicks or pullets', 'Nimechagua: vifaranga au vijike'],
    ['J’ai le nom et le téléphone de 2 fournisseurs', 'I have the name and phone of 2 suppliers', 'Nina jina na namba ya simu ya wauzaji 2'],
    ['Le fournisseur donne une carte de vaccination', 'The supplier gives a vaccination card', 'Muuzaji anatoa kadi ya chanjo'],
    ['J’ai une balance pour peser 10 oiseaux', 'I have a scale to weigh 10 birds', 'Nina mizani ya kupima kuku 10'],
    ['Le transport est prévu', 'Transport is planned', 'Usafiri umepangwa']
  ],
  quiz: [
    { q: ['Pour une débutante, quel départ est le moins risqué ?', 'For a beginner, which start is less risky?', 'Kwa anayeanza, njia gani ya kuanza ina hatari ndogo zaidi?'], a: [['Poussins d’un jour', 'Day-old chicks', 'Vifaranga wa siku moja'], ['Poulettes prêtes à pondre', 'Point-of-lay pullets', 'Vijike vilivyo tayari kutaga']], c: 1,
      why: ['Pas de démarrage au chaud, moins de morts, et les œufs arrivent vite.', 'No brooding, fewer deaths, and eggs come quickly.', 'Hakuna kulea vifaranga kwa joto, vifo vichache, na mayai yanakuja haraka.'] },
    { q: ['Que demander toujours au fournisseur ?', 'What should you always ask the supplier for?', 'Unapaswa kumwomba muuzaji nini kila mara?'], a: [['La carte de vaccination', 'The vaccination card', 'Kadi ya chanjo'], ['Une photo', 'A photo', 'Picha'], ['Rien', 'Nothing', 'Hakuna kitu']], c: 0,
      why: ['Sans carte, vous ne savez pas quels vaccins ont été faits.', 'Without a card you do not know which vaccines were done.', 'Bila kadi, hujui chanjo gani zimefanywa.'] },
    { q: ['Combien pèse environ une poulette brune de 18 semaines selon les guides ?', 'About how much does an 18-week brown pullet weigh, according to guides?', 'Kijike cha kahawia cha wiki 18 kina uzito wa karibu kiasi gani, kufuatana na miongozo?'], a: [['0,5 kg', '0.5 kg', 'kg 0,5'], ['1,4–1,5 kg', '1.4–1.5 kg', 'kg 1,4–1,5'], ['3 kg', '3 kg', 'kg 3']], c: 1,
      why: ['Lohmann et Hy-Line donnent environ 1,4 à 1,5 kg à 17–18 semaines.', 'Lohmann and Hy-Line give about 1.4 to 1.5 kg at 17–18 weeks.', 'Lohmann na Hy-Line wanatoa karibu kg 1,4 hadi 1,5 kwenye wiki 17–18.'] },
    { q: ['Un poussin en bonne santé a…', 'A healthy chick has…', 'Kifaranga mwenye afya nzuri ana…'], a: [['un nombril humide et ouvert', 'a wet, open navel', 'kitovu chenye unyevu na kilicho wazi'], ['un nombril sec et fermé', 'a dry, closed navel', 'kitovu kikavu na kilichofungwa']], c: 1,
      why: ['Un nombril mal fermé laisse entrer les microbes.', 'A badly closed navel lets germs in.', 'Kitovu kisichofungwa vizuri kinaruhusu vijidudu kuingia.'] }
  ],
  sources: [SRC.isa, SRC.lohmann, SRC.hyline, SRC.fao2004, SRC.border, SRC.bukavu]
};
