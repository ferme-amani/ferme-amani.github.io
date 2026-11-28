/* Meat-chicken course modules 107–109. Every text is [français, English, Kiswahili]. */

LESSONS[107] = {
  min: 12,
  goals: [
    ['Empêcher les maladies d’entrer dans la ferme', 'Keep diseases out of the farm', 'Kuzuia magonjwa yasiingie shambani'],
    ['Suivre un plan de vaccins (avec votre vétérinaire)', 'Follow a vaccine plan (with your vet)', 'Kufuata mpango wa chanjo (pamoja na daktari wa mifugo)'],
    ['Reconnaître les maladies les plus courantes des poulets de chair', 'Recognise the most common meat-chicken diseases', 'Kutambua magonjwa ya kawaida ya kuku wa nyama'],
    ['Respecter le délai d’attente avant de vendre', 'Respect the withdrawal period before selling', 'Kuheshimu muda wa kusubiri kabla ya kuuza']
  ],
  body: [
    { t: 'h', x: ['La prévention coûte moins cher que les soins', 'Prevention costs less than treatment', 'Kinga ni rahisi kuliko matibabu'] },
    { t: 'p', x: ['Un {{broiler|poulet de chair}} vit seulement 5 à 8 semaines. Si une maladie arrive, il n’y a **pas le temps de rattraper** le retard : les oiseaux meurent ou grandissent mal, et vous avez déjà payé les poussins et l’aliment. La {{biosecurity|biosécurité}} (garder les microbes dehors) est donc votre premier outil.',
      'A {{broiler|meat chicken}} lives only 5 to 8 weeks. If a disease comes, there is **no time to catch up**: birds die or grow badly, and you have already paid for the chicks and the feed. {{biosecurity|Biosecurity}} (keeping germs out) is therefore your first tool.',
      '{{broiler|Kuku wa nyama}} anaishi wiki 5 hadi 8 tu. Ugonjwa ukija, **hakuna muda wa kurudisha** hasara: kuku wanakufa au wanakua vibaya, na tayari umelipa vifaranga na chakula. Kwa hiyo {{biosecurity|kinga ya magonjwa}} (kuzuia vijidudu nje) ni chombo chako cha kwanza.'] },
    { t: 'anim', k: 'biosec', cap: ['Chaque barrière arrête une partie des microbes.', 'Each barrier stops part of the germs.', 'Kila kizuizi kinazuia sehemu ya vijidudu.'] },
    { t: 'ul', x: [
      ['**Un seul âge à la fois** ({{all_in|tout plein, tout vide}}) : tous les poussins arrivent ensemble et partent ensemble. Le guide Ross conseille un seul âge par site.', '**One age at a time** ({{all_in|all-in, all-out}}): all chicks arrive together and leave together. The Ross guide advises one age per site.', '**Umri mmoja tu kwa wakati mmoja** ({{all_in|wote ndani, wote nje}}): vifaranga wote wanafika pamoja na wanaondoka pamoja. Mwongozo wa Ross unashauri umri mmoja tu kwa kila eneo.'],
      ['Un {{footbath|pédiluve}} à la porte, et des **bottes ou sandales réservées** au poulailler.', 'A {{footbath|footbath}} at the door, and **boots or sandals kept only** for the chicken house.', '{{footbath|Bafu la miguu}} mlangoni, na **buti au viatu vya banda tu**.'],
      ['**Peu de visiteurs.** Pas d’autres éleveurs ni de vendeurs de poulets dans le bâtiment. Lavage des mains avant d’entrer.', '**Few visitors.** No other farmers or chicken traders inside the house. Hand washing before entering.', '**Wageni wachache.** Wafugaji wengine au wafanyabiashara wa kuku wasiingie bandani. Kunawa mikono kabla ya kuingia.'],
      ['**Pas de poules de village** ni d’oiseaux sauvages près des poulets de chair. Grillage aux fenêtres, aliment fermé (contre les rats).', '**No village chickens** or wild birds near the meat chickens. Wire mesh on the openings, feed closed (against rats).', '**Hakuna kuku wa kienyeji** wala ndege wa porini karibu na kuku wa nyama. Wavu kwenye madirisha, chakula kifunikwe (dhidi ya panya).'],
      ['Entre deux lots : nettoyer, désinfecter et laisser **vide au moins 7 jours** (Aviagen ; l’application prévoit 14 jours).', 'Between batches: clean, disinfect and leave **empty at least 7 days** (Aviagen; the app plans 14 days).', 'Kati ya makundi mawili: safisha, tia dawa ya kuua vijidudu na acha **banda tupu angalau siku 7** (Aviagen; programu inapanga siku 14).']
    ] },
    { t: 'local', x: ['Dans l’enquête de Bukavu (2026), **93 % des éleveurs n’ont pas accès à un vétérinaire**, et les maladies sont pires en saison des pluies (63 % des éleveurs). Chez vous, la prévention et les notes dans l’application comptent donc encore plus.',
      'In the Bukavu survey (2026), **93% of farmers have no access to a vet**, and diseases are worst in the rainy season (63% of farmers). For you, prevention and records in the app matter even more.',
      'Katika utafiti wa Bukavu (2026), **93% ya wafugaji hawana daktari wa mifugo**, na magonjwa ni mabaya zaidi wakati wa mvua (63% ya wafugaji). Kwako, kinga na kuandika kwenye programu ni muhimu zaidi.'] },

    { t: 'h', x: ['Un exemple de plan de vaccins', 'An example vaccine plan', 'Mfano wa mpango wa chanjo'] },
    { t: 'p', x: ['Les programmes changent selon la région et le couvoir. Voici **un exemple** proche de ce qui a bien marché dans un essai au Kenya. **Confirmez-le avec votre vétérinaire ou votre agrovet**, et demandez au vendeur si les poussins ont déjà été vaccinés au {{hatchery|couvoir}}.',
      'Programmes change with the region and the hatchery. Here is **an example** close to what worked well in a trial in Kenya. **Confirm it with your vet or agrovet**, and ask the seller whether the chicks were already vaccinated at the {{hatchery|hatchery}}.',
      'Mipango inabadilika kulingana na eneo na kituo cha kutotolea. Huu ni **mfano tu**, unaokaribia ule uliofanya vizuri katika jaribio la Kenya. **Thibitisha na daktari wa mifugo au agrovet yako**, na muulize muuzaji kama vifaranga walishapewa chanjo kwenye {{hatchery|kituo cha kutotolea}}.'] },
    { t: 'table', head: [['Jour', 'Day', 'Siku'], ['Vaccin', 'Vaccine', 'Chanjo'], ['Comment', 'How', 'Jinsi gani']],
      rows: [
        [['Jour 7', 'Day 7', 'Siku 7'], ['{{newcastle|Newcastle}} + bronchite infectieuse', '{{newcastle|Newcastle}} + infectious bronchitis', '{{newcastle|Newcastle}} + bronchitis ya kuambukiza'], ['Goutte dans l’œil', 'Eye drop', 'Tone kwenye jicho']],
        [['Jour 14', 'Day 14', 'Siku 14'], ['{{gumboro|Gumboro}}', '{{gumboro|Gumboro}}', '{{gumboro|Gumboro}}'], ['Dans l’eau de boisson', 'In drinking water', 'Kwenye maji ya kunywa']],
        [['Jour 21', 'Day 21', 'Siku 21'], ['Newcastle (La Sota)', 'Newcastle (La Sota)', 'Newcastle (La Sota)'], ['Dans l’eau de boisson', 'In drinking water', 'Kwenye maji ya kunywa']],
        [['Jour 24 (si conseillé)', 'Day 24 (if advised)', 'Siku 24 (ikishauriwa)'], ['Gumboro, 2e dose', 'Gumboro, 2nd dose', 'Gumboro, dozi ya 2'], ['Dans l’eau de boisson', 'In drinking water', 'Kwenye maji ya kunywa']]
      ],
      note: ['Exemple seulement — votre vétérinaire décide. Gardez les vaccins au froid ({{cold_chain|chaîne du froid}}) et suivez la notice.', 'Example only — your vet decides. Keep vaccines cold ({{cold_chain|cold chain}}) and follow the label.', 'Mfano tu — daktari wa mifugo ndiye anayeamua. Weka chanjo kwenye baridi ({{cold_chain|mnyororo wa baridi}}) na ufuate maelekezo ya karatasi.'] },
    { t: 'tool', href: '#/health', x: ['💉 Voir mes vaccins à faire', '💉 See my vaccines due', '💉 Ona chanjo zangu zinazofuata'] },

    { t: 'h', x: ['Les maladies à connaître', 'Diseases to know', 'Magonjwa ya kujua'] },
    { t: 'table', head: [['Problème', 'Problem', 'Tatizo'], ['Signes simples', 'Simple signs', 'Dalili rahisi'], ['Que faire', 'What to do', 'Ufanye nini']],
      rows: [
        [['{{newcastle|Newcastle}}', '{{newcastle|Newcastle}}', '{{newcastle|Newcastle}}'], ['Toux, diarrhée verte, cou tordu, morts rapides. Chez les jeunes, la mortalité atteint souvent 100 % (FAO)', 'Coughing, green diarrhoea, twisted neck, quick deaths. In young birds, mortality is often 100% (FAO)', 'Kukohoa, kuhara kwa kijani, shingo iliyopinda, vifo vya haraka. Kwa kuku wachanga, vifo mara nyingi ni 100% (FAO)'], ['**Pas de traitement.** Vaccin. Appeler le vétérinaire / IPAPEL', '**No cure.** Vaccine. Call the vet / IPAPEL', '**Hakuna tiba.** Chanjo. Mpigie daktari wa mifugo / IPAPEL']],
        [['{{gumboro|Gumboro}}', '{{gumboro|Gumboro}}', '{{gumboro|Gumboro}}'], ['Surtout de 3 à 6 semaines : oiseaux couchés, diarrhée liquide, cloaque sale. Mortalité de 5 % à plus de 60 %', 'Mostly at 3–6 weeks: birds lying down, watery diarrhoea, dirty vent. Mortality from 5% to over 60%', 'Hasa wiki 3–6: kuku wamelala chini, kuhara kwa majimaji, tundu la nyuma chafu. Vifo kuanzia 5% hadi zaidi ya 60%'], ['Vaccin à temps. Eau propre, appeler le vétérinaire', 'Vaccine on time. Clean water, call the vet', 'Chanjo kwa wakati. Maji safi, mpigie daktari wa mifugo']],
        [['{{coccidiosis|Coccidiose}}', '{{coccidiosis|Coccidiosis}}', '{{coccidiosis|Koksidiosisi}}'], ['Diarrhée (parfois avec du sang), plumes ébouriffées, oiseaux tristes, perte de poids en 4–7 jours', 'Diarrhoea (sometimes with blood), ruffled feathers, dull birds, weight loss over 4–7 days', 'Kuhara (wakati mwingine na damu), manyoya yaliyotimka, kuku wanyonge, kupungua uzito ndani ya siku 4–7'], ['Litière sèche. Aliment avec anticoccidien ou vaccin. Traitement selon le vétérinaire', 'Dry litter. Feed with an anticoccidial or vaccine. Treatment as the vet says', 'Matandiko makavu. Chakula chenye dawa ya koksidia au chanjo. Matibabu kama daktari anavyosema']],
        [['{{ascites|Ascite}}', '{{ascites|Ascites}}', '{{ascites|Maji tumboni}}'], ['Ventre gonflé et mou, respiration difficile, oiseau gros qui meurt souvent vers la fin', 'Swollen soft belly, hard breathing, a big bird that often dies near the end', 'Tumbo limevimba na laini, kupumua kwa shida, kuku mkubwa anayekufa mara nyingi karibu na mwisho'], ['Prévention : chaleur les 3 premières semaines, air sans courant d’air, ne pas pousser vers des poids très lourds', 'Prevention: warmth in the first 3 weeks, air without draughts, do not push to very heavy weights', 'Kinga: joto wiki 3 za kwanza, hewa bila upepo mkali, usiwalazimishe kufikia uzito mkubwa sana']],
        [['Problèmes de pattes', 'Leg problems', 'Matatizo ya miguu'], ['Oiseaux assis qui ne marchent plus bien, surtout les plus lourds', 'Birds sitting that no longer walk well, mostly the heaviest', 'Kuku wanaokaa chini na hawatembei vizuri tena, hasa wale wazito zaidi'], ['Mettre aliment et eau à leur portée, litière sèche, assez de place. Voir l’aide rapide', 'Put feed and water within reach, dry litter, enough space. See quick help', 'Weka chakula na maji karibu nao, matandiko makavu, nafasi ya kutosha. Angalia msaada wa haraka']],
        [['Mort subite', 'Sudden death', 'Kifo cha ghafla'], ['Oiseau en bonne santé apparente trouvé mort, souvent sur le dos', 'A bird that looked healthy found dead, often on its back', 'Kuku aliyeonekana mzima anakutwa amekufa, mara nyingi amelala chali'], ['Noter chaque mort. Si plusieurs : vérifier chaleur, aération, braises (gaz), et appeler le vétérinaire', 'Record each death. If several: check heat, air, charcoal (gas), and call the vet', 'Andika kila kifo. Wakifa wengi: angalia joto, hewa, mkaa (gesi), na mpigie daktari wa mifugo']]
      ],
      note: ['Seul un vétérinaire (souvent en ouvrant un oiseau mort) peut dire de quelle maladie il s’agit.', 'Only a vet (often by opening a dead bird) can say which disease it is.', 'Daktari wa mifugo tu (mara nyingi kwa kupasua kuku aliyekufa) anayeweza kusema ni ugonjwa gani.'] },
    { t: 'warn', x: ['Bukavu est à environ 1 500 m d’altitude. Le manuel vétérinaire MSD juge **au-dessus de 900 m « peu favorable »** aux poulets de chair, sauf si on ralentit leur croissance. En Afrique du Sud, à 1 350 m, 2 souches sur 4 ont eu de fortes pertes par {{ascites|ascite}}. Le froid des 3 premières semaines augmente beaucoup ce risque.',
      'Bukavu is at about 1,500 m altitude. The MSD vet manual calls **above 900 m “unsatisfactory”** for meat chickens unless growth is slowed. In South Africa, at 1,350 m, 2 strains out of 4 had high {{ascites|ascites}} losses. Cold in the first 3 weeks raises this risk a lot.',
      'Bukavu iko karibu mita 1,500 juu ya bahari. Kitabu cha mifugo cha MSD kinasema **zaidi ya mita 900 ni « pabaya »** kwa kuku wa nyama, isipokuwa ukuaji upunguzwe. Afrika Kusini, kwa mita 1,350, aina 2 kati ya 4 zilipata hasara kubwa ya {{ascites|maji tumboni}}. Baridi ya wiki 3 za kwanza inaongeza sana hatari hii.'] },
    { t: 'tool', href: '#/help/b_legs', x: ['🦵 Aide rapide : problèmes de pattes', '🦵 Quick help: leg problems', '🦵 Msaada wa haraka: matatizo ya miguu'] },
    { t: 'tool', href: '#/help/b_sudden', x: ['⚡ Aide rapide : morts soudaines', '⚡ Quick help: sudden deaths', '⚡ Msaada wa haraka: vifo vya ghafla'] },

    { t: 'h', x: ['Quand des oiseaux meurent', 'When birds die', 'Kuku wakifa'] },
    { t: 'anim', k: 'steps', items: [
      ['📝', ['Compter et noter les morts chaque matin', 'Count and record the dead every morning', 'Hesabu na uandike waliokufa kila asubuhi']],
      ['🧤', ['Les ramasser avec des gants ou un sac', 'Pick them up with gloves or a bag', 'Waokote kwa glavu au mfuko']],
      ['🕳️', ['Enterrer profond ou brûler, loin du poulailler et de l’eau', 'Bury deep or burn, far from the house and from water', 'Zika chini sana au choma, mbali na banda na maji']],
      ['🚫', ['Jamais vendus, jamais mangés, jamais donnés aux chiens', 'Never sold, never eaten, never given to dogs', 'Usiuze, usile, usiwape mbwa kamwe']],
      ['📞', ['Plusieurs morts d’un coup : appeler le vétérinaire / IPAPEL', 'Several deaths at once: call the vet / IPAPEL', 'Vifo vingi kwa pamoja: mpigie daktari wa mifugo / IPAPEL']]
    ], cap: ['Un oiseau mort mal jeté peut contaminer tout le lot suivant.', 'A dead bird thrown away badly can infect the whole next batch.', 'Kuku aliyekufa akitupwa vibaya anaweza kuambukiza kundi lote linalofuata.'] },
    { t: 'p', x: ['Pour comparer : en Zambie, 444 petits éleveurs perdaient en moyenne **7,6 % des oiseaux par lot**. Si vous perdez beaucoup plus, cherchez la cause avec un vétérinaire.',
      'To compare: in Zambia, 444 small farmers lost on average **7.6% of birds per batch**. If you lose much more, look for the cause with a vet.',
      'Kwa kulinganisha: Zambia, wafugaji wadogo 444 walipoteza kwa wastani **7.6% ya kuku kwa kila kundi**. Ukipoteza zaidi sana, tafuta sababu pamoja na daktari wa mifugo.'] },
    { t: 'tool', href: '#/form/death', x: ['📝 Noter des morts', '📝 Record deaths', '📝 Andika vifo'] },

    { t: 'h', x: ['Médicaments et délai d’attente', 'Medicines and withdrawal period', 'Dawa na muda wa kusubiri'] },
    { t: 'ul', x: [
      ['Les médicaments : **suivez la notice et le vétérinaire ou l’agrovet**, pour la dose et la durée. Pas d’antibiotiques « au cas où » : ils ne soignent pas les virus (Newcastle, Gumboro).', 'Medicines: **follow the label and the vet or agrovet**, for dose and length. No antibiotics “just in case”: they do not cure viruses (Newcastle, Gumboro).', 'Dawa: **fuata karatasi ya dawa na daktari wa mifugo au agrovet**, kwa kipimo na muda. Hakuna antibiotiki « kwa tahadhari tu »: hazitibu virusi (Newcastle, Gumboro).'],
      ['Après un traitement, respectez le {{withdrawal|délai d’attente}} : **aucun poulet vendu ni abattu** avant la fin. L’application vous avertit.', 'After a treatment, respect the {{withdrawal|withdrawal period}}: **no chicken sold or slaughtered** before it ends. The app warns you.', 'Baada ya matibabu, heshimu {{withdrawal|muda wa kusubiri}}: **usiuze wala usichinje kuku** kabla haujaisha. Programu itakukumbusha.'],
      ['Pourquoi c’est sérieux : à Kumasi (Ghana), seuls 31 % des éleveurs respectaient ce délai ; à Zanzibar, 76 % des échantillons de viande de poulet avaient des restes de médicaments.', 'Why it is serious: in Kumasi (Ghana), only 31% of farmers respected this period; in Zanzibar, 76% of chicken meat samples had medicine residues.', 'Kwa nini ni muhimu: Kumasi (Ghana), ni 31% tu ya wafugaji walioheshimu muda huu; Zanzibar, 76% ya sampuli za nyama ya kuku zilikuwa na mabaki ya dawa.']
    ] },
    { t: 'tool', href: '#/help/deaths', x: ['🆘 Aide rapide : des oiseaux sont morts', '🆘 Quick help: birds have died', '🆘 Msaada wa haraka: kuku wamekufa'] }
  ],
  tips: [
    ['Regardez vos poulets **chaque matin et chaque soir** : ils mangent, boivent, se répartissent bien ?', 'Look at your chickens **every morning and every evening**: are they eating, drinking, spread out well?', 'Angalia kuku wako **kila asubuhi na kila jioni**: wanakula, wanakunywa, wametawanyika vizuri?'],
    ['Gardez le numéro d’un vétérinaire ou d’un agrovet **dans vos contacts** avant d’en avoir besoin.', 'Keep a vet’s or agrovet’s number **in your contacts** before you need it.', 'Weka namba ya daktari wa mifugo au agrovet **kwenye mawasiliano yako** kabla hujaihitaji.'],
    ['En saison des pluies, surveillez la **litière humide** : elle favorise la coccidiose.', 'In the rainy season, watch for **wet litter**: it favours coccidiosis.', 'Wakati wa mvua, angalia **matandiko yenye unyevu**: yanaleta koksidiosisi.'],
    ['Notez chaque vaccin dans l’application, avec la date et le numéro du flacon.', 'Record each vaccine in the app, with the date and the vial number.', 'Andika kila chanjo kwenye programu, pamoja na tarehe na namba ya chupa.']
  ],
  mistakes: [
    ['Mettre un nouveau lot de poussins à côté d’un lot plus âgé.', 'Putting a new batch of chicks next to an older batch.', 'Kuweka kundi jipya la vifaranga karibu na kundi la zamani.'],
    ['Donner des antibiotiques sans avis, puis vendre les poulets trop tôt.', 'Giving antibiotics without advice, then selling the chickens too early.', 'Kutoa antibiotiki bila ushauri, kisha kuuza kuku mapema mno.'],
    ['Jeter les oiseaux morts derrière le poulailler ou les donner aux chiens.', 'Throwing dead birds behind the house or giving them to dogs.', 'Kutupa kuku waliokufa nyuma ya banda au kuwapa mbwa.'],
    ['Fermer complètement le bâtiment la nuit : l’air devient mauvais (et dangereux avec des braises).', 'Closing the house completely at night: the air becomes bad (and dangerous with charcoal).', 'Kufunga banda kabisa usiku: hewa inakuwa mbaya (na ni hatari ukiwa na mkaa).']
  ],
  checklist: [
    ['J’ai installé un pédiluve et des bottes réservées au poulailler', 'I set up a footbath and boots kept for the chicken house', 'Nimeweka bafu la miguu na buti za banda tu'],
    ['J’ai demandé si les poussins sont vaccinés au couvoir', 'I asked whether the chicks were vaccinated at the hatchery', 'Nimeuliza kama vifaranga walipewa chanjo kwenye kituo cha kutotolea'],
    ['Mon plan de vaccins est confirmé par un vétérinaire ou un agrovet', 'My vaccine plan is confirmed by a vet or agrovet', 'Mpango wangu wa chanjo umethibitishwa na daktari wa mifugo au agrovet'],
    ['J’ai une glacière pour transporter les vaccins', 'I have a cool box to carry vaccines', 'Nina sanduku la baridi la kubeba chanjo'],
    ['J’ai choisi un endroit pour enterrer ou brûler les oiseaux morts', 'I chose a place to bury or burn dead birds', 'Nimechagua mahali pa kuzika au kuchoma kuku waliokufa'],
    ['Je note chaque mort et chaque traitement dans l’application', 'I record every death and every treatment in the app', 'Ninaandika kila kifo na kila matibabu kwenye programu']
  ],
  quiz: [
    { q: ['Pourquoi la prévention est-elle si importante pour les poulets de chair ?', 'Why is prevention so important for meat chickens?', 'Kwa nini kinga ni muhimu sana kwa kuku wa nyama?'],
      a: [['Parce qu’ils vivent longtemps', 'Because they live a long time', 'Kwa sababu wanaishi muda mrefu'], ['Parce que le lot ne dure que 5 à 8 semaines : pas le temps de rattraper', 'Because the batch lasts only 5 to 8 weeks: no time to catch up', 'Kwa sababu kundi linadumu wiki 5 hadi 8 tu: hakuna muda wa kurudisha hasara'], ['Parce que les médicaments sont gratuits', 'Because medicines are free', 'Kwa sababu dawa ni bure']], c: 1,
      why: ['Une maladie au mauvais moment fait perdre poussins, aliment et temps.', 'A disease at the wrong moment loses chicks, feed and time.', 'Ugonjwa kwa wakati mbaya unapoteza vifaranga, chakula na muda.'] },
    { q: ['Le plan de vaccins de cette leçon est…', 'The vaccine plan in this lesson is…', 'Mpango wa chanjo katika somo hili ni…'],
      a: [['un exemple à confirmer avec le vétérinaire', 'an example to confirm with the vet', 'mfano wa kuthibitisha na daktari wa mifugo'], ['obligatoire partout', 'compulsory everywhere', 'lazima kila mahali'], ['inutile si les poussins sont beaux', 'useless if the chicks look nice', 'hauna maana kama vifaranga wanaonekana wazuri']], c: 0,
      why: ['Les programmes changent selon la région et ce qui a été fait au couvoir.', 'Programmes change with the region and with what was done at the hatchery.', 'Mipango inabadilika kulingana na eneo na kilichofanyika kwenye kituo cha kutotolea.'] },
    { q: ['Pourquoi l’ascite est-elle un risque à Bukavu ?', 'Why is ascites a risk in Bukavu?', 'Kwa nini maji tumboni ni hatari Bukavu?'],
      a: [['À cause du lac', 'Because of the lake', 'Kwa sababu ya ziwa'], ['À cause du prix de l’aliment', 'Because of the feed price', 'Kwa sababu ya bei ya chakula'], ['À cause de l’altitude (≈1 500 m) et des nuits froides', 'Because of the altitude (≈1,500 m) and cold nights', 'Kwa sababu ya urefu wa eneo (≈mita 1,500) na usiku wa baridi']], c: 2,
      why: ['Au-dessus de 900 m, le risque augmente ; le froid des premières semaines l’aggrave.', 'Above 900 m the risk rises; cold in the first weeks makes it worse.', 'Zaidi ya mita 900 hatari inaongezeka; baridi ya wiki za kwanza inaifanya kuwa mbaya zaidi.'] },
    { q: ['Vous avez traité vos poulets. Ils ont le bon poids. Que faire ?', 'You treated your chickens. They have the right weight. What do you do?', 'Umewatibu kuku wako. Wana uzito unaofaa. Ufanye nini?'],
      a: [['Vendre tout de suite', 'Sell at once', 'Kuuza mara moja'], ['Attendre la fin du délai d’attente indiqué sur la notice', 'Wait for the end of the withdrawal period on the label', 'Subiri mwisho wa muda wa kusubiri ulioandikwa kwenye karatasi ya dawa'], ['Les manger à la maison', 'Eat them at home', 'Kuwala nyumbani']], c: 1,
      why: ['La viande peut contenir des restes de médicament jusqu’à la fin du délai.', 'The meat may contain medicine residues until the period ends.', 'Nyama inaweza kuwa na mabaki ya dawa hadi muda huo uishe.'] },
    { q: ['Que faire des oiseaux morts ?', 'What do you do with dead birds?', 'Ufanye nini na kuku waliokufa?'],
      a: [['Les donner aux chiens', 'Give them to dogs', 'Kuwapa mbwa'], ['Les vendre bon marché', 'Sell them cheap', 'Kuwauza bei nafuu'], ['Les noter, puis les enterrer profond ou les brûler loin du poulailler', 'Record them, then bury deep or burn far from the house', 'Kuwaandika, kisha kuwazika chini sana au kuwachoma mbali na banda']], c: 2,
      why: ['Un cadavre mal jeté garde les microbes près de la ferme.', 'A body thrown away badly keeps germs near the farm.', 'Mzoga ukitupwa vibaya unabaki na vijidudu karibu na shamba.'] }
  ],
  sources: [SRC.residues, SRC.rossBio, SRC.rossHB, SRC.msdVax, SRC.msdDis, SRC.msdAscites, SRC.upAscites, SRC.kenyaVax, SRC.bukavu26, SRC.zm25, SRC.merck, SRC.woah]
};

