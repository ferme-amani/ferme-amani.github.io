/* Course modules 6–8. Every text is [français, English]. */
SRC.alders = 'Alders R. & Spradbrow P. (2001). Controlling Newcastle disease in village chickens: a field manual. ACIAR Monograph 82.';
SRC.faoBio = 'FAO (2008). Biosecurity for highly pathogenic avian influenza: issues and options. FAO Animal Production and Health Paper 165.';
SRC.faoPDR = 'FAO (2013). Poultry Development Review. Rome: FAO.';
SRC.faoHpai = 'FAO. Sub-Saharan Africa HPAI situation updates (H5N8 reported in DRC and Uganda). fao.org/animal-health';

LESSONS[6] = {
  min: 10,
  goals: [
    ['Changer d’aliment au bon moment', 'Change feed at the right time', 'Badilisha chakula kwa wakati unaofaa'],
    ['Peser les poulettes et juger le lot', 'Weigh pullets and judge the flock', 'Pima uzito wa vijike na utathmini kundi'],
    ['Gérer la lumière pendant la croissance', 'Manage light while they grow', 'Simamia mwanga wakati wanakua'],
    ['Préparer le passage à la ponte', 'Prepare for the start of lay', 'Jitayarishe kwa mwanzo wa kutaga']
  ],
  body: [
    { t: 'h', x: ['Pourquoi cette période compte', 'Why this period matters', 'Kwa nini kipindi hiki ni muhimu'] },
    { t: 'p', x: ['De 6 à 18 semaines, la {{pullet|poulette}} construit son corps : os, muscles, et l’organe qui fera les œufs. Une poulette trop légère au début de la ponte pondra **moins** et plus petit pendant toute sa vie.',
      'From 6 to 18 weeks, the {{pullet}} builds her body: bones, muscles, and the organ that will make eggs. A pullet that is too light at the start of lay will lay **fewer** and smaller eggs all her life.',
      'Kuanzia wiki 6 hadi 18, {{pullet|kijike}} kinajenga mwili wake: mifupa, misuli, na kiungo kitakachotengeneza mayai. Kijike chenye uzito mdogo sana mwanzoni mwa kutaga kitataga mayai **machache** na madogo maisha yake yote.'] },
    { t: 'h', x: ['L’aliment', 'Feed', 'Chakula'] },
    { t: 'anim', k: 'feedstages', cap: ['Poussin → croissance → ponte. Les semaines exactes sont sur l’étiquette du sac ou dans le guide de la race.', 'Starter → grower → layer. Exact weeks are on the bag label or in the breed guide.', 'Vifaranga → ukuaji → kutaga. Wiki kamili ziko kwenye lebo ya gunia au kwenye mwongozo wa aina ya kuku.'] },
    { t: 'ul', x: [
      ['Vers 6–8 semaines : passez de l’{{starter|aliment poussin}} à l’{{grower_feed|aliment croissance}}. Mélangez les deux pendant 3–4 jours.', 'At about 6–8 weeks: change from {{starter|chick feed}} to {{grower_feed}}. Mix both for 3–4 days.', 'Karibu wiki 6–8: badilisha kutoka {{starter|chakula cha vifaranga}} kwenda {{grower_feed|chakula cha ukuaji}}. Changanya vyote viwili kwa siku 3–4.'],
      ['**Ne donnez pas d’aliment ponte trop tôt** : il est très riche en {{calcium}}, ce qui peut abîmer les reins des jeunes poulettes.', '**Do not give layer feed too early**: it is very rich in {{calcium}}, which can harm young pullets’ kidneys.', '**Usitoe chakula cha kutaga mapema sana**: kina {{calcium|kalsiamu}} nyingi sana, ambayo inaweza kuharibu figo za vijike wachanga.'],
      ['Passez à l’{{layer_feed|aliment ponte}} quand les premiers œufs arrivent (vers 18 semaines), ou à l’âge indiqué par le fabricant.', 'Change to {{layer_feed}} when the first eggs appear (around 18 weeks), or at the age the maker says.', 'Badilisha kwenda {{layer_feed|chakula cha kutaga}} mayai ya kwanza yanapoonekana (karibu wiki 18), au kwa umri anaosema mtengenezaji.']
    ] },
    { t: 'h', x: ['Peser chaque semaine', 'Weigh every week', 'Pima uzito kila wiki'] },
    { t: 'ol', x: [
      ['Chaque semaine, le même jour et à la même heure, attrapez **10 oiseaux au hasard** (pas seulement les plus faciles).', 'Every week, on the same day and time, catch **10 birds at random** (not just the easy ones).', 'Kila wiki, siku ileile na saa ileile, kamata **kuku 10 bila kuchagua** (si wale rahisi kukamata tu).'],
      ['Pesez-les avec une balance suspendue dans un sac.', 'Weigh them with a hanging scale in a bag.', 'Wapime ndani ya gunia kwa mizani inayoning’inia.'],
      ['Calculez la moyenne et comparez avec le guide de la race ou le tableau de votre fournisseur d’aliment.', 'Work out the average and compare it with the breed guide or your feed supplier’s chart.', 'Hesabu wastani na ulinganishe na mwongozo wa aina ya kuku au jedwali la muuzaji wako wa chakula.'],
      ['Comptez combien sont proches de la moyenne (± 10 %). C’est l’{{uniformity|homogénéité}}.', 'Count how many are close to the average (± 10%). That is {{uniformity}}.', 'Hesabu ni wangapi walio karibu na wastani (± 10 %). Huo ndio {{uniformity|usawa wa uzito}}.']
    ] },
    { t: 'anim', k: 'uniformity', cap: ['Un bon lot : au moins 8 oiseaux sur 10 près de la moyenne (objectif courant des guides : 80 % ou plus).', 'A good flock: at least 8 birds out of 10 near the average (common guide target: 80% or more).', 'Kundi zuri: angalau kuku 8 kati ya 10 karibu na wastani (lengo la kawaida la miongozo: 80 % au zaidi).'] },
    { t: 'p', x: ['Repère des guides : environ **1,4 à 1,5 kg vers 17–18 semaines** pour les races brunes. Si les oiseaux sont trop légers : plus de place aux mangeoires, vérifiez la qualité de l’aliment, cherchez des vers ou une maladie.',
      'Guide benchmark: about **1.4 to 1.5 kg at 17–18 weeks** for brown breeds. If birds are too light: more feeder space, check feed quality, look for worms or disease.',
      'Kipimo cha miongozo: karibu **1,4 hadi 1,5 kg kwenye wiki 17–18** kwa aina za kahawia. Ikiwa kuku ni wepesi sana: nafasi zaidi kwenye vyombo vya chakula, kagua ubora wa chakula, tafuta minyoo au ugonjwa.'] },
    { t: 'h', x: ['La lumière pendant la croissance', 'Light while growing', 'Mwanga wakati wa ukuaji'] },
    { t: 'p', x: ['Pendant la croissance, **n’augmentez pas** les heures de lumière : sinon les poulettes pondent trop tôt, des œufs trop petits. Près de l’équateur, le jour naturel (≈ 12 h) convient. On augmente la lumière seulement quand les poulettes ont le bon poids (le guide Hy-Line dit environ 1,35–1,40 kg).',
      'While growing, **do not increase** light hours: otherwise pullets lay too early, with eggs that are too small. Near the equator, natural daylight (≈ 12 h) is fine. Increase light only when pullets reach the right weight (the Hy-Line guide says about 1.35–1.40 kg).',
      'Wakati wa ukuaji, **usiongeze** masaa ya mwanga: la sivyo vijike wanataga mapema sana, mayai madogo sana. Karibu na ikweta, mwanga wa asili wa mchana (≈ 12 h) unatosha. Ongeza mwanga tu vijike wanapofikia uzito unaofaa (mwongozo wa Hy-Line unasema karibu 1,35–1,40 kg).'] },
    { t: 'h', x: ['Préparer la ponte (semaines 14–18)', 'Getting ready to lay (weeks 14–18)', 'Kujitayarisha kutaga (wiki 14–18)'] },
    { t: 'ul', x: [
      ['Installez les **perchoirs** tôt (dès 4–6 semaines) : les poules apprennent à dormir en hauteur, pas dans les nids.', 'Put up **perches** early (from 4–6 weeks): hens learn to sleep up high, not in the nests.', 'Weka **miti ya kulalia** mapema (kuanzia wiki 4–6): kuku wanajifunza kulala juu, si ndani ya viota.'],
      ['Mettez les **nids** en place vers 16 semaines, avant les premiers œufs.', 'Put **nests** in place around 16 weeks, before the first eggs.', 'Weka **viota** karibu wiki 16, kabla ya mayai ya kwanza.'],
      ['Si vous changez de poulailler, faites-le **avant 16–17 semaines**, en une seule fois, pour limiter le stress.', 'If you move them to another house, do it **before 16–17 weeks**, all at once, to limit stress.', 'Ukiwahamisha kwenda banda lingine, fanya hivyo **kabla ya wiki 16–17**, mara moja tu, ili kupunguza msongo.'],
      ['{{deworming|Déparasitage}} et vaccins selon le calendrier (onglet Santé).', '{{deworming|Deworming}} and vaccines according to the schedule (Health tab).', '{{deworming|Dawa ya minyoo}} na chanjo kufuatana na ratiba (kichupo cha Afya).']
    ] },
    { t: 'tool', href: '#/form/feeduse', x: ['🌽 Noter l’aliment donné aujourd’hui', '🌽 Record today’s feed', '🌽 Andika chakula kilichotolewa leo'] }
  ],
  tips: [
    ['Pesez toujours dans le même ordre et à la même heure (avant le repas du matin).', 'Always weigh in the same order and at the same time (before the morning feed).', 'Pima kila mara kwa mpangilio uleule na saa ileile (kabla ya chakula cha asubuhi).'],
    ['Mettez assez de mangeoires : quand elles sont trop peu, les plus faibles ne mangent pas.', 'Provide enough feeders: when there are too few, the weakest do not eat.', 'Weka vyombo vya chakula vya kutosha: vikiwa vichache, walio dhaifu hawali.']
  ],
  mistakes: [
    ['Donner de l’aliment ponte à des poulettes de 10 semaines.', 'Giving layer feed to 10-week-old pullets.', 'Kuwapa vijike wa wiki 10 chakula cha kutaga.'],
    ['Ajouter de la lumière à des poulettes trop légères.', 'Adding light to pullets that are too light.', 'Kuongeza mwanga kwa vijike wenye uzito mdogo sana.'],
    ['Ne jamais peser : on découvre le problème trop tard.', 'Never weighing: you find the problem too late.', 'Kutopima kamwe: unagundua tatizo umechelewa sana.']
  ],
  checklist: [
    ['J’ai une balance et je pèse 10 oiseaux par semaine', 'I have a scale and weigh 10 birds a week', 'Nina mizani na ninapima kuku 10 kila wiki'],
    ['J’ai changé l’aliment au bon âge', 'I changed feed at the right age', 'Nimebadilisha chakula kwa umri unaofaa'],
    ['Perchoirs et nids sont en place', 'Perches and nests are in place', 'Miti ya kulalia na viota viko mahali pake'],
    ['Je n’augmente pas la lumière avant le bon poids', 'I do not increase light before the right weight', 'Siongezi mwanga kabla ya uzito unaofaa']
  ],
  quiz: [
    { q: ['Pourquoi ne pas donner d’aliment ponte aux jeunes poulettes ?', 'Why not give layer feed to young pullets?', 'Kwa nini usiwape vijike wachanga chakula cha kutaga?'], a: [['Trop cher', 'Too expensive', 'Ni ghali sana'], ['Trop de calcium : risque pour les reins', 'Too much calcium: risk for the kidneys', 'Kalsiamu nyingi sana: hatari kwa figo'], ['Elles n’aiment pas le goût', 'They do not like the taste', 'Hawapendi ladha yake']], c: 1,
      why: ['L’aliment ponte est fait pour fabriquer des coquilles ; trop tôt, ce calcium fait du mal.', 'Layer feed is made for building shells; too early, that calcium does harm.', 'Chakula cha kutaga kimetengenezwa kujenga maganda ya mayai; kikitolewa mapema, kalsiamu hiyo inadhuru.'] },
    { q: ['Combien d’oiseaux peser chaque semaine ?', 'How many birds should you weigh each week?', 'Upime kuku wangapi kila wiki?'], a: [['1', '1', '1'], ['Environ 10, au hasard', 'About 10, at random', 'Karibu 10, bila kuchagua'], ['Tous', 'All of them', 'Wote']], c: 1,
      why: ['10 oiseaux au hasard donnent une bonne idée du lot.', '10 random birds give a good idea of the flock.', 'Kuku 10 bila kuchagua wanatoa picha nzuri ya kundi.'] },
    { q: ['Que veut dire « bonne homogénéité » ?', 'What does “good uniformity” mean?', 'Nini maana ya “usawa mzuri wa uzito”?'], a: [['Tous les oiseaux ont la même couleur', 'All birds are the same colour', 'Kuku wote wana rangi moja'], ['La plupart ont un poids proche de la moyenne', 'Most weigh close to the average', 'Wengi wana uzito karibu na wastani']], c: 1,
      why: ['Objectif courant : 80 % ou plus des oiseaux à ± 10 % de la moyenne.', 'Common target: 80% or more of birds within ± 10% of the average.', 'Lengo la kawaida: 80 % au zaidi ya kuku wawe ndani ya ± 10 % ya wastani.'] },
    { q: ['Pendant la croissance, la lumière doit…', 'While growing, light should…', 'Wakati wa ukuaji, mwanga unapaswa…'], a: [['Augmenter chaque semaine', 'Increase every week', 'Kuongezeka kila wiki'], ['Ne pas augmenter', 'Not increase', 'Kutoongezeka'], ['Durer 24 h', 'Last 24 h', 'Kudumu 24 h']], c: 1,
      why: ['Plus de lumière trop tôt = ponte trop tôt et petits œufs.', 'More light too early = laying too early and small eggs.', 'Mwanga zaidi mapema sana = kutaga mapema sana na mayai madogo.'] }
  ],
  sources: [SRC.hyline, SRC.lohmann, SRC.isa, SRC.fao2004]
};

