/* Course modules 15–17. Every text is [français, English]. */
SRC.vsla = 'CARE / VSL Associates. Village Savings and Loan Associations (VSLA / AVEC) – programme guide. vsla.net';
SRC.manure = 'FAO (2013). Poultry Development Review – Poultry manure as fertiliser (chapter on environmental issues).';

LESSONS[15] = {
  min: 11,
  goals: [
    ['Pourquoi tout noter', 'Why record everything', 'Kwa nini kuandika kila kitu'],
    ['Les chiffres qui comptent', 'The numbers that matter', 'Hesabu zilizo muhimu'],
    ['Séparer l’argent de la ferme et de la maison', 'Keeping farm money and household money apart', 'Kutenganisha pesa ya shamba na pesa ya nyumbani'],
    ['La routine de la semaine', 'The weekly routine', 'Kazi za kila wiki']
  ],
  body: [
    { t: 'h', x: ['Ce qui n’est pas noté est oublié', 'What is not recorded is forgotten', 'Kisichoandikwa kinasahaulika'] },
    { t: 'p', x: ['Sans registres, on ne sait pas si la ferme gagne ou perd de l’argent, ni quand un problème commence. Cette application **est** votre registre : quelques minutes par jour suffisent.', 'Without records, you do not know whether the farm makes or loses money, or when a problem starts. This app **is** your record book: a few minutes a day is enough.', 'Bila kuandika, hujui kama shamba linapata faida au hasara, wala tatizo linaanza lini. Programu hii **ndiyo** daftari lako: dakika chache kila siku zinatosha.'] },
    { t: 'table', head: [['Quand', 'When', 'Lini'], ['Quoi noter', 'What to record', 'Nini cha kuandika'], ['Où dans l’app', 'Where in the app', 'Wapi kwenye programu']],
      rows: [
        [['Chaque soir', 'Every evening', 'Kila jioni'], ['Œufs ramassés et cassés, aliment donné, morts', 'Eggs collected and broken, feed given, deaths', 'Mayai yaliyokusanywa na yaliyovunjika, chakula kilichotolewa, kuku waliokufa'], ['＋ Ajouter', '＋ Add', '＋ Ongeza']],
        [['À chaque vente', 'Each sale', 'Kila mauzo'], ['Client, quantité, prix, payé ou dû, moyen de paiement', 'Customer, quantity, price, paid or owed, payment method', 'Mteja, idadi, bei, amelipa au ana deni, njia ya malipo'], ['＋ → Vente', '＋ → Sale', '＋ → Mauzo']],
        [['À chaque achat', 'Each purchase', 'Kila ununuzi'], ['Aliment, vaccins, matériel, transport, salaires', 'Feed, vaccines, equipment, transport, wages', 'Chakula, chanjo, vifaa, usafiri, mishahara'], ['＋ → Dépense / Achat d’aliment', '＋ → Expense / Feed purchase', '＋ → Matumizi / Kununua chakula']],
        [['Chaque semaine', 'Every week', 'Kila wiki'], ['Prix du marché, taux du dollar', 'Market price, dollar rate', 'Bei ya sokoni, bei ya dola'], ['Prix · Réglages', 'Prices · Settings', 'Bei · Mipangilio']]
      ] },
    { t: 'h', x: ['Les chiffres qui comptent', 'The numbers that matter', 'Hesabu zilizo muhimu'] },
    { t: 'table', head: [['Chiffre', 'Number', 'Hesabu'], ['Ce qu’il dit', 'What it tells you', 'Inakuambia nini'], ['Repère', 'Benchmark', 'Kipimo']],
      rows: [
        [['% de ponte ({{hen_day|poule-jour}})', 'Lay % ({{hen_day|hen-day}})', '% ya utagaji ({{hen_day|kuku-siku}})'], ['Les poules pondent-elles bien ?', 'Are the hens laying well?', 'Kuku wanataga vizuri?'], ['Guides : plus de 90 % au pic. Petite ferme : souvent 75–85 % (estimation)', 'Guides: over 90% at peak. Small farm: often 75–85% (estimate)', 'Miongozo: zaidi ya 90% wakati wa kilele. Shamba dogo: mara nyingi 75–85% (makadirio)']],
        [['Aliment par poule et par jour', 'Feed per hen per day', 'Chakula kwa kuku mmoja kwa siku'], ['Gaspillage ? Manque ?', 'Waste? Shortage?', 'Upotevu? Upungufu?'], ['Environ 105–120 g', 'About 105–120 g', 'Karibu 105–120 g']],
        [['Coût d’un plateau', 'Cost of a tray', 'Gharama ya trei moja'], ['Le prix minimum de vente', 'The minimum selling price', 'Bei ya chini kabisa ya kuuza'], ['Doit être sous le prix de vente', 'Must be below the selling price', 'Lazima iwe chini ya bei ya kuuza']],
        [['{{mortality|Mortalité}} du mois', 'Monthly {{mortality}}', '{{mortality|Vifo}} vya mwezi'], ['Santé du lot', 'Flock health', 'Afya ya kundi'], ['Moins de 1 % par mois après le démarrage (repère courant)', 'Under 1% a month after the start (common benchmark)', 'Chini ya 1% kwa mwezi baada ya mwanzo (kipimo cha kawaida)']],
        [['Argent dû par les clients', 'Money owed by customers', 'Madeni ya wateja'], ['Risque de manquer de cash', 'Risk of running out of cash', 'Hatari ya kukosa pesa mkononi'], ['Le plus bas possible', 'As low as possible', 'Chini kadiri iwezekanavyo']]
      ] },
    { t: 'tool', href: '#/reports', x: ['📊 Voir mon rapport', '📊 See my report', '📊 Ona ripoti yangu'] },
    { t: 'h', x: ['L’argent de la ferme n’est pas l’argent de la maison', 'Farm money is not household money', 'Pesa ya shamba si pesa ya nyumbani'] },
    { t: 'ul', x: [
      ['Une **caisse** (ou un compte mobile money) **seulement pour la ferme**.', 'A **cash box** (or a mobile money account) **only for the farm**.', '**Sanduku la pesa** (au akaunti ya mobile money) **kwa ajili ya shamba tu**.'],
      ['Payez-vous un **salaire fixe** chaque mois, au lieu de prendre dans la caisse quand il manque quelque chose à la maison.', 'Pay yourself a **fixed wage** each month, instead of taking from the box whenever the house needs something.', 'Jilipe **mshahara wa kudumu** kila mwezi, badala ya kuchukua kwenye sanduku kila nyumbani kunapokosekana kitu.'],
      ['Gardez toujours une **réserve** pour au moins **2 semaines d’aliment**. Sans aliment, la ponte tombe et met des semaines à revenir.', 'Always keep a **reserve** for at least **2 weeks of feed**. Without feed, laying falls and takes weeks to come back.', 'Weka daima **akiba** ya angalau **chakula cha wiki 2**. Bila chakula, utagaji unashuka na unachukua wiki kadhaa kurudi.'],
      ['Mettez de côté chaque mois pour **le prochain lot** (voir module 16).', 'Set money aside each month for **the next flock** (see module 16).', 'Weka pesa pembeni kila mwezi kwa ajili ya **kundi lijalo** (ona somo 16).']
    ] },
    { t: 'anim', k: 'money' },
    { t: 'h', x: ['Le dollar et le franc', 'Dollars and francs', 'Dola na faranga'] },
    { t: 'p', x: ['Notez chaque montant dans la monnaie où il a été payé. L’application garde le taux du jour avec chaque enregistrement, donc les vieux totaux ne changent pas quand le taux bouge. Mettez le taux à jour dans les Réglages au moins chaque mois.', 'Record each amount in the currency it was paid in. The app saves the day’s rate with each record, so old totals do not change when the rate moves. Update the rate in Settings at least every month.', 'Andika kila kiasi kwa pesa ile ile uliyolipa nayo. Programu inahifadhi bei ya dola ya siku hiyo pamoja na kila kumbukumbu, kwa hiyo jumla za zamani hazibadiliki bei ikibadilika. Badilisha bei ya dola kwenye Mipangilio angalau kila mwezi.'] },
    { t: 'h', x: ['La routine de la semaine (15 minutes)', 'The weekly routine (15 minutes)', 'Kazi za kila wiki (dakika 15)'] },
    { t: 'anim', k: 'steps', items: [['📊', ['Ouvrir le rapport de la semaine', 'Open the week’s report', 'Fungua ripoti ya wiki']], ['📉', ['% de ponte : en hausse ou en baisse ?', 'Lay %: up or down?', '% ya utagaji: inapanda au inashuka?']], ['🌽', ['Stock d’aliment : combien de jours ?', 'Feed stock: how many days?', 'Akiba ya chakula: siku ngapi?']], ['💸', ['Relancer les clients qui doivent', 'Follow up customers who owe', 'Fuatilia wateja wenye madeni']], ['🏷️', ['Noter le prix du marché', 'Record the market price', 'Andika bei ya sokoni']], ['💾', ['Faire une sauvegarde', 'Make a backup', 'Hifadhi nakala (backup)']]] },
    { t: 'warn', x: ['Les données sont **dans le téléphone**. Si le téléphone est perdu, volé ou cassé, tout est perdu, sauf si vous avez une sauvegarde. Réglages → Sauvegarder, puis envoyez le fichier par WhatsApp ou e-mail à une personne de confiance.', 'Data lives **on the phone**. If the phone is lost, stolen or broken, everything is lost unless you have a backup. Settings → Backup, then send the file by WhatsApp or e-mail to someone you trust.', 'Kumbukumbu ziko **ndani ya simu**. Simu ikipotea, ikiibiwa au ikivunjika, kila kitu kinapotea, isipokuwa kama una nakala (backup). Mipangilio → Hifadhi nakala, kisha tuma faili kwa WhatsApp au e-mail kwa mtu unayemwamini.'] },
    { t: 'tool', href: '#/settings', x: ['💾 Faire une sauvegarde', '💾 Make a backup', '💾 Hifadhi nakala (backup)'] }
  ],
  tips: [
    ['Notez les œufs le soir, à la même heure, avant de rentrer.', 'Record eggs in the evening, at the same time, before going home.', 'Andika mayai jioni, saa ile ile, kabla ya kurudi nyumbani.'],
    ['Gardez les reçus de l’agrovet et du vendeur d’aliment dans une enveloppe par mois.', 'Keep receipts from the agrovet and feed seller in one envelope per month.', 'Weka risiti za agrovet na za muuzaji wa chakula katika bahasha moja kwa kila mwezi.']
  ],
  mistakes: [
    ['Tout noter « plus tard » et oublier.', 'Recording everything “later” and forgetting.', 'Kuandika kila kitu “baadaye” na kusahau.'],
    ['Mélanger l’argent de la ferme et de la maison.', 'Mixing farm money and household money.', 'Kuchanganya pesa ya shamba na pesa ya nyumbani.'],
    ['Dépenser tout le bénéfice et ne pas avoir d’argent pour l’aliment.', 'Spending all the profit and having no money left for feed.', 'Kutumia faida yote na kukosa pesa ya chakula.'],
    ['Ne jamais faire de sauvegarde.', 'Never making a backup.', 'Kutohifadhi nakala (backup) hata mara moja.']
  ],
  checklist: [
    ['Je note œufs, aliment et morts chaque soir', 'I record eggs, feed and deaths every evening', 'Ninaandika mayai, chakula na vifo kila jioni'],
    ['La ferme a sa propre caisse', 'The farm has its own cash box', 'Shamba lina sanduku lake la pesa'],
    ['J’ai une réserve pour 2 semaines d’aliment', 'I have a reserve for 2 weeks of feed', 'Nina akiba ya chakula cha wiki 2'],
    ['Je regarde le rapport chaque semaine', 'I look at the report every week', 'Ninaangalia ripoti kila wiki'],
    ['J’ai fait une sauvegarde cette semaine', 'I made a backup this week', 'Nimehifadhi nakala (backup) wiki hii']
  ],
  quiz: [
    { q: ['Pourquoi garder une réserve d’argent pour l’aliment ?', 'Why keep a cash reserve for feed?', 'Kwa nini kuweka akiba ya pesa kwa ajili ya chakula?'], a: [['Sans aliment, la ponte chute pour des semaines', 'Without feed, laying drops for weeks', 'Bila chakula, utagaji unashuka kwa wiki kadhaa'], ['Pour acheter des poules en plus', 'To buy extra hens', 'Kununua kuku zaidi']], c: 0,
      why: ['Un manque d’aliment de quelques jours peut coûter des semaines d’œufs.', 'A few days without feed can cost weeks of eggs.', 'Siku chache bila chakula zinaweza kukupotezea mayai ya wiki kadhaa.'] },
    { q: ['Le téléphone est perdu. Sans sauvegarde…', 'The phone is lost. Without a backup…', 'Simu imepotea. Bila nakala (backup)…'], a: [['les données reviennent seules', 'the data comes back by itself', 'kumbukumbu zinarudi zenyewe'], ['tout est perdu', 'everything is lost', 'kila kitu kimepotea']], c: 1,
      why: ['Les données sont seulement dans le téléphone : sauvegardez et envoyez le fichier.', 'Data is only on the phone: back up and send the file.', 'Kumbukumbu ziko ndani ya simu tu: hifadhi nakala na utume faili.'] },
    { q: ['La meilleure façon de se payer :', 'The best way to pay yourself:', 'Njia bora ya kujilipa:'], a: [['un salaire fixe chaque mois', 'a fixed wage each month', 'mshahara wa kudumu kila mwezi'], ['prendre dans la caisse quand il faut', 'take from the box when needed', 'kuchukua kwenye sanduku inapohitajika']], c: 0,
      why: ['Ainsi on sait ce que la ferme gagne vraiment, et la caisse ne se vide pas.', 'That way you know what the farm really earns, and the box does not empty.', 'Hivyo unajua shamba linapata kiasi gani kweli, na sanduku halibaki tupu.'] }
  ],
  sources: [SRC.fao2004, SRC.isa, SRC.lohmann, SRC.hyline, SRC.reach]
};