LESSONS[108] = {
  min: 10,
  goals: [
    ['Peser correctement un échantillon de poulets chaque semaine', 'Weigh a sample of chickens correctly every week', 'Kupima uzito wa sampuli ya kuku kila wiki kwa usahihi'],
    ['Comparer vos poids au guide', 'Compare your weights with the guide', 'Kulinganisha uzito wako na mwongozo'],
    ['Comprendre pourquoi attendre trop longtemps coûte cher', 'Understand why waiting too long is costly', 'Kuelewa kwa nini kusubiri muda mrefu mno kunagharimu'],
    ['Choisir le bon moment pour vendre', 'Choose the right moment to sell', 'Kuchagua wakati mzuri wa kuuza']
  ],
  body: [
    { t: 'h', x: ['Pourquoi peser ?', 'Why weigh?', 'Kwa nini kupima uzito?'] },
    { t: 'p', x: ['À l’œil, on se trompe facilement. La balance vous dit **si vos poulets grandissent bien**, s’il y a un problème (maladie, froid, aliment), et **quand vendre**. Un poulet de chair se vend au {{live_weight|poids vif}} ou au poids de la carcasse : chaque gramme compte.',
      'By eye, it is easy to be wrong. The scale tells you **whether your chickens are growing well**, whether there is a problem (disease, cold, feed), and **when to sell**. A meat chicken is sold by {{live_weight|live weight}} or carcass weight: every gram counts.',
      'Kwa macho, ni rahisi kukosea. Mizani inakuambia **kama kuku wako wanakua vizuri**, kama kuna tatizo (ugonjwa, baridi, chakula), na **wakati wa kuuza**. Kuku wa nyama anauzwa kwa {{live_weight|uzito akiwa hai}} au uzito wa nyama: kila gramu ina maana.'] },

    { t: 'h', x: ['Comment peser : 10 oiseaux, chaque semaine', 'How to weigh: 10 birds, every week', 'Jinsi ya kupima: kuku 10, kila wiki'] },
    { t: 'anim', k: 'steps', items: [
      ['📅', ['Même jour, même heure chaque semaine (le matin)', 'Same day, same time each week (morning)', 'Siku ileile, saa ileile kila wiki (asubuhi)']],
      ['🧺', ['Un seau ou un sac sur la balance, remis à zéro', 'A bucket or bag on the scale, set back to zero', 'Ndoo au mfuko juu ya mizani, rudisha kwenye sifuri']],
      ['🔀', ['Prendre 10 oiseaux dans plusieurs coins, pas seulement les plus faciles', 'Take 10 birds from several corners, not just the easiest', 'Chukua kuku 10 kutoka pembe mbalimbali, si wale rahisi kukamata tu']],
      ['⚖️', ['Peser un par un et noter chaque poids', 'Weigh one by one and write each weight', 'Pima mmoja mmoja na uandike kila uzito']],
      ['📱', ['Entrer les poids dans l’application', 'Enter the weights in the app', 'Ingiza uzito kwenye programu']]
    ], cap: ['Attrapez-les calmement : un oiseau stressé se blesse et perd du poids.', 'Catch them calmly: a stressed bird gets hurt and loses weight.', 'Wakamate kwa utulivu: kuku mwenye hofu anaumia na anapoteza uzito.'] },
    { t: 'tool', href: '#/form/weigh', x: ['⚖️ Noter une pesée', '⚖️ Record a weighing', '⚖️ Andika upimaji wa uzito'] },
    { t: 'p', x: ['Regardez aussi l’{{uniformity|homogénéité}} : si quelques oiseaux sont très petits à côté des autres, ils manquent peut-être de place à la mangeoire ou à l’abreuvoir, ou ils sont malades.',
      'Also look at {{uniformity|uniformity}}: if some birds are very small next to the others, they may lack space at the feeder or drinker, or be sick.',
      'Angalia pia {{uniformity|ulinganifu}}: kama kuku wachache ni wadogo sana kuliko wengine, labda hawapati nafasi kwenye chombo cha chakula au cha maji, au ni wagonjwa.'] },

    { t: 'h', x: ['Comparer au guide', 'Compare with the guide', 'Linganisha na mwongozo'] },
    { t: 'anim', k: 'bgrowth', cap: ['Courbe du guide (moyenne Cobb et Ross) et la fenêtre de vente.', 'Guide curve (average of Cobb and Ross) and the selling window.', 'Mstari wa mwongozo (wastani wa Cobb na Ross) na kipindi cha kuuza.'] },
    { t: 'table', head: [['Âge', 'Age', 'Umri'], ['Cobb 500', 'Cobb 500', 'Cobb 500'], ['Ross 308', 'Ross 308', 'Ross 308'], ['Guide de l’application (moyenne)', 'App guide (average)', 'Mwongozo wa programu (wastani)']],
      rows: [
        [['Jour 7', 'Day 7', 'Siku 7'], '202 g', '213 g', '≈ 208 g'],
        [['Jour 14', 'Day 14', 'Siku 14'], '570 g', '533 g', '≈ 552 g'],
        [['Jour 21', 'Day 21', 'Siku 21'], '1 116 g', '1 012 g', '≈ 1 064 g'],
        [['Jour 28', 'Day 28', 'Siku 28'], '1 783 g', '1 616 g', '≈ 1 700 g'],
        [['Jour 35', 'Day 35', 'Siku 35'], '2 521 g', '2 296 g', '≈ 2 409 g'],
        [['Jour 42', 'Day 42', 'Siku 42'], '3 278 g', '2 998 g', '≈ 3 138 g']
      ],
      note: ['Chiffres des guides Cobb (2022) et Ross (2022), en conditions idéales. Dans une petite ferme, surtout en altitude, **un peu plus bas est normal**. Ce qui compte : que la courbe monte chaque semaine.', 'Cobb (2022) and Ross (2022) guide figures, ideal conditions. On a small farm, especially at altitude, **a bit lower is normal**. What matters: the curve goes up every week.', 'Takwimu za miongozo ya Cobb (2022) na Ross (2022), katika hali bora. Kwenye shamba dogo, hasa sehemu za milimani, **chini kidogo ni kawaida**. Kilicho muhimu: mstari upande kila wiki.'] },
    { t: 'tool', href: '#/weights', x: ['📈 Voir mes poids et la courbe', '📈 See my weights and the curve', '📈 Ona uzito wangu na mstari'] },
    { t: 'tool', href: '#/help/b_slow', x: ['🐢 Aide rapide : mes poulets grandissent lentement', '🐢 Quick help: my chickens grow slowly', '🐢 Msaada wa haraka: kuku wangu wanakua polepole'] },

    { t: 'h', x: ['Pourquoi attendre coûte cher', 'Why waiting costs money', 'Kwa nini kusubiri kunagharimu'] },
    { t: 'p', x: ['Plus le poulet est vieux, **plus il lui faut d’aliment pour chaque kilo gagné**. C’est l’{{fcr|indice de consommation}}. Selon le guide Cobb, il passe de 1,44 à 35 jours à 1,56 à 42 jours (Ross : 1,40 → 1,53).',
      'The older the chicken, **the more feed it needs for each kilo gained**. This is the {{fcr|feed conversion ratio}}. According to the Cobb guide, it goes from 1.44 at 35 days to 1.56 at 42 days (Ross: 1.40 → 1.53).',
      'Kadiri kuku anavyozeeka, **ndivyo anavyohitaji chakula zaidi kwa kila kilo anayoongeza**. Hii ni {{fcr|ubadilishaji wa chakula}}. Kwa mwongozo wa Cobb, inapanda kutoka 1.44 kwa siku 35 hadi 1.56 kwa siku 42 (Ross: 1.40 → 1.53).'] },
    { t: 'table', head: [['Semaine', 'Week', 'Wiki'], ['Aliment mangé (Cobb)', 'Feed eaten (Cobb)', 'Chakula kilicholiwa (Cobb)'], ['Poids gagné (Cobb)', 'Weight gained (Cobb)', 'Uzito ulioongezeka (Cobb)'], ['Aliment par kg gagné', 'Feed per kg gained', 'Chakula kwa kila kilo']],
      rows: [
        [['Jours 28 → 35', 'Days 28 → 35', 'Siku 28 → 35'], '1 276 g', '738 g', ['≈ 1,7 kg', '≈ 1.7 kg', '≈ kilo 1.7']],
        [['Jours 35 → 42', 'Days 35 → 42', 'Siku 35 → 42'], '1 465 g', '757 g', ['≈ 1,9 kg', '≈ 1.9 kg', '≈ kilo 1.9']]
      ],
      note: ['Notre calcul à partir du guide Cobb (conditions idéales). Dans une petite ferme, l’indice tourne souvent autour de 2 (estimation) : la dernière semaine coûte encore plus.', 'Our calculation from the Cobb guide (ideal conditions). On a small farm, the ratio is often around 2 (estimate): the last week costs even more.', 'Hesabu yetu kutoka mwongozo wa Cobb (hali bora). Kwenye shamba dogo, uwiano mara nyingi ni karibu 2 (makadirio): wiki ya mwisho inagharimu zaidi.'] },
    { t: 'p', x: ['Chaque semaine en plus, c’est aussi : plus de risque de maladie, d’{{ascites|ascite}} et de pattes faibles, plus de place prise, et le prochain lot qui démarre plus tard.',
      'Each extra week also means: more risk of disease, {{ascites|ascites}} and weak legs, more space taken, and the next batch starting later.',
      'Kila wiki ya ziada pia inamaanisha: hatari zaidi ya ugonjwa, {{ascites|maji tumboni}} na miguu dhaifu, nafasi zaidi inachukuliwa, na kundi linalofuata linaanza baadaye.'] },
    { t: 'calc', k: 'bsellwait' },

    { t: 'h', x: ['Quand vendre ?', 'When to sell?', 'Wakati gani wa kuuza?'] },
    { t: 'ul', x: [
      ['Les petites fermes vendent souvent vers **2 kg vifs**. En Tanzanie (140 fermes), la moyenne était de 2,0 kg (1,8 à 2,3 kg).', 'Small farms often sell at about **2 kg live**. In Tanzania (140 farms), the average was 2.0 kg (1.8 to 2.3 kg).', 'Mashamba madogo mara nyingi yanauza karibu **kilo 2 akiwa hai**. Tanzania (mashamba 140), wastani ulikuwa kilo 2.0 (kilo 1.8 hadi 2.3).'],
      ['**Vendez quand vos clients sont prêts**, pas seulement quand les poulets le sont. Préparez les acheteurs 1 à 2 semaines avant.', '**Sell when your customers are ready**, not only when the chickens are. Line up buyers 1 to 2 weeks ahead.', '**Uza wateja wako wakiwa tayari**, si tu kuku wakiwa tayari. Andaa wanunuzi wiki 1 hadi 2 kabla.'],
      ['Dans un bâtiment ouvert sans contrôle du climat, le guide Ross déconseille de dépasser **3 kg**.', 'In an open house without climate control, the Ross guide advises not to go above **3 kg**.', 'Katika banda lililo wazi bila kudhibiti hali ya hewa, mwongozo wa Ross unashauri usizidi **kilo 3**.'],
      ['Vous pouvez vendre en plusieurs fois : les plus lourds d’abord, les autres une semaine après. Mais tout le lot doit être parti avant le nettoyage.', 'You can sell in several rounds: the heaviest first, the others a week later. But the whole batch must be gone before cleaning.', 'Unaweza kuuza mara kadhaa: wazito zaidi kwanza, wengine wiki moja baadaye. Lakini kundi lote liwe limeondoka kabla ya kusafisha.']
    ] },
    { t: 'local', x: ['À ≈1 500 m, **ne cherchez pas des poids très lourds** : le risque d’{{ascites|ascite}} monte avec la vitesse de croissance. Visez un poids que vos clients aiment (souvent autour de 2 kg). La demande monte en fin d’année (fêtes) : au Rwanda, le prix de détail à Kigali atteignait 6 500 RWF/kg le 31 décembre 2025, alors qu’en 2025 le prix à la ferme (2 500–2 800 RWF/kg) était parfois **sous le coût de production**. Aucun prix n’a été trouvé pour Bukavu : notez les vrais prix dans l’écran Prix.',
      'At ≈1,500 m, **do not chase very heavy weights**: {{ascites|ascites}} risk rises with growth speed. Aim for a weight your customers like (often around 2 kg). Demand rises at year end (festivals): in Rwanda, the Kigali retail price reached RWF 6,500/kg on 31 December 2025, while in 2025 the farm-gate price (RWF 2,500–2,800/kg) was sometimes **below production cost**. No price was found for Bukavu: record real prices on the Prices screen.',
      'Kwa ≈mita 1,500, **usitafute uzito mkubwa sana**: hatari ya {{ascites|maji tumboni}} inaongezeka kadiri kuku anavyokua haraka. Lenga uzito ambao wateja wako wanaupenda (mara nyingi karibu kilo 2). Mahitaji yanaongezeka mwisho wa mwaka (sikukuu): Rwanda, bei ya rejareja Kigali ilifika RWF 6,500 kwa kilo tarehe 31 Desemba 2025, wakati mwaka 2025 bei ya shambani (RWF 2,500–2,800 kwa kilo) wakati mwingine ilikuwa **chini ya gharama ya uzalishaji**. Hakuna bei iliyopatikana kwa Bukavu: andika bei halisi kwenye skrini ya Bei.'] },
    { t: 'tool', href: '#/prices', x: ['💲 Noter les prix du marché', '💲 Record market prices', '💲 Andika bei za sokoni'] }
  ],
  tips: [
    ['Une balance de cuisine ou une balance suspendue suffit. **Testez-la** avec un objet de poids connu (un sac de 1 kg).', 'A kitchen scale or a hanging scale is enough. **Test it** with an object of known weight (a 1 kg bag).', 'Mizani ya jikoni au mizani ya kuning’iniza inatosha. **Ipime** kwa kitu chenye uzito unaojulikana (mfuko wa kilo 1).'],
    ['Pesez **avant** de donner à manger le matin : le poids est plus juste.', 'Weigh **before** the morning feed: the weight is more accurate.', 'Pima **kabla** ya kuwalisha asubuhi: uzito unakuwa sahihi zaidi.'],
    ['Si le poids ne monte presque pas d’une semaine à l’autre, cherchez la cause tout de suite (froid, eau, aliment, maladie).', 'If the weight hardly rises from one week to the next, look for the cause at once (cold, water, feed, disease).', 'Kama uzito haupandi karibu kabisa kutoka wiki moja hadi nyingine, tafuta sababu mara moja (baridi, maji, chakula, ugonjwa).'],
    ['Notez aussi l’aliment utilisé : l’application calcule votre indice de consommation.', 'Also record the feed used: the app calculates your feed conversion ratio.', 'Andika pia chakula kilichotumika: programu inahesabu ubadilishaji wako wa chakula.']
  ],
  mistakes: [
    ['Peser seulement les oiseaux faciles à attraper (souvent les plus faibles).', 'Weighing only birds that are easy to catch (often the weakest).', 'Kupima kuku walio rahisi kukamata tu (mara nyingi ni dhaifu zaidi).'],
    ['Garder les poulets « encore une semaine » sans client et sans calcul.', 'Keeping the chickens “one more week” with no customer and no calculation.', 'Kubaki na kuku « wiki moja zaidi » bila mteja na bila hesabu.'],
    ['Vouloir des poulets de 3 kg en altitude : plus d’ascite et de pattes faibles.', 'Wanting 3 kg chickens at altitude: more ascites and weak legs.', 'Kutaka kuku wa kilo 3 sehemu za milimani: maji tumboni zaidi na miguu dhaifu.'],
    ['Se désespérer parce qu’on est sous le guide : les guides sont des conditions idéales.', 'Losing heart for being below the guide: guides are ideal conditions.', 'Kukata tamaa kwa kuwa chini ya mwongozo: miongozo ni hali bora.']
  ],
  checklist: [
    ['J’ai une balance et je l’ai testée', 'I have a scale and I tested it', 'Nina mizani na nimeipima'],
    ['J’ai choisi un jour de pesée chaque semaine', 'I chose a weighing day each week', 'Nimechagua siku ya kupima kila wiki'],
    ['Je pèse 10 oiseaux pris dans plusieurs coins', 'I weigh 10 birds taken from several corners', 'Ninapima kuku 10 kutoka pembe mbalimbali'],
    ['J’entre les poids dans l’application et je regarde la courbe', 'I enter the weights in the app and look at the curve', 'Ninaingiza uzito kwenye programu na kuangalia mstari'],
    ['J’ai prévenu mes acheteurs 1 à 2 semaines avant la vente', 'I told my buyers 1 to 2 weeks before the sale', 'Nimewajulisha wanunuzi wangu wiki 1 hadi 2 kabla ya kuuza'],
    ['J’ai utilisé le calcul « vendre ou attendre »', 'I used the “sell or wait” calculator', 'Nimetumia kikokotoo cha « kuuza au kusubiri »']
  ],
  quiz: [
    { q: ['Combien d’oiseaux peser chaque semaine, et lesquels ?', 'How many birds to weigh each week, and which ones?', 'Kuku wangapi wapimwe kila wiki, na wapi?'],
      a: [['10 oiseaux pris dans plusieurs coins', '10 birds taken from several corners', 'Kuku 10 kutoka pembe mbalimbali'], ['Le plus gros seulement', 'Only the biggest one', 'Mkubwa zaidi tu'], ['2 oiseaux près de la porte', '2 birds near the door', 'Kuku 2 karibu na mlango']], c: 0,
      why: ['Un échantillon pris partout donne une moyenne juste.', 'A sample taken everywhere gives a fair average.', 'Sampuli kutoka kila mahali inatoa wastani sahihi.'] },
    { q: ['Vos poulets sont un peu sous le guide Cobb/Ross. C’est…', 'Your chickens are a bit below the Cobb/Ross guide. This is…', 'Kuku wako wako chini kidogo ya mwongozo wa Cobb/Ross. Hii ni…'],
      a: [['une catastrophe', 'a disaster', 'janga kubwa'], ['souvent normal : les guides sont des conditions idéales', 'often normal: guides are ideal conditions', 'mara nyingi ni kawaida: miongozo ni hali bora'], ['la preuve d’une maladie', 'proof of a disease', 'uthibitisho wa ugonjwa']], c: 1,
      why: ['L’important est que le poids monte chaque semaine.', 'What matters is that the weight goes up every week.', 'Kilicho muhimu ni uzito upande kila wiki.'] },
    { q: ['Pourquoi la dernière semaine coûte-t-elle plus cher ?', 'Why does the last week cost more?', 'Kwa nini wiki ya mwisho inagharimu zaidi?'],
      a: [['Le poulet mange moins', 'The chicken eats less', 'Kuku anakula kidogo'], ['L’aliment devient gratuit', 'Feed becomes free', 'Chakula kinakuwa bure'], ['Il faut plus d’aliment pour chaque kilo gagné', 'More feed is needed for each kilo gained', 'Chakula zaidi kinahitajika kwa kila kilo inayoongezeka']], c: 2,
      why: ['L’indice de consommation monte avec l’âge (Cobb : 1,44 → 1,56 de 35 à 42 jours).', 'The feed conversion ratio rises with age (Cobb: 1.44 → 1.56 from 35 to 42 days).', 'Ubadilishaji wa chakula unapanda kadiri umri unavyoongezeka (Cobb: 1.44 → 1.56 kutoka siku 35 hadi 42).'] },
    { q: ['À Bukavu (≈1 500 m), quel poids de vente est raisonnable ?', 'In Bukavu (≈1,500 m), what selling weight is sensible?', 'Bukavu (≈mita 1,500), uzito gani wa kuuza ni wa busara?'],
      a: [['Le plus lourd possible', 'As heavy as possible', 'Mzito kadiri iwezekanavyo'], ['Autour de 2 kg, selon les clients', 'Around 2 kg, depending on customers', 'Karibu kilo 2, kulingana na wateja'], ['Moins de 1 kg', 'Under 1 kg', 'Chini ya kilo 1']], c: 1,
      why: ['Pousser vers des poids très lourds augmente l’ascite en altitude.', 'Pushing to very heavy weights raises ascites at altitude.', 'Kulazimisha uzito mkubwa sana kunaongeza maji tumboni sehemu za milimani.'] }
  ],
  sources: [SRC.cobb, SRC.ross, SRC.rossHB, SRC.tz24, SRC.msdAscites, SRC.rwPrice, SRC.bukavu26]
};

