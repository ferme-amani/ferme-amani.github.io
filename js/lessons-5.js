/* Course modules 12–14. Every text is [français, English]. */
SRC.merck = 'Merck Veterinary Manual – Poultry section (Newcastle disease, infectious bursal disease, coccidiosis, fowl pox, fowl typhoid, Marek’s disease). merckvetmanual.com';
SRC.faoEggs = 'FAO (2003). Egg marketing – a guide for the production and sale of eggs. FAO Agricultural Services Bulletin 150.';
SRC.woah = 'WOAH (World Organisation for Animal Health). Avian influenza and Newcastle disease are listed diseases that must be reported to the veterinary services. woah.org';

LESSONS[12] = {
  min: 14,
  goals: [
    ['Reconnaître une poule malade', 'Recognise a sick hen'],
    ['Les maladies les plus courantes', 'The most common diseases'],
    ['Que faire quand des oiseaux sont malades', 'What to do when birds are sick'],
    ['Les médicaments et le délai d’attente', 'Medicines and the withdrawal period']
  ],
  body: [
    { t: 'h', x: ['Regarder ses poules chaque jour', 'Look at your hens every day'] },
    { t: 'p', x: ['Le meilleur outil contre les maladies, ce sont **vos yeux**, chaque matin. Une maladie vue tôt coûte peu ; vue tard, elle peut tuer une grande partie du lot.',
      'Your best tool against disease is **your eyes**, every morning. A disease seen early costs little; seen late, it can kill a large part of the flock.'] },
    { t: 'anim', k: 'sickhen' },
    { t: 'ul', x: [
      ['Les poules **mangent et boivent-elles** comme hier ? (Moins d’aliment mangé = premier signe.)', 'Are the hens **eating and drinking** like yesterday? (Less feed eaten = first sign.)'],
      ['Les **fientes** : normales = brunes avec un peu de blanc. Attention si vertes, très liquides, blanches et collantes, ou avec du sang.', '**Droppings**: normal = brown with a little white. Watch out if green, very watery, white and sticky, or with blood.'],
      ['Le **bruit** : écoutez la nuit ou tôt le matin (toux, éternuements, « râles »).', '**Sound**: listen at night or early morning (coughing, sneezing, rattling).'],
      ['Le **nombre d’œufs** : une baisse soudaine est souvent le premier signe d’un problème.', '**Number of eggs**: a sudden drop is often the first sign of a problem.']
    ] },
    { t: 'h', x: ['Les maladies à connaître', 'Diseases to know'] },
    { t: 'table', head: [['Maladie', 'Disease'], ['Signes', 'Signs'], ['Que faire', 'What to do']],
      rows: [
        [['{{newcastle|Newcastle}}', '{{newcastle|Newcastle}}'], ['Toux, diarrhée verte, cou tordu, ponte qui chute, œufs sans coquille, morts rapides', 'Coughing, green diarrhoea, twisted neck, laying drops, shell-less eggs, quick deaths'], ['**Pas de traitement.** Vaccin. Appeler le vétérinaire', '**No cure.** Vaccine. Call the vet']],
        [['{{avian_flu|Grippe aviaire}}', '{{avian_flu|Avian influenza}}'], ['Beaucoup de morts d’un coup, crête bleue/violette, tête gonflée', 'Many sudden deaths, blue/purple comb, swollen head'], ['**Ne rien vendre.** Prévenir tout de suite le vétérinaire / IPAPEL', '**Sell nothing.** Tell the vet / IPAPEL at once']],
        [['{{gumboro|Gumboro}}', '{{gumboro|Gumboro}}'], ['Jeunes (3–6 sem.) : plumes ébouriffées, diarrhée blanche et liquide, abattus', 'Young birds (3–6 wk): ruffled feathers, white watery diarrhoea, dull'], ['Vaccin. Eau propre, appeler le vétérinaire', 'Vaccine. Clean water, call the vet']],
        [['{{coccidiosis|Coccidiose}}', '{{coccidiosis|Coccidiosis}}'], ['Fientes avec du sang, litière mouillée, oiseaux en boule', 'Bloody droppings, wet litter, birds hunched'], ['Traitement de l’agrovet/vétérinaire. Sécher la litière', 'Treatment from agrovet/vet. Dry the litter']],
        [['{{fowl_pox|Variole aviaire}}', '{{fowl_pox|Fowl pox}}'], ['Croûtes sur la crête et autour des yeux ; parfois plaques jaunes dans la bouche', 'Scabs on comb and around eyes; sometimes yellow patches in the mouth'], ['Vaccin dans l’aile. Lutter contre les moustiques', 'Wing vaccine. Fight mosquitoes']],
        [['{{fowl_typhoid|Typhose}}', '{{fowl_typhoid|Fowl typhoid}}'], ['Diarrhée jaune-verte, crête pâle, morts réguliers', 'Yellow-green diarrhoea, pale comb, regular deaths'], ['Vaccin. Diagnostic et traitement par le vétérinaire', 'Vaccine. Diagnosis and treatment by the vet']],
        [['Rhume, coryza', 'Colds, coryza'], ['Tête gonflée, nez qui coule, mauvaise odeur, éternuements', 'Swollen face, runny nose, bad smell, sneezing'], ['Plus d’aération, moins d’ammoniac. Vétérinaire', 'More ventilation, less ammonia. Vet']],
        [['{{marek|Marek}}', '{{marek|Marek’s}}'], ['Paralysie : une patte en avant, une en arrière (12–30 sem.)', 'Paralysis: one leg forward, one back (12–30 wk)'], ['Vaccin au couvoir seulement. Retirer les malades', 'Vaccine at the hatchery only. Remove sick birds']],
        [['Vers', 'Worms'], ['Amaigrissement, pâleur, ponte en baisse', 'Weight loss, pale, laying drops'], ['{{deworming|Déparasitage}} régulier', 'Regular {{deworming}}']],
        [['{{mites|Poux, acariens}}', '{{mites|Lice, mites}}'], ['Poules qui se grattent, crête pâle, petits points sous les ailes ou la nuit sur les perchoirs', 'Hens scratching, pale comb, small dots under the wings or at night on perches'], ['Produit de l’agrovet, nettoyer perchoirs et nids', 'Agrovet product, clean perches and nests']]
      ],
      note: ['Ce tableau aide à **penser** à une maladie, pas à la **confirmer**. Plusieurs maladies se ressemblent. Seul un vétérinaire (souvent en ouvrant un oiseau mort) peut dire laquelle c’est.', 'This table helps you **think of** a disease, not **confirm** it. Several diseases look alike. Only a vet (often by opening a dead bird) can say which one it is.'] },
    { t: 'local', x: ['L’enquête de 2026 auprès des éleveurs de Bukavu montre que **tous** ont eu des problèmes de maladies. Newcastle, Gumboro et la coccidiose sont souvent citées en Afrique de l’Est. La grippe aviaire et Newcastle doivent être **signalées** aux services vétérinaires (IPAPEL).', 'The 2026 survey of Bukavu farmers shows that **all** of them had disease problems. Newcastle, Gumboro and coccidiosis are often reported in East Africa. Avian influenza and Newcastle must be **reported** to the veterinary services (IPAPEL).'] },
    { t: 'h', x: ['Quand des oiseaux sont malades', 'When birds are sick'] },
    { t: 'anim', k: 'steps', items: [['👀', ['Compter les malades et les morts', 'Count the sick and the dead']], ['🚪', ['Isoler les malades dans un coin à part', 'Isolate sick birds in a separate pen']], ['📝', ['Noter les signes et les morts dans l’app', 'Record signs and deaths in the app']], ['📞', ['Appeler le vétérinaire (avec un oiseau mort frais)', 'Call the vet (with a fresh dead bird)']], ['🔥', ['Brûler ou enterrer les morts', 'Burn or bury the dead']], ['🛡️', ['Renforcer la biosécurité, pas de visiteurs', 'Tighten biosecurity, no visitors']]] },
    { t: 'tool', href: '#/help/deaths', x: ['🆘 Aide rapide : des oiseaux sont morts', '🆘 Quick help: birds have died'] },
    { t: 'h', x: ['Les médicaments', 'Medicines'] },
    { t: 'ul', x: [
      ['**Pas d’antibiotiques « au cas où »**. Ils ne soignent pas les virus (Newcastle, Gumboro, grippe aviaire) et, mal utilisés, ils ne marchent plus le jour où on en a besoin.', '**No antibiotics “just in case”**. They do not cure viruses (Newcastle, Gumboro, avian flu) and, misused, they stop working when you really need them.'],
      ['Donnez la **dose et la durée** indiquées par le vétérinaire ou la notice, jusqu’au bout.', 'Give the **dose and length** set by the vet or the label, to the end.'],
      ['Respectez le {{withdrawal|délai d’attente}} : pendant ce temps, les œufs ne doivent **pas être vendus ni mangés**. L’application vous avertit quand vous notez un traitement.', 'Respect the {{withdrawal|withdrawal period}}: during that time, eggs must **not be sold or eaten**. The app warns you when you record a treatment.']
    ] },
    { t: 'tool', href: '#/form/treat', x: ['💊 Noter un traitement', '💊 Record a treatment'] },
    { t: 'h', x: ['Problèmes de comportement', 'Behaviour problems'] },
    { t: 'ul', x: [
      ['**Picage des plumes / cannibalisme** : souvent trop de poules, trop de lumière ou de chaleur, manque de protéines ou de sel. Retirez tout de suite les oiseaux blessés (le rouge attire les coups).', '**Feather pecking / cannibalism**: often too many hens, too much light or heat, lack of protein or salt. Remove wounded birds at once (red attracts pecking).'],
      ['**Poules qui mangent les œufs** : ramassez plus souvent, nids sombres avec litière, assez de calcium. Une coquille fine casse et donne le goût de l’œuf.', '**Hens eating eggs**: collect more often, dark nests with litter, enough calcium. A thin shell breaks and gives them the taste for eggs.']
    ] }
  ],
  tips: [
    ['Gardez le numéro d’un vétérinaire et d’un agrovet dans les contacts de l’application, **avant** d’en avoir besoin.', 'Keep a vet’s and an agrovet’s number in the app contacts **before** you need them.'],
    ['Un oiseau mort pour le vétérinaire : mettez-le dans un sac fermé, au frais, et apportez-le le jour même.', 'A dead bird for the vet: put it in a closed bag, in a cool place, and bring it the same day.']
  ],
  mistakes: [
    ['Attendre « pour voir » quand plusieurs oiseaux meurent.', 'Waiting “to see” when several birds die.'],
    ['Vendre ou manger les oiseaux malades ou morts.', 'Selling or eating sick or dead birds.'],
    ['Donner des antibiotiques pour tout, sans avis.', 'Giving antibiotics for everything, without advice.'],
    ['Vendre les œufs pendant le délai d’attente.', 'Selling eggs during the withdrawal period.']
  ],
  checklist: [
    ['Je fais le tour des poules chaque matin', 'I check the hens every morning'],
    ['J’ai le numéro d’un vétérinaire dans mes contacts', 'I have a vet’s number in my contacts'],
    ['J’ai un endroit pour isoler les malades', 'I have a place to isolate sick birds'],
    ['Je note chaque mort et chaque traitement', 'I record every death and treatment']
  ],
  quiz: [
    { q: ['Le premier signe d’un problème est souvent…', 'The first sign of a problem is often…'], a: [['une baisse de l’aliment mangé et des œufs', 'a drop in feed eaten and eggs'], ['des poules qui chantent', 'hens singing']], c: 0,
      why: ['C’est pour cela qu’on note les œufs et l’aliment chaque jour.', 'That is why eggs and feed are recorded every day.'] },
    { q: ['Les antibiotiques soignent la maladie de Newcastle ?', 'Do antibiotics cure Newcastle disease?'], a: [['Oui', 'Yes'], ['Non, c’est un virus : on vaccine', 'No, it is a virus: we vaccinate']], c: 1,
      why: ['Contre les virus, seule la prévention marche (vaccin + biosécurité).', 'Against viruses, only prevention works (vaccine + biosecurity).'] },
    { q: ['Pendant le délai d’attente, les œufs…', 'During the withdrawal period, eggs…'], a: [['se vendent moins cher', 'are sold cheaper'], ['ne se vendent pas et ne se mangent pas', 'are not sold or eaten']], c: 1,
      why: ['Ils peuvent contenir des restes de médicament.', 'They may contain medicine residues.'] },
    { q: ['Beaucoup de morts d’un coup et crêtes violettes. Que faire ?', 'Many sudden deaths and purple combs. What do you do?'], a: [['Vendre vite les poules restantes', 'Quickly sell the remaining hens'], ['Ne rien vendre et prévenir le vétérinaire / IPAPEL', 'Sell nothing and tell the vet / IPAPEL']], c: 1,
      why: ['Cela peut être la grippe aviaire : vendre propage la maladie.', 'It may be avian influenza: selling spreads the disease.'] }
  ],
  sources: [SRC.merck, SRC.fao2004, SRC.alders, SRC.bukavu, SRC.woah, SRC.faoHpai]
};

