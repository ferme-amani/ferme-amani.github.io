/* Course modules 12–14. Every text is [français, English]. */
SRC.merck = 'Merck Veterinary Manual – Poultry section (Newcastle disease, infectious bursal disease, coccidiosis, fowl pox, fowl typhoid, Marek’s disease). merckvetmanual.com';
SRC.faoEggs = 'FAO (2003). Egg marketing – a guide for the production and sale of eggs. FAO Agricultural Services Bulletin 150.';
SRC.woah = 'WOAH (World Organisation for Animal Health). Avian influenza and Newcastle disease are listed diseases that must be reported to the veterinary services. woah.org';

LESSONS[12] = {
  min: 14,
  goals: [
    ['Reconnaître une poule malade', 'Recognise a sick hen', 'Kutambua kuku mgonjwa'],
    ['Les maladies les plus courantes', 'The most common diseases', 'Magonjwa yanayotokea mara nyingi'],
    ['Que faire quand des oiseaux sont malades', 'What to do when birds are sick', 'Ufanye nini kuku wakiwa wagonjwa'],
    ['Les médicaments et le délai d’attente', 'Medicines and the withdrawal period', 'Dawa na muda wa kusubiri']
  ],
  body: [
    { t: 'h', x: ['Regarder ses poules chaque jour', 'Look at your hens every day', 'Angalia kuku wako kila siku'] },
    { t: 'p', x: ['Le meilleur outil contre les maladies, ce sont **vos yeux**, chaque matin. Une maladie vue tôt coûte peu ; vue tard, elle peut tuer une grande partie du lot.',
      'Your best tool against disease is **your eyes**, every morning. A disease seen early costs little; seen late, it can kill a large part of the flock.',
      'Chombo chako bora dhidi ya magonjwa ni **macho yako**, kila asubuhi. Ugonjwa ukionekana mapema unagharimu kidogo; ukionekana kuchelewa, unaweza kuua sehemu kubwa ya kundi.'] },
    { t: 'anim', k: 'sickhen' },
    { t: 'ul', x: [
      ['Les poules **mangent et boivent-elles** comme hier ? (Moins d’aliment mangé = premier signe.)', 'Are the hens **eating and drinking** like yesterday? (Less feed eaten = first sign.)', 'Je, kuku **wanakula na kunywa** kama jana? (Chakula kidogo kuliwa = dalili ya kwanza.)'],
      ['Les **fientes** : normales = brunes avec un peu de blanc. Attention si vertes, très liquides, blanches et collantes, ou avec du sang.', '**Droppings**: normal = brown with a little white. Watch out if green, very watery, white and sticky, or with blood.', '**Mavi**: ya kawaida = kahawia na weupe kidogo. Kuwa mwangalifu kama ni ya kijani, majimaji sana, meupe na yanayonata, au yenye damu.'],
      ['Le **bruit** : écoutez la nuit ou tôt le matin (toux, éternuements, « râles »).', '**Sound**: listen at night or early morning (coughing, sneezing, rattling).', '**Sauti**: sikiliza usiku au asubuhi mapema (kukohoa, kupiga chafya, kukoroma).'],
      ['Le **nombre d’œufs** : une baisse soudaine est souvent le premier signe d’un problème.', '**Number of eggs**: a sudden drop is often the first sign of a problem.', '**Idadi ya mayai**: kupungua ghafla mara nyingi ni dalili ya kwanza ya tatizo.']
    ] },
    { t: 'h', x: ['Les maladies à connaître', 'Diseases to know', 'Magonjwa ya kujua'] },
    { t: 'table', head: [['Maladie', 'Disease', 'Ugonjwa'], ['Signes', 'Signs', 'Dalili'], ['Que faire', 'What to do', 'Ufanye nini']],
      rows: [
        [['{{newcastle|Newcastle}}', '{{newcastle|Newcastle}}', '{{newcastle|Newcastle}}'], ['Toux, diarrhée verte, cou tordu, ponte qui chute, œufs sans coquille, morts rapides', 'Coughing, green diarrhoea, twisted neck, laying drops, shell-less eggs, quick deaths', 'Kukohoa, kuhara kwa kijani, shingo iliyopinda, utagaji unashuka, mayai bila ganda, vifo vya haraka'], ['**Pas de traitement.** Vaccin. Appeler le vétérinaire', '**No cure.** Vaccine. Call the vet', '**Hakuna tiba.** Chanjo. Mpigie daktari wa mifugo']],
        [['{{avian_flu|Grippe aviaire}}', '{{avian_flu|Avian influenza}}', '{{avian_flu|Mafua ya ndege}}'], ['Beaucoup de morts d’un coup, crête bleue/violette, tête gonflée', 'Many sudden deaths, blue/purple comb, swollen head', 'Vifo vingi ghafla, kilemba cha bluu/zambarau, kichwa kilichovimba'], ['**Ne rien vendre.** Prévenir tout de suite le vétérinaire / IPAPEL', '**Sell nothing.** Tell the vet / IPAPEL at once', '**Usiuze chochote.** Mjulishe daktari wa mifugo / IPAPEL mara moja']],
        [['{{gumboro|Gumboro}}', '{{gumboro|Gumboro}}', '{{gumboro|Gumboro}}'], ['Jeunes (3–6 sem.) : plumes ébouriffées, diarrhée blanche et liquide, abattus', 'Young birds (3–6 wk): ruffled feathers, white watery diarrhoea, dull', 'Kuku wachanga (wiki 3–6): manyoya yaliyotimka, kuhara kweupe kwa majimaji, wanyonge'], ['Vaccin. Eau propre, appeler le vétérinaire', 'Vaccine. Clean water, call the vet', 'Chanjo. Maji safi, mpigie daktari wa mifugo']],
        [['{{coccidiosis|Coccidiose}}', '{{coccidiosis|Coccidiosis}}', '{{coccidiosis|Koksidiosisi}}'], ['Fientes avec du sang, litière mouillée, oiseaux en boule', 'Bloody droppings, wet litter, birds hunched', 'Mavi yenye damu, matandiko yaliyolowa, kuku wamejikunja'], ['Traitement de l’agrovet/vétérinaire. Sécher la litière', 'Treatment from agrovet/vet. Dry the litter', 'Dawa kutoka agrovet/daktari wa mifugo. Kausha matandiko']],
        [['{{fowl_pox|Variole aviaire}}', '{{fowl_pox|Fowl pox}}', '{{fowl_pox|Ndui ya kuku}}'], ['Croûtes sur la crête et autour des yeux ; parfois plaques jaunes dans la bouche', 'Scabs on comb and around eyes; sometimes yellow patches in the mouth', 'Vigaga kwenye kilemba na kuzunguka macho; wakati mwingine madoa ya njano mdomoni'], ['Vaccin dans l’aile. Lutter contre les moustiques', 'Wing vaccine. Fight mosquitoes', 'Chanjo kwenye bawa. Pambana na mbu']],
        [['{{fowl_typhoid|Typhose}}', '{{fowl_typhoid|Fowl typhoid}}', '{{fowl_typhoid|Homa ya matumbo ya kuku}}'], ['Diarrhée jaune-verte, crête pâle, morts réguliers', 'Yellow-green diarrhoea, pale comb, regular deaths', 'Kuhara kwa njano-kijani, kilemba kilichofifia, vifo vya mara kwa mara'], ['Vaccin. Diagnostic et traitement par le vétérinaire', 'Vaccine. Diagnosis and treatment by the vet', 'Chanjo. Uchunguzi na matibabu na daktari wa mifugo']],
        [['Rhume, coryza', 'Colds, coryza', 'Mafua, koriza'], ['Tête gonflée, nez qui coule, mauvaise odeur, éternuements', 'Swollen face, runny nose, bad smell, sneezing', 'Uso uliovimba, kamasi puani, harufu mbaya, kupiga chafya'], ['Plus d’aération, moins d’ammoniac. Vétérinaire', 'More ventilation, less ammonia. Vet', 'Hewa zaidi, amonia kidogo. Daktari wa mifugo']],
        [['{{marek|Marek}}', '{{marek|Marek’s}}', '{{marek|Marek}}'], ['Paralysie : une patte en avant, une en arrière (12–30 sem.)', 'Paralysis: one leg forward, one back (12–30 wk)', 'Kupooza: mguu mmoja mbele, mmoja nyuma (wiki 12–30)'], ['Vaccin au couvoir seulement. Retirer les malades', 'Vaccine at the hatchery only. Remove sick birds', 'Chanjo kwenye kituo cha kutotolesha tu. Ondoa kuku wagonjwa']],
        [['Vers', 'Worms', 'Minyoo'], ['Amaigrissement, pâleur, ponte en baisse', 'Weight loss, pale, laying drops', 'Kukonda, weupe wa ngozi, utagaji unashuka'], ['{{deworming|Déparasitage}} régulier', 'Regular {{deworming}}', '{{deworming|Dawa ya minyoo}} mara kwa mara']],
        [['{{mites|Poux, acariens}}', '{{mites|Lice, mites}}', '{{mites|Chawa, utitiri}}'], ['Poules qui se grattent, crête pâle, petits points sous les ailes ou la nuit sur les perchoirs', 'Hens scratching, pale comb, small dots under the wings or at night on perches', 'Kuku wanajikuna, kilemba kilichofifia, vidoti vidogo chini ya mabawa au usiku kwenye vitulio'], ['Produit de l’agrovet, nettoyer perchoirs et nids', 'Agrovet product, clean perches and nests', 'Dawa ya agrovet, safisha vitulio na viota']]
      ],
      note: ['Ce tableau aide à **penser** à une maladie, pas à la **confirmer**. Plusieurs maladies se ressemblent. Seul un vétérinaire (souvent en ouvrant un oiseau mort) peut dire laquelle c’est.', 'This table helps you **think of** a disease, not **confirm** it. Several diseases look alike. Only a vet (often by opening a dead bird) can say which one it is.', 'Jedwali hili linakusaidia **kufikiria** ugonjwa, si **kuuthibitisha**. Magonjwa mengi yanafanana. Ni daktari wa mifugo tu (mara nyingi kwa kupasua kuku aliyekufa) anayeweza kusema ni ugonjwa gani.'] },
    { t: 'local', x: ['L’enquête de 2026 auprès des éleveurs de Bukavu montre que **tous** ont eu des problèmes de maladies. Newcastle, Gumboro et la coccidiose sont souvent citées en Afrique de l’Est. La grippe aviaire et Newcastle doivent être **signalées** aux services vétérinaires (IPAPEL).', 'The 2026 survey of Bukavu farmers shows that **all** of them had disease problems. Newcastle, Gumboro and coccidiosis are often reported in East Africa. Avian influenza and Newcastle must be **reported** to the veterinary services (IPAPEL).', 'Utafiti wa 2026 kwa wafugaji wa Bukavu unaonyesha kwamba **wote** walikuwa na matatizo ya magonjwa. Newcastle, Gumboro na koksidiosisi zinatajwa mara nyingi Afrika Mashariki. Mafua ya ndege na Newcastle lazima **ziripotiwe** kwa huduma za mifugo (IPAPEL).'] },
    { t: 'h', x: ['Quand des oiseaux sont malades', 'When birds are sick', 'Kuku wakiwa wagonjwa'] },
    { t: 'anim', k: 'steps', items: [['👀', ['Compter les malades et les morts', 'Count the sick and the dead', 'Hesabu wagonjwa na waliokufa']], ['🚪', ['Isoler les malades dans un coin à part', 'Isolate sick birds in a separate pen', 'Tenga kuku wagonjwa katika chumba cha pekee']], ['📝', ['Noter les signes et les morts dans l’app', 'Record signs and deaths in the app', 'Andika dalili na vifo kwenye app']], ['📞', ['Appeler le vétérinaire (avec un oiseau mort frais)', 'Call the vet (with a fresh dead bird)', 'Mpigie daktari wa mifugo (pamoja na kuku aliyekufa sasa hivi)']], ['🔥', ['Brûler ou enterrer les morts', 'Burn or bury the dead', 'Choma au zika waliokufa']], ['🛡️', ['Renforcer la biosécurité, pas de visiteurs', 'Tighten biosecurity, no visitors', 'Imarisha kinga ya magonjwa, hakuna wageni']]] },
    { t: 'tool', href: '#/help/deaths', x: ['🆘 Aide rapide : des oiseaux sont morts', '🆘 Quick help: birds have died', '🆘 Msaada wa haraka: kuku wamekufa'] },
    { t: 'h', x: ['Les médicaments', 'Medicines', 'Dawa'] },
    { t: 'ul', x: [
      ['**Pas d’antibiotiques « au cas où »**. Ils ne soignent pas les virus (Newcastle, Gumboro, grippe aviaire) et, mal utilisés, ils ne marchent plus le jour où on en a besoin.', '**No antibiotics “just in case”**. They do not cure viruses (Newcastle, Gumboro, avian flu) and, misused, they stop working when you really need them.', '**Usitoe antibiotiki “kwa tahadhari tu”**. Haziponyi virusi (Newcastle, Gumboro, mafua ya ndege) na, zikitumiwa vibaya, zinaacha kufanya kazi siku unapozihitaji kweli.'],
      ['Donnez la **dose et la durée** indiquées par le vétérinaire ou la notice, jusqu’au bout.', 'Give the **dose and length** set by the vet or the label, to the end.', 'Toa **kipimo na muda** uliowekwa na daktari wa mifugo au karatasi ya dawa, mpaka mwisho.'],
      ['Respectez le {{withdrawal|délai d’attente}} : pendant ce temps, les œufs ne doivent **pas être vendus ni mangés**. L’application vous avertit quand vous notez un traitement.', 'Respect the {{withdrawal|withdrawal period}}: during that time, eggs must **not be sold or eaten**. The app warns you when you record a treatment.', 'Heshimu {{withdrawal|muda wa kusubiri}}: wakati huo, mayai **hayapaswi kuuzwa wala kuliwa**. App inakuonya unapoandika matibabu.']
    ] },
    { t: 'tool', href: '#/form/treat', x: ['💊 Noter un traitement', '💊 Record a treatment', '💊 Andika matibabu'] },
    { t: 'h', x: ['Problèmes de comportement', 'Behaviour problems', 'Matatizo ya tabia'] },
    { t: 'ul', x: [
      ['**Picage des plumes / cannibalisme** : souvent trop de poules, trop de lumière ou de chaleur, manque de protéines ou de sel. Retirez tout de suite les oiseaux blessés (le rouge attire les coups).', '**Feather pecking / cannibalism**: often too many hens, too much light or heat, lack of protein or salt. Remove wounded birds at once (red attracts pecking).', '**Kudonoana manyoya / kulana**: mara nyingi kuku wengi mno, mwanga au joto jingi mno, ukosefu wa protini au chumvi. Ondoa mara moja kuku waliojeruhiwa (rangi nyekundu inavutia kudonolewa).'],
      ['**Poules qui mangent les œufs** : ramassez plus souvent, nids sombres avec litière, assez de calcium. Une coquille fine casse et donne le goût de l’œuf.', '**Hens eating eggs**: collect more often, dark nests with litter, enough calcium. A thin shell breaks and gives them the taste for eggs.', '**Kuku wanaokula mayai**: kusanya mara nyingi zaidi, viota vyenye giza na matandiko, kalsiamu ya kutosha. Ganda jembamba linavunjika na kuwapa ladha ya mayai.']
    ] }
  ],
  tips: [
    ['Gardez le numéro d’un vétérinaire et d’un agrovet dans les contacts de l’application, **avant** d’en avoir besoin.', 'Keep a vet’s and an agrovet’s number in the app contacts **before** you need them.', 'Weka namba ya daktari wa mifugo na ya agrovet kwenye mawasiliano ya app **kabla** hujaihitaji.'],
    ['Un oiseau mort pour le vétérinaire : mettez-le dans un sac fermé, au frais, et apportez-le le jour même.', 'A dead bird for the vet: put it in a closed bag, in a cool place, and bring it the same day.', 'Kuku aliyekufa kwa ajili ya daktari wa mifugo: mweke kwenye mfuko uliofungwa, mahali pa baridi, na umpeleke siku hiyo hiyo.']
  ],
  mistakes: [
    ['Attendre « pour voir » quand plusieurs oiseaux meurent.', 'Waiting “to see” when several birds die.', 'Kusubiri “kuona” wakati kuku kadhaa wanakufa.'],
    ['Vendre ou manger les oiseaux malades ou morts.', 'Selling or eating sick or dead birds.', 'Kuuza au kula kuku wagonjwa au waliokufa.'],
    ['Donner des antibiotiques pour tout, sans avis.', 'Giving antibiotics for everything, without advice.', 'Kutoa antibiotiki kwa kila kitu, bila ushauri.'],
    ['Vendre les œufs pendant le délai d’attente.', 'Selling eggs during the withdrawal period.', 'Kuuza mayai wakati wa muda wa kusubiri.']
  ],
  checklist: [
    ['Je fais le tour des poules chaque matin', 'I check the hens every morning', 'Ninakagua kuku kila asubuhi'],
    ['J’ai le numéro d’un vétérinaire dans mes contacts', 'I have a vet’s number in my contacts', 'Nina namba ya daktari wa mifugo kwenye mawasiliano yangu'],
    ['J’ai un endroit pour isoler les malades', 'I have a place to isolate sick birds', 'Nina mahali pa kutenga kuku wagonjwa'],
    ['Je note chaque mort et chaque traitement', 'I record every death and treatment', 'Ninaandika kila kifo na kila matibabu']
  ],
  quiz: [
    { q: ['Le premier signe d’un problème est souvent…', 'The first sign of a problem is often…', 'Dalili ya kwanza ya tatizo mara nyingi ni…'], a: [['une baisse de l’aliment mangé et des œufs', 'a drop in feed eaten and eggs', 'kupungua kwa chakula kinacholiwa na kwa mayai'], ['des poules qui chantent', 'hens singing', 'kuku wanaoimba']], c: 0,
      why: ['C’est pour cela qu’on note les œufs et l’aliment chaque jour.', 'That is why eggs and feed are recorded every day.', 'Ndiyo maana mayai na chakula vinaandikwa kila siku.'] },
    { q: ['Les antibiotiques soignent la maladie de Newcastle ?', 'Do antibiotics cure Newcastle disease?', 'Je, antibiotiki zinaponya ugonjwa wa Newcastle?'], a: [['Oui', 'Yes', 'Ndiyo'], ['Non, c’est un virus : on vaccine', 'No, it is a virus: we vaccinate', 'Hapana, ni virusi: tunatoa chanjo']], c: 1,
      why: ['Contre les virus, seule la prévention marche (vaccin + biosécurité).', 'Against viruses, only prevention works (vaccine + biosecurity).', 'Dhidi ya virusi, ni kinga tu inayofanya kazi (chanjo + kinga ya magonjwa).'] },
    { q: ['Pendant le délai d’attente, les œufs…', 'During the withdrawal period, eggs…', 'Wakati wa muda wa kusubiri, mayai…'], a: [['se vendent moins cher', 'are sold cheaper', 'yanauzwa bei nafuu'], ['ne se vendent pas et ne se mangent pas', 'are not sold or eaten', 'hayauzwi wala hayaliwi']], c: 1,
      why: ['Ils peuvent contenir des restes de médicament.', 'They may contain medicine residues.', 'Yanaweza kuwa na mabaki ya dawa.'] },
    { q: ['Beaucoup de morts d’un coup et crêtes violettes. Que faire ?', 'Many sudden deaths and purple combs. What do you do?', 'Vifo vingi ghafla na mapanga ya zambarau. Ufanye nini?'], a: [['Vendre vite les poules restantes', 'Quickly sell the remaining hens', 'Kuuza haraka kuku waliobaki'], ['Ne rien vendre et prévenir le vétérinaire / IPAPEL', 'Sell nothing and tell the vet / IPAPEL', 'Kutouza chochote na kumjulisha daktari wa mifugo / IPAPEL']], c: 1,
      why: ['Cela peut être la grippe aviaire : vendre propage la maladie.', 'It may be avian influenza: selling spreads the disease.', 'Inaweza kuwa mafua ya ndege: kuuza kunaeneza ugonjwa.'] }
  ],
  sources: [SRC.merck, SRC.fao2004, SRC.alders, SRC.bukavu, SRC.woah, SRC.faoHpai]
};

