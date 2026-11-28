/* Meat-chicken course modules 101–103. Every text is [français, English, Kiswahili]. */

LESSONS[101] = {
  min: 9,
  goals: [
    ['Ce qu’est un poulet de chair et comment se passe une bande', 'What a meat chicken is and how one batch works', 'Kuku wa nyama ni nini na kundi moja linaendaje'],
    ['La différence avec les pondeuses et les races améliorées', 'The difference with layers and improved breeds', 'Tofauti na kuku wa mayai na kuku wa aina iliyoboreshwa'],
    ['Ce qu’on peut attendre honnêtement d’une bande', 'What you can honestly expect from one batch', 'Unachoweza kutarajia kwa ukweli kutoka kundi moja'],
    ['Les grands risques, surtout à Bukavu', 'The big risks, especially in Bukavu', 'Hatari kubwa, hasa Bukavu']
  ],
  body: [
    { t: 'h', x: ['C’est quoi un poulet de chair ?', 'What is a meat chicken?', 'Kuku wa nyama ni nini?'] },
    { t: 'p', x: ['Un {{broiler|poulet de chair}} est un poulet {{hybrid|hybride}} choisi pour **grandir très vite** et donner beaucoup de viande. Les races les plus connues sont Cobb 500 et Ross 308. On les achète en {{doc|poussins d’un jour}} et on les vend après **5 à 8 semaines**.',
      'A {{broiler}} is a {{hybrid}} chicken chosen to **grow very fast** and give a lot of meat. The best-known breeds are Cobb 500 and Ross 308. You buy them as {{doc|day-old chicks}} and sell them after **5 to 8 weeks**.',
      '{{broiler|Kuku wa nyama}} ni kuku {{hybrid|chotara}} aliyechaguliwa **kukua haraka sana** na kutoa nyama nyingi. Aina zinazojulikana zaidi ni Cobb 500 na Ross 308. Unawanunua wakiwa {{doc|vifaranga wa siku moja}} na unawauza baada ya **wiki 5 hadi 8**.'] },
    { t: 'p', x: ['Selon le guide Cobb (conditions idéales), un poussin de 44 g pèse environ **0,2 kg à 7 jours, 1,1 kg à 21 jours et 2,5 kg à 35 jours**. En Tanzanie, de petites fermes vendent leurs poulets à **environ 2 kg** de {{live_weight|poids vif}}.',
      'According to the Cobb guide (ideal conditions), a 44 g chick weighs about **0.2 kg at 7 days, 1.1 kg at 21 days and 2.5 kg at 35 days**. In Tanzania, small farms sell their chickens at **about 2 kg** {{live_weight|live weight}}.',
      'Kufuatana na mwongozo wa Cobb (hali bora kabisa), kifaranga cha g 44 kinafikia karibu **kg 0,2 kwa siku 7, kg 1,1 kwa siku 21 na kg 2,5 kwa siku 35**. Tanzania, mashamba madogo yanauza kuku wao wakiwa na **karibu kg 2** za {{live_weight|uzito wa kuku hai}}.'] },
    { t: 'anim', k: 'bgrowth', cap: ['La courbe du guide : le poulet grandit de plus en plus vite. La zone verte est la période de vente.', 'The guide curve: the chicken grows faster and faster. The green zone is the selling window.', 'Mstari wa mwongozo: kuku anakua haraka zaidi na zaidi. Eneo la kijani ni wakati wa kuuza.'] },
    { t: 'h', x: ['Une bande, du début à la fin', 'One batch, from start to finish', 'Kundi moja, mwanzo hadi mwisho'] },
    { t: 'p', x: ['Avec les poulets de chair, on travaille **par bande** : tous les poussins arrivent le même jour et partent ensemble. C’est le principe {{all_in|tout plein, tout vide}}. Puis on nettoie et on laisse le poulailler vide avant la bande suivante.',
      'With meat chickens you work **in batches**: all the chicks arrive on the same day and leave together. This is {{all_in|all-in, all-out}}. Then you clean and leave the house empty before the next batch.',
      'Kwa kuku wa nyama, unafanya kazi **kwa makundi**: vifaranga wote wanafika siku moja na wanaondoka pamoja. Huu ni utaratibu wa {{all_in|wote ndani, wote nje}}. Kisha unasafisha na kuacha banda tupu kabla ya kundi linalofuata.'] },
    { t: 'anim', k: 'bcycle', cap: ['Une bande : nettoyage et repos du poulailler, démarrage au chaud, croissance, vente.', 'One batch: cleaning and resting the house, brooding, growing, selling.', 'Kundi moja: kusafisha na kupumzisha banda, kulea vifaranga kwa joto, kukua, kuuza.'] },
    { t: 'table', head: [['', '', ''], ['Poulet de chair', 'Meat chicken (broiler)', 'Kuku wa nyama'], ['Race améliorée (Kuroiler, Sasso…)', 'Improved breed (Kuroiler, Sasso…)', 'Aina iliyoboreshwa (Kuroiler, Sasso…)'], ['Pondeuse', 'Layer', 'Kuku wa mayai']],
      rows: [
        [['Ce qu’on vend', 'What you sell', 'Unachouza'], ['La viande', 'Meat', 'Nyama'], ['La viande (et parfois des œufs)', 'Meat (and sometimes eggs)', 'Nyama (na wakati mwingine mayai)'], ['Les œufs', 'Eggs', 'Mayai']],
        [['Temps avant de vendre', 'Time before selling', 'Muda kabla ya kuuza'], ['5–8 semaines (≈ 2 kg)', '5–8 weeks (≈ 2 kg)', 'Wiki 5–8 (≈ kg 2)'], ['≈ 16 semaines pour 2 kg avec aliment complet (Sasso/Kuroiler, Tanzanie)', '≈ 16 weeks for 2 kg on full feed (Sasso/Kuroiler, Tanzania)', '≈ wiki 16 kufikia kg 2 kwa chakula kamili (Sasso/Kuroiler, Tanzania)'], ['Ponte vers 20 semaines, puis plus d’un an', 'Laying from about 20 weeks, then over a year', 'Kutaga karibu wiki 20, kisha zaidi ya mwaka mmoja']],
        [['Quand l’argent rentre', 'When money comes in', 'Pesa inaingia lini'], ['D’un coup, à la fin de chaque bande', 'All at once, at the end of each batch', 'Mara moja, mwisho wa kila kundi'], ['Lentement, à la fin', 'Slowly, at the end', 'Polepole, mwishoni'], ['Un peu chaque jour', 'A little every day', 'Kidogo kila siku']],
        [['Risque d’{{ascites|ascite}} en altitude', 'Risk of {{ascites}} at altitude', 'Hatari ya {{ascites|maji tumboni}} milimani'], ['**Élevé**', '**High**', '**Kubwa**'], ['Plus faible (croissance plus lente)', 'Lower (slower growth)', 'Ndogo zaidi (wanakua polepole)'], ['Faible', 'Low', 'Ndogo']],
        [['Travail', 'Work', 'Kazi'], ['Très intense les 3 premières semaines', 'Very intense the first 3 weeks', 'Nyingi sana wiki 3 za kwanza'], ['Moins exigeant', 'Less demanding', 'Haihitaji sana'], ['Tous les jours, pendant longtemps', 'Every day, for a long time', 'Kila siku, kwa muda mrefu']]
      ],
      note: ['Comparaison simple. Chiffres : guides Cobb et Ross, étude Sasso/Kuroiler en Tanzanie (2022). Vos résultats seront différents.', 'Simple comparison. Figures: Cobb and Ross guides, Sasso/Kuroiler study in Tanzania (2022). Your results will be different.', 'Ulinganisho rahisi. Namba: miongozo ya Cobb na Ross, utafiti wa Sasso/Kuroiler Tanzania (2022). Matokeo yako yatakuwa tofauti.'] },
    { t: 'h', x: ['L’argent d’une bande', 'The money of one batch', 'Pesa ya kundi moja'] },
    { t: 'ul', x: [
      ['**L’argent qui sort** : les poussins, l’**aliment**, le chauffage (charbon), les vaccins, la litière, le transport.', '**Money out**: chicks, **feed**, heating (charcoal), vaccines, litter, transport.', '**Pesa inayotoka**: vifaranga, **chakula**, joto (makaa), chanjo, matandiko, usafiri.'],
      ['**L’argent qui rentre** : la vente des poulets, plus un peu de {{manure|fumier}}.', '**Money in**: selling the chickens, plus a little {{manure}}.', '**Pesa inayoingia**: kuuza kuku, pamoja na {{manure|mbolea}} kidogo.'],
      ['Dans une étude sud-africaine (86 éleveurs), l’aliment faisait **environ 70 % des coûts**. Les poussins viennent en deuxième.', 'In a South African study (86 farmers), feed was **about 70% of costs**. Chicks come second.', 'Katika utafiti wa Afrika Kusini (wafugaji 86), chakula kilikuwa **karibu 70% ya gharama**. Vifaranga ni wa pili.']
    ] },
    { t: 'p', x: ['On ne gagne pas sur chaque bande. Au Rwanda en 2025, le prix à la ferme était de **2 500–2 800 RWF/kg**, alors que produire coûtait **3 200–3 500 RWF/kg** : beaucoup d’éleveurs perdaient de l’argent. **Connaître son coût par poulet** est donc vital.',
      'You do not win on every batch. In Rwanda in 2025, the farm-gate price was **RWF 2,500–2,800/kg**, while producing cost **RWF 3,200–3,500/kg**: many farmers lost money. **Knowing your cost per chicken** is vital.',
      'Hupati faida kila kundi. Rwanda mwaka 2025, bei shambani ilikuwa **RWF 2 500–2 800/kg**, wakati gharama ya kufuga ilikuwa **RWF 3 200–3 500/kg**: wafugaji wengi walipata hasara. Kwa hiyo **kujua gharama yako kwa kuku mmoja** ni muhimu sana.'] },
    { t: 'h', x: ['Les grands risques', 'The big risks', 'Hatari kubwa'] },
    { t: 'ul', x: [
      ['**Les maladies** : {{newcastle|Newcastle}} peut tuer presque tous les jeunes oiseaux ; {{gumboro|Gumboro}} frappe surtout entre 3 et 6 semaines.', '**Disease**: {{newcastle|Newcastle}} can kill almost all young birds; {{gumboro|Gumboro}} hits mostly between 3 and 6 weeks.', '**Magonjwa**: {{newcastle|Newcastle}} unaweza kuua karibu kuku wachanga wote; {{gumboro|Gumboro}} unashambulia zaidi kati ya wiki 3 na 6.'],
      ['**Les morts** : en Zambie, 444 petits éleveurs perdaient en moyenne **7,6 %** des oiseaux par bande.', '**Deaths**: in Zambia, 444 small farmers lost on average **7.6%** of birds per batch.', '**Vifo**: Zambia, wafugaji wadogo 444 walipoteza kwa wastani **7,6%** ya kuku kwa kila kundi.'],
      ['**Le prix de l’aliment** peut monter pendant la bande (au Rwanda : de 760 à 860 RWF/kg en 2025).', '**Feed prices** can rise during the batch (in Rwanda: from RWF 760 to 860/kg in 2025).', '**Bei ya chakula** inaweza kupanda wakati wa kundi (Rwanda: kutoka RWF 760 hadi 860/kg mwaka 2025).'],
      ['**Pas d’acheteurs à temps** : chaque jour d’attente coûte de l’aliment.', '**No buyers in time**: every day of waiting costs feed.', '**Kukosa wanunuzi kwa wakati**: kila siku ya kungoja inagharimu chakula.']
    ] },
    { t: 'local', x: ['Bukavu est à **environ 1 500 m d’altitude**. Le manuel vétérinaire MSD dit qu’au-dessus de 900 m, les conditions sont « peu satisfaisantes » pour les poulets de chair, sauf si on ralentit leur croissance : l’air a moins d’oxygène et le cœur des poulets à croissance rapide se fatigue ({{ascites|ascite}}). En Afrique du Sud, à 1 350 m, 2 souches sur 4 ont eu de grosses pertes. Ce n’est pas une interdiction, mais il faut : **garder les poussins bien au chaud les 3 premières semaines**, aérer sans courants d’air, et ne pas chercher des poulets très lourds. Les poussins et l’aliment viennent surtout du Rwanda et de l’Ouganda : les frontières peuvent fermer.',
      'Bukavu is at **about 1,500 m altitude**. The MSD Veterinary Manual says that above 900 m, conditions are “unsatisfactory” for meat chickens unless growth is slowed: the air has less oxygen and the heart of fast-growing chickens gets tired ({{ascites}}). In South Africa, at 1,350 m, 2 strains out of 4 had big losses. It is not forbidden, but you must: **keep chicks well warm the first 3 weeks**, ventilate without draughts, and not chase very heavy chickens. Chicks and feed come mostly from Rwanda and Uganda: borders can close.',
      'Bukavu iko **karibu m 1 500 juu ya usawa wa bahari**. Kitabu cha mifugo cha MSD kinasema kwamba juu ya m 900, hali si nzuri kwa kuku wa nyama, isipokuwa ukipunguza kasi ya ukuaji wao: hewa ina oksijeni kidogo na moyo wa kuku wanaokua haraka unachoka ({{ascites|maji tumboni}}). Afrika Kusini, kwa m 1 350, aina 2 kati ya 4 zilipata hasara kubwa. Haijakatazwa, lakini lazima: **uwaweke vifaranga kwenye joto la kutosha wiki 3 za kwanza**, upitishe hewa bila upepo mkali, na usitafute kuku wazito sana. Vifaranga na chakula vinatoka zaidi Rwanda na Uganda: mipaka inaweza kufungwa.'] },
    { t: 'h', x: ['Alors, est-ce pour moi ?', 'So, is it for me?', 'Basi, je, ni kwa ajili yangu?'] },
    { t: 'ul', x: [
      ['**Oui**, si vous pouvez être présente chaque jour, surtout les 3 premières semaines.', '**Yes**, if you can be present every day, especially the first 3 weeks.', '**Ndiyo**, kama unaweza kuwepo kila siku, hasa wiki 3 za kwanza.'],
      ['**Oui**, si vous avez déjà des acheteurs : dans une enquête à Bukavu, la viande était le produit le plus demandé (50 % des réponses).', '**Yes**, if you already have buyers: in a Bukavu survey, meat was the most wanted product (50% of answers).', '**Ndiyo**, kama tayari una wanunuzi: katika utafiti wa Bukavu, nyama ilikuwa bidhaa inayotafutwa zaidi (50% ya majibu).'],
      ['**Attendez**, si vous n’avez pas l’argent de l’aliment pour toute la bande.', '**Wait**, if you do not have the money for feed for the whole batch.', '**Ngoja**, kama huna pesa ya chakula kwa kundi zima.'],
      ['Si vous voulez moins de risque, regardez aussi les {{improved_breed|races améliorées}} : plus lentes, mais plus solides.', 'If you want less risk, also look at {{improved_breed|improved breeds}}: slower, but tougher.', 'Kama unataka hatari ndogo, angalia pia {{improved_breed|aina zilizoboreshwa}}: zinakua polepole, lakini zina nguvu zaidi.']
    ] }
  ],
  tips: [
    ['Visitez un éleveur de poulets de chair près de Bukavu et demandez-lui ses vrais résultats.', 'Visit a meat-chicken farmer near Bukavu and ask for their real results.', 'Tembelea mfugaji wa kuku wa nyama karibu na Bukavu na umwulize matokeo yake ya kweli.'],
    ['Commencez par **une petite bande** (100 à 200 poussins) pour apprendre.', 'Start with **a small batch** (100 to 200 chicks) to learn.', 'Anza na **kundi dogo** (vifaranga 100 hadi 200) ili ujifunze.'],
    ['Notez chaque dépense dès le premier jour : c’est ainsi que vous saurez si la bande a gagné.', 'Record every expense from day one: that is how you will know if the batch made money.', 'Andika kila gharama tangu siku ya kwanza: hivyo ndivyo utajua kama kundi lilileta faida.'],
    ['Vendez autour de 2 kg : à Bukavu, des poulets très lourds risquent plus l’ascite.', 'Sell at around 2 kg: in Bukavu, very heavy chickens are more at risk of ascites.', 'Uza karibu kg 2: Bukavu, kuku wazito sana wako hatarini zaidi kupata maji tumboni.']
  ],
  mistakes: [
    ['Acheter les poussins avant d’avoir trouvé des acheteurs.', 'Buying chicks before finding buyers.', 'Kununua vifaranga kabla ya kupata wanunuzi.'],
    ['Croire que les poulets de chair « poussent tout seuls » : les 3 premières semaines demandent beaucoup de soins.', 'Believing meat chickens “grow on their own”: the first 3 weeks need a lot of care.', 'Kuamini kwamba kuku wa nyama “wanakua wenyewe”: wiki 3 za kwanza zinahitaji utunzaji mwingi.'],
    ['Copier les poids des guides sans penser à l’altitude.', 'Copying guide weights without thinking about altitude.', 'Kunakili uzito wa miongozo bila kufikiria urefu wa milima.'],
    ['Mettre deux âges différents dans le même poulailler.', 'Putting two different ages in the same house.', 'Kuweka kuku wa umri miwili tofauti katika banda moja.']
  ],
  checklist: [
    ['J’ai visité un éleveur de poulets de chair', 'I visited a meat-chicken farmer', 'Nimemtembelea mfugaji wa kuku wa nyama'],
    ['J’ai parlé à au moins 3 acheteurs possibles', 'I talked to at least 3 possible buyers', 'Nimeongea na wanunuzi watatu angalau'],
    ['Je connais un vétérinaire ou un agrovet', 'I know a vet or an agrovet', 'Ninamjua daktari wa mifugo au agrovet'],
    ['Je peux être présente chaque jour pendant les 3 premières semaines', 'I can be present every day for the first 3 weeks', 'Ninaweza kuwepo kila siku kwa wiki 3 za kwanza'],
    ['J’ai l’argent de l’aliment pour toute une bande', 'I have the money for feed for a whole batch', 'Nina pesa ya chakula kwa kundi zima'],
    ['J’ai compris le risque d’ascite à Bukavu', 'I understand the ascites risk in Bukavu', 'Nimeelewa hatari ya maji tumboni Bukavu']
  ],
  quiz: [
    { q: ['Combien de temps dure en général une bande de poulets de chair avant la vente ?', 'How long does a meat-chicken batch usually last before selling?', 'Kwa kawaida kundi la kuku wa nyama linachukua muda gani kabla ya kuuzwa?'], a: [['1 an', '1 year', 'Mwaka 1'], ['5 à 8 semaines', '5 to 8 weeks', 'Wiki 5 hadi 8'], ['6 mois', '6 months', 'Miezi 6']], c: 1,
      why: ['Les poulets de chair grandissent très vite : on les vend après 5 à 8 semaines.', 'Meat chickens grow very fast: you sell them after 5 to 8 weeks.', 'Kuku wa nyama wanakua haraka sana: unawauza baada ya wiki 5 hadi 8.'] },
    { q: ['Quelle est en général la plus grosse dépense d’une bande ?', 'What is usually the biggest cost of a batch?', 'Kwa kawaida gharama kubwa zaidi ya kundi ni ipi?'], a: [['Les vaccins', 'Vaccines', 'Chanjo'], ['La litière', 'Litter', 'Matandiko'], ['L’aliment', 'Feed', 'Chakula']], c: 2,
      why: ['Dans une étude, l’aliment faisait environ 70 % des coûts.', 'In one study, feed was about 70% of costs.', 'Katika utafiti mmoja, chakula kilikuwa karibu 70% ya gharama.'] },
    { q: ['Pourquoi l’altitude de Bukavu est-elle un risque ?', 'Why is Bukavu’s altitude a risk?', 'Kwa nini urefu wa Bukavu juu ya bahari ni hatari?'], a: [['Moins d’oxygène : risque d’ascite chez les poulets qui grandissent vite', 'Less oxygen: risk of ascites in fast-growing chickens', 'Oksijeni kidogo: hatari ya maji tumboni kwa kuku wanaokua haraka'], ['Il y a trop de soleil', 'There is too much sun', 'Kuna jua jingi mno'], ['Il n’y a aucun risque', 'There is no risk', 'Hakuna hatari yoyote']], c: 0,
      why: ['Au-dessus de 900 m, le cœur des poulets à croissance rapide peut se fatiguer. Chaleur au début et ventilation aident.', 'Above 900 m, the heart of fast-growing chickens can get tired. Warmth at the start and ventilation help.', 'Juu ya m 900, moyo wa kuku wanaokua haraka unaweza kuchoka. Joto mwanzoni na hewa safi vinasaidia.'] },
    { q: ['Que faire avant d’acheter les poussins ?', 'What should you do before buying chicks?', 'Unapaswa kufanya nini kabla ya kununua vifaranga?'], a: [['Acheter beaucoup de médicaments', 'Buy a lot of medicine', 'Kununua dawa nyingi'], ['Rien de spécial', 'Nothing special', 'Hakuna kitu maalum'], ['Trouver des acheteurs', 'Find buyers', 'Kutafuta wanunuzi']], c: 2,
      why: ['Les poulets prêts mangent chaque jour : il faut des acheteurs qui attendent.', 'Ready chickens eat every day: you need buyers who are waiting.', 'Kuku walio tayari wanakula kila siku: unahitaji wanunuzi wanaosubiri.'] },
    { q: ['Au Rwanda en 2025, les éleveurs gagnaient-ils toujours de l’argent ?', 'In Rwanda in 2025, did farmers always make money?', 'Rwanda mwaka 2025, je, wafugaji walipata faida kila mara?'], a: [['Oui, toujours', 'Yes, always', 'Ndiyo, kila mara'], ['Non : le prix de vente était plus bas que le coût', 'No: the selling price was lower than the cost', 'Hapana: bei ya kuuza ilikuwa chini ya gharama']], c: 1,
      why: ['Prix à la ferme 2 500–2 800 RWF/kg, coût 3 200–3 500 RWF/kg. Il faut connaître son coût.', 'Farm-gate price RWF 2,500–2,800/kg, cost RWF 3,200–3,500/kg. You must know your cost.', 'Bei shambani RWF 2 500–2 800/kg, gharama RWF 3 200–3 500/kg. Lazima ujue gharama yako.'] }
  ],
  sources: [SRC.cobb, SRC.ross, SRC.tz24, SRC.mopani, SRC.zm25, SRC.rwPrice, SRC.msdAscites, SRC.upAscites, SRC.ilri, SRC.bukavu26]
};