LESSONS[13] = {
  min: 9,
  goals: [
    ['Ramasser des œufs propres', 'Collecting clean eggs'],
    ['Trier : bons, fêlés, sales', 'Sorting: good, cracked, dirty'],
    ['Stocker et transporter', 'Storing and transporting']
  ],
  body: [
    { t: 'h', x: ['Un œuf propre commence au nid', 'A clean egg starts in the nest'] },
    { t: 'ul', x: [
      ['Litière **propre et sèche** dans les nids, changée dès qu’elle est sale.', '**Clean, dry** litter in the nests, changed as soon as it is dirty.'],
      ['Ramassez **3 fois par jour** (plus souvent s’il fait chaud) dans un panier ou un plateau propre.', 'Collect **3 times a day** (more often when hot) into a clean basket or tray.'],
      ['Fermez les nids la nuit pour que les poules n’y dorment pas (elles salissent les nids).', 'Close the nests at night so hens do not sleep in them (they soil them).']
    ] },
    { t: 'h', x: ['Trier chaque œuf', 'Sort every egg'] },
    { t: 'anim', k: 'eggsort' },
    { t: 'ul', x: [
      ['**Bons œufs** → plateau de vente.', '**Good eggs** → sales tray.'],
      ['**Fêlés** → à manger à la maison ou vendre le jour même, moins cher. Les microbes entrent par la fêlure.', '**Cracked** → eat at home or sell the same day, cheaper. Germs get in through the crack.'],
      ['**Sales** → nettoyer **à sec** (chiffon sec ou papier de verre fin). Évitez de laver : l’eau enlève la {{cuticle|cuticule}} qui protège l’œuf.', '**Dirty** → clean **dry** (dry cloth or fine sandpaper). Avoid washing: water removes the {{cuticle}} that protects the egg.']
    ] },
    { t: 'warn', x: ['Si un œuf doit vraiment être lavé, utilisez de l’eau **plus chaude que l’œuf**, jamais froide, séchez-le et vendez-le vite. L’eau froide fait entrer les microbes par les pores de la coquille.', 'If an egg really must be washed, use water **warmer than the egg**, never cold, dry it and sell it quickly. Cold water pulls germs in through the shell pores.'] },
    { t: 'h', x: ['Le mirage', 'Candling'] },
    { t: 'p', x: ['Le {{candling|mirage}} : dans une pièce sombre, posez l’œuf sur une lampe de téléphone. Vous voyez les fêlures fines et les taches de sang. Faites-le pour les clients exigeants (hôtels, supermarchés).', '{{candling|Candling}}: in a dark room, hold the egg on a phone torch. You see fine cracks and blood spots. Do it for demanding customers (hotels, supermarkets).'] },
    { t: 'h', x: ['Stocker', 'Storing'] },
    { t: 'ul', x: [
      ['**La pointe en bas**, le gros bout en haut (la poche d’air reste en haut, le jaune reste au centre).', '**Pointed end down**, big end up (the air cell stays at the top, the yolk stays centred).'],
      ['Endroit **frais, à l’ombre, aéré**, loin du soleil, du pétrole, du savon, des oignons (l’œuf prend les odeurs).', '**Cool, shaded, airy** place, away from sun, fuel, soap, onions (eggs take up smells).'],
      ['Écrivez la **date** au crayon sur le plateau. Vendez les plus vieux d’abord.', 'Write the **date** in pencil on the tray. Sell the oldest first.'],
      ['Sans frigo, vendez dans les **2 semaines** environ (estimation pour un endroit frais comme Bukavu ; moins s’il fait chaud).', 'Without a fridge, sell within about **2 weeks** (estimate for a cool place like Bukavu; less when it is hot).']
    ] },
    { t: 'p', x: ['**Test de l’eau** : un œuf frais coule et reste couché. Un œuf vieux se dresse. Un œuf qui flotte est à jeter.', '**Water test**: a fresh egg sinks and lies flat. An old egg stands up. An egg that floats must be thrown away.'] },
    { t: 'h', x: ['Transporter', 'Transporting'] },
    { t: 'ul', x: [
      ['Plateaux bien remplis, empilés (5–6 au plus), **attachés** ensemble, avec un carton dessus et dessous.', 'Full trays, stacked (5–6 at most), **tied** together, with cardboard on top and below.'],
      ['Sur la moto ou le vélo : un support plat avec un peu de mousse ou de paille, et rouler doucement.', 'On a motorbike or bicycle: a flat rack with some foam or straw, and ride slowly.'],
      ['Livrez tôt le matin, quand il fait frais. Protégez les œufs de la pluie et du soleil.', 'Deliver early in the morning when it is cool. Protect eggs from rain and sun.']
    ] },
    { t: 'local', x: ['Les routes de terre entre Kavumu et Bukavu cassent beaucoup d’œufs. Comptez les œufs cassés à chaque livraison (champ « cassés » dans l’application) : si c’est plus de quelques œufs par trajet, améliorez l’emballage.', 'Dirt roads between Kavumu and Bukavu break many eggs. Count broken eggs on each delivery (the “broken” field in the app): if it is more than a few eggs per trip, improve the packing.'] }
  ],
  tips: [
    ['Des plateaux en plastique se lavent et durent des années. Gardez-les pour la ferme ; utilisez du carton neuf pour les clients.', 'Plastic trays wash and last for years. Keep them for the farm; use new cardboard for customers.'],
    ['Lavez-vous les mains avant de ramasser et de trier.', 'Wash your hands before collecting and sorting.']
  ],
  mistakes: [
    ['Laver les œufs dans de l’eau froide.', 'Washing eggs in cold water.'],
    ['Laisser les œufs au soleil sur le marché ou dans un véhicule.', 'Leaving eggs in the sun at the market or in a vehicle.'],
    ['Mélanger des œufs fêlés dans les plateaux de vente.', 'Mixing cracked eggs into sales trays.']
  ],
  checklist: [
    ['Les nids ont une litière propre', 'Nests have clean litter'],
    ['Je ramasse 3 fois par jour', 'I collect 3 times a day'],
    ['Je trie chaque œuf (bon, fêlé, sale)', 'I sort every egg (good, cracked, dirty)'],
    ['Les œufs sont stockés pointe en bas, au frais', 'Eggs are stored pointed end down, in a cool place'],
    ['Les plateaux sont datés', 'Trays are dated']
  ],
  quiz: [
    { q: ['Un œuf sale, on le…', 'A dirty egg, you…'], a: [['lave à l’eau froide', 'wash in cold water'], ['nettoie à sec', 'clean dry']], c: 1,
      why: ['L’eau froide fait entrer les microbes et enlève la cuticule.', 'Cold water pulls germs in and removes the cuticle.'] },
    { q: ['Comment ranger les œufs ?', 'How are eggs stored?'], a: [['Pointe en bas', 'Pointed end down'], ['Pointe en haut', 'Pointed end up']], c: 0,
      why: ['La poche d’air reste en haut et l’œuf reste frais plus longtemps.', 'The air cell stays at the top and the egg stays fresh longer.'] },
    { q: ['Dans l’eau, un œuf flotte. Il est…', 'In water, an egg floats. It is…'], a: [['très frais', 'very fresh'], ['à jeter', 'to be thrown away']], c: 1,
      why: ['Il a perdu beaucoup d’eau et sa poche d’air est grande : il est vieux.', 'It has lost a lot of water and its air cell is big: it is old.'] }
  ],
  sources: [SRC.faoEggs, SRC.fao2004, SRC.hyline]
};

