/* Course modules 15–17. Every text is [français, English]. */
SRC.vsla = 'CARE / VSL Associates. Village Savings and Loan Associations (VSLA / AVEC) – programme guide. vsla.net';
SRC.manure = 'FAO (2013). Poultry Development Review – Poultry manure as fertiliser (chapter on environmental issues).';

LESSONS[15] = {
  min: 11,
  goals: [
    ['Pourquoi tout noter', 'Why record everything'],
    ['Les chiffres qui comptent', 'The numbers that matter'],
    ['Séparer l’argent de la ferme et de la maison', 'Keeping farm money and household money apart'],
    ['La routine de la semaine', 'The weekly routine']
  ],
  body: [
    { t: 'h', x: ['Ce qui n’est pas noté est oublié', 'What is not recorded is forgotten'] },
    { t: 'p', x: ['Sans registres, on ne sait pas si la ferme gagne ou perd de l’argent, ni quand un problème commence. Cette application **est** votre registre : quelques minutes par jour suffisent.', 'Without records, you do not know whether the farm makes or loses money, or when a problem starts. This app **is** your record book: a few minutes a day is enough.'] },
    { t: 'table', head: [['Quand', 'When'], ['Quoi noter', 'What to record'], ['Où dans l’app', 'Where in the app']],
      rows: [
        [['Chaque soir', 'Every evening'], ['Œufs ramassés et cassés, aliment donné, morts', 'Eggs collected and broken, feed given, deaths'], ['＋ Ajouter', '＋ Add']],
        [['À chaque vente', 'Each sale'], ['Client, quantité, prix, payé ou dû, moyen de paiement', 'Customer, quantity, price, paid or owed, payment method'], ['＋ → Vente', '＋ → Sale']],
        [['À chaque achat', 'Each purchase'], ['Aliment, vaccins, matériel, transport, salaires', 'Feed, vaccines, equipment, transport, wages'], ['＋ → Dépense / Achat d’aliment', '＋ → Expense / Feed purchase']],
        [['Chaque semaine', 'Every week'], ['Prix du marché, taux du dollar', 'Market price, dollar rate'], ['Prix · Réglages', 'Prices · Settings']]
      ] },
    { t: 'h', x: ['Les chiffres qui comptent', 'The numbers that matter'] },
    { t: 'table', head: [['Chiffre', 'Number'], ['Ce qu’il dit', 'What it tells you'], ['Repère', 'Benchmark']],
      rows: [
        [['% de ponte ({{hen_day|poule-jour}})', 'Lay % ({{hen_day|hen-day}})'], ['Les poules pondent-elles bien ?', 'Are the hens laying well?'], ['Guides : plus de 90 % au pic. Petite ferme : souvent 75–85 % (estimation)', 'Guides: over 90% at peak. Small farm: often 75–85% (estimate)']],
        [['Aliment par poule et par jour', 'Feed per hen per day'], ['Gaspillage ? Manque ?', 'Waste? Shortage?'], ['Environ 105–120 g', 'About 105–120 g']],
        [['Coût d’un plateau', 'Cost of a tray'], ['Le prix minimum de vente', 'The minimum selling price'], ['Doit être sous le prix de vente', 'Must be below the selling price']],
        [['{{mortality|Mortalité}} du mois', 'Monthly {{mortality}}'], ['Santé du lot', 'Flock health'], ['Moins de 1 % par mois après le démarrage (repère courant)', 'Under 1% a month after the start (common benchmark)']],
        [['Argent dû par les clients', 'Money owed by customers'], ['Risque de manquer de cash', 'Risk of running out of cash'], ['Le plus bas possible', 'As low as possible']]
      ] },
    { t: 'tool', href: '#/reports', x: ['📊 Voir mon rapport', '📊 See my report'] },
    { t: 'h', x: ['L’argent de la ferme n’est pas l’argent de la maison', 'Farm money is not household money'] },
    { t: 'ul', x: [
      ['Une **caisse** (ou un compte mobile money) **seulement pour la ferme**.', 'A **cash box** (or a mobile money account) **only for the farm**.'],
      ['Payez-vous un **salaire fixe** chaque mois, au lieu de prendre dans la caisse quand il manque quelque chose à la maison.', 'Pay yourself a **fixed wage** each month, instead of taking from the box whenever the house needs something.'],
      ['Gardez toujours une **réserve** pour au moins **2 semaines d’aliment**. Sans aliment, la ponte tombe et met des semaines à revenir.', 'Always keep a **reserve** for at least **2 weeks of feed**. Without feed, laying falls and takes weeks to come back.'],
      ['Mettez de côté chaque mois pour **le prochain lot** (voir module 16).', 'Set money aside each month for **the next flock** (see module 16).']
    ] },
    { t: 'anim', k: 'money' },
    { t: 'h', x: ['Le dollar et le franc', 'Dollars and francs'] },
    { t: 'p', x: ['Notez chaque montant dans la monnaie où il a été payé. L’application garde le taux du jour avec chaque enregistrement, donc les vieux totaux ne changent pas quand le taux bouge. Mettez le taux à jour dans les Réglages au moins chaque mois.', 'Record each amount in the currency it was paid in. The app saves the day’s rate with each record, so old totals do not change when the rate moves. Update the rate in Settings at least every month.'] },
    { t: 'h', x: ['La routine de la semaine (15 minutes)', 'The weekly routine (15 minutes)'] },
    { t: 'anim', k: 'steps', items: [['📊', ['Ouvrir le rapport de la semaine', 'Open the week’s report']], ['📉', ['% de ponte : en hausse ou en baisse ?', 'Lay %: up or down?']], ['🌽', ['Stock d’aliment : combien de jours ?', 'Feed stock: how many days?']], ['💸', ['Relancer les clients qui doivent', 'Follow up customers who owe']], ['🏷️', ['Noter le prix du marché', 'Record the market price']], ['💾', ['Faire une sauvegarde', 'Make a backup']]] },
    { t: 'warn', x: ['Les données sont **dans le téléphone**. Si le téléphone est perdu, volé ou cassé, tout est perdu, sauf si vous avez une sauvegarde. Réglages → Sauvegarder, puis envoyez le fichier par WhatsApp ou e-mail à une personne de confiance.', 'Data lives **on the phone**. If the phone is lost, stolen or broken, everything is lost unless you have a backup. Settings → Backup, then send the file by WhatsApp or e-mail to someone you trust.'] },
    { t: 'tool', href: '#/settings', x: ['💾 Faire une sauvegarde', '💾 Make a backup'] }
  ],
  tips: [
    ['Notez les œufs le soir, à la même heure, avant de rentrer.', 'Record eggs in the evening, at the same time, before going home.'],
    ['Gardez les reçus de l’agrovet et du vendeur d’aliment dans une enveloppe par mois.', 'Keep receipts from the agrovet and feed seller in one envelope per month.']
  ],
  mistakes: [
    ['Tout noter « plus tard » et oublier.', 'Recording everything “later” and forgetting.'],
    ['Mélanger l’argent de la ferme et de la maison.', 'Mixing farm money and household money.'],
    ['Dépenser tout le bénéfice et ne pas avoir d’argent pour l’aliment.', 'Spending all the profit and having no money left for feed.'],
    ['Ne jamais faire de sauvegarde.', 'Never making a backup.']
  ],
  checklist: [
    ['Je note œufs, aliment et morts chaque soir', 'I record eggs, feed and deaths every evening'],
    ['La ferme a sa propre caisse', 'The farm has its own cash box'],
    ['J’ai une réserve pour 2 semaines d’aliment', 'I have a reserve for 2 weeks of feed'],
    ['Je regarde le rapport chaque semaine', 'I look at the report every week'],
    ['J’ai fait une sauvegarde cette semaine', 'I made a backup this week']
  ],
  quiz: [
    { q: ['Pourquoi garder une réserve d’argent pour l’aliment ?', 'Why keep a cash reserve for feed?'], a: [['Sans aliment, la ponte chute pour des semaines', 'Without feed, laying drops for weeks'], ['Pour acheter des poules en plus', 'To buy extra hens']], c: 0,
      why: ['Un manque d’aliment de quelques jours peut coûter des semaines d’œufs.', 'A few days without feed can cost weeks of eggs.'] },
    { q: ['Le téléphone est perdu. Sans sauvegarde…', 'The phone is lost. Without a backup…'], a: [['les données reviennent seules', 'the data comes back by itself'], ['tout est perdu', 'everything is lost']], c: 1,
      why: ['Les données sont seulement dans le téléphone : sauvegardez et envoyez le fichier.', 'Data is only on the phone: back up and send the file.'] },
    { q: ['La meilleure façon de se payer :', 'The best way to pay yourself:'], a: [['un salaire fixe chaque mois', 'a fixed wage each month'], ['prendre dans la caisse quand il faut', 'take from the box when needed']], c: 0,
      why: ['Ainsi on sait ce que la ferme gagne vraiment, et la caisse ne se vide pas.', 'That way you know what the farm really earns, and the box does not empty.'] }
  ],
  sources: [SRC.fao2004, SRC.isa, SRC.lohmann, SRC.hyline, SRC.reach]
};