LESSONS[7] = {
  min: 11,
  goals: [
    ['La courbe de ponte normale', 'The normal laying curve', 'Mchoro wa kawaida wa utagaji'],
    ['La lumière et le calcium', 'Light and calcium', 'Mwanga na kalsiamu'],
    ['Ramasser les œufs', 'Collecting eggs', 'Kukusanya mayai'],
    ['Reconnaître une poule qui pond', 'Recognise a hen that is laying', 'Kumtambua kuku anayetaga']
  ],
  body: [
    { t: 'h', x: ['La courbe de ponte', 'The laying curve', 'Mchoro wa utagaji'] },
    { t: 'anim', k: 'layingcurve', cap: ['Courbe approximative des guides des races (conditions idéales). La vôtre est dans Troupeau → votre lot.', 'Approximate curve from breed guides (ideal conditions). Yours is in Flock → your flock.', 'Mchoro wa takriban kutoka miongozo ya aina za kuku (hali bora kabisa). Wako uko kwenye Kundi → kundi lako.'] },
    { t: 'ul', x: [
      ['Les premiers œufs arrivent vers 18–19 semaines. Ils sont **petits** au début ; ils grossissent avec l’âge.', 'The first eggs come at about 18–19 weeks. They are **small** at first; they get bigger with age.', 'Mayai ya kwanza yanakuja karibu wiki 18–19. Ni **madogo** mwanzoni; yanakuwa makubwa kadiri umri unavyoongezeka.'],
      ['La ponte monte vite jusqu’au {{peak|pic}}, vers 25–30 semaines. Les guides donnent 94–97 % au pic, dans des conditions idéales.', 'Laying rises fast to the {{peak}}, around 25–30 weeks. Guides give 94–97% at peak, in ideal conditions.', 'Utagaji unapanda haraka hadi {{peak|kilele}}, karibu wiki 25–30. Miongozo inatoa 94–97 % kwenye kilele, katika hali bora kabisa.'],
      ['Ensuite elle baisse lentement, de peu chaque semaine.', 'Then it falls slowly, a little each week.', 'Kisha unashuka polepole, kidogo kila wiki.'],
      ['Une **chute brutale** n’est pas normale : voyez l’aide rapide.', 'A **sudden drop** is not normal: see quick help.', 'Kushuka **ghafla** si kawaida: tazama msaada wa haraka.']
    ] },
    { t: 'table', head: [['Guide', 'Guide', 'Mwongozo'], ['Œufs par poule (total)', 'Eggs per hen (total)', 'Mayai kwa kila kuku (jumla)']],
      rows: [
        ['Lohmann Brown-Classic', ['≈ 324 à 72 sem. ; ≈ 367 à 80 sem.', '≈ 324 by 72 wks; ≈ 367 by 80 wks', '≈ 324 kufikia wiki 72; ≈ 367 kufikia wiki 80']],
        ['Hy-Line Brown', ['≈ 408–421 à 90 sem.', '≈ 408–421 by 90 wks', '≈ 408–421 kufikia wiki 90']],
        ['ISA Brown', ['≈ 476 à 100 sem.', '≈ 476 by 100 wks', '≈ 476 kufikia wiki 100']]
      ],
      note: ['Chiffres des guides, en conditions idéales (bâtiments contrôlés). Dans une petite ferme, comptez nettement moins : votre application calcule votre vrai chiffre.', 'Guide figures, in ideal conditions (controlled houses). On a small farm, expect clearly less: your app calculates your real figure.', 'Takwimu za miongozo, katika hali bora kabisa (mabanda yanayodhibitiwa). Kwenye shamba dogo, tarajia chini sana kuliko hapo: programu yako inahesabu takwimu yako halisi.'] },
    { t: 'h', x: ['La lumière', 'Light', 'Mwanga'] },
    { t: 'anim', k: 'lightclock', cap: ['Exemple : lampe de 4 h à 6 h et de 18 h à 20 h = 16 h de lumière.', 'Example: lamp from 4 to 6 am and 6 to 8 pm = 16 h of light.', 'Mfano: taa kuanzia 4 h hadi 6 h na kuanzia 18 h hadi 20 h = 16 h za mwanga.'] },
    { t: 'ul', x: [
      ['Quand les poulettes ont le bon poids, ajoutez la lumière **petit à petit** (environ 30 min à 1 h par semaine) jusqu’à **16 h**.', 'When pullets reach the right weight, add light **step by step** (about 30 min to 1 h a week) up to **16 h**.', 'Vijike wanapofikia uzito unaofaa, ongeza mwanga **kidogo kidogo** (karibu 30 min hadi 1 h kwa wiki) hadi **16 h**.'],
      ['Allumez et éteignez **aux mêmes heures** chaque jour. Une minuterie aide beaucoup.', 'Switch on and off **at the same times** every day. A timer helps a lot.', 'Washa na uzime **saa zilezile** kila siku. Kipima muda (timer) kinasaidia sana.'],
      ['**Jamais** moins de lumière pendant la ponte, jamais 24 h.', '**Never** less light during lay, never 24 h.', '**Kamwe** usipunguze mwanga wakati wa kutaga, na kamwe usiweke 24 h.'],
      ['Une petite ampoule suffit (lumière assez forte pour lire un journal à hauteur des poules).', 'A small bulb is enough (light strong enough to read a newspaper at hen height).', 'Balbu ndogo inatosha (mwanga wenye nguvu ya kutosha kusoma gazeti kwenye kimo cha kuku).']
    ] },
    { t: 'local', x: ['Avec les coupures fréquentes, un petit kit **solaire** avec batterie est souvent plus sûr que le réseau pour la lampe du matin.', 'With frequent power cuts, a small **solar** kit with a battery is often more reliable than the grid for the morning lamp.', 'Kwa sababu umeme unakatika mara kwa mara, kifaa kidogo cha **sola** chenye betri mara nyingi ni cha kuaminika zaidi kuliko umeme wa kawaida kwa taa ya asubuhi.'] },
    { t: 'h', x: ['Le calcium', 'Calcium', 'Kalsiamu'] },
    { t: 'p', x: ['Une coquille est faite de {{calcium}}. Une poule le prend dans l’**aliment ponte**. Beaucoup d’éleveurs ajoutent aussi des coquilles d’huîtres ou du calcaire en grains dans une petite mangeoire **l’après-midi** : la coquille se forme pendant la nuit.',
      'A shell is made of {{calcium}}. A hen takes it from **layer feed**. Many farmers also put oyster shell or limestone grit in a small feeder **in the afternoon**: the shell forms during the night.',
      'Ganda la yai limetengenezwa kwa {{calcium|kalsiamu}}. Kuku anaipata kwenye **chakula cha kutaga**. Wafugaji wengi pia wanaweka maganda ya chaza au chembechembe za chokaa katika chombo kidogo cha chakula **alasiri**: ganda linatengenezwa wakati wa usiku.'] },
    { t: 'h', x: ['Ramasser les œufs', 'Collecting eggs', 'Kukusanya mayai'] },
    { t: 'ul', x: [
      ['**3 fois par jour** (matin, midi, après-midi), plus souvent quand il fait chaud.', '**3 times a day** (morning, midday, afternoon), more often when hot.', '**Mara 3 kwa siku** (asubuhi, mchana, alasiri), mara nyingi zaidi kukiwa na joto.'],
      ['Mains propres, plateau ou panier propre.', 'Clean hands, clean tray or basket.', 'Mikono safi, trei au kikapu safi.'],
      ['Séparez tout de suite les œufs cassés, fêlés et sales.', 'Separate broken, cracked and dirty eggs at once.', 'Tenganisha mara moja mayai yaliyovunjika, yenye ufa na machafu.'],
      ['Notez le nombre dans l’application chaque jour.', 'Record the number in the app every day.', 'Andika idadi kwenye programu kila siku.']
    ] },
    { t: 'tool', href: '#/form/eggs', x: ['🥚 Noter les œufs d’aujourd’hui', '🥚 Record today’s eggs', '🥚 Andika mayai ya leo'] },
    { t: 'h', x: ['Poule qui pond ou poule qui ne pond pas ?', 'Laying hen or non-laying hen?', 'Kuku anayetaga au kuku asiyetaga?'] },
    { t: 'table', head: ['', ['🟢 Pond', '🟢 Laying', '🟢 Anataga'], ['🔴 Ne pond pas', '🔴 Not laying', '🔴 Hatagi']],
      rows: [
        [['{{comb|Crête}}', '{{comb}}', '{{comb|Kilemba}}'], ['Rouge vif, grande, douce', 'Bright red, large, soft', 'Nyekundu sana, kubwa, laini'], ['Pâle, petite, sèche', 'Pale, small, dry', 'Imefifia, ndogo, kavu']],
        [['{{vent|Cloaque}}', '{{vent}}', '{{vent|Tundu la nyuma}}'], ['Large, humide', 'Wide, moist', 'Pana, lenye unyevu'], ['Petit, sec', 'Small, dry', 'Dogo, kavu']],
        [['Os du bassin', 'Pelvic bones', 'Mifupa ya nyonga'], ['2–3 doigts d’écart', '2–3 fingers apart', 'Nafasi ya vidole 2–3'], ['1 doigt', '1 finger', 'Kidole 1']]
      ],
      note: ['Méthode simple utilisée dans les petits élevages pour trier les poules. Les poules qui ne pondent pas longtemps peuvent être vendues ({{culling|réforme}}).', 'A simple method used on small farms to sort hens. Hens that stop laying for a long time can be sold ({{culling}}).', 'Njia rahisi inayotumika kwenye mashamba madogo kuchagua kuku. Kuku wasiotaga kwa muda mrefu wanaweza kuuzwa ({{culling|kuondoa kuku}}).'] }
  ],
  tips: [
    ['Comparez chaque semaine votre courbe à celle du guide dans l’application.', 'Compare your curve with the guide curve in the app every week.', 'Linganisha mchoro wako na mchoro wa mwongozo kwenye programu kila wiki.'],
    ['Si vos poules pondent par terre, ramassez vite ces œufs et rendez les nids plus sombres et plus attirants.', 'If hens lay on the floor, pick those eggs up fast and make the nests darker and more attractive.', 'Kuku wakitaga sakafuni, okota mayai hayo haraka na ufanye viota viwe na giza zaidi na vivutie zaidi.']
  ],
  mistakes: [
    ['Éteindre la lampe pour économiser : la ponte chute.', 'Turning off the lamp to save money: laying drops.', 'Kuzima taa ili kuokoa pesa: utagaji unashuka.'],
    ['Laisser les œufs toute la journée dans les nids (casse, saleté, poules qui mangent les œufs).', 'Leaving eggs in the nests all day (breakage, dirt, egg-eating).', 'Kuacha mayai ndani ya viota siku nzima (kuvunjika, uchafu, kuku wanaokula mayai).'],
    ['Paniquer quand les premiers œufs sont petits : c’est normal.', 'Panicking when the first eggs are small: that is normal.', 'Kuogopa wakati mayai ya kwanza ni madogo: ni kawaida.']
  ],
  checklist: [
    ['La lampe et la minuterie marchent', 'The lamp and timer work', 'Taa na kipima muda vinafanya kazi'],
    ['Je donne 16 h de lumière au maximum, aux mêmes heures', 'I give at most 16 h of light, at the same times', 'Ninatoa mwanga wa 16 h kwa kiwango cha juu, saa zilezile'],
    ['Je ramasse les œufs 3 fois par jour', 'I collect eggs 3 times a day', 'Ninakusanya mayai mara 3 kwa siku'],
    ['Je note les œufs chaque jour dans l’application', 'I record eggs every day in the app', 'Ninaandika mayai kila siku kwenye programu'],
    ['Il y a du calcium en plus l’après-midi', 'There is extra calcium in the afternoon', 'Kuna kalsiamu ya ziada alasiri']
  ],
  quiz: [
    { q: ['Vers quel âge la ponte est-elle au plus haut ?', 'Around what age is laying highest?', 'Utagaji uko juu kabisa karibu na umri gani?'], a: [['10 semaines', '10 weeks', 'Wiki 10'], ['25–30 semaines', '25–30 weeks', 'Wiki 25–30'], ['80 semaines', '80 weeks', 'Wiki 80']], c: 1,
      why: ['Le pic arrive vers 25–30 semaines, puis la ponte baisse lentement.', 'The peak comes around 25–30 weeks, then laying slowly falls.', 'Kilele kinakuja karibu wiki 25–30, kisha utagaji unashuka polepole.'] },
    { q: ['Combien d’heures de lumière au maximum pendant la ponte ?', 'At most how many hours of light during lay?', 'Masaa mangapi ya mwanga kwa kiwango cha juu wakati wa kutaga?'], a: [['12', '12', '12'], ['16', '16', '16'], ['24', '24', '24']], c: 1,
      why: ['Environ 16 h, jamais 24 h, et jamais moins une fois la ponte commencée.', 'About 16 h, never 24 h, and never less once laying has started.', 'Karibu 16 h, kamwe 24 h, na kamwe chini ya hapo utagaji ukishaanza.'] },
    { q: ['Pourquoi donner le calcium en plus l’après-midi ?', 'Why give extra calcium in the afternoon?', 'Kwa nini kutoa kalsiamu ya ziada alasiri?'], a: [['La coquille se forme la nuit', 'The shell forms at night', 'Ganda linatengenezwa usiku'], ['Il fait plus chaud', 'It is hotter', 'Kuna joto zaidi'], ['C’est moins cher', 'It is cheaper', 'Ni bei nafuu zaidi']], c: 0,
      why: ['La poule fabrique la coquille pendant la nuit.', 'The hen builds the shell during the night.', 'Kuku anatengeneza ganda la yai wakati wa usiku.'] },
    { q: ['Une poule avec une crête pâle et sèche…', 'A hen with a pale, dry comb…', 'Kuku mwenye kilemba kilichofifia na kikavu…'], a: [['pond beaucoup', 'lays a lot', 'anataga sana'], ['ne pond probablement pas', 'is probably not laying', 'labda hatagi']], c: 1,
      why: ['Crête rouge vif = ponte ; pâle et sèche = pas de ponte (ou malade).', 'Bright red comb = laying; pale and dry = not laying (or sick).', 'Kilemba chekundu sana = anataga; kilichofifia na kikavu = hatagi (au ni mgonjwa).'] }
  ],
  sources: [SRC.isa, SRC.lohmann, SRC.hyline, SRC.fao2004]
};