LESSONS[14] = {
  min: 12,
  goals: [
    ['Trouver des clients réguliers', 'Finding regular customers'],
    ['Fixer le prix d’un plateau', 'Setting the price of a tray'],
    ['Crédit et mobile money sans se faire piéger', 'Credit and mobile money without getting caught out']
  ],
  body: [
    { t: 'h', x: ['Trouver des clients avant les œufs', 'Find customers before the eggs'] },
    { t: 'p', x: ['300 poules donnent environ **8 plateaux par jour** à leur meilleur moment. Il faut savoir **à qui** les vendre avant que les poules commencent à pondre.', '300 hens give about **8 trays a day** at their best. You need to know **who** will buy them before the hens start laying.'] },
    { t: 'table', head: [['Client', 'Customer'], ['Avantage', 'Advantage'], ['Attention', 'Watch out']],
      rows: [
        [['Boutiques, alimentations', 'Shops, grocery stores'], ['Achats réguliers chaque semaine', 'Regular weekly purchases'], ['Demandent souvent du crédit', 'Often ask for credit']],
        [['Restaurants, hôtels, cafés', 'Restaurants, hotels, cafés'], ['Gros volumes, bons prix', 'Large volumes, good prices'], ['Exigent qualité et livraison à l’heure', 'Demand quality and on-time delivery']],
        [['Écoles, hôpitaux, couvents, ONG', 'Schools, hospitals, convents, NGOs'], ['Commandes stables', 'Stable orders'], ['Paiement parfois lent', 'Payment sometimes slow']],
        [['Revendeuses du marché', 'Market resellers'], ['Achètent beaucoup, payent cash', 'Buy a lot, pay cash'], ['Prix plus bas', 'Lower prices']],
        [['Voisins, à la ferme', 'Neighbours, at the farm'], ['Meilleur prix, pas de transport', 'Best price, no transport'], ['Petites quantités ; pas d’entrée au poulailler', 'Small amounts; no entry into the house']]
      ] },
    { t: 'tip', x: ['Visitez 10 clients possibles avec un plateau d’échantillon et notez-les dans l’application (Contacts). Mieux vaut **5 clients fidèles** qu’un seul gros client : s’il part, vous restez avec tous vos œufs.', 'Visit 10 possible customers with a sample tray and add them in the app (Contacts). **5 loyal customers** are better than one big one: if they leave, you are stuck with all your eggs.'] },
    { t: 'tool', href: '#/contacts', x: ['👥 Mes clients et fournisseurs', '👥 My customers and suppliers'] },
    { t: 'h', x: ['Fixer son prix', 'Setting your price'] },
    { t: 'p', x: ['Le prix doit couvrir **ce que coûte un plateau** (aliment, vaccins, travail, transport…) et laisser une {{margin|marge}}. Ensuite, comparez avec le prix du marché.', 'The price must cover **what a tray costs you** (feed, vaccines, labour, transport…) and leave a {{margin}}. Then compare with the market price.'] },
    { t: 'calc', k: 'traycost' },
    { t: 'tool', href: '#/prices', x: ['🏷️ Suivre les prix du marché', '🏷️ Track market prices'] },
    { t: 'local', x: ['Les prix bougent beaucoup à Bukavu : taux du dollar, routes coupées, frontières. En 2026, le Rwanda a fermé des postes frontières (Ebola), ce qui change l’arrivée d’œufs et d’aliment des pays voisins. Notez le prix du plateau au marché **chaque semaine**.', 'Prices move a lot in Bukavu: the dollar rate, cut roads, borders. In 2026, Rwanda closed border crossings (Ebola), which changes how eggs and feed come in from neighbouring countries. Record the tray price at the market **every week**.'] },
    { t: 'h', x: ['Le crédit', 'Credit'] },
    { t: 'ul', x: [
      ['Nouveau client = **cash** les premières semaines.', 'New customer = **cash** for the first weeks.'],
      ['Fixez une **limite** (par exemple 1 semaine de livraisons) et pas de nouvelle livraison tant que l’ancienne dette n’est pas payée.', 'Set a **limit** (for example 1 week of deliveries) and no new delivery until the old debt is paid.'],
      ['Notez **chaque** vente à crédit tout de suite. L’application vous rappelle les dettes de plus de 14 jours.', 'Record **every** credit sale at once. The app reminds you of debts older than 14 days.']
    ] },
    { t: 'h', x: ['Le mobile money', 'Mobile money'] },
    { t: 'ul', x: [
      ['Vérifiez que l’argent est **arrivé sur votre compte** (votre solde ou le message de l’opérateur) avant de donner les œufs. Une capture d’écran envoyée par le client ne prouve rien.', 'Check that the money has **arrived in your account** (your balance or the operator’s message) before handing over the eggs. A screenshot sent by the customer proves nothing.'],
      ['Les frais de retrait peuvent être élevés : comptez-les dans votre prix.', 'Cash-out fees can be high: include them in your price.'],
      ['Notez le mode de paiement (M-Pesa, Airtel, Orange, cash) pour chaque vente.', 'Record the payment method (M-Pesa, Airtel, Orange, cash) for each sale.']
    ] },
    { t: 'h', x: ['Garder ses clients', 'Keeping your customers'] },
    { t: 'ul', x: [
      ['**Toujours** la même qualité : pas d’œufs fêlés, sales ou vieux.', '**Always** the same quality: no cracked, dirty or old eggs.'],
      ['Livrez les **mêmes jours**, à la même heure.', 'Deliver on the **same days**, at the same time.'],
      ['Un nom de ferme et un petit autocollant sur les plateaux : les clients se souviennent de vous.', 'A farm name and a small sticker on the trays: customers remember you.'],
      ['Prévenez à l’avance quand vous aurez moins d’œufs (fin de lot, début de ponte).', 'Warn ahead when you will have fewer eggs (end of a flock, start of lay).']
    ] }
  ],
  tips: [
    ['Les fêtes (Noël, Nouvel An, Pâques) font souvent monter la demande : prévenez vos clients et gardez des œufs pour eux.', 'Holidays (Christmas, New Year, Easter) often raise demand: tell your customers and keep eggs for them.'],
    ['Petits œufs du début de ponte : vendez-les un peu moins cher plutôt que de les mélanger.', 'Small eggs at the start of lay: sell them a bit cheaper rather than mixing them in.']
  ],
  mistakes: [
    ['Vendre moins cher que ce que coûte un plateau.', 'Selling for less than a tray costs you.'],
    ['Laisser des dettes s’accumuler chez un seul client.', 'Letting debts build up with one customer.'],
    ['Donner les œufs sur une simple capture d’écran de paiement.', 'Handing over eggs on a payment screenshot alone.']
  ],
  checklist: [
    ['J’ai au moins 5 clients réguliers', 'I have at least 5 regular customers'],
    ['Je connais le coût de mon plateau', 'I know what my tray costs'],
    ['Je note le prix du marché chaque semaine', 'I record the market price every week'],
    ['J’ai une limite de crédit claire', 'I have a clear credit limit'],
    ['Je vérifie mon solde avant de livrer', 'I check my balance before delivering']
  ],
  quiz: [
    { q: ['Le prix de vente doit être…', 'The selling price must be…'], a: [['plus haut que le coût du plateau', 'higher than the tray’s cost'], ['le plus bas du marché', 'the lowest in the market']], c: 0,
      why: ['Sinon, chaque plateau vendu vous fait perdre de l’argent.', 'Otherwise every tray sold loses you money.'] },
    { q: ['Un client envoie une capture d’écran de paiement. Vous…', 'A customer sends a payment screenshot. You…'], a: [['donnez les œufs', 'hand over the eggs'], ['vérifiez votre propre solde d’abord', 'check your own balance first']], c: 1,
      why: ['Les fausses captures existent. Seul votre compte fait foi.', 'Fake screenshots exist. Only your own account counts.'] },
    { q: ['Mieux vaut…', 'It is better to have…'], a: [['un seul très gros client', 'one very big customer'], ['plusieurs clients réguliers', 'several regular customers']], c: 1,
      why: ['Si un client part ou ne paie pas, les autres continuent.', 'If one customer leaves or does not pay, the others continue.'] }
  ],
  sources: [SRC.faoEggs, SRC.acpEggs, SRC.reach, SRC.border, SRC.bukavu]
};
