/* Meat-chicken course modules 110–112. Every text is [français, English, Kiswahili]. */

LESSONS[110] = {
  min: 11,
  goals: [
    ['Trouver des clients avant d’acheter les poussins', 'Find customers before buying the chicks', 'Kupata wateja kabla ya kununua vifaranga'],
    ['Vendre par poulet ou au kilo, vivant ou abattu', 'Sell per bird or per kilo, live or dressed', 'Kuuza kwa kuku au kwa kilo, hai au aliyechinjwa'],
    ['Fixer un prix qui couvre vos coûts', 'Set a price that covers your costs', 'Kuweka bei inayolipa gharama zako'],
    ['Gagner contre les concurrents et se faire payer', 'Beat competitors and get paid', 'Kushinda washindani na kulipwa']
  ],
  body: [
    { t: 'h', x: ['Les clients d’abord, les poussins ensuite', 'Customers first, chicks second', 'Wateja kwanza, vifaranga baadaye'] },
    { t: 'p', x: ['Un {{broiler|poulet de chair}} doit être vendu **à la bonne date**. Chaque jour de trop, il mange de l’aliment que vous payez. Il faut donc savoir **qui achètera vos poulets avant même de commander les poussins**.',
      'A {{broiler|meat chicken}} must be sold **on the right date**. Every extra day, it eats feed that you pay for. So you must know **who will buy your chickens before you even order the chicks**.',
      '{{broiler|Kuku wa nyama}} lazima auzwe **tarehe inayofaa**. Kila siku ya ziada, anakula chakula unacholipia. Kwa hiyo lazima ujue **nani atanunua kuku wako hata kabla ya kuagiza vifaranga**.'] },
    { t: 'local', x: ['Dans l’enquête de 2026 auprès de 60 éleveurs de Bukavu, **la viande est le produit le plus demandé** (50 % des réponses). La demande existe. Votre travail : trouver **vos** clients et leur donner une raison de revenir.',
      'In the 2026 survey of 60 Bukavu farmers, **meat is the most sought product** (50% of answers). The demand is there. Your job: find **your** customers and give them a reason to come back.',
      'Katika utafiti wa 2026 kwa wafugaji 60 wa Bukavu, **nyama ndiyo bidhaa inayotafutwa zaidi** (50% ya majibu). Mahitaji yapo. Kazi yako: pata **wateja wako** na uwape sababu ya kurudi.'] },
    { t: 'table', head: [['Client', 'Customer', 'Mteja'], ['Ce qu’il veut', 'What they want', 'Anataka nini'], ['Conseil', 'Advice', 'Ushauri']],
      rows: [
        [['Ménages, voisins', 'Households, neighbours', 'Familia, majirani'], ['1 ou 2 poulets, frais, pas trop chers', '1 or 2 birds, fresh, not too dear', 'Kuku 1 au 2, wabichi, bei isiyo kubwa'], ['Prenez les numéros, envoyez un message quelques jours avant la vente', 'Take phone numbers, send a message a few days before the sale', 'Chukua namba za simu, tuma ujumbe siku chache kabla ya kuuza']],
        [['Restaurants, hôtels', 'Restaurants, hotels', 'Migahawa, hoteli'], ['Poids régulier, livraison à l’heure, chaque semaine', 'Steady weight, delivery on time, every week', 'Uzito unaolingana, kufikisha kwa wakati, kila wiki'], ['Un bon client régulier vaut mieux que dix clients d’un jour', 'One good regular customer is worth more than ten one-day customers', 'Mteja mmoja mzuri wa kudumu ni bora kuliko wateja kumi wa siku moja']],
        [['Revendeurs du marché', 'Market resellers', 'Wachuuzi wa sokoni'], ['Beaucoup de poulets d’un coup, prix bas', 'Many birds at once, low price', 'Kuku wengi kwa mara moja, bei ya chini'], ['Utile pour vider la bande vite ; vérifiez que le prix couvre vos coûts', 'Useful to empty the batch fast; check the price covers your costs', 'Inasaidia kumaliza kundi haraka; hakikisha bei inalipa gharama zako']],
        [['Fêtes, mariages, églises, écoles', 'Celebrations, weddings, churches, schools', 'Sherehe, harusi, makanisa, shule'], ['Grosse commande à une date fixe', 'Big order on a fixed date', 'Agizo kubwa tarehe maalum'], ['Demandez une **avance** à la commande', 'Ask for a **deposit** with the order', 'Omba **malipo ya awali** wakati wa kuagiza']]
      ],
      note: ['Commencez par une liste de 10 à 20 personnes ou lieux qui achètent du poulet. Notez-les comme clients dans l’app.', 'Start with a list of 10 to 20 people or places that buy chicken. Save them as customers in the app.', 'Anza na orodha ya watu au mahali 10 hadi 20 wanaonunua kuku. Waandike kama wateja kwenye programu.'] },
    { t: 'h', x: ['Par poulet ou au kilo ? Vivant ou abattu ?', 'Per bird or per kilo? Live or dressed?', 'Kwa kuku au kwa kilo? Hai au aliyechinjwa?'] },
    { t: 'ul', x: [
      ['**Par poulet** : simple, mais un gros poulet et un petit poulet ont le même prix. Vous perdez sur les gros.', '**Per bird**: simple, but a big bird and a small bird have the same price. You lose on the big ones.', '**Kwa kuku**: ni rahisi, lakini kuku mkubwa na mdogo wana bei moja. Unapoteza kwa wakubwa.'],
      ['**Au kilo** ({{live_weight|poids vif}}) : plus juste. **Pesez devant le client**, avec une balance qu’il peut lire. La confiance fait revenir les clients.', '**Per kilo** ({{live_weight|live weight}}): fairer. **Weigh in front of the customer**, on a scale they can read. Trust brings customers back.', '**Kwa kilo** ({{live_weight|uzito akiwa hai}}): ni haki zaidi. **Pima mbele ya mteja**, kwa mzani anaoweza kusoma. Uaminifu unawarudisha wateja.'],
      ['**Abattu** (prêt à cuire) : se vend plus cher au kilo, mais demande du travail, de l’eau propre et de l’hygiène (module 109). Le poulet abattu pèse environ **les ¾ du poids vif** ({{carcass_yield|rendement carcasse}}, guide Cobb).', '**Dressed** (ready to cook): sells for more per kilo, but needs work, clean water and hygiene (module 109). A dressed bird weighs about **¾ of its live weight** ({{carcass_yield|carcass yield}}, Cobb guide).', '**Aliyechinjwa** (tayari kupikwa): anauzwa bei kubwa zaidi kwa kilo, lakini anahitaji kazi, maji safi na usafi (somo 109). Kuku aliyechinjwa ana uzito wa karibu **¾ ya uzito wake akiwa hai** ({{carcass_yield|mavuno ya nyama}}, mwongozo wa Cobb).']
    ] },
    { t: 'tip', x: ['Un poulet vivant de 2 kg donne environ 1,5 kg de viande prête à cuire. Si vous vendez abattu, votre prix au kilo doit donc être **plus haut** que le prix vif, plus le travail.', 'A 2 kg live bird gives about 1.5 kg of ready-to-cook meat. If you sell dressed, your price per kilo must be **higher** than the live price, plus the work.', 'Kuku hai wa kg 2 anatoa karibu kg 1,5 za nyama tayari kupikwa. Ukiuza aliyechinjwa, bei yako kwa kilo lazima iwe **juu zaidi** ya bei ya kuku hai, pamoja na kazi.'] },
    { t: 'h', x: ['Fixer le prix', 'Setting the price', 'Kuweka bei'] },
    { t: 'p', x: ['Le prix se fixe en deux étapes. **1.** Calculez ce que vous coûte un poulet : c’est votre prix **minimum**. **2.** Regardez le prix du marché. Si le marché paie moins que votre coût, ne vendez pas à perte sans réfléchir : cherchez d’autres clients, ou réduisez vos coûts au prochain lot.',
      'The price is set in two steps. **1.** Work out what one bird costs you: that is your **minimum** price. **2.** Look at the market price. If the market pays less than your cost, do not sell at a loss without thinking: look for other customers, or cut your costs next batch.',
      'Bei inawekwa kwa hatua mbili. **1.** Hesabu kuku mmoja anakugharimu kiasi gani: hiyo ndiyo bei yako ya **chini kabisa**. **2.** Angalia bei ya sokoni. Kama soko linalipa chini ya gharama yako, usiuze kwa hasara bila kufikiri: tafuta wateja wengine, au punguza gharama kwa kundi lijalo.'] },
    { t: 'calc', k: 'bcost' },
    { t: 'local', x: ['Nous n’avons **trouvé aucun prix publié du poulet à Bukavu**. Notez vous-même les vrais prix (marchés, boutiques, restaurants) dans l’écran Prix. Pour comparer : au Rwanda en 2025, les éleveurs recevaient 2 500 à 2 800 RWF/kg vif alors que produire coûtait 3 200 à 3 500 RWF/kg ; beaucoup perdaient de l’argent. Au Rwanda, le prix monte en fin d’année (fêtes) : à Kigali, 6 500 RWF/kg au détail le 31 décembre 2025.',
      'We **found no published chicken price for Bukavu**. Record the real prices yourself (markets, shops, restaurants) on the Prices screen. For comparison: in Rwanda in 2025, farmers received RWF 2,500–2,800/kg live while producing cost RWF 3,200–3,500/kg; many lost money. In Rwanda the price rises at year end (festivals): in Kigali, RWF 6,500/kg retail on 31 December 2025.',
      '**Hatukupata bei yoyote ya kuku iliyochapishwa kwa Bukavu**. Andika mwenyewe bei za kweli (masoko, maduka, migahawa) kwenye skrini ya Bei. Kwa kulinganisha: Rwanda mwaka 2025, wafugaji walipata RWF 2 500–2 800/kg kuku hai wakati kuzalisha kuligharimu RWF 3 200–3 500/kg; wengi walipata hasara. Rwanda bei inapanda mwisho wa mwaka (sikukuu): Kigali, RWF 6 500/kg rejareja tarehe 31 Desemba 2025.'] },
    { t: 'tool', href: '#/prices', x: ['🏷️ Noter les prix du marché', '🏷️ Record market prices', '🏷️ Andika bei za sokoni'] },
    { t: 'tip', x: ['Les fêtes de fin d’année font monter la demande. Si vous voulez vendre en décembre, comptez à l’envers : poussins commandés et arrivés **environ 6 semaines avant** la date de vente.', 'Year-end festivals push demand up. If you want to sell in December, count backwards: chicks ordered and arrived **about 6 weeks before** the sale date.', 'Sikukuu za mwisho wa mwaka zinaongeza mahitaji. Ukitaka kuuza Desemba, hesabu kurudi nyuma: vifaranga waagizwe na wafike **karibu wiki 6 kabla** ya tarehe ya kuuza.'] },
    { t: 'h', x: ['Les concurrents', 'Your competitors', 'Washindani wako'] },
    { t: 'table', head: [['Concurrent', 'Competitor', 'Mshindani'], ['Sa force', 'Their strength', 'Nguvu yao'], ['Votre réponse', 'Your answer', 'Jibu lako']],
      rows: [
        [['Poulets du village', 'Village chickens', 'Kuku wa kienyeji'], ['Goût apprécié, partout', 'Taste people like, everywhere', 'Ladha inayopendwa, wanapatikana kila mahali'], ['Plus de viande, poids régulier, disponible à date fixe', 'More meat, steady weight, available on a fixed date', 'Nyama zaidi, uzito unaolingana, wanapatikana tarehe maalum']],
        [['Autres fermes', 'Other farms', 'Mashamba mengine'], ['Mêmes poulets que vous', 'Same birds as you', 'Kuku kama wako'], ['Service : livraison, ponctualité, honnêteté sur le poids', 'Service: delivery, punctuality, honest weight', 'Huduma: kufikisha, kufika kwa wakati, uzito wa haki']],
        [['Poulet congelé importé', 'Imported frozen chicken', 'Kuku wa barafu kutoka nje'], ['Souvent moins cher', 'Often cheaper', 'Mara nyingi ni rahisi zaidi'], ['**Fraîcheur**, livraison, poulet vivant ou abattu le jour même', '**Freshness**, delivery, live or slaughtered the same day', '**Ubichi**, kufikisha, kuku hai au aliyechinjwa siku hiyo hiyo']]
      ] },
    { t: 'tool', href: '#/contacts/competitor', x: ['👥 Noter mes concurrents et leurs prix', '👥 Record my competitors and their prices', '👥 Andika washindani wangu na bei zao'] },
    { t: 'h', x: ['Se faire payer', 'Getting paid', 'Kulipwa'] },
    { t: 'ul', x: [
      ['**Le crédit est l’ennemi de la prochaine bande** : sans argent rentré, pas de poussins ni d’aliment pour le lot suivant.', '**Credit is the enemy of the next batch**: without money coming in, no chicks or feed for the next batch.', '**Mkopo ni adui wa kundi lijalo**: bila pesa kuingia, hakuna vifaranga wala chakula kwa kundi linalofuata.'],
      ['Faites crédit seulement à des clients **connus et réguliers**, pour une petite somme, avec une **date de paiement** écrite.', 'Give credit only to **known, regular** customers, for a small amount, with a written **payment date**.', 'Toa mkopo kwa wateja **unaowajua na wa kudumu** tu, kwa kiasi kidogo, na **tarehe ya kulipa** iliyoandikwa.'],
      ['Pas de nouveau crédit tant que l’ancien n’est pas payé.', 'No new credit until the old one is paid.', 'Hakuna mkopo mpya mpaka ule wa zamani ulipwe.'],
      ['Le {{mobile_money}} est pratique et laisse une trace. Vérifiez que l’argent est **arrivé** sur votre téléphone avant de remettre les poulets.', '{{mobile_money|Mobile money}} is handy and leaves a record. Check the money has **arrived** on your phone before handing over the birds.', '{{mobile_money}} ni rahisi na inaacha kumbukumbu. Hakikisha pesa **imefika** kwenye simu yako kabla ya kumpa mteja kuku.'],
      ['Notez **chaque vente** dans l’app, le jour même, avec la bande, le nombre, le poids et ce qui reste dû.', 'Record **every sale** in the app, the same day, with the batch, number, weight and anything still owed.', 'Andika **kila mauzo** kwenye programu, siku hiyo hiyo, pamoja na kundi, idadi, uzito na kinachobaki kudaiwa.']
    ] },
    { t: 'warn', x: ['Ne vendez **jamais** des poulets encore sous {{withdrawal|délai d’attente}} d’un médicament, ni des poulets malades. Un client malade ne revient pas, et il parle.', '**Never** sell birds still within a medicine {{withdrawal|withdrawal period}}, nor sick birds. A customer who falls ill does not come back, and they talk.', '**Kamwe** usiuze kuku walio bado ndani ya {{withdrawal|muda wa kusubiri}} wa dawa, wala kuku wagonjwa. Mteja anayeugua harudi, na anawaambia wengine.'] },
    { t: 'tool', href: '#/form/sale', x: ['💵 Noter une vente', '💵 Record a sale', '💵 Andika mauzo'] }
  ],
  tips: [
    ['Prévenez vos clients **une semaine avant** la vente : « Mes poulets seront prêts samedi. Combien en voulez-vous ? »', 'Tell your customers **a week before** the sale: “My chickens will be ready on Saturday. How many do you want?”', 'Waambie wateja wako **wiki moja kabla** ya kuuza: “Kuku wangu watakuwa tayari Jumamosi. Unataka wangapi?”'],
    ['Gardez une balance propre et juste ; montrez le chiffre au client.', 'Keep a clean, accurate scale; show the number to the customer.', 'Weka mzani safi na sahihi; mwonyeshe mteja namba.'],
    ['Demandez à chaque client satisfait de vous présenter une autre personne.', 'Ask every happy customer to introduce you to one more person.', 'Mwombe kila mteja aliyeridhika akutambulishe kwa mtu mwingine mmoja.'],
    ['Notez les prix des concurrents chaque mois, même quand vous n’avez rien à vendre.', 'Record competitors’ prices every month, even when you have nothing to sell.', 'Andika bei za washindani kila mwezi, hata kama huna kitu cha kuuza.']
  ],
  mistakes: [
    ['Acheter les poussins d’abord et chercher les clients quand les poulets sont déjà lourds.', 'Buying chicks first and looking for customers when the birds are already heavy.', 'Kununua vifaranga kwanza na kutafuta wateja wakati kuku tayari ni wazito.'],
    ['Fixer le prix en copiant le voisin, sans connaître son propre coût par poulet.', 'Setting the price by copying the neighbour, without knowing your own cost per bird.', 'Kuweka bei kwa kumwiga jirani, bila kujua gharama yako kwa kuku mmoja.'],
    ['Donner beaucoup de crédit et ne plus avoir d’argent pour la bande suivante.', 'Giving a lot of credit and having no money for the next batch.', 'Kutoa mikopo mingi na kukosa pesa kwa kundi linalofuata.'],
    ['Vendre « à l’œil » au lieu de peser.', 'Selling “by eye” instead of weighing.', 'Kuuza “kwa kukadiria kwa macho” badala ya kupima.']
  ],
  checklist: [
    ['J’ai une liste d’au moins 10 clients avant de commander les poussins', 'I have a list of at least 10 customers before ordering chicks', 'Nina orodha ya wateja angalau 10 kabla ya kuagiza vifaranga'],
    ['Je connais mon coût par poulet (calculateur)', 'I know my cost per bird (calculator)', 'Ninajua gharama yangu kwa kuku mmoja (kikokotoo)'],
    ['J’ai noté les prix du marché dans l’app ce mois-ci', 'I recorded market prices in the app this month', 'Nimeandika bei za sokoni kwenye programu mwezi huu'],
    ['J’ai une balance pour peser devant le client', 'I have a scale to weigh in front of the customer', 'Nina mzani wa kupima mbele ya mteja'],
    ['J’ai prévenu mes clients une semaine avant la vente', 'I told my customers a week before the sale', 'Nimewaambia wateja wangu wiki moja kabla ya kuuza'],
    ['Chaque vente est notée dans l’app le jour même', 'Every sale is recorded in the app the same day', 'Kila mauzo yanaandikwa kwenye programu siku hiyo hiyo']
  ],
  quiz: [
    { q: ['Quand faut-il chercher les clients ?', 'When should you look for customers?', 'Unapaswa kutafuta wateja lini?'],
      a: [['Quand les poulets ont 6 semaines', 'When the birds are 6 weeks old', 'Kuku wakiwa na wiki 6'], ['Avant de commander les poussins', 'Before ordering the chicks', 'Kabla ya kuagiza vifaranga'], ['Après la première mort', 'After the first death', 'Baada ya kifo cha kwanza']], c: 1,
      why: ['Un poulet prêt qui attend un client mange de l’aliment chaque jour : il faut connaître les acheteurs avant de commencer.', 'A ready bird waiting for a customer eats feed every day: you need to know the buyers before you start.', 'Kuku aliye tayari anayesubiri mteja anakula chakula kila siku: lazima ujue wanunuzi kabla ya kuanza.'] },
    { q: ['Un poulet vivant pèse 2 kg. Abattu et vidé, il pèse environ…', 'A live bird weighs 2 kg. Dressed, it weighs about…', 'Kuku hai ana uzito wa kg 2. Akichinjwa na kusafishwa, ana uzito wa karibu…'],
      a: [['2 kg', '2 kg', 'kg 2'], ['1 kg', '1 kg', 'kg 1'], ['1,5 kg', '1.5 kg', 'kg 1,5']], c: 2,
      why: ['Selon le guide Cobb, la carcasse fait environ ¾ du poids vif.', 'According to the Cobb guide, the carcass is about ¾ of the live weight.', 'Kulingana na mwongozo wa Cobb, mzoga ni karibu ¾ ya uzito wa kuku hai.'] },
    { q: ['Le poulet congelé importé est moins cher. Que vendez-vous de mieux ?', 'Imported frozen chicken is cheaper. What do you sell better?', 'Kuku wa barafu kutoka nje ni rahisi zaidi. Wewe unauza nini bora zaidi?'],
      a: [['La fraîcheur, la livraison et un poids régulier', 'Freshness, delivery and steady weight', 'Ubichi, kufikisha na uzito unaolingana'], ['Un prix encore plus bas, même à perte', 'An even lower price, even at a loss', 'Bei ya chini zaidi, hata kwa hasara'], ['Rien, il faut arrêter', 'Nothing, you must stop', 'Hakuna, lazima uache']], c: 0,
      why: ['Vendre sous son coût vide la caisse. Votre force est le produit frais, local et le service.', 'Selling below cost empties the cash box. Your strength is fresh local product and service.', 'Kuuza chini ya gharama kunamaliza pesa. Nguvu yako ni bidhaa mbichi ya hapa na huduma.'] },
    { q: ['Quel est votre prix minimum ?', 'What is your minimum price?', 'Bei yako ya chini kabisa ni ipi?'],
      a: [['Le prix du voisin', 'The neighbour’s price', 'Bei ya jirani'], ['Votre coût par poulet', 'Your cost per bird', 'Gharama yako kwa kuku mmoja'], ['Le prix de l’an passé', 'Last year’s price', 'Bei ya mwaka uliopita']], c: 1,
      why: ['En dessous de votre coût par poulet, chaque vente vous fait perdre de l’argent.', 'Below your cost per bird, every sale loses you money.', 'Chini ya gharama yako kwa kuku mmoja, kila mauzo yanakuletea hasara.'] },
    { q: ['Un client paie par mobile money. Quand donner les poulets ?', 'A customer pays by mobile money. When do you hand over the birds?', 'Mteja analipa kwa mobile money. Uwape kuku lini?'],
      a: [['Tout de suite, il a dit qu’il a payé', 'At once, they said they paid', 'Mara moja, amesema amelipa'], ['Le lendemain', 'The next day', 'Kesho yake'], ['Quand l’argent est arrivé sur votre téléphone', 'When the money has arrived on your phone', 'Pesa ikishafika kwenye simu yako']], c: 2,
      why: ['Vérifiez toujours le message de votre opérateur, pas une capture d’écran du client.', 'Always check your operator’s message, not the customer’s screenshot.', 'Kila mara angalia ujumbe wa kampuni ya simu yako, si picha ya skrini ya mteja.'] }
  ],
  sources: [SRC.bukavu26, SRC.cobb, SRC.rwPrice, SRC.tz24, SRC.mopani]
};