LESSONS[16] = {
  min: 10,
  goals: [
    ['Savoir quand arrêter un lot', 'Knowing when to end a flock', 'Kujua wakati wa kumaliza kundi'],
    ['Vendre les poules de réforme', 'Selling spent hens', 'Kuuza kuku waliomaliza kutaga'],
    ['Vendre ou utiliser le fumier', 'Selling or using manure', 'Kuuza au kutumia mbolea ya kuku'],
    ['Préparer le lot suivant', 'Preparing the next flock', 'Kutayarisha kundi lijalo']
  ],
  body: [
    { t: 'h', x: ['La ponte baisse avec l’âge', 'Laying falls with age', 'Utagaji unashuka kadiri umri unavyoongezeka'] },
    { t: 'anim', k: 'layingcurve', cap: ['Après le pic (vers 25–30 semaines), la ponte baisse doucement chaque semaine. Les coquilles deviennent aussi plus fines.', 'After the peak (around 25–30 weeks), laying falls slowly every week. Shells also get thinner.', 'Baada ya kilele (karibu wiki 25–30), utagaji unashuka polepole kila wiki. Maganda ya mayai pia yanakuwa membamba zaidi.'] },
    { t: 'p', x: ['Un lot de pondeuses hybrides est souvent gardé jusqu’à **72–80 semaines** d’âge (environ 13–15 mois de ponte). Mais le bon moment dépend de **vos chiffres** : on arrête quand les œufs ne paient plus l’aliment et les autres frais.', 'A flock of hybrid layers is often kept to **72–80 weeks** of age (about 13–15 months of lay). But the right time depends on **your numbers**: stop when eggs no longer pay for feed and other costs.', 'Kundi la kuku wa mayai wa kisasa (hybrid) mara nyingi linafugwa hadi umri wa **wiki 72–80** (karibu miezi 13–15 ya kutaga). Lakini wakati unaofaa unategemea **hesabu zako**: maliza wakati mayai hayalipi tena chakula na gharama nyingine.'] },
    { t: 'calc', k: 'keepsell' },
    { t: 'h', x: ['Retirer les mauvaises pondeuses en cours de route', 'Removing poor layers along the way', 'Kuondoa kuku wasiotaga vizuri njiani'] },
    { t: 'p', x: ['Pas besoin d’attendre la fin du lot : chaque mois, retirez ({{culling|réforme}}) les poules qui ne pondent pas (crête petite et pâle, cloaque sec et serré, os du bassin rapprochés — voir module 7). Elles mangent sans rien rapporter.', 'No need to wait for the end: every month, remove ({{culling}}) hens that do not lay (small pale comb, dry tight vent, pelvic bones close together — see module 7). They eat without paying back.', 'Hakuna haja ya kungoja mwisho wa kundi: kila mwezi, ondoa ({{culling|kuchagua na kuondoa}}) kuku wasiotaga (kilemba kidogo na cheupe, tundu la nyuma kavu na lililobana, mifupa ya nyonga iliyokaribiana — ona somo 7). Wanakula bila kuleta faida.'] },
    { t: 'h', x: ['Vendre les poules de réforme', 'Selling spent hens', 'Kuuza kuku waliomaliza kutaga'] },
    { t: 'ul', x: [
      ['Les {{spent_hen|poules de réforme}} se vendent pour la viande (bouillon, sauce). Cherchez les acheteurs **2–3 mois avant** : restaurants, revendeurs, voisins.', '{{spent_hen|Spent hens}} are sold for meat (soup, stew). Look for buyers **2–3 months ahead**: restaurants, traders, neighbours.', '{{spent_hen|Kuku waliomaliza kutaga}} wanauzwa kwa nyama (supu, mchuzi). Tafuta wanunuzi **miezi 2–3 kabla**: mahoteli ya chakula, wachuuzi, majirani.'],
      ['Vérifiez qu’**aucun délai d’attente** n’est en cours (médicament récent).', 'Check that **no withdrawal period** is running (recent medicine).', 'Hakikisha kwamba **hakuna muda wa kusubiri** baada ya dawa unaoendelea (dawa ya hivi karibuni).'],
      ['Vendez le lot **en une fois** si possible, puis nettoyez (module 9). C’est le {{all_in|tout plein, tout vide}}.', 'Sell the flock **all at once** if possible, then clean (module 9). That is {{all_in}}.', 'Uza kundi **lote kwa mara moja** ikiwezekana, kisha safisha (somo 9). Hiyo ndiyo {{all_in|wote ndani, wote nje}}.'],
      ['Transport : cages aérées, pas trop serrées, tôt le matin. Notez la vente dans l’application (produit « poules »).', 'Transport: airy crates, not too crowded, early morning. Record the sale in the app (item “hens”).', 'Usafiri: vizimba vyenye hewa, visivyobanwa sana, asubuhi mapema. Andika mauzo kwenye programu (bidhaa “kuku”).']
    ] },
    { t: 'warn', x: ['Ne vendez **jamais** des oiseaux malades ou morts. Cela propage les maladies et met en danger les gens.', '**Never** sell sick or dead birds. It spreads disease and puts people at risk.', 'Usiuze **kamwe** kuku wagonjwa au waliokufa. Hii inaeneza magonjwa na kuhatarisha watu.'] },
    { t: 'h', x: ['Le fumier : un deuxième revenu', 'Manure: a second income', 'Mbolea ya kuku: mapato ya pili'] },
    { t: 'p', x: ['Le {{manure|fumier}} de poule (fientes + litière) est un très bon engrais. Au Sud-Kivu, beaucoup de cultivateurs (légumes, bananiers, haricots, maïs) en cherchent.', 'Chicken {{manure}} (droppings + litter) is a very good fertiliser. In South Kivu, many growers (vegetables, bananas, beans, maize) look for it.', '{{manure|Mbolea}} ya kuku (mavi + matandiko) ni mbolea nzuri sana. Kivu ya Kusini, wakulima wengi (mboga, ndizi, maharagwe, mahindi) wanaitafuta.'] },
    { t: 'anim', k: 'steps', items: [['🧹', ['Sortir la litière au nettoyage', 'Take out litter at cleaning', 'Toa matandiko wakati wa kusafisha']], ['⛰️', ['Tas couvert (bâche), loin du poulailler', 'Covered heap (tarp), away from the house', 'Rundo lililofunikwa (turubai), mbali na banda']], ['⏳', ['Laisser composter 2–3 mois', 'Let it compost 2–3 months', 'Acha ioze miezi 2–3']], ['💰', ['Vendre en sacs ou utiliser au champ', 'Sell in sacks or use in the field', 'Uza kwa magunia au tumia shambani']]] },
    { t: 'ul', x: [
      ['Le fumier **frais** est trop fort et peut brûler les plantes : il faut le {{compost|composter}} avant.', '**Fresh** manure is too strong and can burn plants: {{compost}} it first.', 'Mbolea **mbichi** ina nguvu sana na inaweza kuchoma mimea: {{compost|iozeshe}} kwanza.'],
      ['Gardez le tas **loin** du poulailler et des puits, couvert contre la pluie (sinon il perd sa force et attire les mouches).', 'Keep the heap **far** from the house and wells, covered against rain (otherwise it loses its strength and attracts flies).', 'Weka rundo **mbali** na banda na visima, likiwa limefunikwa dhidi ya mvua (la sivyo linapoteza nguvu na kuvutia nzi).'],
      ['Notez la vente du fumier dans l’application (produit « fumier »).', 'Record manure sales in the app (item “manure”).', 'Andika mauzo ya mbolea kwenye programu (bidhaa “mbolea”).']
    ] },
    { t: 'h', x: ['Préparer le lot suivant', 'Preparing the next flock', 'Kutayarisha kundi lijalo'] },
    { t: 'ol', x: [
      ['**6 mois avant** la fin : réservez les poulettes ou poussins (le couvoir a une liste d’attente).', '**6 months before** the end: book the pullets or chicks (the hatchery has a waiting list).', '**Miezi 6 kabla** ya mwisho: agiza mapema vijike au vifaranga (kituo cha kutotolesha kina orodha ya kusubiri).'],
      ['Mettez de côté l’argent du nouveau lot chaque mois (estimez-le avec le planificateur).', 'Save the money for the new flock every month (estimate it with the planner).', 'Weka akiba ya pesa ya kundi jipya kila mwezi (ikadirie kwa mpangaji).'],
      ['Après la vente : grand nettoyage + 2 semaines de vide sanitaire (module 9).', 'After the sale: big clean + 2 weeks rest period (module 9).', 'Baada ya mauzo: usafi mkubwa + wiki 2 za banda kukaa tupu (somo 9).'],
      ['Prévenez vos clients du trou dans les livraisons — ou évitez-le avec des lots décalés (module 17).', 'Warn customers about the gap in deliveries — or avoid it with staggered flocks (module 17).', 'Waonye wateja kuhusu pengo katika usambazaji — au liepuke kwa makundi ya kupishana (somo 17).']
    ] },
    { t: 'tool', href: '#/plan', x: ['🧮 Planificateur : coût d’un nouveau lot', '🧮 Planner: cost of a new flock', '🧮 Mpangaji: gharama ya kundi jipya'] }
  ],
  tips: [
    ['Pesez quelques poules avant la vente : vous saurez mieux discuter le prix.', 'Weigh a few hens before the sale: you will negotiate the price better.', 'Pima uzito wa kuku wachache kabla ya kuuza: utajadili bei vizuri zaidi.'],
    ['Des sacs de fumier bien secs et propres se vendent mieux.', 'Dry, clean sacks of manure sell better.', 'Magunia ya mbolea iliyokauka na safi yanauzika vizuri zaidi.']
  ],
  mistakes: [
    ['Garder des poules qui ne pondent plus « parce qu’elles sont encore vivantes ».', 'Keeping hens that no longer lay “because they are still alive”.', 'Kuendelea kufuga kuku wasiotaga tena “kwa sababu bado wako hai”.'],
    ['Mettre le nouveau lot avec les vieilles poules.', 'Putting the new flock in with the old hens.', 'Kuweka kundi jipya pamoja na kuku wazee.'],
    ['Ne pas avoir d’argent pour le lot suivant.', 'Having no money for the next flock.', 'Kukosa pesa ya kundi lijalo.'],
    ['Mettre du fumier frais sur les plantes.', 'Putting fresh manure on plants.', 'Kuweka mbolea mbichi kwenye mimea.']
  ],
  checklist: [
    ['Je retire les poules qui ne pondent pas chaque mois', 'I remove non-laying hens every month', 'Ninaondoa kuku wasiotaga kila mwezi'],
    ['Je sais à qui vendre les poules de réforme', 'I know who will buy the spent hens', 'Ninajua nani atanunua kuku waliomaliza kutaga'],
    ['Le fumier est stocké couvert, loin du poulailler', 'Manure is stored covered, away from the house', 'Mbolea imehifadhiwa ikiwa imefunikwa, mbali na banda'],
    ['J’ai réservé le prochain lot', 'I have booked the next flock', 'Nimeagiza kundi lijalo'],
    ['J’économise pour le prochain lot', 'I am saving for the next flock', 'Ninaweka akiba kwa ajili ya kundi lijalo']
  ],
  quiz: [
    { q: ['Quand arrêter un lot ?', 'When should a flock be ended?', 'Kundi linapaswa kumalizwa lini?'], a: [['Quand les œufs ne paient plus l’aliment et les frais', 'When eggs no longer pay for feed and costs', 'Wakati mayai hayalipi tena chakula na gharama'], ['Quand toutes les poules sont mortes', 'When all the hens are dead', 'Wakati kuku wote wamekufa']], c: 0,
      why: ['C’est une décision de chiffres : comparez l’argent des œufs et les coûts.', 'It is a numbers decision: compare egg money and costs.', 'Ni uamuzi wa hesabu: linganisha pesa ya mayai na gharama.'] },
    { q: ['Le fumier frais sur les légumes…', 'Fresh manure on vegetables…', 'Mbolea mbichi kwenye mboga…'], a: [['est parfait', 'is perfect', 'ni nzuri kabisa'], ['peut brûler les plantes : composter d’abord', 'can burn plants: compost it first', 'inaweza kuchoma mimea: iozeshe kwanza']], c: 1,
      why: ['Après 2–3 mois en tas couvert, il est plus doux et plus sûr.', 'After 2–3 months in a covered heap, it is gentler and safer.', 'Baada ya miezi 2–3 katika rundo lililofunikwa, inakuwa laini zaidi na salama zaidi.'] },
    { q: ['Quand réserver le prochain lot ?', 'When to book the next flock?', 'Uagize kundi lijalo lini?'], a: [['Le jour où on vend les vieilles poules', 'The day the old hens are sold', 'Siku kuku wazee wanauzwa'], ['Environ 6 mois avant', 'About 6 months before', 'Karibu miezi 6 kabla']], c: 1,
      why: ['Les couvoirs ont des listes d’attente, et il faut aussi réunir l’argent.', 'Hatcheries have waiting lists, and you also need to gather the money.', 'Vituo vya kutotolesha vina orodha za kusubiri, na pia unahitaji kukusanya pesa.'] }
  ],
  sources: [SRC.isa, SRC.lohmann, SRC.hyline, SRC.fao2004, SRC.manure]
};