LESSONS[13] = {
  min: 9,
  goals: [
    ['Ramasser des œufs propres', 'Collecting clean eggs', 'Kukusanya mayai safi'],
    ['Trier : bons, fêlés, sales', 'Sorting: good, cracked, dirty', 'Kuchagua: mazuri, yenye ufa, machafu'],
    ['Stocker et transporter', 'Storing and transporting', 'Kuhifadhi na kusafirisha']
  ],
  body: [
    { t: 'h', x: ['Un œuf propre commence au nid', 'A clean egg starts in the nest', 'Yai safi linaanzia kwenye kiota'] },
    { t: 'ul', x: [
      ['Litière **propre et sèche** dans les nids, changée dès qu’elle est sale.', '**Clean, dry** litter in the nests, changed as soon as it is dirty.', 'Matandiko **safi na makavu** kwenye viota, yabadilishwe mara tu yanapochafuka.'],
      ['Ramassez **3 fois par jour** (plus souvent s’il fait chaud) dans un panier ou un plateau propre.', 'Collect **3 times a day** (more often when hot) into a clean basket or tray.', 'Kusanya **mara 3 kwa siku** (mara nyingi zaidi kukiwa na joto) kwenye kikapu au trei safi.'],
      ['Fermez les nids la nuit pour que les poules n’y dorment pas (elles salissent les nids).', 'Close the nests at night so hens do not sleep in them (they soil them).', 'Funga viota usiku ili kuku wasilale ndani yake (wanavichafua).']
    ] },
    { t: 'h', x: ['Trier chaque œuf', 'Sort every egg', 'Chagua kila yai'] },
    { t: 'anim', k: 'eggsort' },
    { t: 'ul', x: [
      ['**Bons œufs** → plateau de vente.', '**Good eggs** → sales tray.', '**Mayai mazuri** → trei ya kuuza.'],
      ['**Fêlés** → à manger à la maison ou vendre le jour même, moins cher. Les microbes entrent par la fêlure.', '**Cracked** → eat at home or sell the same day, cheaper. Germs get in through the crack.', '**Yenye ufa** → kula nyumbani au uza siku hiyo hiyo, bei nafuu. Vijidudu vinaingia kupitia ufa.'],
      ['**Sales** → nettoyer **à sec** (chiffon sec ou papier de verre fin). Évitez de laver : l’eau enlève la {{cuticle|cuticule}} qui protège l’œuf.', '**Dirty** → clean **dry** (dry cloth or fine sandpaper). Avoid washing: water removes the {{cuticle}} that protects the egg.', '**Machafu** → safisha **bila maji** (kitambaa kikavu au msasa laini). Epuka kuosha: maji yanaondoa {{cuticle|utando}} unaolinda yai.']
    ] },
    { t: 'warn', x: ['Si un œuf doit vraiment être lavé, utilisez de l’eau **plus chaude que l’œuf**, jamais froide, séchez-le et vendez-le vite. L’eau froide fait entrer les microbes par les pores de la coquille.', 'If an egg really must be washed, use water **warmer than the egg**, never cold, dry it and sell it quickly. Cold water pulls germs in through the shell pores.', 'Kama yai lazima lioshwe kweli, tumia maji **yenye joto kuliko yai**, kamwe si ya baridi, likaushe na uliuze haraka. Maji ya baridi yanavuta vijidudu ndani kupitia matundu ya ganda.'] },
    { t: 'h', x: ['Le mirage', 'Candling', 'Kumulika mayai'] },
    { t: 'p', x: ['Le {{candling|mirage}} : dans une pièce sombre, posez l’œuf sur une lampe de téléphone. Vous voyez les fêlures fines et les taches de sang. Faites-le pour les clients exigeants (hôtels, supermarchés).', '{{candling|Candling}}: in a dark room, hold the egg on a phone torch. You see fine cracks and blood spots. Do it for demanding customers (hotels, supermarkets).', '{{candling|Kumulika}}: katika chumba chenye giza, weka yai juu ya tochi ya simu. Unaona nyufa ndogo na madoa ya damu. Fanya hivyo kwa wateja wanaotaka ubora (hoteli, supamaketi).'] },
    { t: 'h', x: ['Stocker', 'Storing', 'Kuhifadhi'] },
    { t: 'ul', x: [
      ['**La pointe en bas**, le gros bout en haut (la poche d’air reste en haut, le jaune reste au centre).', '**Pointed end down**, big end up (the air cell stays at the top, the yolk stays centred).', '**Ncha chini**, upande mpana juu (mfuko wa hewa unabaki juu, kiini kinabaki katikati).'],
      ['Endroit **frais, à l’ombre, aéré**, loin du soleil, du pétrole, du savon, des oignons (l’œuf prend les odeurs).', '**Cool, shaded, airy** place, away from sun, fuel, soap, onions (eggs take up smells).', 'Mahali **pa baridi, kivulini, penye hewa**, mbali na jua, mafuta ya taa, sabuni, vitunguu (mayai yanachukua harufu).'],
      ['Écrivez la **date** au crayon sur le plateau. Vendez les plus vieux d’abord.', 'Write the **date** in pencil on the tray. Sell the oldest first.', 'Andika **tarehe** kwa penseli kwenye trei. Uza ya zamani kwanza.'],
      ['Sans frigo, vendez dans les **2 semaines** environ (estimation pour un endroit frais comme Bukavu ; moins s’il fait chaud).', 'Without a fridge, sell within about **2 weeks** (estimate for a cool place like Bukavu; less when it is hot).', 'Bila friji, uza ndani ya karibu **wiki 2** (makadirio kwa mahali pa baridi kama Bukavu; chini ya hapo kukiwa na joto).']
    ] },
    { t: 'p', x: ['**Test de l’eau** : un œuf frais coule et reste couché. Un œuf vieux se dresse. Un œuf qui flotte est à jeter.', '**Water test**: a fresh egg sinks and lies flat. An old egg stands up. An egg that floats must be thrown away.', '**Kipimo cha maji**: yai bichi linazama na kulala chini. Yai la zamani linasimama. Yai linaloelea lazima litupwe.'] },
    { t: 'h', x: ['Transporter', 'Transporting', 'Kusafirisha'] },
    { t: 'ul', x: [
      ['Plateaux bien remplis, empilés (5–6 au plus), **attachés** ensemble, avec un carton dessus et dessous.', 'Full trays, stacked (5–6 at most), **tied** together, with cardboard on top and below.', 'Trei zilizojaa, zimepangwa juu ya nyingine (5–6 tu), **zimefungwa** pamoja, na katoni juu na chini.'],
      ['Sur la moto ou le vélo : un support plat avec un peu de mousse ou de paille, et rouler doucement.', 'On a motorbike or bicycle: a flat rack with some foam or straw, and ride slowly.', 'Kwenye pikipiki au baiskeli: kibebeo bapa chenye sponji au majani kidogo, na endesha polepole.'],
      ['Livrez tôt le matin, quand il fait frais. Protégez les œufs de la pluie et du soleil.', 'Deliver early in the morning when it is cool. Protect eggs from rain and sun.', 'Peleka asubuhi mapema wakati kuna baridi. Linda mayai dhidi ya mvua na jua.']
    ] },
    { t: 'local', x: ['Les routes de terre entre Kavumu et Bukavu cassent beaucoup d’œufs. Comptez les œufs cassés à chaque livraison (champ « cassés » dans l’application) : si c’est plus de quelques œufs par trajet, améliorez l’emballage.', 'Dirt roads between Kavumu and Bukavu break many eggs. Count broken eggs on each delivery (the “broken” field in the app): if it is more than a few eggs per trip, improve the packing.', 'Barabara za udongo kati ya Kavumu na Bukavu zinavunja mayai mengi. Hesabu mayai yaliyovunjika kila unapopeleka (sehemu ya “yaliyovunjika” kwenye app): kama ni zaidi ya mayai machache kwa safari, boresha ufungaji.'] }
  ],
  tips: [
    ['Des plateaux en plastique se lavent et durent des années. Gardez-les pour la ferme ; utilisez du carton neuf pour les clients.', 'Plastic trays wash and last for years. Keep them for the farm; use new cardboard for customers.', 'Trei za plastiki zinaoshwa na zinadumu miaka mingi. Zitumie shambani; tumia katoni mpya kwa wateja.'],
    ['Lavez-vous les mains avant de ramasser et de trier.', 'Wash your hands before collecting and sorting.', 'Nawa mikono kabla ya kukusanya na kuchagua.']
  ],
  mistakes: [
    ['Laver les œufs dans de l’eau froide.', 'Washing eggs in cold water.', 'Kuosha mayai kwa maji ya baridi.'],
    ['Laisser les œufs au soleil sur le marché ou dans un véhicule.', 'Leaving eggs in the sun at the market or in a vehicle.', 'Kuacha mayai juani sokoni au ndani ya gari.'],
    ['Mélanger des œufs fêlés dans les plateaux de vente.', 'Mixing cracked eggs into sales trays.', 'Kuchanganya mayai yenye ufa kwenye trei za kuuza.']
  ],
  checklist: [
    ['Les nids ont une litière propre', 'Nests have clean litter', 'Viota vina matandiko safi'],
    ['Je ramasse 3 fois par jour', 'I collect 3 times a day', 'Ninakusanya mara 3 kwa siku'],
    ['Je trie chaque œuf (bon, fêlé, sale)', 'I sort every egg (good, cracked, dirty)', 'Ninachagua kila yai (zuri, lenye ufa, chafu)'],
    ['Les œufs sont stockés pointe en bas, au frais', 'Eggs are stored pointed end down, in a cool place', 'Mayai yanahifadhiwa ncha chini, mahali pa baridi'],
    ['Les plateaux sont datés', 'Trays are dated', 'Trei zimeandikwa tarehe']
  ],
  quiz: [
    { q: ['Un œuf sale, on le…', 'A dirty egg, you…', 'Yai chafu, wewe…'], a: [['lave à l’eau froide', 'wash in cold water', 'unaliosha kwa maji ya baridi'], ['nettoie à sec', 'clean dry', 'unalisafisha bila maji']], c: 1,
      why: ['L’eau froide fait entrer les microbes et enlève la cuticule.', 'Cold water pulls germs in and removes the cuticle.', 'Maji ya baridi yanavuta vijidudu ndani na kuondoa utando.'] },
    { q: ['Comment ranger les œufs ?', 'How are eggs stored?', 'Mayai yanahifadhiwaje?'], a: [['Pointe en bas', 'Pointed end down', 'Ncha chini'], ['Pointe en haut', 'Pointed end up', 'Ncha juu']], c: 0,
      why: ['La poche d’air reste en haut et l’œuf reste frais plus longtemps.', 'The air cell stays at the top and the egg stays fresh longer.', 'Mfuko wa hewa unabaki juu na yai linabaki bichi muda mrefu zaidi.'] },
    { q: ['Dans l’eau, un œuf flotte. Il est…', 'In water, an egg floats. It is…', 'Ndani ya maji, yai linaelea. Ni…'], a: [['très frais', 'very fresh', 'bichi sana'], ['à jeter', 'to be thrown away', 'la kutupwa']], c: 1,
      why: ['Il a perdu beaucoup d’eau et sa poche d’air est grande : il est vieux.', 'It has lost a lot of water and its air cell is big: it is old.', 'Limepoteza maji mengi na mfuko wake wa hewa ni mkubwa: ni la zamani.'] }
  ],
  sources: [SRC.faoEggs, SRC.fao2004, SRC.hyline]
};