LESSONS[111] = {
  min: 10,
  goals: [
    ['Savoir quoi noter, et quand', 'Know what to record, and when', 'Kujua nini cha kuandika, na lini'],
    ['Suivre l’argent de chaque bande', 'Follow the money of each batch', 'Kufuatilia pesa ya kila kundi'],
    ['Lire les chiffres clés : mortalité, ICA, coût par poulet', 'Read the key numbers: mortality, FCR, cost per bird', 'Kusoma hesabu muhimu: vifo, FCR, gharama kwa kuku'],
    ['Séparer l’argent de la ferme et de la maison', 'Keep farm money and household money apart', 'Kutenganisha pesa ya shamba na ya nyumbani']
  ],
  body: [
    { t: 'h', x: ['Une bande = un petit projet', 'One batch = one small project', 'Kundi moja = mradi mdogo mmoja'] },
    { t: 'p', x: ['Chaque bande a un début (les poussins arrivent) et une fin (le dernier poulet est vendu). Entre les deux, **notez tout ce qui entre et sort**. À la fin, l’app vous dit si cette bande a **gagné ou perdu** de l’argent, et pourquoi.',
      'Each batch has a start (the chicks arrive) and an end (the last bird is sold). In between, **record everything that comes in and goes out**. At the end, the app tells you whether this batch **made or lost** money, and why.',
      'Kila kundi lina mwanzo (vifaranga wanafika) na mwisho (kuku wa mwisho anauzwa). Katikati, **andika kila kinachoingia na kutoka**. Mwishoni, programu inakuambia kama kundi hili **limepata faida au hasara**, na kwa nini.'] },
    { t: 'table', head: [['Quand', 'When', 'Lini'], ['Quoi noter', 'What to record', 'Nini cha kuandika'], ['Où dans l’app', 'Where in the app', 'Wapi kwenye programu']],
      rows: [
        [['Arrivée', 'Arrival', 'Kufika'], ['Nombre de poussins, race, prix, fournisseur', 'Number of chicks, breed, price, supplier', 'Idadi ya vifaranga, aina, bei, muuzaji'], ['＋ → Nouvelle bande', '＋ → New batch', '＋ → Kundi jipya']],
        [['Chaque jour', 'Every day', 'Kila siku'], ['Aliment donné, morts (et la cause si vous la devinez)', 'Feed given, deaths (and the cause if you can guess it)', 'Chakula kilichotolewa, vifo (na sababu kama unaweza kukisia)'], ['＋ → Aliment · Mort', '＋ → Feed · Death', '＋ → Chakula · Kifo']],
        [['Chaque semaine', 'Every week', 'Kila wiki'], ['Pesée de 10 poulets', 'Weighing of 10 birds', 'Kupima kuku 10'], ['＋ → Pesée', '＋ → Weighing', '＋ → Kupima']],
        [['À chaque achat', 'Each purchase', 'Kila ununuzi'], ['Aliment, vaccins, médicaments, charbon, litière, transport — **avec la bande**', 'Feed, vaccines, medicines, charcoal, litter, transport — **with the batch**', 'Chakula, chanjo, dawa, mkaa, matandiko, usafiri — **pamoja na kundi**'], ['＋ → Dépense', '＋ → Expense', '＋ → Matumizi']],
        [['À chaque vente', 'Each sale', 'Kila mauzo'], ['Client, nombre, kg, prix, payé ou dû', 'Customer, number, kg, price, paid or owed', 'Mteja, idadi, kg, bei, amelipa au anadaiwa'], ['＋ → Vente', '＋ → Sale', '＋ → Mauzo']]
      ] },
    { t: 'tip', x: ['Quand vous notez une dépense, **choisissez la bande** dans le formulaire. Sinon l’app ne peut pas compter ce que la bande a coûté.', 'When you record an expense, **choose the batch** in the form. Otherwise the app cannot count what the batch cost.', 'Unapoandika matumizi, **chagua kundi** kwenye fomu. La sivyo programu haiwezi kuhesabu kundi limegharimu kiasi gani.'] },
    { t: 'tool', href: '#/form/expense', x: ['🧾 Noter une dépense pour la bande', '🧾 Record an expense for the batch', '🧾 Andika matumizi ya kundi'] },
    { t: 'local', x: ['À Bukavu, **93 % des éleveurs** de l’enquête 2026 n’ont pas accès à un vétérinaire, et **82 %** n’ont reçu aucune formation. Vos notes sont donc précieuses : avec les dates des morts, des vaccins et des pesées, un vétérinaire ou un agrovet peut vous aider **même par téléphone**.',
      'In Bukavu, **93% of farmers** in the 2026 survey have no access to a vet, and **82%** have had no training. So your records are precious: with the dates of deaths, vaccines and weighings, a vet or agrovet can help you **even by phone**.',
      'Bukavu, **93% ya wafugaji** katika utafiti wa 2026 hawana daktari wa mifugo, na **82%** hawajapata mafunzo yoyote. Kwa hiyo kumbukumbu zako ni za thamani: ukiwa na tarehe za vifo, chanjo na kupima, daktari wa mifugo au agrovet anaweza kukusaidia **hata kwa simu**.'] },
    { t: 'h', x: ['Les chiffres qui comptent', 'The numbers that matter', 'Hesabu zilizo muhimu'] },
    { t: 'table', head: [['Chiffre', 'Number', 'Hesabu'], ['Comment le calculer', 'How to work it out', 'Jinsi ya kuhesabu'], ['Repère', 'Benchmark', 'Kipimo']],
      rows: [
        [['{{mortality|Mortalité}} de la bande', 'Batch {{mortality}}', '{{mortality|Vifo}} vya kundi'], ['Morts ÷ poussins reçus × 100', 'Deaths ÷ chicks received × 100', 'Vifo ÷ vifaranga waliopokelewa × 100'], ['Zambie, petits éleveurs : 7,6 % en moyenne. Faites mieux.', 'Zambia, small farmers: 7.6% on average. Aim to do better.', 'Zambia, wafugaji wadogo: 7,6% kwa wastani. Jitahidi kufanya vizuri zaidi.']],
        [['{{fcr|ICA}} (indice de consommation)', '{{fcr|FCR}} (feed conversion)', '{{fcr|FCR}} (ubadilishaji wa chakula)'], ['kg d’aliment mangé ÷ kg de poids vif', 'kg of feed eaten ÷ kg of live weight', 'kg za chakula kilicholiwa ÷ kg za uzito hai'], ['Guides Cobb/Ross : 1,4 à 35 jours, 1,5–1,6 à 42 jours (conditions idéales). Petite ferme : souvent autour de 2 (estimation).', 'Cobb/Ross guides: 1.4 at 35 days, 1.5–1.6 at 42 days (ideal conditions). Small farm: often around 2 (estimate).', 'Miongozo ya Cobb/Ross: 1,4 siku 35, 1,5–1,6 siku 42 (hali bora kabisa). Shamba dogo: mara nyingi karibu 2 (makadirio).']],
        [['Poids moyen à la vente', 'Average weight at sale', 'Uzito wa wastani wakati wa kuuza'], ['Dernière pesée de 10 poulets', 'Last weighing of 10 birds', 'Kupima kwa mwisho kwa kuku 10'], ['Petites fermes en Tanzanie : environ 2,0 kg vif', 'Small farms in Tanzania: about 2.0 kg live', 'Mashamba madogo Tanzania: karibu kg 2,0 hai']],
        [['Coût par poulet', 'Cost per bird', 'Gharama kwa kuku'], ['Tous les coûts de la bande ÷ poulets vendus', 'All batch costs ÷ birds sold', 'Gharama zote za kundi ÷ kuku waliouzwa'], ['Doit rester **sous** votre prix de vente', 'Must stay **below** your selling price', 'Lazima ibaki **chini** ya bei yako ya kuuza']],
        [['Résultat de la bande', 'Batch result', 'Matokeo ya kundi'], ['Ventes − tous les coûts', 'Sales − all costs', 'Mauzo − gharama zote'], ['Positif = bénéfice ; négatif = perte', 'Positive = profit; negative = loss', 'Chanya = faida; hasi = hasara']]
      ],
      note: ['Exemple simple d’ICA : 100 poulets de 2 kg = 200 kg vif. S’ils ont mangé 400 kg d’aliment, l’ICA = 400 ÷ 200 = **2**. Plus l’ICA est bas, mieux c’est.', 'Simple FCR example: 100 birds of 2 kg = 200 kg live. If they ate 400 kg of feed, FCR = 400 ÷ 200 = **2**. The lower the FCR, the better.', 'Mfano rahisi wa FCR: kuku 100 wa kg 2 = kg 200 hai. Kama walikula kg 400 za chakula, FCR = 400 ÷ 200 = **2**. FCR ikiwa chini, ni bora zaidi.'] },
    { t: 'p', x: ['L’aliment représente environ **70 % des coûts** d’une bande (étude en Afrique du Sud). C’est pourquoi l’{{fcr|ICA}} est si important : un ICA de 2,2 au lieu de 1,8, c’est beaucoup de sacs payés pour rien. Les causes courantes : aliment gaspillé, poulets malades, froid, vente trop tard.',
      'Feed is about **70% of the costs** of a batch (study in South Africa). That is why {{fcr|FCR}} matters so much: an FCR of 2.2 instead of 1.8 means many bags paid for nothing. Common causes: wasted feed, sick birds, cold, selling too late.',
      'Chakula ni karibu **70% ya gharama** za kundi (utafiti wa Afrika Kusini). Ndiyo sababu {{fcr|FCR}} ni muhimu sana: FCR ya 2,2 badala ya 1,8 ni magunia mengi yaliyolipiwa bure. Sababu za kawaida: chakula kinachomwagika, kuku wagonjwa, baridi, kuuza kwa kuchelewa.'] },
    { t: 'tool', href: '#/flocks', x: ['🐣 Voir mes bandes et leurs chiffres', '🐣 See my batches and their numbers', '🐣 Tazama makundi yangu na hesabu zake'] },
    { t: 'h', x: ['Le bilan de fin de bande', 'The end-of-batch review', 'Tathmini ya mwisho wa kundi'] },
    { t: 'anim', k: 'steps', items: [
      ['✅', ['Fermer la bande dans l’app', 'Close the batch in the app', 'Funga kundi kwenye programu']],
      ['📊', ['Lire le résultat : bénéfice ou perte ?', 'Read the result: profit or loss?', 'Soma matokeo: faida au hasara?']],
      ['⚖️', ['Comparer ICA, poids et mortalité au lot d’avant', 'Compare FCR, weight and mortality with the last batch', 'Linganisha FCR, uzito na vifo na kundi lililopita']],
      ['🔍', ['Trouver 1 ou 2 choses à améliorer', 'Find 1 or 2 things to improve', 'Tafuta jambo 1 au 2 la kuboresha']],
      ['💰', ['Mettre de côté l’argent de la bande suivante', 'Set aside the money for the next batch', 'Weka pembeni pesa ya kundi lijalo']]
    ], cap: ['15 minutes après chaque bande', '15 minutes after each batch', 'Dakika 15 baada ya kila kundi'] },
    { t: 'tool', href: '#/reports', x: ['📊 Voir mon rapport', '📊 See my report', '📊 Ona ripoti yangu'] },
    { t: 'h', x: ['L’argent de la ferme n’est pas l’argent de la maison', 'Farm money is not household money', 'Pesa ya shamba si pesa ya nyumbani'] },
    { t: 'ul', x: [
      ['Quand la bande est vendue, il y a **beaucoup d’argent d’un coup**. Une grande partie n’est pas un bénéfice : c’est l’argent des **poussins et de l’aliment** de la bande suivante.', 'When the batch is sold, there is **a lot of money at once**. Much of it is not profit: it is the money for the **chicks and feed** of the next batch.', 'Kundi likiuzwa, kuna **pesa nyingi kwa mara moja**. Sehemu kubwa si faida: ni pesa ya **vifaranga na chakula** cha kundi lijalo.'],
      ['Gardez une **caisse** ou un compte {{mobile_money}} **seulement pour la ferme**.', 'Keep a **cash box** or a {{mobile_money}} account **only for the farm**.', 'Weka **sanduku la pesa** au akaunti ya {{mobile_money}} **kwa ajili ya shamba tu**.'],
      ['Ne prenez pour la maison que le **bénéfice** calculé par l’app, pas tout l’argent des ventes.', 'Take for the home only the **profit** the app calculates, not all the sales money.', 'Chukua kwa ajili ya nyumbani **faida** tu inayohesabiwa na programu, si pesa yote ya mauzo.']
    ] },
    { t: 'warn', x: ['Les données sont **dans le téléphone**. Faites une sauvegarde après chaque bande (Réglages → Sauvegarder) et envoyez le fichier à une personne de confiance.', 'Data lives **on the phone**. Make a backup after each batch (Settings → Backup) and send the file to someone you trust.', 'Kumbukumbu ziko **ndani ya simu**. Hifadhi nakala (backup) baada ya kila kundi (Mipangilio → Hifadhi nakala) na utume faili kwa mtu unayemwamini.'] }
  ],
  tips: [
    ['Notez le soir, à la même heure, avant de fermer le poulailler.', 'Record in the evening, at the same time, before closing the house.', 'Andika jioni, saa ile ile, kabla ya kufunga banda.'],
    ['Comptez les sacs d’aliment ouverts : c’est plus facile que de peser chaque repas.', 'Count the feed bags opened: it is easier than weighing every meal.', 'Hesabu magunia ya chakula yaliyofunguliwa: ni rahisi kuliko kupima kila mlo.'],
    ['Gardez les reçus de chaque bande dans une enveloppe avec son nom.', 'Keep the receipts of each batch in an envelope with its name.', 'Weka risiti za kila kundi katika bahasha yenye jina lake.'],
    ['Comparez toujours une bande avec la précédente : c’est ainsi qu’on progresse.', 'Always compare a batch with the one before: that is how you improve.', 'Kila mara linganisha kundi na lililotangulia: hivyo ndivyo unavyoendelea.']
  ],
  mistakes: [
    ['Noter les dépenses sans choisir la bande : le coût par poulet devient faux.', 'Recording expenses without choosing the batch: the cost per bird becomes wrong.', 'Kuandika matumizi bila kuchagua kundi: gharama kwa kuku inakuwa si sahihi.'],
    ['Oublier les petites dépenses (charbon, transport, litière).', 'Forgetting small costs (charcoal, transport, litter).', 'Kusahau gharama ndogo (mkaa, usafiri, matandiko).'],
    ['Dépenser tout l’argent de la vente et ne pas pouvoir racheter de poussins.', 'Spending all the sales money and being unable to buy chicks again.', 'Kutumia pesa yote ya mauzo na kushindwa kununua vifaranga tena.'],
    ['Ne pas noter les morts « parce qu’il n’y en a qu’un ».', 'Not recording deaths “because it is only one”.', 'Kutoandika vifo “kwa sababu ni mmoja tu”.']
  ],
  checklist: [
    ['Ma bande est enregistrée dans l’app avec le nombre et le prix des poussins', 'My batch is in the app with the number and price of chicks', 'Kundi langu liko kwenye programu pamoja na idadi na bei ya vifaranga'],
    ['Je note aliment et morts chaque soir', 'I record feed and deaths every evening', 'Ninaandika chakula na vifo kila jioni'],
    ['Chaque dépense est liée à la bande', 'Every expense is linked to the batch', 'Kila matumizi yameunganishwa na kundi'],
    ['Je pèse 10 poulets chaque semaine', 'I weigh 10 birds every week', 'Ninapima kuku 10 kila wiki'],
    ['J’ai fait le bilan de ma dernière bande', 'I did the review of my last batch', 'Nimefanya tathmini ya kundi langu la mwisho'],
    ['La ferme a sa propre caisse', 'The farm has its own cash box', 'Shamba lina sanduku lake la pesa'],
    ['J’ai fait une sauvegarde après la dernière bande', 'I made a backup after the last batch', 'Nimehifadhi nakala (backup) baada ya kundi la mwisho']
  ],
  quiz: [
    { q: ['100 poulets pèsent en tout 200 kg et ont mangé 440 kg d’aliment. L’ICA est…', '100 birds weigh 200 kg in total and ate 440 kg of feed. The FCR is…', 'Kuku 100 wana uzito wa kg 200 jumla na walikula kg 440 za chakula. FCR ni…'],
      a: [['2,2', '2.2', '2,2'], ['0,45', '0.45', '0,45'], ['4,4', '4.4', '4,4']], c: 0,
      why: ['ICA = aliment ÷ poids vif = 440 ÷ 200 = 2,2.', 'FCR = feed ÷ live weight = 440 ÷ 200 = 2.2.', 'FCR = chakula ÷ uzito hai = 440 ÷ 200 = 2,2.'] },
    { q: ['Vous recevez 200 poussins et 10 meurent. La mortalité est…', 'You receive 200 chicks and 10 die. Mortality is…', 'Unapokea vifaranga 200 na 10 wanakufa. Vifo ni…'],
      a: [['10 %', '10%', '10%'], ['2 %', '2%', '2%'], ['5 %', '5%', '5%']], c: 2,
      why: ['10 ÷ 200 × 100 = 5 %. C’est mieux que la moyenne de 7,6 % trouvée chez les petits éleveurs de Zambie.', '10 ÷ 200 × 100 = 5%. That is better than the 7.6% average found among small farmers in Zambia.', '10 ÷ 200 × 100 = 5%. Ni bora kuliko wastani wa 7,6% uliopatikana kwa wafugaji wadogo Zambia.'] },
    { q: ['Quel coût est le plus gros dans une bande ?', 'Which cost is the biggest in a batch?', 'Gharama ipi ni kubwa zaidi katika kundi?'],
      a: [['Les vaccins', 'Vaccines', 'Chanjo'], ['L’aliment', 'Feed', 'Chakula'], ['La litière', 'Litter', 'Matandiko']], c: 1,
      why: ['L’aliment représente environ 70 % des coûts ; les poussins viennent ensuite.', 'Feed is about 70% of costs; chicks come next.', 'Chakula ni karibu 70% ya gharama; vifaranga wanafuata.'] },
    { q: ['Vous achetez du charbon pour chauffer les poussins. Dans l’app, vous…', 'You buy charcoal to heat the chicks. In the app, you…', 'Unanunua mkaa wa kuwapa vifaranga joto. Kwenye programu, wewe…'],
      a: [['ne notez rien, c’est petit', 'record nothing, it is small', 'huandiki chochote, ni kidogo'], ['le notez comme dépense de la maison', 'record it as a household expense', 'unaandika kama matumizi ya nyumbani'], ['le notez comme dépense liée à la bande', 'record it as an expense linked to the batch', 'unaandika kama matumizi yaliyounganishwa na kundi']], c: 2,
      why: ['Toutes les dépenses, même petites, font le vrai coût par poulet.', 'All expenses, even small ones, make up the true cost per bird.', 'Matumizi yote, hata madogo, ndiyo yanayofanya gharama ya kweli kwa kuku.'] }
  ],
  sources: [SRC.zm25, SRC.mopani, SRC.cobb, SRC.ross, SRC.tz24, SRC.bukavu26, SRC.vsla]
};