LESSONS[109] = {
  min: 11,
  goals: [
    ['Choisir entre vendre vivant ou abattu', 'Choose between selling live or dressed', 'Kuchagua kati ya kuuza kuku hai au aliyechinjwa'],
    ['Préparer les poulets avant l’abattage', 'Prepare the chickens before slaughter', 'Kuandaa kuku kabla ya kuchinja'],
    ['Connaître les étapes d’un abattage propre', 'Know the steps of a clean slaughter', 'Kujua hatua za kuchinja kwa usafi'],
    ['Savoir combien de viande on obtient', 'Know how much meat you get', 'Kujua unapata nyama kiasi gani']
  ],
  body: [
    { t: 'h', x: ['Vendre vivant ou abattu ?', 'Sell live or dressed?', 'Kuuza akiwa hai au amechinjwa?'] },
    { t: 'table', head: [['', '', ''], ['Vivant', 'Live', 'Akiwa hai'], ['Abattu (prêt à cuire)', 'Dressed (ready to cook)', 'Amechinjwa (tayari kupikwa)']],
      rows: [
        [['Travail', 'Work', 'Kazi'], ['Peu', 'Little', 'Kidogo'], ['Beaucoup : eau, couteaux, main-d’œuvre', 'A lot: water, knives, labour', 'Nyingi: maji, visu, wafanyakazi']],
        [['Clients', 'Customers', 'Wateja'], ['Ménages, revendeurs du marché', 'Households, market resellers', 'Familia, wauzaji wa sokoni'], ['Restaurants, hôtels, clients pressés', 'Restaurants, hotels, busy customers', 'Mikahawa, hoteli, wateja wenye haraka']],
        [['Prix', 'Price', 'Bei'], ['Par oiseau ou au kg vif', 'Per bird or per kg live', 'Kwa kila kuku au kwa kilo akiwa hai'], ['Plus élevé au kg, mais moins de kilos', 'Higher per kg, but fewer kilos', 'Juu zaidi kwa kilo, lakini kilo chache']],
        [['Risque', 'Risk', 'Hatari'], ['Faible', 'Low', 'Ndogo'], ['La viande s’abîme vite sans froid', 'Meat spoils quickly without cold', 'Nyama inaharibika haraka bila baridi']]
      ],
      note: ['Beaucoup de petites fermes commencent par vendre vivant, puis abattent sur commande pour quelques clients.', 'Many small farms start by selling live, then slaughter to order for a few customers.', 'Mashamba madogo mengi yanaanza kwa kuuza kuku hai, kisha yanachinja kwa oda ya wateja wachache.'] },
    { t: 'p', x: ['Si vous abattez, faites-le **le jour de la vente** (ou la veille au soir), sauf si vous avez un vrai frigo ou congélateur. Une viande fraîche et propre, c’est votre meilleure publicité.',
      'If you slaughter, do it **on the day of the sale** (or the evening before), unless you have a real fridge or freezer. Fresh, clean meat is your best advertising.',
      'Ukichinja, fanya hivyo **siku ya kuuza** (au jioni ya siku iliyopita), isipokuwa una friji au jokofu la kweli. Nyama mpya na safi ni tangazo lako bora.'] },

    { t: 'h', x: ['Avant l’abattage', 'Before slaughter', 'Kabla ya kuchinja'] },
    { t: 'ul', x: [
      ['**Retirez l’aliment 6 à 8 heures avant** ({{feed_fast|mise à jeun}}), mais **laissez l’eau**. L’intestin est plus vide : moins de saletés sur la viande pendant l’éviscération (Université du Minnesota).', '**Remove feed 6 to 8 hours before** ({{feed_fast|feed withdrawal}}), but **leave the water**. The gut is emptier: less dirt on the meat during evisceration (University of Minnesota).', '**Ondoa chakula saa 6 hadi 8 kabla** ({{feed_fast|kuwafungisha chakula}}), lakini **acha maji**. Utumbo unakuwa mtupu zaidi: uchafu mdogo kwenye nyama wakati wa kutoa matumbo (Chuo Kikuu cha Minnesota).'],
      ['**Aucun oiseau malade** et **aucun oiseau en délai d’attente** après un médicament. Vérifiez dans l’application.', '**No sick birds** and **no birds still in a withdrawal period** after a medicine. Check in the app.', '**Hakuna kuku mgonjwa** na **hakuna kuku aliye katika muda wa kusubiri** baada ya dawa. Angalia kwenye programu.'],
      ['Attrapez les poulets **calmement, la nuit ou à l’heure fraîche**, avec peu de lumière. Tenez-les par le corps ou les deux pattes, jamais par une aile.', 'Catch the chickens **calmly, at night or in the cool hours**, with little light. Hold them by the body or both legs, never by one wing.', 'Wakamate kuku **kwa utulivu, usiku au wakati wa baridi**, kwa mwanga kidogo. Washike mwili au miguu yote miwili, kamwe si kwa bawa moja.'],
      ['Préparez tout avant : beaucoup d’**eau propre**, couteaux bien aiguisés, bassines, tables lavées, endroit à l’ombre et à l’abri des mouches.', 'Get everything ready first: plenty of **clean water**, sharp knives, basins, washed tables, a place in the shade and away from flies.', 'Andaa kila kitu kwanza: **maji safi** mengi, visu vikali, beseni, meza zilizooshwa, mahali penye kivuli na mbali na nzi.']
    ] },

    { t: 'h', x: ['Les étapes d’un abattage propre', 'The steps of a clean slaughter', 'Hatua za kuchinja kwa usafi'] },
    { t: 'anim', k: 'steps', items: [
      ['🌙', ['Attraper calmement, au frais', 'Catch calmly, in the cool', 'Kamata kwa utulivu, wakati wa baridi']],
      ['🔪', ['Étourdir puis saigner complètement', 'Stun, then bleed out completely', 'Zimisha fahamu, kisha toa damu yote']],
      ['♨️', ['Tremper dans l’eau chaude (pas bouillante)', 'Scald in hot (not boiling) water', 'Chovya kwenye maji ya moto (si yanayochemka)']],
      ['🪶', ['Plumer', 'Pluck', 'Nyonyoa manyoya']],
      ['🫗', ['Vider sans percer l’intestin', 'Eviscerate without cutting the gut', 'Toa matumbo bila kukata utumbo']],
      ['🧊', ['Refroidir vite, emballer propre', 'Chill fast, pack clean', 'Poza haraka, funga kwa usafi']]
    ], cap: ['Du sale vers le propre : on ne revient jamais en arrière avec une carcasse.', 'From dirty to clean: never go back with a carcass.', 'Kutoka uchafu kwenda usafi: usirudi nyuma kamwe na nyama.'] },
    { t: 'p', x: ['Séparez **la zone sale** (saignée, plumes) de **la zone propre** (éviscération, emballage). La FAO (guide de l’abattage à petite échelle) insiste sur trois choses : **contrôler les oiseaux avant et après l’abattage**, la **santé des travailleurs**, et la **propreté** de l’eau, des outils et du lieu.',
      'Separate **the dirty area** (bleeding, feathers) from **the clean area** (evisceration, packing). FAO (small-scale processing guide) insists on three things: **checking birds before and after slaughter**, **workers’ health**, and **cleanliness** of the water, tools and place.',
      'Tenganisha **eneo chafu** (kutoa damu, manyoya) na **eneo safi** (kutoa matumbo, kufunga). FAO (mwongozo wa kuchinja kwa kiwango kidogo) inasisitiza mambo matatu: **kukagua kuku kabla na baada ya kuchinja**, **afya ya wafanyakazi**, na **usafi** wa maji, vyombo na mahali.'] },
    { t: 'ul', x: [
      ['Mains lavées au savon, ongles courts. **Une personne malade (diarrhée, plaie) ne touche pas la viande.**', 'Hands washed with soap, short nails. **A sick person (diarrhoea, wound) does not touch the meat.**', 'Mikono ioshwe kwa sabuni, kucha fupi. **Mtu mgonjwa (kuhara, kidonda) asiguse nyama.**'],
      ['Couteaux et tables lavés avant, pendant et après.', 'Knives and tables washed before, during and after.', 'Visu na meza vioshwe kabla, wakati na baada.'],
      ['Si un intestin est percé : rincer à l’eau propre. Si une carcasse a l’air anormale (taches, odeur, liquide) : **ne pas la vendre**.', 'If a gut is cut: rinse with clean water. If a carcass looks abnormal (spots, smell, fluid): **do not sell it**.', 'Utumbo ukikatwa: suuza kwa maji safi. Nyama ikionekana si ya kawaida (madoa, harufu, majimaji): **usiiuze**.']
    ] },
    { t: 'warn', x: ['Étourdir et saigner demandent de l’adresse. **Apprenez avec une personne expérimentée** avant d’abattre beaucoup d’oiseaux : c’est plus rapide, plus propre et moins de souffrance pour l’animal.',
      'Stunning and bleeding take skill. **Learn with an experienced person** before slaughtering many birds: it is faster, cleaner and less suffering for the animal.',
      'Kuzimisha fahamu na kutoa damu kunahitaji ujuzi. **Jifunze kwa mtu mwenye uzoefu** kabla ya kuchinja kuku wengi: ni haraka zaidi, safi zaidi na mateso kidogo kwa mnyama.'] },

    { t: 'h', x: ['Combien de viande ?', 'How much meat?', 'Nyama kiasi gani?'] },
    { t: 'p', x: ['Le {{carcass_yield|rendement carcasse}} (poulet vidé, sans pattes) est d’environ **les ¾ du poids vif**. Pour un poulet de 2 kg vivant, comptez environ 1,5 kg de viande prête à cuire.',
      '{{carcass_yield|Carcass yield}} (eviscerated chicken, feet off) is about **¾ of live weight**. For a 2 kg live chicken, count about 1.5 kg of ready-to-cook meat.',
      '{{carcass_yield|Mavuno ya nyama}} (kuku aliyetolewa matumbo, bila miguu) ni karibu **¾ ya uzito akiwa hai**. Kwa kuku wa kilo 2 akiwa hai, hesabu karibu kilo 1.5 ya nyama tayari kupikwa.'] },
    { t: 'table', head: [['Poids vif', 'Live weight', 'Uzito akiwa hai'], ['Rendement', 'Yield', 'Mavuno'], ['Carcasse (environ)', 'Carcass (about)', 'Nyama (karibu)']],
      rows: [
        [['1,59 kg', '1.59 kg', 'kilo 1.59'], ['72,9 %', '72.9%', '72.9%'], ['1,16 kg', '1.16 kg', 'kilo 1.16']],
        [['2,27 kg', '2.27 kg', 'kilo 2.27'], ['74,5 %', '74.5%', '74.5%'], ['1,69 kg', '1.69 kg', 'kilo 1.69']],
        [['2,50 kg', '2.50 kg', 'kilo 2.50'], ['74,9 %', '74.9%', '74.9%'], ['1,87 kg', '1.87 kg', 'kilo 1.87']]
      ],
      note: ['Chiffres du guide Cobb (2022), conditions idéales ; colonne carcasse = notre calcul. Utilisez-les pour fixer un prix au kg de viande qui couvre votre prix au kg vif.', 'Cobb guide figures (2022), ideal conditions; carcass column = our calculation. Use them to set a price per kg of meat that covers your price per kg live.', 'Takwimu za mwongozo wa Cobb (2022), hali bora; safu ya nyama = hesabu yetu. Zitumie kupanga bei ya kilo ya nyama inayofidia bei yako ya kilo akiwa hai.'] },
    { t: 'local', x: ['À Bukavu, la viande est le produit avicole **le plus recherché** (50 % dans l’enquête de 2026). Aucun prix de poulet abattu n’a été trouvé pour Bukavu : demandez les prix chez les vendeurs et les restaurants, et **notez-les dans l’écran Prix** pour comparer avec la vente sur pied.',
      'In Bukavu, meat is the **most sought** poultry product (50% in the 2026 survey). No price for dressed chicken was found for Bukavu: ask sellers and restaurants for prices, and **record them on the Prices screen** to compare with selling live.',
      'Bukavu, nyama ndiyo bidhaa ya kuku **inayotafutwa zaidi** (50% katika utafiti wa 2026). Hakuna bei ya kuku aliyechinjwa iliyopatikana kwa Bukavu: uliza bei kwa wauzaji na mikahawa, na **ziandike kwenye skrini ya Bei** ili kulinganisha na kuuza kuku hai.'] },
    { t: 'tool', href: '#/prices', x: ['💲 Noter les prix', '💲 Record prices', '💲 Andika bei'] },

    { t: 'h', x: ['Les déchets', 'The waste', 'Taka'] },
    { t: 'ul', x: [
      ['Plumes, sang et intestins : **enterrer profond** ou composter loin des maisons, du poulailler et des sources d’eau.', 'Feathers, blood and guts: **bury deep** or compost far from houses, the chicken house and water sources.', 'Manyoya, damu na matumbo: **zika chini sana** au tengeneza mboji mbali na nyumba, banda na vyanzo vya maji.'],
      ['Ne jamais les jeter dans la rivière, le lac ou à la poubelle ouverte : chiens, rats et mouches répandent les microbes.', 'Never throw them in the river, the lake or an open dump: dogs, rats and flies spread germs.', 'Kamwe usizitupe mtoni, ziwani au kwenye jalala wazi: mbwa, panya na nzi wanasambaza vijidudu.'],
      ['L’eau sale de l’abattage s’évacue loin du poulailler.', 'Dirty slaughter water drains away from the chicken house.', 'Maji machafu ya kuchinja yaelekezwe mbali na banda.']
    ] },
    { t: 'tool', href: '#/form/sale', x: ['🧾 Noter une vente', '🧾 Record a sale', '🧾 Andika mauzo'] }
  ],
  tips: [
    ['Abattez **sur commande** au début : vous ne gardez pas de viande invendue.', 'Slaughter **to order** at first: you keep no unsold meat.', 'Chinja **kwa oda** mwanzoni: hutabaki na nyama isiyouzwa.'],
    ['Pesez la carcasse **devant le client** : la confiance fait revenir les acheteurs.', 'Weigh the carcass **in front of the customer**: trust brings buyers back.', 'Pima nyama **mbele ya mteja**: uaminifu unawarudisha wanunuzi.'],
    ['Un sac propre et fermé par poulet donne une image professionnelle.', 'A clean, closed bag per chicken gives a professional image.', 'Mfuko safi uliofungwa kwa kila kuku unaonyesha kazi ya kitaalamu.'],
    ['Comptez le temps et les aides : abattre 20 poulets proprement prend des heures.', 'Count the time and helpers: slaughtering 20 chickens cleanly takes hours.', 'Hesabu muda na wasaidizi: kuchinja kuku 20 kwa usafi kunachukua saa kadhaa.']
  ],
  mistakes: [
    ['Laisser l’aliment jusqu’au dernier moment : intestins pleins, viande salie.', 'Leaving feed until the last moment: full guts, dirty meat.', 'Kuacha chakula hadi dakika ya mwisho: matumbo yamejaa, nyama inachafuka.'],
    ['Enlever aussi l’eau longtemps avant : oiseaux stressés et plus légers.', 'Also removing water long before: stressed and lighter birds.', 'Kuondoa pia maji muda mrefu kabla: kuku wenye msongo na wepesi zaidi.'],
    ['Abattre un oiseau malade ou encore en délai d’attente.', 'Slaughtering a sick bird or one still in a withdrawal period.', 'Kuchinja kuku mgonjwa au aliye bado katika muda wa kusubiri.'],
    ['Garder la viande au chaud plusieurs heures sans froid.', 'Keeping meat warm for hours without cold.', 'Kuweka nyama kwenye joto kwa saa kadhaa bila baridi.'],
    ['Jeter plumes et intestins près du poulailler.', 'Throwing feathers and guts near the chicken house.', 'Kutupa manyoya na matumbo karibu na banda.']
  ],
  checklist: [
    ['J’ai décidé : vente vivante, abattue, ou les deux', 'I decided: selling live, dressed, or both', 'Nimeamua: kuuza hai, kuchinjwa, au vyote viwili'],
    ['J’ai retiré l’aliment 6–8 h avant, l’eau reste', 'I removed feed 6–8 h before, water stays', 'Nimeondoa chakula saa 6–8 kabla, maji yanabaki'],
    ['J’ai vérifié qu’aucun oiseau n’est en délai d’attente', 'I checked no bird is in a withdrawal period', 'Nimehakikisha hakuna kuku aliye katika muda wa kusubiri'],
    ['Eau propre, couteaux aiguisés et tables lavées sont prêts', 'Clean water, sharp knives and washed tables are ready', 'Maji safi, visu vikali na meza zilizooshwa viko tayari'],
    ['J’ai séparé une zone sale et une zone propre', 'I separated a dirty area and a clean area', 'Nimetenganisha eneo chafu na eneo safi'],
    ['J’ai un endroit pour enterrer les déchets', 'I have a place to bury the waste', 'Nina mahali pa kuzika taka'],
    ['J’ai noté la vente dans l’application', 'I recorded the sale in the app', 'Nimeandika mauzo kwenye programu']
  ],
  quiz: [
    { q: ['Combien de temps avant l’abattage retirer l’aliment ?', 'How long before slaughter should feed be removed?', 'Chakula kiondolewe muda gani kabla ya kuchinja?'],
      a: [['2 jours', '2 days', 'Siku 2'], ['6 à 8 heures, en laissant l’eau', '6 to 8 hours, leaving the water', 'Saa 6 hadi 8, maji yakibaki'], ['Jamais', 'Never', 'Kamwe']], c: 1,
      why: ['L’intestin se vide un peu : moins de risque de salir la viande.', 'The gut empties a bit: less risk of soiling the meat.', 'Utumbo unakuwa mtupu kidogo: hatari ndogo ya kuchafua nyama.'] },
    { q: ['Un poulet de 2 kg vivant donne environ…', 'A 2 kg live chicken gives about…', 'Kuku wa kilo 2 akiwa hai anatoa karibu…'],
      a: [['0,5 kg de viande', '0.5 kg of meat', 'kilo 0.5 ya nyama'], ['2 kg de viande', '2 kg of meat', 'kilo 2 ya nyama'], ['1,5 kg de viande prête à cuire', '1.5 kg of ready-to-cook meat', 'kilo 1.5 ya nyama tayari kupikwa']], c: 2,
      why: ['Le rendement carcasse est d’environ ¾ du poids vif (guide Cobb).', 'Carcass yield is about ¾ of live weight (Cobb guide).', 'Mavuno ya nyama ni karibu ¾ ya uzito akiwa hai (mwongozo wa Cobb).'] },
    { q: ['Quel oiseau ne doit jamais être abattu pour la vente ?', 'Which bird must never be slaughtered for sale?', 'Kuku gani asichinjwe kamwe kwa ajili ya kuuza?'],
      a: [['Un oiseau malade ou encore en délai d’attente', 'A sick bird or one still in a withdrawal period', 'Kuku mgonjwa au aliye bado katika muda wa kusubiri'], ['Le plus lourd du lot', 'The heaviest in the batch', 'Mzito zaidi katika kundi'], ['Un oiseau de 6 semaines', 'A 6-week-old bird', 'Kuku wa wiki 6']], c: 0,
      why: ['Sa viande peut transmettre des microbes ou contenir des restes de médicaments.', 'Its meat may carry germs or contain medicine residues.', 'Nyama yake inaweza kubeba vijidudu au kuwa na mabaki ya dawa.'] },
    { q: ['Pourquoi séparer une zone sale et une zone propre ?', 'Why separate a dirty area and a clean area?', 'Kwa nini kutenganisha eneo chafu na eneo safi?'],
      a: [['Pour aller plus vite seulement', 'Only to go faster', 'Ili kwenda haraka tu'], ['Pour que plumes, sang et saletés ne touchent pas la viande prête', 'So feathers, blood and dirt do not touch the finished meat', 'Ili manyoya, damu na uchafu visiguse nyama iliyo tayari'], ['C’est obligatoire seulement à l’usine', 'It is only required in factories', 'Ni lazima viwandani tu']], c: 1,
      why: ['On avance toujours du sale vers le propre, jamais l’inverse.', 'You always move from dirty to clean, never the other way.', 'Kila mara unatoka kwenye uchafu kwenda usafi, kamwe kinyume chake.'] }
  ],
  sources: [SRC.faoProc, SRC.umnProc, SRC.cobb, SRC.bukavu26]
};