LESSONS[16] = {
  min: 10,
  goals: [
    ['Savoir quand arrêter un lot', 'Knowing when to end a flock'],
    ['Vendre les poules de réforme', 'Selling spent hens'],
    ['Vendre ou utiliser le fumier', 'Selling or using manure'],
    ['Préparer le lot suivant', 'Preparing the next flock']
  ],
  body: [
    { t: 'h', x: ['La ponte baisse avec l’âge', 'Laying falls with age'] },
    { t: 'anim', k: 'layingcurve', cap: ['Après le pic (vers 25–30 semaines), la ponte baisse doucement chaque semaine. Les coquilles deviennent aussi plus fines.', 'After the peak (around 25–30 weeks), laying falls slowly every week. Shells also get thinner.'] },
    { t: 'p', x: ['Un lot de pondeuses hybrides est souvent gardé jusqu’à **72–80 semaines** d’âge (environ 13–15 mois de ponte). Mais le bon moment dépend de **vos chiffres** : on arrête quand les œufs ne paient plus l’aliment et les autres frais.', 'A flock of hybrid layers is often kept to **72–80 weeks** of age (about 13–15 months of lay). But the right time depends on **your numbers**: stop when eggs no longer pay for feed and other costs.'] },
    { t: 'calc', k: 'keepsell' },
    { t: 'h', x: ['Retirer les mauvaises pondeuses en cours de route', 'Removing poor layers along the way'] },
    { t: 'p', x: ['Pas besoin d’attendre la fin du lot : chaque mois, retirez ({{culling|réforme}}) les poules qui ne pondent pas (crête petite et pâle, cloaque sec et serré, os du bassin rapprochés — voir module 7). Elles mangent sans rien rapporter.', 'No need to wait for the end: every month, remove ({{culling}}) hens that do not lay (small pale comb, dry tight vent, pelvic bones close together — see module 7). They eat without paying back.'] },
    { t: 'h', x: ['Vendre les poules de réforme', 'Selling spent hens'] },
    { t: 'ul', x: [
      ['Les {{spent_hen|poules de réforme}} se vendent pour la viande (bouillon, sauce). Cherchez les acheteurs **2–3 mois avant** : restaurants, revendeurs, voisins.', '{{spent_hen|Spent hens}} are sold for meat (soup, stew). Look for buyers **2–3 months ahead**: restaurants, traders, neighbours.'],
      ['Vérifiez qu’**aucun délai d’attente** n’est en cours (médicament récent).', 'Check that **no withdrawal period** is running (recent medicine).'],
      ['Vendez le lot **en une fois** si possible, puis nettoyez (module 9). C’est le {{all_in|tout plein, tout vide}}.', 'Sell the flock **all at once** if possible, then clean (module 9). That is {{all_in}}.'],
      ['Transport : cages aérées, pas trop serrées, tôt le matin. Notez la vente dans l’application (produit « poules »).', 'Transport: airy crates, not too crowded, early morning. Record the sale in the app (item “hens”).']
    ] },
    { t: 'warn', x: ['Ne vendez **jamais** des oiseaux malades ou morts. Cela propage les maladies et met en danger les gens.', '**Never** sell sick or dead birds. It spreads disease and puts people at risk.'] },
    { t: 'h', x: ['Le fumier : un deuxième revenu', 'Manure: a second income'] },
    { t: 'p', x: ['Le {{manure|fumier}} de poule (fientes + litière) est un très bon engrais. Au Sud-Kivu, beaucoup de cultivateurs (légumes, bananiers, haricots, maïs) en cherchent.', 'Chicken {{manure}} (droppings + litter) is a very good fertiliser. In South Kivu, many growers (vegetables, bananas, beans, maize) look for it.'] },
    { t: 'anim', k: 'steps', items: [['🧹', ['Sortir la litière au nettoyage', 'Take out litter at cleaning']], ['⛰️', ['Tas couvert (bâche), loin du poulailler', 'Covered heap (tarp), away from the house']], ['⏳', ['Laisser composter 2–3 mois', 'Let it compost 2–3 months']], ['💰', ['Vendre en sacs ou utiliser au champ', 'Sell in sacks or use in the field']]] },
    { t: 'ul', x: [
      ['Le fumier **frais** est trop fort et peut brûler les plantes : il faut le {{compost|composter}} avant.', '**Fresh** manure is too strong and can burn plants: {{compost}} it first.'],
      ['Gardez le tas **loin** du poulailler et des puits, couvert contre la pluie (sinon il perd sa force et attire les mouches).', 'Keep the heap **far** from the house and wells, covered against rain (otherwise it loses its strength and attracts flies).'],
      ['Notez la vente du fumier dans l’application (produit « fumier »).', 'Record manure sales in the app (item “manure”).']
    ] },
    { t: 'h', x: ['Préparer le lot suivant', 'Preparing the next flock'] },
    { t: 'ol', x: [
      ['**6 mois avant** la fin : réservez les poulettes ou poussins (le couvoir a une liste d’attente).', '**6 months before** the end: book the pullets or chicks (the hatchery has a waiting list).'],
      ['Mettez de côté l’argent du nouveau lot chaque mois (estimez-le avec le planificateur).', 'Save the money for the new flock every month (estimate it with the planner).'],
      ['Après la vente : grand nettoyage + 2 semaines de vide sanitaire (module 9).', 'After the sale: big clean + 2 weeks rest period (module 9).'],
      ['Prévenez vos clients du trou dans les livraisons — ou évitez-le avec des lots décalés (module 17).', 'Warn customers about the gap in deliveries — or avoid it with staggered flocks (module 17).']
    ] },
    { t: 'tool', href: '#/plan', x: ['🧮 Planificateur : coût d’un nouveau lot', '🧮 Planner: cost of a new flock'] }
  ],
  tips: [
    ['Pesez quelques poules avant la vente : vous saurez mieux discuter le prix.', 'Weigh a few hens before the sale: you will negotiate the price better.'],
    ['Des sacs de fumier bien secs et propres se vendent mieux.', 'Dry, clean sacks of manure sell better.']
  ],
  mistakes: [
    ['Garder des poules qui ne pondent plus « parce qu’elles sont encore vivantes ».', 'Keeping hens that no longer lay “because they are still alive”.'],
    ['Mettre le nouveau lot avec les vieilles poules.', 'Putting the new flock in with the old hens.'],
    ['Ne pas avoir d’argent pour le lot suivant.', 'Having no money for the next flock.'],
    ['Mettre du fumier frais sur les plantes.', 'Putting fresh manure on plants.']
  ],
  checklist: [
    ['Je retire les poules qui ne pondent pas chaque mois', 'I remove non-laying hens every month'],
    ['Je sais à qui vendre les poules de réforme', 'I know who will buy the spent hens'],
    ['Le fumier est stocké couvert, loin du poulailler', 'Manure is stored covered, away from the house'],
    ['J’ai réservé le prochain lot', 'I have booked the next flock'],
    ['J’économise pour le prochain lot', 'I am saving for the next flock']
  ],
  quiz: [
    { q: ['Quand arrêter un lot ?', 'When should a flock be ended?'], a: [['Quand les œufs ne paient plus l’aliment et les frais', 'When eggs no longer pay for feed and costs'], ['Quand toutes les poules sont mortes', 'When all the hens are dead']], c: 0,
      why: ['C’est une décision de chiffres : comparez l’argent des œufs et les coûts.', 'It is a numbers decision: compare egg money and costs.'] },
    { q: ['Le fumier frais sur les légumes…', 'Fresh manure on vegetables…'], a: [['est parfait', 'is perfect'], ['peut brûler les plantes : composter d’abord', 'can burn plants: compost it first']], c: 1,
      why: ['Après 2–3 mois en tas couvert, il est plus doux et plus sûr.', 'After 2–3 months in a covered heap, it is gentler and safer.'] },
    { q: ['Quand réserver le prochain lot ?', 'When to book the next flock?'], a: [['Le jour où on vend les vieilles poules', 'The day the old hens are sold'], ['Environ 6 mois avant', 'About 6 months before']], c: 1,
      why: ['Les couvoirs ont des listes d’attente, et il faut aussi réunir l’argent.', 'Hatcheries have waiting lists, and you also need to gather the money.'] }
  ],
  sources: [SRC.isa, SRC.lohmann, SRC.hyline, SRC.fao2004, SRC.manure]
};