LESSONS[17] = {
  min: 10,
  goals: [
    ['Quand grandir (et quand attendre)', 'When to grow (and when to wait)', 'Wakati wa kukua (na wakati wa kungoja)'],
    ['Des lots décalés pour avoir des œufs toute l’année', 'Staggered flocks for eggs all year', 'Makundi ya kupishana ili kupata mayai mwaka mzima'],
    ['Financer la croissance sans se mettre en danger', 'Funding growth without taking big risks', 'Kugharimia ukuaji bila kujiweka hatarini']
  ],
  body: [
    { t: 'h', x: ['D’abord réussir un lot', 'First, succeed with one flock', 'Kwanza, fanikiwa na kundi moja'] },
    { t: 'p', x: ['Grandir trop vite est une des causes d’échec les plus courantes. Avant d’ajouter des poules, vérifiez :', 'Growing too fast is one of the most common causes of failure. Before adding hens, check:', 'Kukua haraka sana ni moja ya sababu za kawaida za kushindwa. Kabla ya kuongeza kuku, hakikisha:'] },
    { t: 'ul', x: [
      ['**6 mois** de bénéfice régulier dans les rapports.', '**6 months** of steady profit in the reports.', '**Miezi 6** ya faida ya kudumu kwenye ripoti.'],
      ['Une mortalité basse et une bonne ponte (module 15).', 'Low mortality and good laying (module 15).', 'Vifo vichache na utagaji mzuri (somo 15).'],
      ['**Assez de clients** pour plus d’œufs. Trouvez les clients **avant** les poules.', '**Enough customers** for more eggs. Find the customers **before** the hens.', '**Wateja wa kutosha** kwa mayai zaidi. Tafuta wateja **kabla** ya kuku.'],
      ['L’argent du **prochain lot** est déjà de côté.', 'The money for the **next flock** is already set aside.', 'Pesa ya **kundi lijalo** tayari imewekwa pembeni.']
    ] },
    { t: 'h', x: ['Les lots décalés', 'Staggered flocks', 'Makundi ya kupishana'] },
    { t: 'p', x: ['Avec un seul lot, il y a un **trou** : plus d’œufs pendant le nettoyage, et peu d’œufs au début de la ponte. Les clients partent ailleurs. Avec {{staggered|des lots décalés}} (par exemple un nouveau lot tous les 6–8 mois, dans un **deuxième poulailler**), il y a toujours des poules qui pondent.', 'With a single flock there is a **gap**: no eggs during the clean-out, and few eggs at the start of lay. Customers go elsewhere. With {{staggered|staggered flocks}} (for example a new flock every 6–8 months, in a **second house**), there are always hens laying.', 'Ukiwa na kundi moja tu kuna **pengo**: hakuna mayai wakati wa kusafisha, na mayai machache mwanzoni mwa utagaji. Wateja wanaenda kwingine. Ukiwa na {{staggered|makundi ya kupishana}} (kwa mfano kundi jipya kila miezi 6–8, katika **banda la pili**), daima kuna kuku wanaotaga.'] },
    { t: 'anim', k: 'stagger' },
    { t: 'warn', x: ['Deux âges = deux poulaillers séparés, et on visite toujours les plus jeunes en premier (module 10). Ne mélangez jamais des lots d’âges différents.', 'Two ages = two separate houses, and always visit the youngest first (module 10). Never mix flocks of different ages.', 'Umri mbili = mabanda mawili tofauti, na daima tembelea wadogo kwanza (somo 10). Usichanganye kamwe makundi ya umri tofauti.'] },
    { t: 'h', x: ['Les façons de grandir', 'Ways to grow', 'Njia za kukua'] },
    { t: 'table', head: [['Idée', 'Idea', 'Wazo'], ['Pour', 'For', 'Faida'], ['Contre', 'Against', 'Hasara']],
      rows: [
        [['Un 2ᵉ poulailler, lots décalés', 'A 2nd house, staggered flocks', 'Banda la 2, makundi ya kupishana'], ['Œufs toute l’année, clients fidèles', 'Eggs all year, loyal customers', 'Mayai mwaka mzima, wateja waaminifu'], ['Il faut construire et plus de travail', 'Needs building and more work', 'Inahitaji kujenga na kazi zaidi']],
        [['Élever ses propres poulettes', 'Raising your own pullets', 'Kulea vijike wako mwenyewe'], ['Moins cher que les poulettes prêtes', 'Cheaper than point-of-lay pullets', 'Bei nafuu kuliko vijike walio tayari kutaga'], ['5 mois sans œufs, plus de risques (module 5–6)', '5 months without eggs, more risk (modules 5–6)', 'Miezi 5 bila mayai, hatari zaidi (masomo 5–6)']],
        [['Vendre le fumier et les réformes', 'Selling manure and spent hens', 'Kuuza mbolea na kuku waliomaliza kutaga'], ['Revenu en plus sans nouvelle poule', 'Extra income without new hens', 'Mapato zaidi bila kuku wapya'], ['Il faut trouver les acheteurs', 'You need to find buyers', 'Unahitaji kutafuta wanunuzi']],
        [['Livrer plus loin (hôtels, ville)', 'Delivering further (hotels, town)', 'Kupeleka mbali zaidi (hoteli, mjini)'], ['Meilleurs prix', 'Better prices', 'Bei nzuri zaidi'], ['Transport, œufs cassés, sécurité', 'Transport, broken eggs, security', 'Usafiri, mayai yanayovunjika, usalama']]
      ] },
    { t: 'h', x: ['Financer sans danger', 'Funding safely', 'Kugharimia bila hatari'] },
    { t: 'ul', x: [
      ['**Réinvestir le bénéfice** est la façon la plus sûre de grandir.', '**Reinvesting profit** is the safest way to grow.', '**Kuwekeza tena faida** ni njia salama zaidi ya kukua.'],
      ['Les groupes d’épargne ({{vsla|AVEC / VSLA}}, mutuelles) sont courants au Sud-Kivu : petites sommes, entre personnes qui se connaissent.', 'Savings groups ({{vsla|AVEC / VSLA}}, mutuals) are common in South Kivu: small sums, among people who know each other.', 'Vikundi vya akiba ({{vsla|AVEC / VSLA}}, mutuelle) ni vya kawaida Kivu ya Kusini: kiasi kidogo cha pesa, kati ya watu wanaojuana.'],
      ['Un prêt doit pouvoir être remboursé **même si la ponte baisse** pendant 2 mois. Calculez avec le planificateur et le mode « Projets ».', 'A loan must be repayable **even if laying drops** for 2 months. Calculate with the planner and the Projects screen.', 'Mkopo lazima uweze kulipwa **hata kama utagaji unashuka** kwa miezi 2. Hesabu kwa mpangaji na ukurasa wa Miradi.'],
      ['Grandissez par **petites étapes** (par exemple +100 à +200 poules à la fois).', 'Grow in **small steps** (for example +100 to +200 hens at a time).', 'Kua kwa **hatua ndogo** (kwa mfano kuku +100 hadi +200 kwa wakati mmoja).']
    ] },
    { t: 'local', x: ['Avec l’insécurité dans la région, ne mettez pas tout votre argent au même endroit au même moment. Plusieurs petits lots et un peu d’épargne en mobile money réduisent le risque de tout perdre d’un coup.', 'With insecurity in the region, do not put all your money in one place at one time. Several smaller flocks and some savings in mobile money lower the risk of losing everything at once.', 'Kwa sababu ya ukosefu wa usalama katika eneo hili, usiweke pesa yako yote mahali pamoja kwa wakati mmoja. Makundi madogo kadhaa na akiba kidogo kwenye mobile money vinapunguza hatari ya kupoteza kila kitu kwa mara moja.'] },
    { t: 'tool', href: '#/projects', x: ['🎯 Mes projets', '🎯 My projects', '🎯 Miradi yangu'] },
    { t: 'tool', href: '#/plan', x: ['🧮 Planificateur', '🧮 Planner', '🧮 Mpangaji'] },
    { t: 'h', x: ['Embaucher de l’aide', 'Hiring help', 'Kuajiri msaidizi'] },
    { t: 'p', x: ['Au-delà de 500 poules environ, une seule personne a du mal à tout faire. Un ouvrier doit être formé à la biosécurité (pas de poules chez lui, bottes réservées) et noter ses tâches. L’application garde la liste des tâches du jour.', 'Above about 500 hens, one person struggles to do everything. A worker must be trained in biosecurity (no chickens at home, farm boots) and record their tasks. The app keeps the daily task list.', 'Zaidi ya kuku 500 hivi, mtu mmoja anapata shida kufanya kila kitu. Mfanyakazi lazima afundishwe kinga ya magonjwa (asifuge kuku nyumbani kwake, buti za shamba tu) na aandike kazi zake. Programu inahifadhi orodha ya kazi za kila siku.'] }
  ],
  tips: [
    ['Visitez une ferme qui a déjà grandi et demandez ses erreurs.', 'Visit a farm that has already grown and ask about their mistakes.', 'Tembelea shamba ambalo tayari limekua na uulize kuhusu makosa yao.'],
    ['Écrivez votre objectif dans « Projets » : nombre de poules, date, argent à réunir.', 'Write your goal in “Projects”: number of hens, date, money to gather.', 'Andika lengo lako kwenye “Miradi”: idadi ya kuku, tarehe, pesa ya kukusanya.']
  ],
  mistakes: [
    ['Doubler le nombre de poules avant d’avoir réussi un lot.', 'Doubling the number of hens before succeeding with one flock.', 'Kuongeza kuku mara mbili kabla ya kufanikiwa na kundi moja.'],
    ['Emprunter sans savoir comment rembourser si la ponte baisse.', 'Borrowing without knowing how to repay if laying drops.', 'Kukopa bila kujua utalipaje utagaji ukishuka.'],
    ['Ajouter des poules sans avoir les clients.', 'Adding hens without having the customers.', 'Kuongeza kuku bila kuwa na wateja.'],
    ['Mettre deux âges dans le même poulailler.', 'Putting two ages in the same house.', 'Kuweka kuku wa umri mbili katika banda moja.']
  ],
  checklist: [
    ['J’ai 6 mois de bénéfice régulier', 'I have 6 months of steady profit', 'Nina miezi 6 ya faida ya kudumu'],
    ['J’ai les clients pour plus d’œufs', 'I have the customers for more eggs', 'Nina wateja kwa mayai zaidi'],
    ['Mon projet de croissance est écrit dans l’app', 'My growth project is written in the app', 'Mradi wangu wa kukua umeandikwa kwenye programu'],
    ['J’ai calculé le remboursement si la ponte baisse', 'I have worked out repayment if laying drops', 'Nimehesabu jinsi ya kulipa deni utagaji ukishuka']
  ],
  quiz: [
    { q: ['Pourquoi des lots décalés ?', 'Why staggered flocks?', 'Kwa nini makundi ya kupishana?'], a: [['Pour avoir des œufs toute l’année', 'To have eggs all year', 'Kupata mayai mwaka mzima'], ['Pour mélanger les âges', 'To mix ages', 'Kuchanganya umri']], c: 0,
      why: ['Un lot pond pendant que l’autre démarre ou est vendu ; les clients restent.', 'One flock lays while the other starts or is sold; customers stay.', 'Kundi moja linataga wakati lingine linaanza au linauzwa; wateja wanabaki.'] },
    { q: ['Avant d’ajouter des poules, il faut d’abord…', 'Before adding hens, you first need…', 'Kabla ya kuongeza kuku, kwanza unahitaji…'], a: [['les clients pour les œufs en plus', 'the customers for the extra eggs', 'wateja kwa mayai ya ziada'], ['un plus gros camion', 'a bigger truck', 'gari kubwa zaidi']], c: 0,
      why: ['Des œufs sans acheteur deviennent une perte.', 'Eggs with no buyer become a loss.', 'Mayai yasiyo na mnunuzi yanakuwa hasara.'] },
    { q: ['La façon la plus sûre de financer la croissance :', 'The safest way to fund growth:', 'Njia salama zaidi ya kugharimia ukuaji:'], a: [['un gros prêt', 'a big loan', 'mkopo mkubwa'], ['réinvestir le bénéfice, par petites étapes', 'reinvest profit, in small steps', 'kuwekeza tena faida, kwa hatua ndogo']], c: 1,
      why: ['Moins de risque si la ponte baisse ou si la sécurité se dégrade.', 'Less risk if laying drops or security gets worse.', 'Hatari ndogo zaidi utagaji ukishuka au usalama ukizidi kuharibika.'] }
  ],
  sources: [SRC.fao2004, SRC.faoPDR, SRC.vsla, SRC.bukavu]
};