LESSONS[14] = {
  min: 12,
  goals: [
    ['Trouver des clients réguliers', 'Finding regular customers', 'Kupata wateja wa kudumu'],
    ['Fixer le prix d’un plateau', 'Setting the price of a tray', 'Kupanga bei ya trei'],
    ['Crédit et mobile money sans se faire piéger', 'Credit and mobile money without getting caught out', 'Mkopo na mobile money bila kudanganywa']
  ],
  body: [
    { t: 'h', x: ['Trouver des clients avant les œufs', 'Find customers before the eggs', 'Tafuta wateja kabla ya mayai'] },
    { t: 'p', x: ['300 poules donnent environ **8 plateaux par jour** à leur meilleur moment. Il faut savoir **à qui** les vendre avant que les poules commencent à pondre.', '300 hens give about **8 trays a day** at their best. You need to know **who** will buy them before the hens start laying.', 'Kuku 300 wanatoa karibu **trei 8 kwa siku** wakiwa katika kilele chao. Unahitaji kujua **nani** atayanunua kabla kuku hawajaanza kutaga.'] },
    { t: 'table', head: [['Client', 'Customer', 'Mteja'], ['Avantage', 'Advantage', 'Faida yake'], ['Attention', 'Watch out', 'Tahadhari']],
      rows: [
        [['Boutiques, alimentations', 'Shops, grocery stores', 'Maduka, maduka ya vyakula'], ['Achats réguliers chaque semaine', 'Regular weekly purchases', 'Manunuzi ya kawaida kila wiki'], ['Demandent souvent du crédit', 'Often ask for credit', 'Mara nyingi wanaomba mkopo']],
        [['Restaurants, hôtels, cafés', 'Restaurants, hotels, cafés', 'Mikahawa, hoteli, migahawa midogo'], ['Gros volumes, bons prix', 'Large volumes, good prices', 'Kiasi kikubwa, bei nzuri'], ['Exigent qualité et livraison à l’heure', 'Demand quality and on-time delivery', 'Wanataka ubora na kuletewa kwa wakati']],
        [['Écoles, hôpitaux, couvents, ONG', 'Schools, hospitals, convents, NGOs', 'Shule, hospitali, nyumba za masista, mashirika (ONG)'], ['Commandes stables', 'Stable orders', 'Oda za kudumu'], ['Paiement parfois lent', 'Payment sometimes slow', 'Malipo wakati mwingine yanachelewa']],
        [['Revendeuses du marché', 'Market resellers', 'Wachuuzi wa sokoni'], ['Achètent beaucoup, payent cash', 'Buy a lot, pay cash', 'Wananunua mengi, wanalipa taslimu'], ['Prix plus bas', 'Lower prices', 'Bei ya chini zaidi']],
        [['Voisins, à la ferme', 'Neighbours, at the farm', 'Majirani, shambani'], ['Meilleur prix, pas de transport', 'Best price, no transport', 'Bei bora, hakuna usafiri'], ['Petites quantités ; pas d’entrée au poulailler', 'Small amounts; no entry into the house', 'Kiasi kidogo; hakuna kuingia bandani']]
      ] },
    { t: 'tip', x: ['Visitez 10 clients possibles avec un plateau d’échantillon et notez-les dans l’application (Contacts). Mieux vaut **5 clients fidèles** qu’un seul gros client : s’il part, vous restez avec tous vos œufs.', 'Visit 10 possible customers with a sample tray and add them in the app (Contacts). **5 loyal customers** are better than one big one: if they leave, you are stuck with all your eggs.', 'Tembelea wateja 10 wanaowezekana ukiwa na trei ya mfano na uwaandike kwenye app (Mawasiliano). **Wateja 5 waaminifu** ni bora kuliko mteja mmoja mkubwa: akiondoka, unabaki na mayai yako yote.'] },
    { t: 'tool', href: '#/contacts', x: ['👥 Mes clients et fournisseurs', '👥 My customers and suppliers', '👥 Wateja na wauzaji wangu'] },
    { t: 'h', x: ['Connaître ses concurrents', 'Knowing your competitors', 'Kuwajua washindani wako'] },
    { t: 'ul', x: [
      ['**Petites fermes de la ville** : l’enquête de 2026 à Bukavu (Ibanda, Kadutu, Bagira) montre des élevages d’environ **200 poules** en moyenne, souvent une activité à côté. Peu se concentrent sur les œufs.', '**Small town farms**: the 2026 Bukavu survey (Ibanda, Kadutu, Bagira) shows flocks of about **200 hens** on average, often a side activity. Few focus on eggs.', '**Mashamba madogo ya mjini**: utafiti wa 2026 Bukavu (Ibanda, Kadutu, Bagira) unaonyesha makundi ya karibu **kuku 200** kwa wastani, mara nyingi ni kazi ya pembeni. Wachache wanazingatia mayai.'],
      ['**Œufs venant du Rwanda** : Bukavu dépend beaucoup des produits du Rwanda. Quand la frontière ferme (2025, Ebola en 2026), les œufs locaux sont plus demandés.', '**Eggs from Rwanda**: Bukavu relies heavily on goods from Rwanda. When the border closes (2025, Ebola in 2026), local eggs are in more demand.', '**Mayai kutoka Rwanda**: Bukavu inategemea sana bidhaa kutoka Rwanda. Mpaka ukifungwa (2025, Ebola mwaka 2026), mayai ya hapa yanatafutwa zaidi.'],
      ['**Poules de village** : quelques œufs vendus à l’unité, surtout dans les villages.', '**Village hens**: a few eggs sold one by one, mostly in villages.', '**Kuku wa kienyeji**: mayai machache yanauzwa moja moja, hasa vijijini.']
    ] },
    { t: 'local', x: ['Dans l’enquête de Bukavu, très peu d’éleveurs disent avoir du mal à **vendre** : leurs gros problèmes sont les maladies et l’aliment. La demande semble là ; la différence se fera sur la **régularité** et la **qualité**. Nous n’avons trouvé ni grande ferme de pondeuses nommée sur l’axe Kavumu, ni prix des œufs à Bukavu : allez voir vous-même.', 'In the Bukavu survey, very few farmers say they struggle to **sell**: their big problems are disease and feed. Demand seems to be there; the difference will come from **reliability** and **quality**. We found no named large layer farm on the Kavumu axis and no Bukavu egg price: go and look for yourself.', 'Katika utafiti wa Bukavu, wafugaji wachache sana wanasema wanapata shida **kuuza**: matatizo yao makubwa ni magonjwa na chakula. Mahitaji yanaonekana yapo; tofauti itatoka kwenye **uaminifu wa kuleta kila mara** na **ubora**. Hatukupata shamba kubwa la kuku wa mayai lenye jina kwenye barabara ya Kavumu, wala bei ya mayai Bukavu: nenda ukaangalie mwenyewe.'] },
    { t: 'tool', href: '#/contacts/competitor', x: ['🏭 Mes concurrents', '🏭 My competitors', '🏭 Washindani wangu'] },
    { t: 'h', x: ['Fixer son prix', 'Setting your price', 'Kupanga bei yako'] },
    { t: 'p', x: ['Le prix doit couvrir **ce que coûte un plateau** (aliment, vaccins, travail, transport…) et laisser une {{margin|marge}}. Ensuite, comparez avec le prix du marché.', 'The price must cover **what a tray costs you** (feed, vaccines, labour, transport…) and leave a {{margin}}. Then compare with the market price.', 'Bei lazima ilipe **gharama ya trei moja** (chakula, chanjo, kazi, usafiri…) na kuacha {{margin|faida}}. Kisha linganisha na bei ya soko.'] },
    { t: 'calc', k: 'traycost' },
    { t: 'tool', href: '#/prices', x: ['🏷️ Suivre les prix du marché', '🏷️ Track market prices', '🏷️ Fuatilia bei za soko'] },
    { t: 'local', x: ['Les prix bougent beaucoup à Bukavu : taux du dollar, routes coupées, frontières. En 2026, le Rwanda a fermé des postes frontières (Ebola), ce qui change l’arrivée d’œufs et d’aliment des pays voisins. Notez le prix du plateau au marché **chaque semaine**.', 'Prices move a lot in Bukavu: the dollar rate, cut roads, borders. In 2026, Rwanda closed border crossings (Ebola), which changes how eggs and feed come in from neighbouring countries. Record the tray price at the market **every week**.', 'Bei zinabadilika sana Bukavu: kiwango cha dola, barabara zilizokatika, mipaka. Mwaka 2026, Rwanda ilifunga vituo vya mpakani (Ebola), jambo linalobadilisha jinsi mayai na chakula vinavyoingia kutoka nchi jirani. Andika bei ya trei sokoni **kila wiki**.'] },
    { t: 'h', x: ['Le crédit', 'Credit', 'Mkopo'] },
    { t: 'ul', x: [
      ['Nouveau client = **cash** les premières semaines.', 'New customer = **cash** for the first weeks.', 'Mteja mpya = **taslimu** wiki za kwanza.'],
      ['Fixez une **limite** (par exemple 1 semaine de livraisons) et pas de nouvelle livraison tant que l’ancienne dette n’est pas payée.', 'Set a **limit** (for example 1 week of deliveries) and no new delivery until the old debt is paid.', 'Weka **kikomo** (kwa mfano mizigo ya wiki 1) na usilete mzigo mpya mpaka deni la zamani lilipwe.'],
      ['Notez **chaque** vente à crédit tout de suite. L’application vous rappelle les dettes de plus de 14 jours.', 'Record **every** credit sale at once. The app reminds you of debts older than 14 days.', 'Andika **kila** mauzo ya mkopo mara moja. App inakukumbusha madeni yaliyopita siku 14.']
    ] },
    { t: 'h', x: ['Le mobile money', 'Mobile money', 'Mobile money'] },
    { t: 'ul', x: [
      ['Vérifiez que l’argent est **arrivé sur votre compte** (votre solde ou le message de l’opérateur) avant de donner les œufs. Une capture d’écran envoyée par le client ne prouve rien.', 'Check that the money has **arrived in your account** (your balance or the operator’s message) before handing over the eggs. A screenshot sent by the customer proves nothing.', 'Hakikisha pesa **imefika kwenye akaunti yako** (salio lako au ujumbe wa kampuni ya simu) kabla ya kutoa mayai. Picha ya skrini iliyotumwa na mteja haithibitishi chochote.'],
      ['Les frais de retrait peuvent être élevés : comptez-les dans votre prix.', 'Cash-out fees can be high: include them in your price.', 'Ada za kutoa pesa zinaweza kuwa kubwa: ziweke ndani ya bei yako.'],
      ['Notez le mode de paiement (M-Pesa, Airtel, Orange, cash) pour chaque vente.', 'Record the payment method (M-Pesa, Airtel, Orange, cash) for each sale.', 'Andika njia ya malipo (M-Pesa, Airtel, Orange, taslimu) kwa kila mauzo.']
    ] },
    { t: 'h', x: ['Garder ses clients', 'Keeping your customers', 'Kuwatunza wateja wako'] },
    { t: 'ul', x: [
      ['**Toujours** la même qualité : pas d’œufs fêlés, sales ou vieux.', '**Always** the same quality: no cracked, dirty or old eggs.', '**Kila mara** ubora ule ule: hakuna mayai yenye ufa, machafu au ya zamani.'],
      ['Livrez les **mêmes jours**, à la même heure.', 'Deliver on the **same days**, at the same time.', 'Peleka **siku zile zile**, saa ile ile.'],
      ['Un nom de ferme et un petit autocollant sur les plateaux : les clients se souviennent de vous.', 'A farm name and a small sticker on the trays: customers remember you.', 'Jina la shamba na stika ndogo kwenye trei: wateja wanakukumbuka.'],
      ['Prévenez à l’avance quand vous aurez moins d’œufs (fin de lot, début de ponte).', 'Warn ahead when you will have fewer eggs (end of a flock, start of lay).', 'Wajulishe mapema utakapokuwa na mayai machache (mwisho wa kundi, mwanzo wa kutaga).']
    ] }
  ],
  tips: [
    ['Les fêtes (Noël, Nouvel An, Pâques) font souvent monter la demande : prévenez vos clients et gardez des œufs pour eux.', 'Holidays (Christmas, New Year, Easter) often raise demand: tell your customers and keep eggs for them.', 'Sikukuu (Noeli, Mwaka Mpya, Pasaka) mara nyingi zinaongeza mahitaji: wajulishe wateja wako na uwawekee mayai.'],
    ['Petits œufs du début de ponte : vendez-les un peu moins cher plutôt que de les mélanger.', 'Small eggs at the start of lay: sell them a bit cheaper rather than mixing them in.', 'Mayai madogo ya mwanzo wa kutaga: yauze kwa bei nafuu kidogo badala ya kuyachanganya.']
  ],
  mistakes: [
    ['Vendre moins cher que ce que coûte un plateau.', 'Selling for less than a tray costs you.', 'Kuuza kwa bei ya chini kuliko gharama ya trei.'],
    ['Laisser des dettes s’accumuler chez un seul client.', 'Letting debts build up with one customer.', 'Kuacha madeni yarundikane kwa mteja mmoja.'],
    ['Donner les œufs sur une simple capture d’écran de paiement.', 'Handing over eggs on a payment screenshot alone.', 'Kutoa mayai kwa sababu ya picha ya skrini ya malipo peke yake.']
  ],
  checklist: [
    ['J’ai au moins 5 clients réguliers', 'I have at least 5 regular customers', 'Nina angalau wateja 5 wa kudumu'],
    ['Je connais le coût de mon plateau', 'I know what my tray costs', 'Ninajua gharama ya trei yangu'],
    ['Je note le prix du marché chaque semaine', 'I record the market price every week', 'Ninaandika bei ya soko kila wiki'],
    ['J’ai une limite de crédit claire', 'I have a clear credit limit', 'Nina kikomo cha mkopo kilicho wazi'],
    ['Je vérifie mon solde avant de livrer', 'I check my balance before delivering', 'Ninaangalia salio langu kabla ya kupeleka']
  ],
  quiz: [
    { q: ['Le prix de vente doit être…', 'The selling price must be…', 'Bei ya kuuza lazima iwe…'], a: [['plus haut que le coût du plateau', 'higher than the tray’s cost', 'juu kuliko gharama ya trei'], ['le plus bas du marché', 'the lowest in the market', 'ya chini kabisa sokoni']], c: 0,
      why: ['Sinon, chaque plateau vendu vous fait perdre de l’argent.', 'Otherwise every tray sold loses you money.', 'La sivyo, kila trei unayouza inakuletea hasara.'] },
    { q: ['Un client envoie une capture d’écran de paiement. Vous…', 'A customer sends a payment screenshot. You…', 'Mteja anatuma picha ya skrini ya malipo. Wewe…'], a: [['donnez les œufs', 'hand over the eggs', 'unatoa mayai'], ['vérifiez votre propre solde d’abord', 'check your own balance first', 'unaangalia salio lako mwenyewe kwanza']], c: 1,
      why: ['Les fausses captures existent. Seul votre compte fait foi.', 'Fake screenshots exist. Only your own account counts.', 'Picha za skrini za uongo zipo. Akaunti yako mwenyewe tu ndiyo ya kuaminiwa.'] },
    { q: ['Mieux vaut…', 'It is better to have…', 'Ni bora kuwa na…'], a: [['un seul très gros client', 'one very big customer', 'mteja mmoja mkubwa sana'], ['plusieurs clients réguliers', 'several regular customers', 'wateja kadhaa wa kudumu']], c: 1,
      why: ['Si un client part ou ne paie pas, les autres continuent.', 'If one customer leaves or does not pay, the others continue.', 'Mteja mmoja akiondoka au asipolipa, wengine wanaendelea.'] }
  ],
  sources: [SRC.faoEggs, SRC.acpEggs, SRC.reach, SRC.border, SRC.bukavu]
};