LESSONS[102] = {
  min: 10,
  goals: [
    ['Trouver des acheteurs avant les poussins', 'Find buyers before the chicks', 'Kupata wanunuzi kabla ya vifaranga'],
    ['Choisir la taille de la première bande', 'Choose the size of the first batch', 'Kuchagua ukubwa wa kundi la kwanza'],
    ['Faire le budget d’une bande et calculer le coût par poulet', 'Make a batch budget and work out the cost per chicken', 'Kupanga bajeti ya kundi na kuhesabu gharama kwa kuku mmoja'],
    ['Placer la bande dans le calendrier', 'Put the batch on the calendar', 'Kuweka kundi kwenye kalenda']
  ],
  body: [
    { t: 'h', x: ['D’abord les acheteurs', 'Buyers first', 'Kwanza wanunuzi'] },
    { t: 'p', x: ['Un poulet prêt à vendre **mange chaque jour** et grossit moins vite qu’avant. Si personne ne l’achète, vous perdez de l’argent. Alors, **trouvez vos acheteurs avant de commander les poussins**.',
      'A chicken ready to sell **eats every day** and gains weight more slowly than before. If nobody buys it, you lose money. So **find your buyers before you order the chicks**.',
      'Kuku aliye tayari kuuzwa **anakula kila siku** na anaongeza uzito polepole kuliko kabla. Kama hakuna anayemnunua, unapoteza pesa. Kwa hiyo **tafuta wanunuzi wako kabla ya kuagiza vifaranga**.'] },
    { t: 'ul', x: [
      ['Familles et voisins, restaurants, hôtels, vendeuses du marché, écoles, fêtes (mariages, Noël, Nouvel An).', 'Families and neighbours, restaurants, hotels, market sellers, schools, celebrations (weddings, Christmas, New Year).', 'Familia na majirani, mikahawa, hoteli, wauzaji wa sokoni, shule, sherehe (harusi, Krismasi, Mwaka Mpya).'],
      ['Demandez : combien de poulets, quel poids, quel jour, vivant ou abattu, à quel prix ?', 'Ask: how many chickens, what weight, which day, live or dressed, at what price?', 'Uliza: kuku wangapi, uzito gani, siku gani, hai au wamechinjwa, kwa bei gani?'],
      ['Notez ces contacts et les prix entendus dans l’application.', 'Record these contacts and the prices you hear in the app.', 'Andika mawasiliano haya na bei ulizosikia kwenye programu.']
    ] },
    { t: 'local', x: ['Aucun prix fiable du poulet de chair à Bukavu n’a été trouvé. **Notez vous-même les vrais prix** du marché dans l’écran Prix. Pour comparer : à Kigali, le poulet se vendait 6 500 RWF/kg au détail le 31 décembre 2025, un prix de fête. Au Rwanda, **la fin d’année** est la période où les prix montent.',
      'No reliable meat-chicken price for Bukavu was found. **Write down the real market prices yourself** in the Prices screen. To compare: in Kigali, chicken sold at RWF 6,500/kg retail on 31 December 2025, a festive price. In Rwanda, **the end of the year** is when prices go up.',
      'Hakuna bei ya uhakika ya kuku wa nyama Bukavu iliyopatikana. **Andika wewe mwenyewe bei za kweli** za sokoni kwenye skrini ya Bei. Kwa kulinganisha: Kigali, kuku aliuzwa RWF 6 500/kg rejareja tarehe 31 Desemba 2025, bei ya sikukuu. Rwanda, **mwisho wa mwaka** ndio wakati bei zinapanda.'] },
    { t: 'tool', href: '#/prices', x: ['🏷️ Noter un prix du marché', '🏷️ Record a market price', '🏷️ Andika bei ya sokoni'] },
    { t: 'h', x: ['Combien de poussins pour commencer ?', 'How many chicks to start?', 'Vifaranga wangapi kwa kuanza?'] },
    { t: 'p', x: ['Pour une première bande, **100 à 200 poussins** suffisent. Vous apprenez sans risquer tout votre argent. Comptez des pertes : en Zambie, les petits éleveurs perdaient en moyenne **7,6 %** des oiseaux par bande. Avec 150 poussins, cela fait environ **11 morts**, donc environ 139 poulets à vendre.',
      'For a first batch, **100 to 200 chicks** are enough. You learn without risking all your money. Plan for losses: in Zambia, small farmers lost on average **7.6%** of birds per batch. With 150 chicks, that is about **11 deaths**, so about 139 chickens to sell.',
      'Kwa kundi la kwanza, **vifaranga 100 hadi 200** vinatosha. Unajifunza bila kuhatarisha pesa yako yote. Panga hasara: Zambia, wafugaji wadogo walipoteza kwa wastani **7,6%** ya kuku kwa kila kundi. Ukiwa na vifaranga 150, hiyo ni karibu **vifo 11**, kwa hiyo karibu kuku 139 wa kuuza.'] },
    { t: 'tip', x: ['Ne prenez pas plus de poussins que vos acheteurs n’en veulent, ni plus que votre poulailler ne peut en loger (environ 10 poulets par m² à la fin).', 'Do not take more chicks than your buyers want, nor more than your house can hold (about 10 chickens per m² at the end).', 'Usichukue vifaranga wengi kuliko wanunuzi wako wanavyotaka, wala wengi kuliko banda lako linavyoweza kubeba (karibu kuku 10 kwa m² mwishoni).'] },
    { t: 'h', x: ['Le budget d’une bande', 'The budget of one batch', 'Bajeti ya kundi moja'] },
    { t: 'p', x: ['**L’aliment est la plus grosse dépense** : environ 70 % des coûts dans une étude sud-africaine (86 éleveurs). Les poussins viennent ensuite. Listez tout avant de commencer :',
      '**Feed is the biggest cost**: about 70% of costs in a South African study (86 farmers). Chicks come next. List everything before you start:',
      '**Chakula ndicho gharama kubwa zaidi**: karibu 70% ya gharama katika utafiti wa Afrika Kusini (wafugaji 86). Vifaranga wanafuata. Orodhesha kila kitu kabla ya kuanza:'] },
    { t: 'table', head: [['Dépense', 'Cost', 'Gharama'], ['Pour 100 poulets vendus à ≈ 2 kg', 'For 100 chickens sold at ≈ 2 kg', 'Kwa kuku 100 wanaouzwa ≈ kg 2']],
      rows: [
        [['Poussins', 'Chicks', 'Vifaranga'], ['≈ 108 (100 + pertes)', '≈ 108 (100 + losses)', '≈ 108 (100 + hasara)']],
        [['Aliment démarrage (0–12 j)', 'Starter feed (0–12 d)', 'Chakula cha kuanzia (siku 0–12)'], ['≈ 1 sac de 50 kg', '≈ 1 bag of 50 kg', '≈ gunia 1 la kg 50']],
        [['Aliment total jusqu’à la vente', 'Total feed until sale', 'Chakula chote hadi kuuza'], ['≈ 400 kg (8 sacs de 50 kg)', '≈ 400 kg (8 bags of 50 kg)', '≈ kg 400 (magunia 8 ya kg 50)']],
        [['Chauffage', 'Heating', 'Joto'], ['Charbon pour ≈ 3 semaines', 'Charcoal for ≈ 3 weeks', 'Makaa kwa ≈ wiki 3']],
        [['Vaccins, désinfectant', 'Vaccines, disinfectant', 'Chanjo, dawa ya kuua vijidudu'], ['Selon le plan du vétérinaire', 'According to the vet’s plan', 'Kufuatana na mpango wa daktari']],
        [['Litière, papier, transport', 'Litter, paper, transport', 'Matandiko, karatasi, usafiri'], ['Prix réels à noter', 'Real prices to record', 'Bei za kweli za kuandika']]
      ],
      note: ['Estimation. L’aliment total suppose un {{fcr|indice de consommation}} d’environ 2 en petite ferme (estimation ; le guide Cobb donne environ 1,4–1,6 en conditions idéales). Mettez vos propres prix dans l’application.', 'Estimate. Total feed assumes a small-farm {{fcr|FCR}} of about 2 (estimate; the Cobb guide gives about 1.4–1.6 in ideal conditions). Put your own prices in the app.', 'Makadirio. Chakula chote kinadhani {{fcr|ubadilishaji wa chakula}} wa karibu 2 kwa shamba dogo (makadirio; mwongozo wa Cobb unatoa karibu 1,4–1,6 katika hali bora). Weka bei zako mwenyewe kwenye programu.'] },
    { t: 'warn', x: ['**Ayez l’argent de l’aliment pour toute la bande avant d’acheter les poussins.** Si l’aliment manque à 3 semaines, les poulets s’arrêtent de grandir et vous perdez tout ce qui a été dépensé.',
      '**Have the money for feed for the whole batch before buying the chicks.** If feed runs out at 3 weeks, the chickens stop growing and you lose everything already spent.',
      '**Kuwa na pesa ya chakula kwa kundi zima kabla ya kununua vifaranga.** Chakula kikiisha kwenye wiki 3, kuku wanaacha kukua na unapoteza kila kitu ulichokwisha kutumia.'] },
    { t: 'h', x: ['Le coût par poulet et le prix minimum', 'The cost per chicken and the minimum price', 'Gharama kwa kuku mmoja na bei ya chini kabisa'] },
    { t: 'p', x: ['**Coût par poulet = toutes les dépenses ÷ nombre de poulets vendus.** C’est votre {{break_even|point mort}} : en dessous de ce prix, vous perdez. Au Rwanda en 2025, produire coûtait 3 200–3 500 RWF/kg, mais la ferme ne recevait que 2 500–2 800 RWF/kg : des éleveurs perdaient sans le savoir.',
      '**Cost per chicken = all costs ÷ number of chickens sold.** This is your {{break_even|break-even}}: below this price, you lose. In Rwanda in 2025, producing cost RWF 3,200–3,500/kg, but the farm got only RWF 2,500–2,800/kg: some farmers lost money without knowing it.',
      '**Gharama kwa kuku mmoja = gharama zote ÷ idadi ya kuku waliouzwa.** Hii ndiyo {{break_even|bei ya kurudisha mtaji}}: chini ya bei hii, unapata hasara. Rwanda mwaka 2025, gharama ya kufuga ilikuwa RWF 3 200–3 500/kg, lakini shamba lilipata RWF 2 500–2 800/kg tu: wafugaji wengine walipata hasara bila kujua.'] },
    { t: 'calc', k: 'bcost' },
    { t: 'h', x: ['Le calendrier d’une bande', 'The calendar of one batch', 'Kalenda ya kundi moja'] },
    { t: 'anim', k: 'bcycle', cap: ['Poulailler vide et propre 14 jours, démarrage au chaud, croissance, vente, puis on recommence.', 'House empty and clean for 14 days, brooding, growing, selling, then start again.', 'Banda tupu na safi kwa siku 14, kulea kwa joto, kukua, kuuza, kisha kuanza tena.'] },
    { t: 'table', head: [['Quand', 'When', 'Lini'], ['Quoi faire', 'What to do', 'Ufanye nini']],
      rows: [
        [['Plusieurs semaines avant', 'Several weeks before', 'Wiki kadhaa kabla'], ['Trouver les acheteurs, commander les poussins, acheter l’aliment', 'Find buyers, order chicks, buy feed', 'Tafuta wanunuzi, agiza vifaranga, nunua chakula']],
        [['14 jours avant', '14 days before', 'Siku 14 kabla'], ['Vider, nettoyer, désinfecter ; laisser vide', 'Empty, clean, disinfect; leave empty', 'Toa kila kitu, safisha, ua vijidudu; acha tupu']],
        [['1 jour avant', '1 day before', 'Siku 1 kabla'], ['Litière, chauffage allumé, eau et aliment prêts', 'Litter, heating on, water and feed ready', 'Matandiko, joto limewashwa, maji na chakula tayari']],
        [['Jour 0–14', 'Day 0–14', 'Siku 0–14'], ['{{brooding|Démarrage}} au chaud', '{{brooding|Brooding}}', '{{brooding|Kulea vifaranga}} kwa joto']],
        [['Jour 7, 14, 21, 24', 'Day 7, 14, 21, 24', 'Siku 7, 14, 21, 24'], ['Exemple de vaccins (à confirmer avec le vétérinaire)', 'Example vaccines (confirm with the vet)', 'Mfano wa chanjo (thibitisha na daktari)']],
        [['≈ Jour 28–35', '≈ Day 28–35', '≈ Siku 28–35'], ['Vente vers 2 kg', 'Sale at about 2 kg', 'Kuuza karibu kg 2']]
      ],
      note: ['Le guide Ross demande au moins 7 jours de vide après le nettoyage ; l’application prévoit 14 jours.', 'Ross advice is at least 7 days empty after cleaning; the app plans 14 days.', 'Ushauri wa Ross ni siku 7 angalau banda likiwa tupu baada ya kusafisha; programu inapanga siku 14.'] },
    { t: 'local', x: ['**Visez les fêtes** : pour vendre fin décembre, comptez à l’envers environ 5 semaines de croissance. Mais les poussins et l’aliment passent par le Rwanda ou l’Ouganda : la frontière Bukavu–Rusizi a fermé brièvement en février 2025, puis en mai 2026 (Ebola), avec de nouvelles restrictions en octobre 2026. **Commandez tôt et achetez l’aliment de toute la bande d’avance** si vous pouvez le stocker au sec.',
      '**Aim for the holidays**: to sell at the end of December, count back about 5 weeks of growing. But chicks and feed come through Rwanda or Uganda: the Bukavu–Rusizi border closed briefly in February 2025, then in May 2026 (Ebola), with new restrictions in October 2026. **Order early and buy feed for the whole batch in advance** if you can store it dry.',
      '**Lenga sikukuu**: ili kuuza mwisho wa Desemba, hesabu nyuma karibu wiki 5 za kukua. Lakini vifaranga na chakula vinapita Rwanda au Uganda: mpaka wa Bukavu–Rusizi ulifungwa kwa muda mfupi Februari 2025, kisha Mei 2026 (Ebola), na vizuizi vipya Oktoba 2026. **Agiza mapema na ununue chakula cha kundi zima mapema** kama unaweza kukiweka mahali pakavu.'] },
    { t: 'tool', href: '#/plan', x: ['🗓️ Planifier ma bande', '🗓️ Plan my batch', '🗓️ Panga kundi langu'] }
  ],
  tips: [
    ['Demandez aux acheteurs un engagement clair : nombre, poids, date.', 'Ask buyers for a clear commitment: number, weight, date.', 'Waombe wanunuzi ahadi wazi: idadi, uzito, tarehe.'],
    ['Gardez une petite réserve d’argent pour les surprises (médicaments, hausse de l’aliment).', 'Keep a small money reserve for surprises (medicine, feed price rise).', 'Weka akiba ndogo ya pesa kwa mambo yasiyotarajiwa (dawa, kupanda kwa bei ya chakula).'],
    ['Utilisez le calculateur avec vos vrais prix, pas avec des prix entendus.', 'Use the calculator with your real prices, not with prices you heard.', 'Tumia kikokotoo na bei zako za kweli, si bei ulizosikia tu.'],
    ['Prévoyez la date de vente avant la date d’arrivée des poussins.', 'Plan the selling date before the chicks’ arrival date.', 'Panga tarehe ya kuuza kabla ya tarehe ya vifaranga kufika.']
  ],
  mistakes: [
    ['Commander 500 poussins pour une première bande.', 'Ordering 500 chicks for a first batch.', 'Kuagiza vifaranga 500 kwa kundi la kwanza.'],
    ['Oublier les morts dans le calcul : on ne vend jamais tous les poussins achetés.', 'Forgetting deaths in the calculation: you never sell all the chicks you bought.', 'Kusahau vifo kwenye hesabu: huwezi kuuza vifaranga wote ulionunua.'],
    ['Fixer le prix de vente sans connaître son coût par poulet.', 'Setting the selling price without knowing your cost per chicken.', 'Kuweka bei ya kuuza bila kujua gharama yako kwa kuku mmoja.'],
    ['Dépenser tout l’argent pour les poussins et manquer d’aliment ensuite.', 'Spending all the money on chicks and running out of feed later.', 'Kutumia pesa yote kwa vifaranga na baadaye kukosa chakula.']
  ],
  checklist: [
    ['J’ai une liste d’acheteurs avec nombre, poids et date', 'I have a list of buyers with number, weight and date', 'Nina orodha ya wanunuzi pamoja na idadi, uzito na tarehe'],
    ['J’ai choisi la taille de ma bande (100–200)', 'I chose the size of my batch (100–200)', 'Nimechagua ukubwa wa kundi langu (100–200)'],
    ['J’ai noté les vrais prix des poussins et de l’aliment', 'I recorded the real prices of chicks and feed', 'Nimeandika bei za kweli za vifaranga na chakula'],
    ['J’ai calculé mon coût par poulet et mon prix minimum', 'I worked out my cost per chicken and my minimum price', 'Nimehesabu gharama yangu kwa kuku mmoja na bei yangu ya chini'],
    ['J’ai l’argent de l’aliment pour toute la bande', 'I have the money for feed for the whole batch', 'Nina pesa ya chakula kwa kundi zima'],
    ['J’ai planifié la bande dans l’application', 'I planned the batch in the app', 'Nimepanga kundi kwenye programu']
  ],
  quiz: [
    { q: ['Quelle taille pour une première bande ?', 'What size for a first batch?', 'Ukubwa gani kwa kundi la kwanza?'], a: [['10 poussins', '10 chicks', 'Vifaranga 10'], ['100 à 200 poussins', '100 to 200 chicks', 'Vifaranga 100 hadi 200'], ['1 000 poussins', '1,000 chicks', 'Vifaranga 1 000']], c: 1,
      why: ['Assez pour apprendre et gagner un peu, sans risquer tout son argent.', 'Enough to learn and earn a little, without risking all your money.', 'Inatosha kujifunza na kupata kidogo, bila kuhatarisha pesa yako yote.'] },
    { q: ['Comment calculer le coût par poulet ?', 'How do you work out the cost per chicken?', 'Unahesabuje gharama kwa kuku mmoja?'], a: [['Prix du poussin × 2', 'Chick price × 2', 'Bei ya kifaranga × 2'], ['Prix de l’aliment seulement', 'Feed price only', 'Bei ya chakula tu'], ['Toutes les dépenses ÷ poulets vendus', 'All costs ÷ chickens sold', 'Gharama zote ÷ kuku waliouzwa']], c: 2,
      why: ['On divise par les poulets **vendus**, pas par les poussins achetés, car certains meurent.', 'You divide by chickens **sold**, not chicks bought, because some die.', 'Unagawanya kwa kuku **waliouzwa**, si vifaranga walionunuliwa, kwa sababu wengine wanakufa.'] },
    { q: ['150 poussins et 7,6 % de pertes : environ combien de poulets à vendre ?', '150 chicks and 7.6% losses: about how many chickens to sell?', 'Vifaranga 150 na hasara ya 7,6%: karibu kuku wangapi wa kuuza?'], a: [['Environ 139', 'About 139', 'Karibu 139'], ['150', '150', '150'], ['Environ 100', 'About 100', 'Karibu 100']], c: 0,
      why: ['7,6 % de 150 ≈ 11 morts ; 150 − 11 = 139.', '7.6% of 150 ≈ 11 deaths; 150 − 11 = 139.', '7,6% ya 150 ≈ vifo 11; 150 − 11 = 139.'] },
    { q: ['Combien de temps le poulailler reste-t-il vide entre deux bandes dans l’application ?', 'How long does the house stay empty between two batches in the app?', 'Banda linakaa tupu muda gani kati ya makundi mawili kwenye programu?'], a: [['1 jour', '1 day', 'Siku 1'], ['14 jours', '14 days', 'Siku 14'], ['3 mois', '3 months', 'Miezi 3']], c: 1,
      why: ['Au moins 7 jours selon Ross ; l’application prévoit 14 jours pour plus de sécurité.', 'At least 7 days according to Ross; the app plans 14 days to be safer.', 'Angalau siku 7 kufuatana na Ross; programu inapanga siku 14 kwa usalama zaidi.'] },
    { q: ['Pourquoi acheter l’aliment de toute la bande d’avance ?', 'Why buy feed for the whole batch in advance?', 'Kwa nini kununua chakula cha kundi zima mapema?'], a: [['Parce que les frontières et les prix peuvent changer', 'Because borders and prices can change', 'Kwa sababu mipaka na bei vinaweza kubadilika'], ['Parce que l’aliment s’améliore avec le temps', 'Because feed gets better with time', 'Kwa sababu chakula kinakuwa bora kwa muda'], ['Ce n’est pas utile', 'It is not useful', 'Haina faida']], c: 0,
      why: ['L’aliment est surtout importé ; une fermeture de frontière peut le bloquer. Stockez-le au sec.', 'Feed is mostly imported; a border closure can block it. Store it dry.', 'Chakula kinatoka zaidi nchi za nje; kufungwa kwa mpaka kunaweza kukizuia. Kiweke mahali pakavu.'] }
  ],
  sources: [SRC.mopani, SRC.zm25, SRC.cobb, SRC.ross, SRC.rossHB, SRC.rossBio, SRC.rwPrice, SRC.tz24, SRC.bukavu26, SRC.border]
};

