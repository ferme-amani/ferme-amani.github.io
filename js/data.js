/* Reference data: zones, breeds, vaccination template, course + help index, task templates.
   Numbers marked "est" are estimates the user can edit; they are not official figures. */
var REF = {};

/* ---------- Farm location zones (South Kivu) ----------
   climate drives housing/brooding advice and planning defaults.
   km = approximate road distance to the main egg market (editable in Settings). */
REF.zones = [
  { key: 'kavumu', climate: 'cool', alt: '1 500 – 1 750 m', km: 18, market: 'Bukavu', recommended: true,
    name: { fr: 'Kabare – axe Bukavu–Kavumu (Miti, Murhesa, Katana)', en: 'Kabare – Bukavu–Kavumu road (Miti, Murhesa, Katana)', sw: 'Kabare – barabara Bukavu–Kavumu (Miti, Murhesa, Katana)' },
    note: { fr: 'Climat frais, bon pour les pondeuses. Terrain plus facile à louer qu’en ville. Route principale vers Bukavu (Miti/Murhesa ≈ 15–20 km, Kavumu ≈ 30 km). Choisissez plutôt le côté proche de Bukavu. Le chauffage des poussins coûte plus. Zone de combats en 2025 : vérifiez la sécurité avant de louer.',
            en: 'Cool climate, good for layers. Land easier to lease than in town. Main road to Bukavu (Miti/Murhesa ≈ 15–20 km, Kavumu ≈ 30 km). Prefer the end closer to Bukavu. Heating chicks costs more. Fighting happened here in 2025: check security before leasing.',
            sw: 'Hali ya hewa ya baridi, nzuri kwa kuku wa mayai. Shamba rahisi kupanga kuliko mjini. Barabara kubwa hadi Bukavu (Miti/Murhesa ≈ km 15–20, Kavumu ≈ km 30). Chagua upande ulio karibu na Bukavu. Kupasha vifaranga joto kunagharimu zaidi. Mapigano yalitokea hapa 2025: hakikisha usalama kabla ya kupanga.' } },
  { key: 'bukavu', climate: 'cool', alt: '1 450 – 1 600 m', km: 5, market: 'Bukavu',
    name: { fr: 'Périphérie de Bukavu (Bagira, Panzi, Nguba…)', en: 'Bukavu outskirts (Bagira, Panzi, Nguba…)', sw: 'Pembeni mwa Bukavu (Bagira, Panzi, Nguba…)' },
    note: { fr: 'Très près des clients. Mais terrain rare et cher, voisins proches (odeurs, bruit), vols plus fréquents.',
            en: 'Very close to customers. But land is scarce and expensive, neighbours close (smell, noise), more theft.',
            sw: 'Karibu sana na wateja. Lakini shamba ni haba na ghali, majirani karibu (harufu, kelele), wizi mwingi zaidi.' } },
  { key: 'walungu', climate: 'cool', alt: '1 600 – 1 900 m', km: 30, market: 'Bukavu',
    name: { fr: 'Walungu – Nyangezi', en: 'Walungu – Nyangezi', sw: 'Walungu – Nyangezi' },
    note: { fr: 'Frais et agricole (maïs, soja à proximité). Route Bukavu–Nyangezi très abîmée (2025–2026) : transport plus cher et plus lent.',
            en: 'Cool and farming area (maize, soya nearby). Bukavu–Nyangezi road badly damaged (2025–2026): transport costs more and takes longer.',
            sw: 'Baridi na eneo la kilimo (mahindi, soya karibu). Barabara Bukavu–Nyangezi imeharibika sana (2025–2026): usafiri ni ghali na polepole.' } },
  { key: 'uvira', climate: 'hot', alt: '800 – 1 000 m', km: 10, market: 'Uvira',
    name: { fr: 'Uvira / Plaine de la Ruzizi', en: 'Uvira / Ruzizi plain', sw: 'Uvira / Bonde la Ruzizi' },
    note: { fr: 'Chaud : risque de stress thermique (moins d’œufs). Il faut un poulailler très aéré et beaucoup d’eau fraîche. Marché d’Uvira proche. ⚠ Ligne de front en 2026 (Kamanyola, Luvungi) : déconseillé pour l’instant.',
            en: 'Hot: risk of heat stress (fewer eggs). Needs a very airy house and lots of cool water. Close to Uvira market. ⚠ Front line in 2026 (Kamanyola, Luvungi): not advised for now.',
            sw: 'Joto: hatari ya joto kali (mayai machache). Inahitaji banda lenye hewa nyingi na maji mengi baridi. Karibu na soko la Uvira. ⚠ Mstari wa mapigano 2026 (Kamanyola, Luvungi): haishauriwi kwa sasa.' } },
  { key: 'other', climate: 'cool', alt: '?', km: 20, market: '—',
    name: { fr: 'Autre lieu', en: 'Other place', sw: 'Mahali pengine' },
    note: { fr: 'Choisissez si votre ferme est ailleurs. Réglez la distance dans Paramètres.', en: 'Choose this if your farm is elsewhere. Set the distance in Settings.', sw: 'Chagua hii ikiwa shamba liko mahali pengine. Weka umbali katika Mipangilio.' } }
];