LESSONS[8] = {
  min: 12,
  goals: [
    ['Le bon aliment à chaque âge', 'The right feed at each age', 'Chakula kinachofaa kwa kila umri'],
    ['Acheter l’aliment ou le mélanger soi-même ?', 'Buy feed or mix it yourself?', 'Kununua chakula au kukichanganya mwenyewe?'],
    ['Bien stocker et éviter l’aliment moisi', 'Store well and avoid mouldy feed', 'Kuhifadhi vizuri na kuepuka chakula chenye ukungu'],
    ['Ne pas gaspiller', 'Avoid waste', 'Kuepuka upotevu']
  ],
  body: [
    { t: 'h', x: ['Le bon aliment à chaque âge', 'The right feed at each age', 'Chakula kinachofaa kwa kila umri'] },
    { t: 'table', head: [['Aliment', 'Feed', 'Chakula'], ['Âge (environ)', 'Age (approx.)', 'Umri (takriban)'], ['Pourquoi', 'Why', 'Kwa nini']],
      rows: [
        [['{{starter|Poussin}} (miettes)', '{{starter}} (crumbs)', '{{starter|Cha vifaranga}} (vipande vidogo)'], ['0 – 6/8 sem.', '0 – 6/8 wks', 'wiki 0 – 6/8'], ['Le plus riche en protéines, pour grandir vite', 'Richest in protein, for fast growth', 'Chenye protini nyingi zaidi, kwa ukuaji wa haraka']],
        [['{{grower_feed|Croissance}}', '{{grower_feed|Grower}}', '{{grower_feed|Cha ukuaji}}'], ['6/8 – 16/18 sem.', '6/8 – 16/18 wks', 'wiki 6/8 – 16/18'], ['Construire le corps sans grossir', 'Build the body without getting fat', 'Kujenga mwili bila kunenepa']],
        [['{{layer_feed|Ponte}}', '{{layer_feed|Layer}}', '{{layer_feed|Cha kutaga}}'], ['Dès les premiers œufs', 'From the first eggs', 'Kuanzia mayai ya kwanza'], ['Beaucoup de calcium pour les coquilles', 'Lots of calcium for shells', 'Kalsiamu nyingi kwa maganda ya mayai']]
      ],
      note: ['Suivez les âges écrits sur le sac : ils changent un peu selon le fabricant. Certains vendent aussi un aliment « pré-ponte » pour 16–18 semaines.', 'Follow the ages written on the bag: they vary a little by maker. Some also sell a “pre-lay” feed for 16–18 weeks.', 'Fuata umri ulioandikwa kwenye gunia: unabadilika kidogo kulingana na mtengenezaji. Wengine pia wanauza chakula cha “kabla ya kutaga” kwa wiki 16–18.'] },
    { t: 'p', x: ['Les pondeuses mangent environ **105 à 115 g par jour** selon les guides. Pesez ce que vous donnez et notez-le : l’application calcule les grammes par poule et vous avertit si le stock baisse.',
      'Layers eat about **105 to 115 g a day** according to guides. Weigh what you give and record it: the app calculates grams per hen and warns you when stock is low.',
      'Kuku wa mayai wanakula karibu **105 hadi 115 g kwa siku** kulingana na miongozo. Pima unachotoa na ukiandike: programu inahesabu gramu kwa kila kuku na inakuonya akiba ikipungua.'] },
    { t: 'h', x: ['Acheter l’aliment complet ou mélanger ?', 'Buy complete feed or mix?', 'Kununua chakula kamili au kuchanganya?'] },
    { t: 'ul', x: [
      ['**Aliment complet** : on le donne tel quel. Plus simple et plus sûr pour débuter.', '**Complete feed**: give it as it is. Simpler and safer for a beginner.', '**Chakula kamili**: kinatolewa jinsi kilivyo. Rahisi zaidi na salama zaidi kwa anayeanza.'],
      ['**Concentré + maïs** : on mélange un concentré acheté avec du maïs moulu ou du son. Respectez **exactement** la proportion écrite sur le sac du concentré.', '**Concentrate + maize**: mix a bought concentrate with ground maize or bran. Follow **exactly** the ratio written on the concentrate bag.', '**Konsantre + mahindi**: changanya konsantre uliyonunua na unga wa mahindi au pumba. Fuata **kabisa** kipimo kilichoandikwa kwenye gunia la konsantre.'],
      ['**Formule maison complète** : moins chère parfois, mais il est facile de faire un aliment mal équilibré. Faites-vous aider par un nutritionniste ou un agronome.', '**Full home formula**: sometimes cheaper, but it is easy to make an unbalanced feed. Get help from a nutritionist or agronomist.', '**Mchanganyiko kamili wa nyumbani**: wakati mwingine ni bei nafuu, lakini ni rahisi kutengeneza chakula kisicho na uwiano mzuri. Omba msaada kwa mtaalamu wa lishe ya mifugo au mtaalamu wa kilimo (agronome).']
    ] },
    { t: 'h', x: ['Les ingrédients locaux', 'Local ingredients', 'Viungo vya hapa kwetu'] },
    { t: 'ul', x: [
      ['**Maïs, son de maïs** : énergie. Le maïs doit être **sec et sans moisissure**.', '**Maize, maize bran**: energy. Maize must be **dry and free of mould**.', '**Mahindi, pumba ya mahindi**: nguvu. Mahindi yanapaswa kuwa **makavu na bila ukungu**.'],
      ['**Soja** : protéines. Il doit être **grillé ou cuit** ; le soja cru gêne la digestion.', '**Soya**: protein. It must be **roasted or cooked**; raw soya hurts digestion.', '**Soya**: protini. Lazima **ikaangwe au ipikwe**; soya mbichi inaharibu usagaji wa chakula.'],
      ['**Poisson séché** (ndagala / sambaza) : protéines. Propre, sec, pas trop salé, pas pourri.', '**Dried fish** (ndagala / sambaza): protein. Clean, dry, not too salty, not rotten.', '**Samaki wakavu** (ndagala / sambaza): protini. Safi, wakavu, wasio na chumvi nyingi, wasiooza.'],
      ['**Tourteau de coton** : à limiter chez les pondeuses (il peut colorer le jaune).', '**Cottonseed cake**: limit it for layers (it can discolour the yolk).', '**Mashudu ya pamba**: punguza kwa kuku wa mayai (yanaweza kubadilisha rangi ya kiini cha yai).'],
      ['**Coquilles, calcaire** : calcium. Plus un prémix vitamines-minéraux et un peu de sel.', '**Shells, limestone**: calcium. Plus a vitamin-mineral premix and a little salt.', '**Maganda, chokaa**: kalsiamu. Pamoja na premix ya vitamini na madini, na chumvi kidogo.']
    ] },
    { t: 'local', x: ['À Bukavu, environ 90 % du concentré vient du Rwanda, d’Ouganda ou du Burundi (enquête 2026). Le maïs de Kabare et Walungu est moins cher juste après la récolte : achetez alors du maïs **bien sec**, si vous avez un bon magasin. Gardez toujours une réserve d’aliment.',
      'In Bukavu, about 90% of concentrate comes from Rwanda, Uganda or Burundi (2026 survey). Maize from Kabare and Walungu is cheaper just after harvest: buy **well-dried** maize then, if you have a good store. Always keep a feed reserve.',
      'Huku Bukavu, karibu 90 % ya konsantre inatoka Rwanda, Uganda au Burundi (uchunguzi wa 2026). Mahindi ya Kabare na Walungu ni bei nafuu mara tu baada ya mavuno: nunua wakati huo mahindi **makavu vizuri**, ikiwa una ghala nzuri. Kila mara weka akiba ya chakula.'] },
    { t: 'h', x: ['L’aliment moisi est un poison', 'Mouldy feed is poison', 'Chakula chenye ukungu ni sumu'] },
    { t: 'warn', x: ['Les moisissures du maïs et de l’aliment fabriquent des **aflatoxines** : elles abîment le foie, font baisser la ponte et peuvent tuer. Ne donnez **jamais** un aliment qui sent le moisi, qui a des grumeaux, des taches vertes, noires ou grises.',
      'Moulds on maize and feed make **aflatoxins**: they damage the liver, lower laying and can kill. **Never** feed anything that smells mouldy, has lumps, or green, black or grey patches.',
      'Ukungu kwenye mahindi na kwenye chakula hutengeneza **aflatoksini**: zinaharibu ini, zinapunguza utagaji na zinaweza kuua. **Kamwe** usitoe chakula kinachonuka ukungu, chenye mabonge, au madoa ya kijani, meusi au ya kijivu.'] },
    { t: 'h', x: ['Bien stocker', 'Storing well', 'Kuhifadhi vizuri'] },
    { t: 'ul', x: [
      ['Magasin sec, fermé, avec un bon toit.', 'A dry, closed store with a good roof.', 'Ghala kavu, lililofungwa, lenye paa zuri.'],
      ['Sacs sur des **palettes**, à 30 cm du mur.', 'Bags on **pallets**, 30 cm from the wall.', 'Magunia juu ya **mbao (palettes)**, 30 cm kutoka ukutani.'],
      ['Premier arrivé, premier utilisé. Utilisez l’aliment en un mois environ.', 'First in, first used. Use feed within about a month.', 'Kinachofika kwanza, kinatumika kwanza. Tumia chakula ndani ya mwezi mmoja hivi.'],
      ['Contre les rats : pièges, chat, et pas de trous.', 'Against rats: traps, a cat, and no holes.', 'Dhidi ya panya: mitego, paka, na pasiwe na mashimo.']
    ] },
    { t: 'h', x: ['Ne pas gaspiller', 'Avoid waste', 'Kuepuka upotevu'] },
    { t: 'ul', x: [
      ['Remplissez les mangeoires au **tiers ou à la moitié** seulement.', 'Fill feeders only **one-third to half** full.', 'Jaza vyombo vya chakula **theluthi moja hadi nusu** tu.'],
      ['Réglez la hauteur au niveau du **dos** des oiseaux.', 'Set the height at the level of the birds’ **backs**.', 'Weka kimo kwenye usawa wa **mgongo** wa kuku.'],
      ['Herbe, feuilles et restes propres : un peu, en plus, jamais à la place de l’aliment.', 'Grass, leaves and clean scraps: a little, as extra, never instead of feed.', 'Nyasi, majani na mabaki safi: kidogo, kama nyongeza, kamwe si badala ya chakula.']
    ] },
    { t: 'tool', href: '#/feed', x: ['🌽 Voir mon stock d’aliment', '🌽 See my feed stock', '🌽 Tazama akiba yangu ya chakula'] }
  ],
  tips: [
    ['Ouvrez et sentez chaque sac à l’achat. Refusez un sac humide ou qui sent le moisi.', 'Open and smell each bag when buying. Refuse a damp or mouldy-smelling bag.', 'Fungua na unuse kila gunia unaponunua. Kataa gunia lenye unyevu au linalonuka ukungu.'],
    ['Changez d’aliment progressivement (mélange sur 3–4 jours).', 'Change feed gradually (mix over 3–4 days).', 'Badilisha chakula polepole (changanya kwa siku 3–4).'],
    ['Notez le prix de chaque sac : l’application calcule le coût par œuf.', 'Record each bag’s price: the app calculates cost per egg.', 'Andika bei ya kila gunia: programu inahesabu gharama kwa kila yai.']
  ],
  mistakes: [
    ['Donner du maïs seul : il manque de protéines et de calcium.', 'Feeding maize alone: it lacks protein and calcium.', 'Kutoa mahindi peke yake: hayana protini na kalsiamu ya kutosha.'],
    ['Changer brusquement de marque.', 'Suddenly changing brand.', 'Kubadilisha chapa ya chakula ghafla.'],
    ['Acheter trop d’aliment d’un coup sans bon magasin.', 'Buying too much feed at once without a good store.', 'Kununua chakula kingi mno mara moja bila ghala nzuri.'],
    ['« Juste un peu » d’aliment moisi.', '“Just a little” mouldy feed.', '“Kidogo tu” cha chakula chenye ukungu.']
  ],
  checklist: [
    ['Je donne l’aliment adapté à l’âge', 'I give feed that suits the age', 'Ninatoa chakula kinachofaa umri'],
    ['Les sacs sont sur des palettes, au sec', 'Bags are on pallets, dry', 'Magunia yako juu ya mbao, mahali pakavu'],
    ['Je vérifie l’odeur et l’aspect de chaque sac', 'I check the smell and look of every bag', 'Ninakagua harufu na sura ya kila gunia'],
    ['Les mangeoires sont à la bonne hauteur, à moitié pleines', 'Feeders are at the right height, half full', 'Vyombo vya chakula viko kwenye kimo kinachofaa, vimejaa nusu'],
    ['Je note l’aliment donné chaque jour', 'I record feed given every day', 'Ninaandika chakula kilichotolewa kila siku']
  ],
  quiz: [
    { q: ['Combien une pondeuse mange-t-elle environ par jour ?', 'About how much does a layer eat per day?', 'Kuku wa mayai anakula karibu kiasi gani kwa siku?'], a: [['20 g', '20 g', '20 g'], ['105–115 g', '105–115 g', '105–115 g'], ['500 g', '500 g', '500 g']], c: 1,
      why: ['Les guides donnent environ 105 à 115 g par jour.', 'Guides give about 105 to 115 g per day.', 'Miongozo inatoa karibu 105 hadi 115 g kwa siku.'] },
    { q: ['Le soja doit être…', 'Soya must be…', 'Soya inapaswa kuwa…'], a: [['cru', 'raw', 'mbichi'], ['grillé ou cuit', 'roasted or cooked', 'imekaangwa au imepikwa']], c: 1,
      why: ['Le soja cru contient des substances qui gênent la digestion.', 'Raw soya contains substances that hurt digestion.', 'Soya mbichi ina vitu vinavyoharibu usagaji wa chakula.'] },
    { q: ['Un sac sent le moisi. Que faire ?', 'A bag smells mouldy. What do you do?', 'Gunia linanuka ukungu. Ufanye nini?'], a: [['Le mélanger avec du bon aliment', 'Mix it with good feed', 'Kulichanganya na chakula kizuri'], ['Ne pas le donner du tout', 'Not feed it at all', 'Kutolitoa kabisa'], ['Le donner aux poussins', 'Give it to the chicks', 'Kuwapa vifaranga']], c: 1,
      why: ['Les aflatoxines restent dangereuses même mélangées.', 'Aflatoxins stay dangerous even when mixed.', 'Aflatoksini zinabaki hatari hata zikichanganywa.'] },
    { q: ['Jusqu’où remplir une mangeoire ?', 'How full should a feeder be?', 'Chombo cha chakula kijazwe hadi wapi?'], a: [['Jusqu’au bord', 'To the brim', 'Hadi ukingoni'], ['Au tiers ou à la moitié', 'One-third to half', 'Theluthi moja hadi nusu']], c: 1,
      why: ['Une mangeoire trop pleine fait tomber l’aliment par terre.', 'An over-full feeder spills feed on the floor.', 'Chombo kilichojaa mno kinamwaga chakula chini.'] }
  ],
  sources: [SRC.isa, SRC.lohmann, SRC.hyline, SRC.fao2004, SRC.faoPDR, SRC.bukavu]
};