LESSONS[103] = {
  min: 9,
  goals: [
    ['Savoir d’où viennent les poussins et commander à temps', 'Know where chicks come from and order in time', 'Kujua vifaranga vinatoka wapi na kuagiza kwa wakati'],
    ['Reconnaître un bon poussin', 'Recognise a good chick', 'Kutambua kifaranga kizuri'],
    ['Transporter, compter et installer les poussins', 'Transport, count and settle the chicks', 'Kusafirisha, kuhesabu na kuweka vifaranga'],
    ['Avoir un plan B si la frontière ferme', 'Have a plan B if the border closes', 'Kuwa na mpango B mpaka ukifungwa']
  ],
  body: [
    { t: 'h', x: ['D’où viennent les poussins ?', 'Where do chicks come from?', 'Vifaranga vinatoka wapi?'] },
    { t: 'p', x: ['Les {{doc|poussins d’un jour}} sortent d’un {{hatchery|couvoir}}. Aucun couvoir n’a été trouvé à Bukavu, Goma ou Uvira. Les poussins sont surtout **importés de l’Ouganda ou du Rwanda**. Au Rwanda, le couvoir Uzima a vendu environ 5 millions de poussins en 2024. Le Burundi importe aussi des poussins (par exemple Sasso).',
      '{{doc|Day-old chicks}} come from a {{hatchery}}. No hatchery was found in Bukavu, Goma or Uvira. Chicks are mostly **imported from Uganda or Rwanda**. In Rwanda, the Uzima hatchery sold about 5 million chicks in 2024. Burundi also imports chicks (for example Sasso).',
      '{{doc|Vifaranga wa siku moja}} vinatoka kwenye {{hatchery|kiwanda cha kutotoa vifaranga}}. Hakuna kiwanda kilichopatikana Bukavu, Goma wala Uvira. Vifaranga vinaletwa **zaidi kutoka Uganda au Rwanda**. Rwanda, kiwanda cha Uzima kiliuza karibu vifaranga milioni 5 mwaka 2024. Burundi pia inaagiza vifaranga kutoka nje (kwa mfano Sasso).'] },
    { t: 'ul', x: [
      ['Achetez chez un fournisseur connu, qui travaille avec un couvoir sérieux. Demandez à d’autres éleveurs de qui ils sont contents.', 'Buy from a known supplier who works with a serious hatchery. Ask other farmers which supplier they are happy with.', 'Nunua kwa muuzaji anayejulikana, anayefanya kazi na kiwanda cha kuaminika. Waulize wafugaji wengine wanaridhika na muuzaji gani.'],
      ['Demandez la **race** (Cobb, Ross…) et la **date d’éclosion**.', 'Ask for the **breed** (Cobb, Ross…) and the **hatch date**.', 'Uliza **aina** (Cobb, Ross…) na **tarehe ya kutotolewa**.'],
      ['Demandez **quels vaccins ont été faits au couvoir** et un papier qui le prouve. Selon le manuel MSD, le vaccin {{newcastle|Newcastle}} est souvent donné au jour 1 au couvoir, mais les programmes varient.', 'Ask **which vaccines were given at the hatchery** and a paper that proves it. According to the MSD manual, the {{newcastle|Newcastle}} vaccine is often given on day 1 at the hatchery, but programmes vary.', 'Uliza **chanjo gani zimetolewa kiwandani** na karatasi inayothibitisha. Kufuatana na kitabu cha MSD, chanjo ya {{newcastle|Newcastle}} mara nyingi inatolewa siku ya 1 kiwandani, lakini mipango inatofautiana.']
    ] },
    { t: 'h', x: ['Commander à temps', 'Ordering in time', 'Kuagiza kwa wakati'] },
    { t: 'p', x: ['Les couvoirs produisent sur commande. **Commandez plusieurs semaines à l’avance** et confirmez la date quelques jours avant. Le poulailler doit être **propre, vide et chauffé 24 heures avant** l’arrivée : les poussins ne doivent jamais attendre.',
      'Hatcheries produce to order. **Order several weeks ahead** and confirm the date a few days before. The house must be **clean, empty and heated 24 hours before** arrival: chicks must never wait.',
      'Viwanda vinatotoa kwa oda. **Agiza wiki kadhaa kabla** na uthibitishe tarehe siku chache kabla. Banda lazima liwe **safi, tupu na lenye joto saa 24 kabla** vifaranga havijafika: vifaranga havipaswi kungoja kamwe.'] },
    { t: 'warn', x: ['Ne payez pas tout d’avance à un fournisseur inconnu. Payez de préférence par {{mobile_money|mobile money}} pour avoir une trace.', 'Do not pay everything in advance to an unknown supplier. Pay preferably by {{mobile_money}} so you have a record.', 'Usilipe kila kitu mapema kwa muuzaji usiyemjua. Afadhali ulipe kwa {{mobile_money|mobile money}} ili uwe na kumbukumbu.'] },
    { t: 'h', x: ['Reconnaître un bon poussin', 'Recognising a good chick', 'Kutambua kifaranga kizuri'] },
    { t: 'table', head: [['', '', ''], ['✅ Bon poussin', '✅ Good chick', '✅ Kifaranga kizuri'], ['❌ À refuser ou à signaler', '❌ To refuse or report', '❌ Kukataa au kuripoti']],
      rows: [
        [['{{navel|Nombril}}', '{{navel|Navel}}', '{{navel|Kitovu}}'], ['Sec et bien fermé', 'Dry and well closed', 'Kikavu na kimefungwa vizuri'], ['Mouillé, rouge, avec un fil ou une croûte noire', 'Wet, red, with a string or a black scab', 'Kibichi, chekundu, chenye uzi au ganda jeusi']],
        [['Pattes', 'Legs', 'Miguu'], ['Droites, brillantes, il tient bien debout', 'Straight, shiny, stands well', 'Iliyonyooka, inang’aa, kinasimama vizuri'], ['Tordues, sèches, il tombe', 'Crooked, dry, falls over', 'Iliyopinda, mikavu, kinaanguka']],
        [['Comportement', 'Behaviour', 'Tabia'], ['Actif, curieux, pépie doucement', 'Active, curious, chirps softly', 'Changamfu, kinadadisi, kinalia kwa utulivu'], ['Mou, endormi, cris de détresse', 'Floppy, sleepy, distress calls', 'Dhaifu, kinasinzia, kinalia kwa shida']],
        [['Yeux et duvet', 'Eyes and down', 'Macho na manyoya laini'], ['Yeux ronds et brillants, duvet sec', 'Round bright eyes, dry down', 'Macho ya mviringo yanayong’aa, manyoya makavu'], ['Yeux fermés, duvet collé', 'Closed eyes, stuck-together down', 'Macho yamefungwa, manyoya yamegandana']],
        [['{{vent|Cloaque}}', '{{vent|Vent}}', '{{vent|Tundu la nyuma}}'], ['Propre', 'Clean', 'Safi'], ['Sale, collé (diarrhée)', 'Dirty, pasted (diarrhoea)', 'Chafu, limeganda (kuhara)']],
        [['La boîte', 'The box', 'Sanduku'], ['Poussins de même taille ({{uniformity|homogénéité}})', 'Chicks of the same size ({{uniformity}})', 'Vifaranga wa ukubwa mmoja ({{uniformity|ulinganifu}})'], ['Grandes différences de taille', 'Big size differences', 'Tofauti kubwa za ukubwa']]
      ],
      note: ['Un poussin d’un jour pèse environ 44 g selon le guide Ross. Pesez 10 poussins pour voir.', 'A day-old chick weighs about 44 g according to the Ross guide. Weigh 10 chicks to check.', 'Kifaranga cha siku moja kina uzito wa karibu g 44 kufuatana na mwongozo wa Ross. Pima vifaranga 10 kuona.'] },
    { t: 'h', x: ['Le transport et l’arrivée', 'Transport and arrival', 'Usafiri na kufika'] },
    { t: 'anim', k: 'steps', items: [
      ['🌅', ['Transporter aux heures fraîches, boîtes aérées, jamais au soleil ni dans un coffre fermé', 'Transport in cool hours, airy boxes, never in the sun or a closed car boot', 'Safirisha wakati wa baridi, masanduku yenye hewa, kamwe si juani wala kwenye buti iliyofungwa']],
      ['🔢', ['Compter les poussins et les morts devant le livreur', 'Count the chicks and the dead in front of the deliverer', 'Hesabu vifaranga na waliokufa mbele ya aliyeleta']],
      ['🔥', ['Poser vite les poussins sous la chaleur déjà prête', 'Put the chicks quickly under the heat already ready', 'Weka vifaranga haraka chini ya joto lililokwisha andaliwa']],
      ['💧', ['Eau propre d’abord, puis aliment sur du papier', 'Clean water first, then feed on paper', 'Maji safi kwanza, kisha chakula juu ya karatasi']],
      ['👀', ['Après quelques heures, toucher le {{crop|jabot}} : il doit être plein', 'After a few hours, feel the {{crop}}: it should be full', 'Baada ya saa chache, gusa {{crop|gole}}: linapaswa kujaa']],
      ['📱', ['Enregistrer la bande dans l’application', 'Record the batch in the app', 'Andika kundi kwenye programu']]
    ], cap: ['Le jour de l’arrivée, étape par étape.', 'Arrival day, step by step.', 'Siku ya kufika, hatua kwa hatua.'] },
    { t: 'p', x: ['Selon le guide Ross, l’air doit être à environ **30 °C** dans le poulailler (ou 32 °C au bord de la zone chauffée) le premier jour, avec le sol à 28–30 °C. Mettez environ **40 g d’aliment par poussin** sur du papier qui couvre au moins 70 % du sol.',
      'According to the Ross guide, the air should be about **30 °C** in the house (or 32 °C at the edge of the heated area) on the first day, with the floor at 28–30 °C. Put about **40 g of feed per chick** on paper covering at least 70% of the floor.',
      'Kufuatana na mwongozo wa Ross, hewa inapaswa kuwa karibu **30 °C** ndani ya banda (au 32 °C pembeni ya eneo lenye joto) siku ya kwanza, na sakafu 28–30 °C. Weka karibu **g 40 za chakula kwa kila kifaranga** juu ya karatasi inayofunika angalau 70% ya sakafu.'] },
    { t: 'tip', x: ['Notez tout de suite le nombre reçu, les morts à l’arrivée et le prix payé. Si beaucoup de poussins sont faibles, prenez des photos et prévenez le fournisseur **le jour même**.', 'Record right away the number received, the dead on arrival and the price paid. If many chicks are weak, take photos and tell the supplier **the same day**.', 'Andika mara moja idadi uliyopokea, waliokufa wakati wa kufika na bei uliyolipa. Kama vifaranga wengi ni dhaifu, piga picha na umjulishe muuzaji **siku hiyo hiyo**.'] },
    { t: 'tool', href: '#/form/flock', x: ['🐣 Enregistrer une nouvelle bande', '🐣 Record a new batch', '🐣 Andika kundi jipya'] },
    { t: 'h', x: ['Le plan B', 'Plan B', 'Mpango B'] },
    { t: 'local', x: ['La frontière Bukavu–Rusizi a fermé brièvement en février 2025. En mai 2026, le Rwanda a fermé les passages avec la RDC à cause d’Ebola, et les commerçants de Bukavu ont parlé de pénuries ; de nouvelles restrictions sont arrivées en octobre 2026. **Ayez au moins deux fournisseurs** (par exemple un passant par le Rwanda, un autre par l’Ouganda ou le Burundi), demandez-leur avant chaque commande si les poussins peuvent passer, et **ne commandez les poussins qu’une fois l’aliment en stock**.',
      'The Bukavu–Rusizi border closed briefly in February 2025. In May 2026, Rwanda closed its crossings with the DRC because of Ebola, and Bukavu traders spoke of shortages; new restrictions came in October 2026. **Have at least two suppliers** (for example one going through Rwanda, another through Uganda or Burundi), ask them before each order whether chicks can cross, and **only order chicks once the feed is in stock**.',
      'Mpaka wa Bukavu–Rusizi ulifungwa kwa muda mfupi Februari 2025. Mei 2026, Rwanda ilifunga vivuko vyake na DRC kwa sababu ya Ebola, na wafanyabiashara wa Bukavu walisema kuna upungufu; vizuizi vipya vilikuja Oktoba 2026. **Kuwa na wauzaji wawili angalau** (kwa mfano mmoja anayepitia Rwanda, mwingine Uganda au Burundi), waulize kabla ya kila oda kama vifaranga vinaweza kupita, na **agiza vifaranga tu chakula kikiwa tayari ghalani**.'] },
    { t: 'p', x: ['Si les poussins n’arrivent pas, vous n’avez perdu que la préparation. C’est mieux que des poussins sans aliment. Une autre idée pour réduire le risque : les {{improved_breed|races améliorées}} comme Sasso ou Kuroiler, testées par l’ILRI dans plusieurs pays d’Afrique.',
      'If the chicks do not come, you have only lost the preparation. That is better than chicks without feed. Another idea to reduce risk: {{improved_breed|improved breeds}} like Sasso or Kuroiler, tested by ILRI in several African countries.',
      'Kama vifaranga havifiki, umepoteza maandalizi tu. Hiyo ni bora kuliko vifaranga bila chakula. Wazo lingine la kupunguza hatari: {{improved_breed|aina zilizoboreshwa}} kama Sasso au Kuroiler, zilizojaribiwa na ILRI katika nchi kadhaa za Afrika.'] }
  ],
  tips: [
    ['Préparez et chauffez le poulailler 24 heures avant l’arrivée.', 'Prepare and heat the house 24 hours before arrival.', 'Andaa na upashe joto banda saa 24 kabla vifaranga havijafika.'],
    ['Allez chercher les poussins tôt le matin ou en fin d’après-midi, aux heures fraîches.', 'Collect the chicks early in the morning or late in the afternoon, in the cool hours.', 'Chukua vifaranga asubuhi mapema au jioni, wakati wa baridi.'],
    ['Gardez le papier des vaccins faits au couvoir : il servira au plan de vaccination.', 'Keep the paper of the vaccines given at the hatchery: it will be used for the vaccination plan.', 'Hifadhi karatasi ya chanjo zilizotolewa kiwandani: itatumika kwa mpango wa chanjo.'],
    ['Gardez les numéros de deux fournisseurs dans l’application (Contacts).', 'Keep the numbers of two suppliers in the app (Contacts).', 'Hifadhi namba za wauzaji wawili kwenye programu (Mawasiliano).']
  ],
  mistakes: [
    ['Laisser les poussins dans les boîtes pendant qu’on finit de préparer le poulailler.', 'Leaving chicks in the boxes while you finish preparing the house.', 'Kuacha vifaranga kwenye masanduku wakati unamaliza kuandaa banda.'],
    ['Transporter les poussins au soleil de midi ou dans un coffre fermé.', 'Transporting chicks in the midday sun or in a closed car boot.', 'Kusafirisha vifaranga kwenye jua la mchana au kwenye buti iliyofungwa.'],
    ['Accepter la livraison sans compter ni regarder les poussins.', 'Accepting the delivery without counting or looking at the chicks.', 'Kupokea vifaranga bila kuhesabu wala kuwaangalia.'],
    ['Commander les poussins avant d’avoir l’aliment.', 'Ordering chicks before having the feed.', 'Kuagiza vifaranga kabla ya kuwa na chakula.']
  ],
  checklist: [
    ['J’ai choisi un fournisseur et noté un deuxième', 'I chose a supplier and noted a second one', 'Nimechagua muuzaji na nimeandika wa pili'],
    ['J’ai demandé la race, la date et les vaccins faits au couvoir', 'I asked for the breed, the date and the vaccines given at the hatchery', 'Nimeuliza aina, tarehe na chanjo zilizotolewa kiwandani'],
    ['L’aliment de démarrage est en stock', 'The starter feed is in stock', 'Chakula cha kuanzia kiko ghalani'],
    ['Le poulailler est propre et chauffé 24 heures avant', 'The house is clean and heated 24 hours before', 'Banda ni safi na lina joto saa 24 kabla'],
    ['J’ai compté et regardé les poussins à l’arrivée', 'I counted and checked the chicks on arrival', 'Nimehesabu na kuangalia vifaranga walipofika'],
    ['J’ai enregistré la bande dans l’application', 'I recorded the batch in the app', 'Nimeandika kundi kwenye programu']
  ],
  quiz: [
    { q: ['À quoi ressemble le nombril d’un bon poussin ?', 'What does a good chick’s navel look like?', 'Kitovu cha kifaranga kizuri kinaonekanaje?'], a: [['Rouge et mouillé', 'Red and wet', 'Chekundu na kibichi'], ['Avec un petit fil', 'With a little string', 'Chenye uzi mdogo'], ['Sec et bien fermé', 'Dry and well closed', 'Kikavu na kimefungwa vizuri']], c: 2,
      why: ['Un nombril mal fermé laisse entrer les microbes : ces poussins meurent plus souvent.', 'A badly closed navel lets germs in: these chicks die more often.', 'Kitovu kisichofungwa vizuri kinaruhusu vijidudu kuingia: vifaranga hawa wanakufa mara nyingi zaidi.'] },
    { q: ['Quand préparer et chauffer le poulailler ?', 'When should you prepare and heat the house?', 'Unapaswa kuandaa na kupasha joto banda lini?'], a: [['24 heures avant l’arrivée', '24 hours before arrival', 'Saa 24 kabla vifaranga havijafika'], ['Quand les poussins sont là', 'When the chicks are there', 'Vifaranga wakiwa wamefika'], ['Une semaine après', 'One week after', 'Wiki moja baadaye']], c: 0,
      why: ['Le sol et l’air doivent déjà être chauds : les poussins ne doivent jamais attendre.', 'The floor and air must already be warm: chicks must never wait.', 'Sakafu na hewa lazima viwe tayari na joto: vifaranga havipaswi kungoja kamwe.'] },
    { q: ['Que donner en premier aux poussins à l’arrivée ?', 'What should you give chicks first on arrival?', 'Uwape vifaranga nini kwanza wanapofika?'], a: [['Des médicaments', 'Medicine', 'Dawa'], ['De l’eau propre', 'Clean water', 'Maji safi'], ['Du maïs entier', 'Whole maize', 'Mahindi mazima']], c: 1,
      why: ['L’eau d’abord, puis l’aliment de démarrage sur du papier.', 'Water first, then starter feed on paper.', 'Maji kwanza, kisha chakula cha kuanzia juu ya karatasi.'] },
    { q: ['Pourquoi avoir deux fournisseurs ?', 'Why have two suppliers?', 'Kwa nini kuwa na wauzaji wawili?'], a: [['Parce que les frontières peuvent fermer', 'Because borders can close', 'Kwa sababu mipaka inaweza kufungwa'], ['Pour avoir deux races', 'To have two breeds', 'Ili kuwa na aina mbili'], ['Ce n’est pas utile', 'It is not useful', 'Haina faida']], c: 0,
      why: ['Les poussins sont importés ; en 2025 et 2026, la frontière avec le Rwanda a fermé.', 'Chicks are imported; in 2025 and 2026, the border with Rwanda closed.', 'Vifaranga vinaletwa kutoka nje; mwaka 2025 na 2026, mpaka na Rwanda ulifungwa.'] },
    { q: ['Combien d’aliment mettre sur le papier le premier jour, selon Ross ?', 'How much feed to put on the paper on the first day, according to Ross?', 'Chakula kiasi gani cha kuweka juu ya karatasi siku ya kwanza, kufuatana na Ross?'], a: [['4 g par poussin', '4 g per chick', 'g 4 kwa kifaranga'], ['Environ 40 g par poussin', 'About 40 g per chick', 'Karibu g 40 kwa kifaranga'], ['400 g par poussin', '400 g per chick', 'g 400 kwa kifaranga']], c: 1,
      why: ['Environ 40 g par poussin, sur du papier qui couvre au moins 70 % du sol.', 'About 40 g per chick, on paper covering at least 70% of the floor.', 'Karibu g 40 kwa kifaranga, juu ya karatasi inayofunika angalau 70% ya sakafu.'] }
  ],
  sources: [SRC.rossHB, SRC.msdVax, SRC.kenyaVax, SRC.bukavu26, SRC.border, SRC.ilri, SRC.cobb]
};