/* ---------- Breeds ----------
   curve: approximate hen-day % by age (weeks) based on published brown-layer management guides
   (ISA Brown, Lohmann Brown, Hy-Line Brown). Ideal conditions; real farms are usually lower. */
REF.layerCurve = [[17,0],[18,3],[19,15],[20,45],[21,70],[22,85],[23,90],[25,93],[30,94],[40,91],[50,88],[60,84],[70,79],[80,74],[90,68]];
REF.breeds = [
  { key: 'isa', name: 'ISA Brown', curve: true },
  { key: 'lohmann', name: 'Lohmann Brown', curve: true },
  { key: 'hyline', name: 'Hy-Line Brown', curve: true },
  { key: 'kuroiler', name: 'Kuroiler / Sasso (dual-purpose)', curve: false },
  { key: 'local', name: { fr: 'Poule locale', en: 'Local hen', sw: 'Kuku wa kienyeji' }, curve: false },
  { key: 'other', name: { fr: 'Autre', en: 'Other', sw: 'Nyingine' }, curve: false }
];

/* Feed intake per bird per day (grams), approximate guide values by stage — used only when
   she has not yet recorded her own feed use. */
REF.feedPerBird = { chick: 25, grower: 65, layer: 115 };

/* ---------- Vaccination template (EXAMPLE schedule — confirm with a local vet) ----------
   day = bird age in days. method: water | eye | wing | inj | hatch */
REF.vaccines = [
  { key: 'marek', day: 0, method: 'hatch', name: { fr: 'Marek', en: "Marek's", sw: 'Marek' } },
  { key: 'nd1', day: 7, method: 'eye', name: { fr: 'Newcastle + Bronchite (HB1 / Ma5)', en: 'Newcastle + Bronchitis (HB1 / Ma5)', sw: 'Newcastle + Bronchitis (HB1 / Ma5)' } },
  { key: 'ibd1', day: 12, method: 'water', name: { fr: 'Gumboro 1', en: 'Gumboro 1', sw: 'Gumboro 1' } },
  { key: 'nd2', day: 21, method: 'water', name: { fr: 'Newcastle (La Sota) rappel', en: 'Newcastle (La Sota) booster', sw: 'Newcastle (La Sota) nyongeza' } },
  { key: 'ibd2', day: 26, method: 'water', name: { fr: 'Gumboro 2', en: 'Gumboro 2', sw: 'Gumboro 2' } },
  { key: 'pox', day: 42, method: 'wing', name: { fr: 'Variole aviaire', en: 'Fowl pox', sw: 'Ndui ya kuku' } },
  { key: 'typh1', day: 56, method: 'inj', name: { fr: 'Typhose aviaire', en: 'Fowl typhoid', sw: 'Homa ya matumbo ya kuku' } },
  { key: 'nd3', day: 63, method: 'water', name: { fr: 'Newcastle (La Sota) rappel', en: 'Newcastle (La Sota) booster', sw: 'Newcastle (La Sota) nyongeza' } },
  { key: 'nd4', day: 112, method: 'water', name: { fr: 'Newcastle + Bronchite avant ponte', en: 'Newcastle + Bronchitis before lay', sw: 'Newcastle + Bronchitis kabla ya kutaga' } },
  { key: 'typh2', day: 126, method: 'inj', name: { fr: 'Typhose aviaire rappel', en: 'Fowl typhoid booster', sw: 'Homa ya matumbo nyongeza' } }
];
/* Newcastle booster every ~3 months during lay, deworming every ~3 months (vet to confirm) */
REF.ndBoosterEveryDays = 90;
REF.dewormDays = [56, 112];
REF.dewormEveryDays = 90;