LESSONS[112] = {
  min: 11,
  goals: [
    ['Vider, nettoyer et laisser reposer le poulailler', 'Empty, clean and rest the house', 'Kutoa kuku, kusafisha na kupumzisha banda'],
    ['Utiliser le fumier', 'Use the manure', 'Kutumia mbolea'],
    ['Préparer la bande suivante à temps', 'Prepare the next batch in time', 'Kuandaa kundi lijalo kwa wakati'],
    ['Grandir pas à pas', 'Grow step by step', 'Kukua hatua kwa hatua']
  ],
  body: [
    { t: 'h', x: ['Tout plein, tout vide', 'All in, all out', 'Wote ndani, wote nje'] },
    { t: 'p', x: ['La règle d’or du poulet de chair : **une seule bande, d’un seul âge, sur le site** ({{all_in|tout plein, tout vide}}). Tous les poussins arrivent ensemble, tous les poulets partent ensemble, puis le poulailler reste **vide et propre** avant la bande suivante. Ainsi les microbes d’une bande ne passent pas aux poussins suivants.',
      'The golden rule of meat chickens: **one batch, of one age, on the site** ({{all_in|all in, all out}}). All chicks arrive together, all birds leave together, then the house stays **empty and clean** before the next batch. That way the germs of one batch do not pass to the next chicks.',
      'Kanuni ya dhahabu ya kuku wa nyama: **kundi moja, la umri mmoja, mahali pamoja** ({{all_in|wote ndani, wote nje}}). Vifaranga wote wanafika pamoja, kuku wote wanaondoka pamoja, kisha banda linabaki **tupu na safi** kabla ya kundi lijalo. Hivyo vijidudu vya kundi moja havipiti kwa vifaranga wanaofuata.'] },
    { t: 'anim', k: 'bcycle', cap: ['Une bande : nettoyage et repos → démarrage → croissance → vente', 'One batch: cleaning and rest → brooding → growing → selling', 'Kundi moja: kusafisha na kupumzisha → kulea vifaranga → kukua → kuuza'] },
    { t: 'h', x: ['Nettoyer entre deux bandes', 'Cleaning between batches', 'Kusafisha kati ya makundi mawili'] },
    { t: 'anim', k: 'steps', items: [
      ['🐔', ['Sortir tous les poulets (aucun reste)', 'Take out all birds (none left)', 'Toa kuku wote (asibaki hata mmoja)']],
      ['🧹', ['Sortir litière et fumier, balayer, gratter', 'Remove litter and manure, sweep, scrape', 'Toa matandiko na mbolea, fagia, kwangua']],
      ['🪣', ['Laver murs, sol, mangeoires et abreuvoirs à l’eau et au savon', 'Wash walls, floor, feeders and drinkers with water and soap', 'Osha kuta, sakafu, vyombo vya chakula na vya maji kwa maji na sabuni']],
      ['🧴', ['Désinfecter (produit de l’agrovet, suivre l’étiquette)', 'Disinfect (agrovet product, follow the label)', 'Tia dawa ya kuua vijidudu (dawa ya agrovet, fuata maelekezo)']],
      ['☀️', ['Laisser sécher et vide : au moins 7 jours', 'Leave to dry and empty: at least 7 days', 'Acha likauke na libaki tupu: angalau siku 7']],
      ['🪵', ['Nouvelle litière, préparer le chauffage 24 h avant', 'New litter, set up heating 24 h before', 'Matandiko mapya, andaa joto saa 24 kabla']]
    ], cap: ['Le nettoyage entre deux bandes', 'Cleaning between two batches', 'Kusafisha kati ya makundi mawili'] },
    { t: 'p', x: ['Le guide Aviagen demande **au moins 7 jours de vide** après le nettoyage et la désinfection, et **plus longtemps après une maladie**. L’app prévoit **14 jours** entre deux bandes : cela laisse le temps de nettoyer, sécher et réparer sans se presser.',
      'The Aviagen guide asks for **at least 7 empty days** after cleaning and disinfection, and **longer after a disease**. The app plans **14 days** between batches: that leaves time to clean, dry and repair without rushing.',
      'Mwongozo wa Aviagen unataka **angalau siku 7 banda likiwa tupu** baada ya kusafisha na kutia dawa, na **muda mrefu zaidi baada ya ugonjwa**. Programu inapanga **siku 14** kati ya makundi: hiyo inatoa muda wa kusafisha, kukausha na kutengeneza bila haraka.'] },
    { t: 'tip', x: ['Profitez du vide pour réparer les rideaux, boucher les trous à rats et vérifier le matériel de chauffage.', 'Use the empty time to repair curtains, block rat holes and check the heating equipment.', 'Tumia muda banda likiwa tupu kutengeneza mapazia, kuziba mashimo ya panya na kukagua vifaa vya joto.'] },
    { t: 'h', x: ['Le fumier : un deuxième revenu', 'Manure: a second income', 'Mbolea: mapato ya pili'] },
    { t: 'p', x: ['La litière sale mélangée au {{manure|fumier}} est un bon engrais. Ne la laissez pas près du poulailler : les mouches et les microbes reviendraient vers la bande suivante.',
      'Dirty litter mixed with {{manure}} is a good fertiliser. Do not leave it near the house: flies and germs would come back to the next batch.',
      'Matandiko machafu yaliyochanganyika na {{manure|mbolea ya kuku}} ni mbolea nzuri. Usiyaache karibu na banda: nzi na vijidudu vingerudi kwa kundi lijalo.'] },
    { t: 'ul', x: [
      ['Faites un tas **couvert** (bâche), **loin du poulailler** et des sources d’eau.', 'Make a **covered** heap (tarp), **away from the house** and water sources.', 'Tengeneza rundo **lililofunikwa** (turubai), **mbali na banda** na vyanzo vya maji.'],
      ['Laissez {{compost|composter}} quelques mois avant de mettre sur les cultures.', 'Let it {{compost}} for a few months before putting it on crops.', 'Acha {{compost|lioze}} miezi kadhaa kabla ya kuweka kwenye mazao.'],
      ['Utilisez-le dans votre champ ou **vendez-le en sacs** aux agriculteurs voisins.', 'Use it in your field or **sell it in sacks** to nearby farmers.', 'Itumie shambani kwako au **iuze kwa magunia** kwa wakulima wa jirani.']
    ] },
    { t: 'h', x: ['Préparer la bande suivante', 'Preparing the next batch', 'Kuandaa kundi lijalo'] },
    { t: 'p', x: ['Ne commencez pas la bande suivante « quand on aura le temps ». Planifiez-la **pendant** que la bande actuelle grandit : clients, argent, aliment et poussins.',
      'Do not start the next batch “when there is time”. Plan it **while** the current batch is growing: customers, money, feed and chicks.',
      'Usianze kundi lijalo “muda ukipatikana”. Lipange **wakati** kundi la sasa linakua: wateja, pesa, chakula na vifaranga.'] },
    { t: 'local', x: ['Aucun couvoir n’a été trouvé à Bukavu, Goma ou Uvira : les poussins et l’aliment viennent surtout du **Rwanda et de l’Ouganda**. La frontière Bukavu–Rusizi a été fermée en février 2025, puis le Rwanda a fermé ses passages avec la RDC en mai 2026 (Ebola). **Commandez les poussins tôt**, gardez un **stock d’aliment**, et ayez un **plan B** (un autre fournisseur ou une autre route).',
      'No hatchery was found in Bukavu, Goma or Uvira: chicks and feed come mostly from **Rwanda and Uganda**. The Bukavu–Rusizi border closed in February 2025, then Rwanda closed its crossings with DRC in May 2026 (Ebola). **Order chicks early**, keep a **feed stock**, and have a **plan B** (another supplier or another route).',
      'Hakuna kituo cha kutotolesha vifaranga kilichopatikana Bukavu, Goma wala Uvira: vifaranga na chakula vinatoka zaidi **Rwanda na Uganda**. Mpaka wa Bukavu–Rusizi ulifungwa Februari 2025, kisha Rwanda ilifunga vivuko vyake na DRC Mei 2026 (Ebola). **Agiza vifaranga mapema**, weka **akiba ya chakula**, na uwe na **mpango B** (muuzaji mwingine au njia nyingine).'] },
    { t: 'p', x: ['Avec 6 semaines de croissance et 2 semaines de vide, une bande prend environ 8 semaines : **au maximum 6 bandes par an** dans un même poulailler. Les petits éleveurs de Zambie en font en moyenne 6,3 par an.',
      'With 6 weeks of growing and 2 weeks empty, one batch takes about 8 weeks: **at most 6 batches a year** in one house. Small farmers in Zambia do 6.3 a year on average.',
      'Kwa wiki 6 za kukua na wiki 2 banda likiwa tupu, kundi moja linachukua karibu wiki 8: **makundi 6 kwa mwaka kwa kiwango cha juu** katika banda moja. Wafugaji wadogo wa Zambia wanafanya 6,3 kwa mwaka kwa wastani.'] },
    { t: 'tool', href: '#/plan', x: ['🗓️ Planifier ma prochaine bande', '🗓️ Plan my next batch', '🗓️ Panga kundi langu lijalo'] },
    { t: 'warn', x: ['Vous voulez vendre chaque mois ? Des {{staggered|bandes décalées}} (plusieurs âges) sont possibles **seulement avec des poulaillers séparés**, chacun avec son matériel, ses bottes et son pédiluve. Deux âges dans le même poulailler, c’est la porte ouverte aux maladies.',
      'Want to sell every month? {{staggered|Staggered batches}} (several ages) are possible **only with separate houses**, each with its own equipment, boots and footbath. Two ages in the same house is an open door to disease.',
      'Unataka kuuza kila mwezi? {{staggered|Makundi ya kupishana}} (umri tofauti) yanawezekana **tu ukiwa na mabanda tofauti**, kila moja na vifaa vyake, buti zake na dawa yake ya miguu. Umri miwili katika banda moja ni mlango wazi kwa magonjwa.'] },
    { t: 'h', x: ['Grandir pas à pas', 'Growing step by step', 'Kukua hatua kwa hatua'] },
    { t: 'ul', x: [
      ['Grandissez seulement après **2 ou 3 bandes avec bénéfice** et des clients qui redemandent.', 'Grow only after **2 or 3 profitable batches** and customers asking for more.', 'Ongeza ukubwa tu baada ya **makundi 2 au 3 yenye faida** na wateja wanaoomba zaidi.'],
      ['Augmentez **petit à petit** (par exemple +50 poulets), jamais en doublant d’un coup. Plus de poulets = plus de place, d’aliment, d’argent et de clients.', 'Increase **little by little** (for example +50 birds), never by doubling at once. More birds = more space, feed, money and customers.', 'Ongeza **kidogo kidogo** (kwa mfano kuku +50), kamwe usiongeze mara mbili kwa wakati mmoja. Kuku zaidi = nafasi, chakula, pesa na wateja zaidi.'],
      ['Épargnez pour grandir dans une {{vsla|AVEC}} plutôt que d’emprunter cher.', 'Save to grow in a {{vsla|VSLA}} rather than borrowing at high cost.', 'Weka akiba ya kukua katika {{vsla|VSLA}} badala ya kukopa kwa riba kubwa.'],
      ['Si vous embauchez de l’aide, formez la personne et donnez-lui une liste écrite des tâches du jour.', 'If you hire help, train the person and give them a written list of daily tasks.', 'Ukiajiri msaidizi, mfundishe na umpe orodha iliyoandikwa ya kazi za kila siku.']
    ] },
    { t: 'h', x: ['Une autre voie : les races améliorées', 'Another path: improved breeds', 'Njia nyingine: mbegu zilizoboreshwa'] },
    { t: 'p', x: ['Les {{improved_breed|races améliorées}} (Sasso, Kuroiler, Kenbro) grandissent **moins vite** que les poulets de chair : en Tanzanie, environ 2 kg vers **16 semaines** avec aliment complet. Leur croissance plus lente réduit le risque d’{{ascites|ascite}} en altitude. Un grand essai de l’ILRI (plus de 6 000 ménages) les classe parmi les meilleures souches ; le Burundi importe déjà des poussins Sasso.',
      '{{improved_breed|Improved breeds}} (Sasso, Kuroiler, Kenbro) grow **more slowly** than broilers: in Tanzania, about 2 kg at around **16 weeks** on full feed. Their slower growth lowers the risk of {{ascites}} at altitude. A large ILRI trial (over 6,000 households) ranks them among the best strains; Burundi already imports Sasso chicks.',
      '{{improved_breed|Mbegu zilizoboreshwa}} (Sasso, Kuroiler, Kenbro) zinakua **polepole zaidi** kuliko kuku wa nyama: Tanzania, karibu kg 2 katika **wiki 16** hivi kwa chakula kamili. Kukua kwao polepole kunapunguza hatari ya {{ascites|ascites (maji tumboni)}} kwenye mwinuko. Jaribio kubwa la ILRI (kaya zaidi ya 6 000) linazipanga kati ya mbegu bora; Burundi tayari inaagiza vifaranga wa Sasso.'] },
    { t: 'local', x: ['Bukavu est à environ 1 500 m. Le manuel vétérinaire MSD juge l’altitude au-dessus de 900 m « peu satisfaisante » pour les poulets de chair si on ne ralentit pas leur croissance. Si vos bandes ont beaucoup de morts par ascite, essayez une petite bande de race améliorée et **comparez les résultats** dans l’app.',
      'Bukavu is at about 1,500 m. The MSD vet manual considers altitude above 900 m “unsatisfactory” for meat chickens unless their growth is slowed. If your batches lose many birds to ascites, try a small batch of an improved breed and **compare the results** in the app.',
      'Bukavu iko karibu m 1 500 juu ya bahari. Kitabu cha mifugo cha MSD kinaona mwinuko wa zaidi ya m 900 “si mzuri” kwa kuku wa nyama isipokuwa ukuaji wao upunguzwe. Kama makundi yako yanapoteza kuku wengi kwa ascites, jaribu kundi dogo la mbegu iliyoboreshwa na **linganisha matokeo** kwenye programu.'] }
  ],
  tips: [
    ['Commandez les poussins de la bande suivante **dès que** la bande actuelle a environ 3 semaines.', 'Order the chicks for the next batch **as soon as** the current batch is about 3 weeks old.', 'Agiza vifaranga wa kundi lijalo **mara tu** kundi la sasa linapofikia wiki 3 hivi.'],
    ['Gardez une boîte « bande suivante » : argent des poussins + 2 semaines d’aliment.', 'Keep a “next batch” box: money for chicks + 2 weeks of feed.', 'Weka sanduku la “kundi lijalo”: pesa ya vifaranga + chakula cha wiki 2.'],
    ['Après une maladie, laissez le poulailler vide plus longtemps et demandez conseil à l’agrovet.', 'After a disease, leave the house empty longer and ask the agrovet for advice.', 'Baada ya ugonjwa, acha banda tupu muda mrefu zaidi na uombe ushauri kwa agrovet.']
  ],
  mistakes: [
    ['Garder quelques vieux poulets quand les nouveaux poussins arrivent.', 'Keeping a few old birds when the new chicks arrive.', 'Kubakiza kuku wachache wa zamani wakati vifaranga wapya wanafika.'],
    ['Remettre de la litière neuve sur l’ancienne sans nettoyer.', 'Putting new litter on top of the old without cleaning.', 'Kuweka matandiko mapya juu ya ya zamani bila kusafisha.'],
    ['Laisser le fumier en tas à côté du poulailler.', 'Leaving the manure in a heap next to the house.', 'Kuacha mbolea kwenye rundo karibu na banda.'],
    ['Doubler la taille de la bande après un seul bon lot.', 'Doubling the batch size after only one good batch.', 'Kuongeza kundi mara mbili baada ya kundi moja tu zuri.'],
    ['Attendre la fin de la bande pour commander les poussins suivants.', 'Waiting until the batch ends to order the next chicks.', 'Kusubiri kundi liishe ndipo kuagiza vifaranga wanaofuata.']
  ],
  checklist: [
    ['Tous les poulets sont partis, le poulailler est vide', 'All birds are gone, the house is empty', 'Kuku wote wameondoka, banda liko tupu'],
    ['Litière et fumier sortis, tas couvert loin du poulailler', 'Litter and manure out, covered heap away from the house', 'Matandiko na mbolea vimetolewa, rundo limefunikwa mbali na banda'],
    ['Poulailler et matériel lavés et désinfectés', 'House and equipment washed and disinfected', 'Banda na vifaa vimeoshwa na kutiwa dawa'],
    ['Au moins 7 jours de vide avant les nouveaux poussins', 'At least 7 empty days before the new chicks', 'Angalau siku 7 banda tupu kabla ya vifaranga wapya'],
    ['Poussins de la bande suivante commandés, plan B prêt', 'Chicks for the next batch ordered, plan B ready', 'Vifaranga wa kundi lijalo wameagizwa, mpango B uko tayari'],
    ['Argent et aliment pour la bande suivante mis de côté', 'Money and feed for the next batch set aside', 'Pesa na chakula cha kundi lijalo vimewekwa pembeni']
  ],
  quiz: [
    { q: ['Combien de jours, au minimum, le poulailler doit-il rester vide après le nettoyage ?', 'At least how many days should the house stay empty after cleaning?', 'Banda linapaswa kubaki tupu angalau siku ngapi baada ya kusafisha?'],
      a: [['1 jour', '1 day', 'Siku 1'], ['7 jours', '7 days', 'Siku 7'], ['Aucun', 'None', 'Hakuna']], c: 1,
      why: ['Le guide Aviagen demande au moins 7 jours, plus après une maladie. L’app prévoit 14 jours.', 'The Aviagen guide asks for at least 7 days, more after a disease. The app plans 14 days.', 'Mwongozo wa Aviagen unataka angalau siku 7, zaidi baada ya ugonjwa. Programu inapanga siku 14.'] },
    { q: ['Vous voulez vendre des poulets chaque mois. Que faut-il ?', 'You want to sell chickens every month. What do you need?', 'Unataka kuuza kuku kila mwezi. Unahitaji nini?'],
      a: [['Mettre plusieurs âges dans le même poulailler', 'Put several ages in the same house', 'Kuweka umri tofauti katika banda moja'], ['Ne jamais nettoyer', 'Never clean', 'Kutosafisha kamwe'], ['Des poulaillers séparés, chacun en tout plein, tout vide', 'Separate houses, each run all in, all out', 'Mabanda tofauti, kila moja wote ndani, wote nje']], c: 2,
      why: ['Plusieurs âges ensemble font passer les maladies des grands aux petits.', 'Several ages together pass diseases from the big birds to the small ones.', 'Umri tofauti pamoja unapitisha magonjwa kutoka kwa kuku wakubwa kwenda kwa wadogo.'] },
    { q: ['Que faire du fumier ?', 'What to do with the manure?', 'Ufanye nini na mbolea?'],
      a: [['Un tas couvert loin du poulailler, puis au champ ou en vente', 'A covered heap away from the house, then to the field or for sale', 'Rundo lililofunikwa mbali na banda, kisha shambani au kuuza'], ['Le laisser dans le poulailler pour la bande suivante', 'Leave it in the house for the next batch', 'Kuiacha bandani kwa kundi lijalo'], ['Le jeter dans la rivière', 'Throw it in the river', 'Kuitupa mtoni']], c: 0,
      why: ['Le fumier est un engrais utile, mais il garde des microbes : loin du poulailler et de l’eau.', 'Manure is a useful fertiliser, but it carries germs: keep it away from the house and water.', 'Mbolea ni muhimu shambani, lakini ina vijidudu: iweke mbali na banda na maji.'] },
    { q: ['Quand commander les poussins de la bande suivante ?', 'When should you order the chicks for the next batch?', 'Uagize vifaranga wa kundi lijalo lini?'],
      a: [['Le jour où la bande est vendue', 'The day the batch is sold', 'Siku kundi linapouzwa'], ['Pendant que la bande actuelle grandit', 'While the current batch is growing', 'Wakati kundi la sasa linakua'], ['Seulement quand un client le demande', 'Only when a customer asks', 'Tu mteja akiomba']], c: 1,
      why: ['Les poussins viennent de loin et les frontières peuvent fermer : commander tôt évite des semaines de poulailler vide sans revenu.', 'Chicks come from far away and borders can close: ordering early avoids weeks of empty house with no income.', 'Vifaranga wanatoka mbali na mipaka inaweza kufungwa: kuagiza mapema kunaepusha wiki za banda tupu bila mapato.'] },
    { q: ['Pourquoi essayer une race améliorée à Bukavu ?', 'Why try an improved breed in Bukavu?', 'Kwa nini kujaribu mbegu iliyoboreshwa Bukavu?'],
      a: [['Elle grandit plus vite que le poulet de chair', 'It grows faster than a broiler', 'Inakua haraka kuliko kuku wa nyama'], ['Elle n’a besoin d’aucun soin', 'It needs no care', 'Haihitaji utunzaji wowote'], ['Elle grandit plus lentement, ce qui réduit le risque d’ascite en altitude', 'It grows more slowly, which lowers the ascites risk at altitude', 'Inakua polepole, hivyo inapunguza hatari ya ascites kwenye mwinuko']], c: 2,
      why: ['À 1 500 m, une croissance très rapide fatigue le cœur et les poumons. Une race plus lente est souvent plus sûre, mais met plus de semaines à être prête.', 'At 1,500 m, very fast growth strains the heart and lungs. A slower breed is often safer, but takes more weeks to be ready.', 'Kwenye m 1 500, kukua haraka sana kunachosha moyo na mapafu. Mbegu inayokua polepole mara nyingi ni salama zaidi, lakini inachukua wiki zaidi kuwa tayari.'] }
  ],
  sources: [SRC.rossBio, SRC.rossHB, SRC.manure, SRC.zm25, SRC.msdAscites, SRC.ilri, SRC.lrrd, SRC.iita, SRC.vsla, SRC.bukavu26]
};