LESSONS[17] = {
  min: 10,
  goals: [
    ['Quand grandir (et quand attendre)', 'When to grow (and when to wait)'],
    ['Des lots décalés pour avoir des œufs toute l’année', 'Staggered flocks for eggs all year'],
    ['Financer la croissance sans se mettre en danger', 'Funding growth without taking big risks']
  ],
  body: [
    { t: 'h', x: ['D’abord réussir un lot', 'First, succeed with one flock'] },
    { t: 'p', x: ['Grandir trop vite est une des causes d’échec les plus courantes. Avant d’ajouter des poules, vérifiez :', 'Growing too fast is one of the most common causes of failure. Before adding hens, check:'] },
    { t: 'ul', x: [
      ['**6 mois** de bénéfice régulier dans les rapports.', '**6 months** of steady profit in the reports.'],
      ['Une mortalité basse et une bonne ponte (module 15).', 'Low mortality and good laying (module 15).'],
      ['**Assez de clients** pour plus d’œufs. Trouvez les clients **avant** les poules.', '**Enough customers** for more eggs. Find the customers **before** the hens.'],
      ['L’argent du **prochain lot** est déjà de côté.', 'The money for the **next flock** is already set aside.']
    ] },
    { t: 'h', x: ['Les lots décalés', 'Staggered flocks'] },
    { t: 'p', x: ['Avec un seul lot, il y a un **trou** : plus d’œufs pendant le nettoyage, et peu d’œufs au début de la ponte. Les clients partent ailleurs. Avec {{staggered|des lots décalés}} (par exemple un nouveau lot tous les 6–8 mois, dans un **deuxième poulailler**), il y a toujours des poules qui pondent.', 'With a single flock there is a **gap**: no eggs during the clean-out, and few eggs at the start of lay. Customers go elsewhere. With {{staggered|staggered flocks}} (for example a new flock every 6–8 months, in a **second house**), there are always hens laying.'] },
    { t: 'anim', k: 'stagger' },
    { t: 'warn', x: ['Deux âges = deux poulaillers séparés, et on visite toujours les plus jeunes en premier (module 10). Ne mélangez jamais des lots d’âges différents.', 'Two ages = two separate houses, and always visit the youngest first (module 10). Never mix flocks of different ages.'] },
    { t: 'h', x: ['Les façons de grandir', 'Ways to grow'] },
    { t: 'table', head: [['Idée', 'Idea'], ['Pour', 'For'], ['Contre', 'Against']],
      rows: [
        [['Un 2ᵉ poulailler, lots décalés', 'A 2nd house, staggered flocks'], ['Œufs toute l’année, clients fidèles', 'Eggs all year, loyal customers'], ['Il faut construire et plus de travail', 'Needs building and more work']],
        [['Élever ses propres poulettes', 'Raising your own pullets'], ['Moins cher que les poulettes prêtes', 'Cheaper than point-of-lay pullets'], ['5 mois sans œufs, plus de risques (module 5–6)', '5 months without eggs, more risk (modules 5–6)']],
        [['Vendre le fumier et les réformes', 'Selling manure and spent hens'], ['Revenu en plus sans nouvelle poule', 'Extra income without new hens'], ['Il faut trouver les acheteurs', 'You need to find buyers']],
        [['Livrer plus loin (hôtels, ville)', 'Delivering further (hotels, town)'], ['Meilleurs prix', 'Better prices'], ['Transport, œufs cassés, sécurité', 'Transport, broken eggs, security']]
      ] },
    { t: 'h', x: ['Financer sans danger', 'Funding safely'] },
    { t: 'ul', x: [
      ['**Réinvestir le bénéfice** est la façon la plus sûre de grandir.', '**Reinvesting profit** is the safest way to grow.'],
      ['Les groupes d’épargne ({{vsla|AVEC / VSLA}}, mutuelles) sont courants au Sud-Kivu : petites sommes, entre personnes qui se connaissent.', 'Savings groups ({{vsla|AVEC / VSLA}}, mutuals) are common in South Kivu: small sums, among people who know each other.'],
      ['Un prêt doit pouvoir être remboursé **même si la ponte baisse** pendant 2 mois. Calculez avec le planificateur et le mode « Projets ».', 'A loan must be repayable **even if laying drops** for 2 months. Calculate with the planner and the Projects screen.'],
      ['Grandissez par **petites étapes** (par exemple +100 à +200 poules à la fois).', 'Grow in **small steps** (for example +100 to +200 hens at a time).']
    ] },
    { t: 'local', x: ['Avec l’insécurité dans la région, ne mettez pas tout votre argent au même endroit au même moment. Plusieurs petits lots et un peu d’épargne en mobile money réduisent le risque de tout perdre d’un coup.', 'With insecurity in the region, do not put all your money in one place at one time. Several smaller flocks and some savings in mobile money lower the risk of losing everything at once.'] },
    { t: 'tool', href: '#/projects', x: ['🎯 Mes projets', '🎯 My projects'] },
    { t: 'tool', href: '#/plan', x: ['🧮 Planificateur', '🧮 Planner'] },
    { t: 'h', x: ['Embaucher de l’aide', 'Hiring help'] },
    { t: 'p', x: ['Au-delà de 500 poules environ, une seule personne a du mal à tout faire. Un ouvrier doit être formé à la biosécurité (pas de poules chez lui, bottes réservées) et noter ses tâches. L’application garde la liste des tâches du jour.', 'Above about 500 hens, one person struggles to do everything. A worker must be trained in biosecurity (no chickens at home, farm boots) and record their tasks. The app keeps the daily task list.'] }
  ],
  tips: [
    ['Visitez une ferme qui a déjà grandi et demandez ses erreurs.', 'Visit a farm that has already grown and ask about their mistakes.'],
    ['Écrivez votre objectif dans « Projets » : nombre de poules, date, argent à réunir.', 'Write your goal in “Projects”: number of hens, date, money to gather.']
  ],
  mistakes: [
    ['Doubler le nombre de poules avant d’avoir réussi un lot.', 'Doubling the number of hens before succeeding with one flock.'],
    ['Emprunter sans savoir comment rembourser si la ponte baisse.', 'Borrowing without knowing how to repay if laying drops.'],
    ['Ajouter des poules sans avoir les clients.', 'Adding hens without having the customers.'],
    ['Mettre deux âges dans le même poulailler.', 'Putting two ages in the same house.']
  ],
  checklist: [
    ['J’ai 6 mois de bénéfice régulier', 'I have 6 months of steady profit'],
    ['J’ai les clients pour plus d’œufs', 'I have the customers for more eggs'],
    ['Mon projet de croissance est écrit dans l’app', 'My growth project is written in the app'],
    ['J’ai calculé le remboursement si la ponte baisse', 'I have worked out repayment if laying drops']
  ],
  quiz: [
    { q: ['Pourquoi des lots décalés ?', 'Why staggered flocks?'], a: [['Pour avoir des œufs toute l’année', 'To have eggs all year'], ['Pour mélanger les âges', 'To mix ages']], c: 0,
      why: ['Un lot pond pendant que l’autre démarre ou est vendu ; les clients restent.', 'One flock lays while the other starts or is sold; customers stay.'] },
    { q: ['Avant d’ajouter des poules, il faut d’abord…', 'Before adding hens, you first need…'], a: [['les clients pour les œufs en plus', 'the customers for the extra eggs'], ['un plus gros camion', 'a bigger truck']], c: 0,
      why: ['Des œufs sans acheteur deviennent une perte.', 'Eggs with no buyer become a loss.'] },
    { q: ['La façon la plus sûre de financer la croissance :', 'The safest way to fund growth:'], a: [['un gros prêt', 'a big loan'], ['réinvestir le bénéfice, par petites étapes', 'reinvest profit, in small steps']], c: 1,
      why: ['Moins de risque si la ponte baisse ou si la sécurité se dégrade.', 'Less risk if laying drops or security gets worse.'] }
  ],
  sources: [SRC.fao2004, SRC.faoPDR, SRC.vsla, SRC.bukavu]
};