/* ---------- Course index (lessons are written in phase 3) ---------- */
REF.modules = [
  { id: 1, icon: '🌱', title: { fr: 'Introduction : c’est quoi une ferme de pondeuses ?', en: 'Introduction: what is a layer farm?', sw: 'Utangulizi: shamba la kuku wa mayai ni nini?' } },
  { id: 2, icon: '📋', title: { fr: 'Planifier le projet', en: 'Planning the business', sw: 'Kupanga biashara' } },
  { id: 3, icon: '🐣', title: { fr: 'Choisir les oiseaux', en: 'Choosing birds', sw: 'Kuchagua kuku' } },
  { id: 4, icon: '🏠', title: { fr: 'Poulailler et matériel', en: 'Housing and equipment', sw: 'Banda na vifaa' } },
  { id: 5, icon: '🔥', title: { fr: 'Démarrage des poussins (0–6 sem.)', en: 'Brooding chicks (weeks 0–6)', sw: 'Kulea vifaranga (wiki 0–6)' } },
  { id: 6, icon: '🐥', title: { fr: 'Croissance des poulettes (6–18 sem.)', en: 'Growing pullets (weeks 6–18)', sw: 'Kukuza vijike (wiki 6–18)' } },
  { id: 7, icon: '🥚', title: { fr: 'La période de ponte', en: 'The laying period', sw: 'Kipindi cha kutaga' } },
  { id: 8, icon: '🌽', title: { fr: 'L’alimentation', en: 'Feeding', sw: 'Chakula' } },
  { id: 9, icon: '💧', title: { fr: 'Eau et hygiène', en: 'Water and hygiene', sw: 'Maji na usafi' } },
  { id: 10, icon: '🛡️', title: { fr: 'Biosécurité', en: 'Biosecurity', sw: 'Kinga ya magonjwa' } },
  { id: 11, icon: '💉', title: { fr: 'Vaccination', en: 'Vaccination', sw: 'Chanjo' } },
  { id: 12, icon: '🩺', title: { fr: 'Maladies et problèmes courants', en: 'Common diseases and problems', sw: 'Magonjwa na matatizo ya kawaida' } },
  { id: 13, icon: '🧺', title: { fr: 'Manipuler les œufs', en: 'Egg handling', sw: 'Kushughulikia mayai' } },
  { id: 14, icon: '🛒', title: { fr: 'Vendre et trouver des clients', en: 'Selling and marketing', sw: 'Kuuza na kupata wateja' } },
  { id: 15, icon: '📒', title: { fr: 'Registres et gestion de l’argent', en: 'Records and money management', sw: 'Kumbukumbu na usimamizi wa pesa' } },
  { id: 16, icon: '🔚', title: { fr: 'Fin de ponte : poules de réforme et fumier', en: 'End of lay: spent hens and manure', sw: 'Mwisho wa kutaga: kuku wazee na mbolea' } },
  { id: 17, icon: '📈', title: { fr: 'Agrandir l’entreprise', en: 'Growing the business', sw: 'Kukuza biashara' } }
];

REF.help = [
  { id: 'stopped', icon: '📉', module: 7, title: { fr: 'Mes poules ont arrêté de pondre', en: 'My hens stopped laying', sw: 'Kuku wangu wameacha kutaga' } },
  { id: 'deaths', icon: '⚠️', module: 12, title: { fr: 'Plusieurs oiseaux morts pendant la nuit', en: 'Several birds died overnight', sw: 'Kuku kadhaa wamekufa usiku' } },
  { id: 'blood', icon: '🩸', module: 12, title: { fr: 'Fientes avec du sang / diarrhée', en: 'Bloody droppings / diarrhoea', sw: 'Kinyesi chenye damu / kuhara' } },
  { id: 'breathing', icon: '😮‍💨', module: 12, title: { fr: 'Oiseaux qui toussent ou respirent mal', en: 'Birds coughing or breathing badly', sw: 'Kuku wanakohoa au wanapumua vibaya' } },
  { id: 'chicks', icon: '🐤', module: 5, title: { fr: 'Poussins serrés ou haletants', en: 'Chicks huddling or panting', sw: 'Vifaranga wanabanana au wanahema' } },
  { id: 'eggeating', icon: '🍳', module: 12, title: { fr: 'Les poules mangent les œufs', en: 'Hens eating eggs', sw: 'Kuku wanakula mayai' } },
  { id: 'pecking', icon: '🪶', module: 12, title: { fr: 'Picage des plumes / blessures', en: 'Feather pecking / wounds', sw: 'Kudonoana manyoya / majeraha' } },
  { id: 'mould', icon: '🍞', module: 8, title: { fr: 'Aliment moisi ou qui sent mauvais', en: 'Feed is mouldy or smells bad', sw: 'Chakula kina ukungu au kinanuka' } },
  { id: 'shells', icon: '🥚', module: 7, title: { fr: 'Coquilles fines ou œufs cassés', en: 'Thin shells or broken eggs', sw: 'Maganda membamba au mayai yaliyovunjika' } },
  { id: 'heat', icon: '🌡️', module: 4, title: { fr: 'Il fait très chaud, les poules halètent', en: 'Very hot, hens are panting', sw: 'Joto kali, kuku wanahema' } }
];

/* ---------- Default task checklist ---------- */
REF.tasks = [
  { key: 'collect', freq: 'daily', icon: '🥚', title: { fr: 'Ramasser les œufs (2 à 3 fois)', en: 'Collect eggs (2 to 3 times)', sw: 'Kusanya mayai (mara 2 hadi 3)' } },
  { key: 'water', freq: 'daily', icon: '💧', title: { fr: 'Laver et remplir les abreuvoirs', en: 'Wash and fill the drinkers', sw: 'Osha na jaza vyombo vya maji' } },
  { key: 'feed', freq: 'daily', icon: '🌽', title: { fr: 'Donner l’aliment et noter la quantité', en: 'Give feed and note the amount', sw: 'Toa chakula na andika kiasi' } },
  { key: 'look', freq: 'daily', icon: '👀', title: { fr: 'Observer les oiseaux (malades ? morts ?)', en: 'Look at the birds (sick? dead?)', sw: 'Angalia kuku (wagonjwa? waliokufa?)' } },
  { key: 'record', freq: 'daily', icon: '📱', title: { fr: 'Noter les œufs dans l’application', en: 'Record eggs in the app', sw: 'Andika mayai kwenye programu' } },
  { key: 'feeders', freq: 'weekly', icon: '🧽', title: { fr: 'Nettoyer les mangeoires', en: 'Clean the feeders', sw: 'Safisha vyombo vya chakula' } },
  { key: 'litter', freq: 'weekly', icon: '🪵', title: { fr: 'Retourner la litière, enlever les parties mouillées', en: 'Turn the litter, remove wet parts', sw: 'Geuza matandiko, ondoa sehemu zenye unyevu' } },
  { key: 'stock', freq: 'weekly', icon: '📦', title: { fr: 'Vérifier le stock d’aliment et de médicaments', en: 'Check feed and medicine stock', sw: 'Angalia akiba ya chakula na dawa' } },
  { key: 'weigh', freq: 'weekly', icon: '⚖️', title: { fr: 'Peser 10 oiseaux (poulettes)', en: 'Weigh 10 birds (pullets)', sw: 'Pima kuku 10 (vijike)' } },
  { key: 'rats', freq: 'weekly', icon: '🐀', title: { fr: 'Contrôler rats et trous dans le grillage', en: 'Check for rats and holes in the wire', sw: 'Angalia panya na matundu kwenye wavu' } },
  { key: 'deepclean', freq: 'monthly', icon: '🧹', title: { fr: 'Grand nettoyage des nids et du matériel', en: 'Deep clean nests and equipment', sw: 'Usafi mkubwa wa viota na vifaa' } },
  { key: 'report', freq: 'monthly', icon: '📊', title: { fr: 'Lire le rapport du mois', en: 'Read the monthly report', sw: 'Soma ripoti ya mwezi' } },
  { key: 'rate', freq: 'monthly', icon: '💱', title: { fr: 'Mettre à jour le taux de change', en: 'Update the exchange rate', sw: 'Sasisha kiwango cha kubadilisha fedha' } },
  { key: 'prices', freq: 'monthly', icon: '🏷️', title: { fr: 'Noter les prix du marché', en: 'Note market prices', sw: 'Andika bei za soko' } },
  { key: 'backup', freq: 'monthly', icon: '💾', title: { fr: 'Faire une sauvegarde (WhatsApp)', en: 'Make a backup (WhatsApp)', sw: 'Hifadhi nakala (WhatsApp)' } }
];

REF.expenseCats = ['chicks', 'feed', 'medicine', 'labour', 'transport', 'rent', 'electricity', 'equipment', 'other'];
REF.feedTypes = ['chick', 'grower', 'layer', 'ingredient'];
REF.payMethods = ['cash', 'mpesa', 'airtel', 'orange'];
REF.saleItems = ['eggs', 'hens', 'manure', 'other'];
REF.priceItems = ['egg_tray', 'feed_layer', 'feed_chick', 'doc', 'pol', 'spent_hen', 'maize', 'soya'];
REF.deathCauses = ['unknown', 'disease', 'heat', 'cold', 'predator', 'pecking', 'accident'];

/* Competitor TYPES found in research (Nov 2026). No named layer farm on the Kavumu axis and no
   Bukavu egg price were found online, so these are starting points without prices: she fills them in. */
REF.compSeeds = [
  { seed: 'city', kind: 'farm', birds: 196, place: 'Bukavu : Ibanda, Kadutu, Bagira',
    name: { fr: 'Petites fermes de Bukavu', en: 'Small Bukavu farms', sw: 'Mashamba madogo ya Bukavu' },
    notes: { fr: 'Enquête 2026 (60 éleveurs) : environ 196 poules en moyenne, souvent une activité à côté. Seuls 15 % produisent surtout des œufs (beaucoup à Ibanda). Presque tous achètent l’aliment importé. Allez voir leurs prix au marché.',
      en: '2026 survey (60 farmers): about 196 hens on average, often a side activity. Only 15% mainly produce eggs (many in Ibanda). Almost all buy imported feed. Check their prices at the market.',
      sw: 'Utafiti wa 2026 (wafugaji 60): wastani wa kuku 196, mara nyingi ni kazi ya pembeni. 15% tu wanazalisha hasa mayai (wengi Ibanda). Karibu wote wananunua chakula cha nje. Angalia bei zao sokoni.' } },
  { seed: 'import', kind: 'import', place: 'Rusizi → Bukavu',
    name: { fr: 'Œufs venant du Rwanda', en: 'Eggs from Rwanda', sw: 'Mayai kutoka Rwanda' },
    notes: { fr: 'Bukavu dépend beaucoup des produits du Rwanda, mais aucune donnée chiffrée sur les œufs n’a été trouvée. La frontière a été fermée plusieurs fois (2025, Ebola en mai 2026) : quand elle ferme, les œufs locaux sont plus demandés. Notez leur prix quand vous les voyez.',
      en: 'Bukavu relies heavily on goods from Rwanda, but no figures on eggs were found. The border closed several times (2025, Ebola in May 2026): when it closes, local eggs are in more demand. Record their price when you see them.',
      sw: 'Bukavu inategemea sana bidhaa za Rwanda, lakini hakuna takwimu za mayai zilizopatikana. Mpaka ulifungwa mara kadhaa (2025, Ebola Mei 2026): ukifungwa, mayai ya hapa yanatafutwa zaidi. Andika bei yao ukiyaona.' } },
  { seed: 'village', kind: 'backyard', place: 'Kavumu, Katana, Kabare',
    name: { fr: 'Poules de village', en: 'Village hens', sw: 'Kuku wa kienyeji' },
    notes: { fr: 'Poules locales en liberté : peu d’œufs, vendus à l’unité, souvent plus chers par œuf. Ce ne sont pas les mêmes clients que les plateaux, mais ils comptent dans les villages.',
      en: 'Free-range local hens: few eggs, sold one by one, often dearer per egg. Not the same customers as trays, but they matter in villages.',
      sw: 'Kuku wa kienyeji wanaozurura: mayai machache, yanauzwa moja moja, mara nyingi bei ghali kwa yai. Si wateja wale wale wa trei, lakini wana nafasi vijijini.' } }
];
