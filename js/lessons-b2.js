/* Meat-chicken course modules 104–106. Every text is [français, English, Kiswahili]. */

LESSONS[104] = {
  min: 10,
  goals: [
    ['Choisir un poulailler adapté à l’altitude de Bukavu', 'Choose a house that suits Bukavu’s altitude', 'Kuchagua banda linalofaa kwa urefu wa Bukavu'],
    ['Savoir combien de poulets mettre par m²', 'Know how many chickens to keep per m²', 'Kujua kuku wangapi kwa kila m²'],
    ['Compter les mangeoires, abreuvoirs et le matériel de chauffage', 'Count the feeders, drinkers and heating equipment', 'Kuhesabu vyombo vya chakula, vyombo vya maji na vifaa vya joto'],
    ['Chauffer sans danger et protéger les oiseaux des rats et des voleurs', 'Heat safely and protect the birds from rats and thieves', 'Kupasha joto bila hatari na kulinda kuku dhidi ya panya na wezi']
  ],
  body: [
    { t: 'h', x: ['Un poulailler ouvert, mais bien fermé la nuit', 'An open-sided house, but well closed at night', 'Banda lililo wazi pembeni, lakini linalofungwa vizuri usiku'] },
    { t: 'p', x: ['Pour un petit élevage, le plus simple est un **poulailler à côtés ouverts** : un toit, des murets bas, du grillage, et des **rideaux** (bâches ou sacs) qu’on monte et descend. Le jour, les rideaux laissent sortir l’humidité et l’{{ammonia|ammoniac}}. La nuit, ils gardent la chaleur.',
      'For a small farm, the simplest choice is an **open-sided house**: a roof, low walls, wire mesh, and **curtains** (tarpaulins or sacks) that you roll up and down. By day, the curtains let out moisture and {{ammonia}}. At night, they keep the heat in.',
      'Kwa shamba dogo, njia rahisi ni **banda lililo wazi pembeni**: paa, kuta fupi, wavu wa chuma, na **mapazia** (turubai au magunia) unayoyapandisha na kuyashusha. Mchana, mapazia yanatoa unyevu na {{ammonia|amonia}}. Usiku, yanabakiza joto.'] },
    { t: 'local', x: ['Bukavu est à environ **1 500 m d’altitude**, avec des nuits fraîches (15–17 °C). Le manuel vétérinaire MSD dit qu’au-dessus de 900 m, l’élevage de poulets de chair est « peu satisfaisant » à cause de l’{{ascites|ascite}}, sauf si on ralentit la croissance. Le froid des 3 premières semaines augmente beaucoup ce risque. Votre poulailler doit donc être **chaud la nuit et aéré le jour, sans courants d’air** sur les oiseaux.',
      'Bukavu is at about **1,500 m altitude**, with cool nights (15–17 °C). The MSD Veterinary Manual says that above 900 m, raising meat chickens is “unsatisfactory” because of {{ascites}}, unless growth is slowed. Cold in the first 3 weeks raises this risk a lot. So your house must be **warm at night and airy by day, without draughts** on the birds.',
      'Bukavu iko karibu **mita 1 500 juu ya usawa wa bahari**, na usiku wa baridi (15–17 °C). Kitabu cha mifugo cha MSD kinasema kwamba juu ya mita 900, kufuga kuku wa nyama “si kuzuri” kwa sababu ya {{ascites|ugonjwa wa maji tumboni}}, isipokuwa ukuaji upunguzwe. Baridi ya wiki 3 za kwanza inaongeza sana hatari hii. Kwa hiyo banda lako lazima liwe **na joto usiku na hewa safi mchana, bila upepo mkali** juu ya kuku.'] },
    { t: 'ul', x: [
      ['**Toit** solide qui ne coule pas : un {{litter|litière}} mouillée rend les oiseaux malades.', 'A solid **roof** that does not leak: wet {{litter}} makes birds sick.', '**Paa** imara lisilovuja: {{litter|matandiko}} yaliyolowa yanaugua kuku.'],
      ['**Sol** en ciment ou en terre bien damée, un peu plus haut que le terrain autour, pour que l’eau de pluie n’entre pas.', 'A **floor** of cement or well-packed earth, a little higher than the ground around, so rain water does not come in.', '**Sakafu** ya saruji au udongo uliogandamizwa vizuri, juu kidogo kuliko ardhi inayozunguka, ili maji ya mvua yasiingie.'],
      ['**Rideaux** qu’on ouvre par le haut : l’air sort au-dessus des oiseaux, pas à leur hauteur.', '**Curtains** that open from the top: air goes out above the birds, not at their level.', '**Mapazia** yanayofunguka kutoka juu: hewa inatoka juu ya kuku, si kwenye usawa wao.'],
      ['Une **seule porte**, avec un {{footbath|pédiluve}} devant.', 'A **single door**, with a {{footbath}} in front of it.', '**Mlango mmoja tu**, na {{footbath|bafu la miguu}} mbele yake.']
    ] },
    { t: 'h', x: ['Combien d’oiseaux par m² ?', 'How many birds per m²?', 'Kuku wangapi kwa m²?'] },
    { t: 'p', x: ['Le guide Ross dit que, dans un poulailler ouvert sans contrôle du climat, il ne faut pas dépasser **20–25 kg de poids vif par m²** à la vente (16–18 kg/m² pendant la saison la plus chaude). Pour des poulets vendus vers 2 kg, cela fait environ **10 à 12 oiseaux par m² à la fin** (notre calcul). Les poussins semblent petits au début, mais **construisez pour la taille finale**.',
      'The Ross guide says that in an open-sided house without climate control, you should not go above **20–25 kg of live weight per m²** at selling time (16–18 kg/m² in the hottest season). For chickens sold at about 2 kg, that means about **10 to 12 birds per m² at the end** (our calculation). Chicks look small at first, but **build for the final size**.',
      'Mwongozo wa Ross unasema kwamba, katika banda lililo wazi bila kudhibiti hali ya hewa, usizidi **kilo 20–25 za uzito hai kwa m²** wakati wa kuuza (kilo 16–18/m² katika msimu wa joto zaidi). Kwa kuku wanaouzwa karibu kilo 2, ni karibu **kuku 10 hadi 12 kwa m² mwishoni** (hesabu yetu). Vifaranga wanaonekana wadogo mwanzoni, lakini **jenga kwa ukubwa wa mwisho**.'] },
    { t: 'table', head: [['Nombre de poulets', 'Number of chickens', 'Idadi ya kuku'], ['Surface à la fin (≈10/m²)', 'Floor space at the end (≈10/m²)', 'Nafasi mwishoni (≈10/m²)'], ['Exemple de taille', 'Example size', 'Mfano wa ukubwa']],
      rows: [
        ['100', '10 m²', ['2,5 m × 4 m', '2.5 m × 4 m', 'm 2.5 × m 4']],
        ['200', '20 m²', ['4 m × 5 m', '4 m × 5 m', 'm 4 × m 5']],
        ['300', '30 m²', ['5 m × 6 m', '5 m × 6 m', 'm 5 × m 6']]
      ],
      note: ['Notre calcul à partir du guide Ross (20 kg/m² pour des oiseaux de 2 kg). À l’altitude, restez plutôt en dessous qu’au-dessus.', 'Our calculation from the Ross guide (20 kg/m² for 2 kg birds). At altitude, stay below rather than above.', 'Hesabu yetu kutoka mwongozo wa Ross (kilo 20/m² kwa kuku wa kilo 2). Kwenye milima, baki chini badala ya juu.'] },
    { t: 'warn', x: ['Le guide Ross dit aussi : sans contrôle du climat, **ne faites pas grandir les poulets au-delà de 3 kg**. À Bukavu, avec le risque d’ascite, ne cherchez pas des oiseaux très lourds.', 'The Ross guide also says: without climate control, **do not grow chickens above 3 kg**. In Bukavu, with the ascites risk, do not chase very heavy birds.', 'Mwongozo wa Ross pia unasema: bila kudhibiti hali ya hewa, **usikuze kuku zaidi ya kilo 3**. Bukavu, kwa hatari ya ugonjwa wa maji tumboni, usitafute kuku wazito sana.'] },
    { t: 'h', x: ['Litière, mangeoires et abreuvoirs', 'Litter, feeders and drinkers', 'Matandiko, vyombo vya chakula na vyombo vya maji'] },
    { t: 'p', x: ['Mettez une {{litter|litière}} sèche et propre (copeaux de bois, balle de riz ou paille hachée) sur tout le sol. Elle garde les pattes au chaud et boit l’humidité des fientes. Retirez vite les plaques mouillées autour des abreuvoirs.',
      'Spread dry, clean {{litter}} (wood shavings, rice husks or chopped straw) over the whole floor. It keeps feet warm and soaks up moisture from droppings. Quickly remove wet patches around the drinkers.',
      'Tandaza {{litter|matandiko}} makavu na safi (vumbi la mbao, maganda ya mpunga au majani yaliyokatwa) sakafu yote. Yanaweka miguu na joto na kunyonya unyevu wa mavi. Ondoa haraka sehemu zilizolowa karibu na vyombo vya maji.'] },
    { t: 'table', head: [['Matériel', 'Equipment', 'Kifaa'], ['Guide Ross', 'Ross guide', 'Mwongozo wa Ross'], ['Pour 100 oiseaux (notre calcul)', 'For 100 birds (our calculation)', 'Kwa kuku 100 (hesabu yetu)']],
      rows: [
        [['Abreuvoirs cloche (démarrage)', 'Bell drinkers (brooding)', 'Vyombo vya maji vya kengele (mwanzo)'], ['8 pour 1 000 poussins', '8 per 1,000 chicks', '8 kwa vifaranga 1 000'], ['1 (2 c’est plus sûr)', '1 (2 is safer)', '1 (2 ni salama zaidi)']],
        [['Mini-abreuvoirs (démarrage)', 'Mini drinkers (brooding)', 'Vyombo vya maji vidogo (mwanzo)'], ['12 pour 1 000 poussins', '12 per 1,000 chicks', '12 kwa vifaranga 1 000'], ['2', '2', '2']],
        [['Tétines', 'Nipples', 'Chuchu'], ['10–12 oiseaux par tétine', '10–12 birds per nipple', 'Kuku 10–12 kwa chuchu moja'], ['9–10', '9–10', '9–10']],
        [['Mangeoire tube (38 cm)', 'Tube feeder (38 cm)', 'Chombo cha chakula cha bomba (sm 38)'], ['70 oiseaux par mangeoire', '70 birds per feeder', 'Kuku 70 kwa chombo kimoja'], ['2', '2', '2']],
        [['Assiettes', 'Pan feeders', 'Sahani za chakula'], ['45–80 oiseaux par assiette', '45–80 birds per pan', 'Kuku 45–80 kwa sahani moja'], ['2–3', '2–3', '2–3']]
      ],
      note: ['Arrondissez toujours vers le haut. Mieux vaut un peu trop de matériel que des oiseaux qui se battent pour manger.', 'Always round up. Better a little too much equipment than birds fighting to eat.', 'Daima ongeza juu. Afadhali vifaa vingi kidogo kuliko kuku wanaogombana kula.'] },
    { t: 'tip', x: ['Placez mangeoires et abreuvoirs **en alternance** dans tout le poulailler, pour qu’aucun oiseau n’ait à marcher loin. Montez-les petit à petit : le bord à la hauteur du dos des oiseaux.', 'Place feeders and drinkers **alternately** across the whole house, so no bird has to walk far. Raise them little by little: the rim at the height of the birds’ backs.', 'Weka vyombo vya chakula na vyombo vya maji **kwa kupishana** banda lote, ili kuku yeyote asitembee mbali. Vipandishe kidogo kidogo: ukingo kwenye usawa wa mgongo wa kuku.'] },
    { t: 'h', x: ['L’aire de démarrage et le chauffage', 'The brooding area and heating', 'Eneo la kulelea vifaranga na joto'] },
    { t: 'p', x: ['Les premiers jours, on ne chauffe pas tout le poulailler : on fait un {{spot_brooding|chauffage localisé}}. On ferme un petit coin avec une {{guard_ring|garde}} (carton, tôle fine ou natte) et on met la source de chaleur au milieu. Le guide Ross met 1 000 poussins sur 5 m × 5 m, soit **40 poussins par m² le premier jour**. Pour 100 poussins, cela fait environ 2,5 m² (notre calcul). On agrandit le cercle chaque jour ou deux.',
      'For the first days, you do not heat the whole house: you use {{spot_brooding}}. You close off a small corner with a {{guard_ring|chick guard}} (cardboard, thin metal sheet or a mat) and put the heat source in the middle. The Ross guide puts 1,000 chicks on 5 m × 5 m, that is **40 chicks per m² on day 1**. For 100 chicks, that is about 2.5 m² (our calculation). You make the circle bigger every day or two.',
      'Siku za kwanza, hupashi joto banda lote: unatumia {{spot_brooding|joto la sehemu moja}}. Unazungushia kona ndogo kwa {{guard_ring|kizuizi}} (kadibodi, bati jembamba au mkeka) na kuweka chanzo cha joto katikati. Mwongozo wa Ross unaweka vifaranga 1 000 kwenye m 5 × m 5, yaani **vifaranga 40 kwa m² siku ya kwanza**. Kwa vifaranga 100, ni karibu m² 2.5 (hesabu yetu). Unaongeza ukubwa wa duara kila siku moja au mbili.'] },
    { t: 'ul', x: [
      ['**Lampe électrique** : facile à régler, mais il faut du courant fiable. Ayez un plan B pour les coupures.', '**Electric lamp**: easy to adjust, but needs reliable power. Have a plan B for power cuts.', '**Taa ya umeme**: rahisi kurekebisha, lakini inahitaji umeme wa uhakika. Kuwa na mpango B kwa kukatika kwa umeme.'],
      ['**Brasero à charbon** (« brooder jiko » au Kenya) : bon marché, mais la chaleur est difficile à contrôler. Un vendeur kényan dit qu’il chauffe environ 300 poussins pendant 16 h avec 2 kg de charbon : **c’est l’annonce du vendeur**, pas une mesure.', '**Charcoal stove** (“brooder jiko” in Kenya): cheap, but the heat is hard to control. A Kenyan seller says it heats about 300 chicks for 16 h on 2 kg of charcoal: **this is the seller’s claim**, not a measurement.', '**Jiko la mkaa** (“brooder jiko” Kenya): bei nafuu, lakini joto lake ni gumu kudhibiti. Muuzaji mmoja wa Kenya anasema linapasha vifaranga karibu 300 kwa saa 16 kwa kilo 2 za mkaa: **hili ni dai la muuzaji**, si kipimo.'],
      ['Gardez toujours un **thermomètre** au niveau des poussins.', 'Always keep a **thermometer** at chick level.', 'Daima weka **kipimajoto** kwenye usawa wa vifaranga.']
    ] },
    { t: 'warn', x: ['Le charbon et le pétrole produisent du {{co|monoxyde de carbone}}, un gaz **invisible et sans odeur** qui tue les poussins… et les personnes. Le guide Ross demande moins de 10 ppm. **Ne fermez jamais** un brasero allumé dans une pièce close : laissez toujours une ouverture en haut, et ne dormez pas à côté.', 'Charcoal and kerosene produce {{co|carbon monoxide}}, a gas that is **invisible and has no smell**, which kills chicks… and people. The Ross guide asks for less than 10 ppm. **Never close up** a lit charcoal stove in a sealed room: always leave an opening at the top, and do not sleep next to it.', 'Mkaa na mafuta ya taa vinatoa {{co|kaboni monoksidi}}, gesi **isiyoonekana na isiyo na harufu** inayoua vifaranga… na watu. Mwongozo wa Ross unataka chini ya ppm 10. **Usifunge kamwe** jiko la mkaa linalowaka ndani ya chumba kilichofungwa: daima acha uwazi juu, na usilale karibu nalo.'] },
    { t: 'h', x: ['Rats, chiens et voleurs', 'Rats, dogs and thieves', 'Panya, mbwa na wezi'] },
    { t: 'p', x: ['Les rats mangent l’aliment, tuent les poussins et apportent des maladies. Le grillage doit être **fin et enterré** au pied des murs. Gardez l’aliment dans des fûts fermés, sur des palettes. Un poulet de 5 semaines a de la valeur : **fermez la porte à clé** et dormez près du poulailler si possible.',
      'Rats eat feed, kill chicks and bring disease. The wire mesh must be **fine and buried** at the foot of the walls. Keep feed in closed drums, on pallets. A 5-week-old chicken has value: **lock the door** and sleep near the house if you can.',
      'Panya wanakula chakula, wanaua vifaranga na kuleta magonjwa. Wavu lazima uwe **na matundu madogo na kuzikwa** chini ya kuta. Weka chakula kwenye mapipa yaliyofungwa, juu ya mbao. Kuku wa wiki 5 ana thamani: **funga mlango kwa kufuli** na lala karibu na banda kama unaweza.'] },
    { t: 'tool', href: '#/form/expense', x: ['🧾 Noter l’achat du matériel', '🧾 Record the equipment purchase', '🧾 Andika ununuzi wa vifaa'] }
  ],
  tips: [
    ['Construisez la taille du poulailler pour le **dernier jour** du lot, pas pour le premier.', 'Size the house for the **last day** of the batch, not the first.', 'Pima ukubwa wa banda kwa **siku ya mwisho** ya kundi, si ya kwanza.'],
    ['Testez le chauffage **la nuit avant** l’arrivée des poussins, avec le thermomètre.', 'Test the heating **the night before** the chicks arrive, with the thermometer.', 'Jaribu joto **usiku kabla** ya vifaranga kufika, ukitumia kipimajoto.'],
    ['Des rideaux qu’on ouvre **par le haut** aèrent sans mettre de courant d’air sur les oiseaux.', 'Curtains that open **from the top** let air out without putting a draught on the birds.', 'Mapazia yanayofunguka **kutoka juu** yanatoa hewa bila kuleta upepo mkali juu ya kuku.'],
    ['Gardez de la litière sèche en réserve, surtout en saison des pluies.', 'Keep a reserve of dry litter, especially in the rainy season.', 'Weka akiba ya matandiko makavu, hasa wakati wa mvua.']
  ],
  mistakes: [
    ['Mettre trop d’oiseaux : ils grandissent moins, la litière se mouille et les maladies arrivent.', 'Putting in too many birds: they grow less, the litter gets wet and disease comes.', 'Kuweka kuku wengi mno: wanakua kidogo, matandiko yanalowa na magonjwa yanakuja.'],
    ['Fermer tous les rideaux jour et nuit : l’ammoniac et l’humidité montent.', 'Closing all curtains day and night: ammonia and moisture build up.', 'Kufunga mapazia yote mchana na usiku: amonia na unyevu vinaongezeka.'],
    ['Laisser un brasero à charbon dans une pièce fermée.', 'Leaving a charcoal stove in a closed room.', 'Kuacha jiko la mkaa ndani ya chumba kilichofungwa.'],
    ['Trop peu de mangeoires : les petits oiseaux n’arrivent pas à manger et le lot devient inégal.', 'Too few feeders: small birds cannot get to eat and the batch becomes uneven.', 'Vyombo vya chakula vichache: kuku wadogo hawapati kula na kundi linakuwa lisilo sawa.']
  ],
  checklist: [
    ['J’ai mesuré mon poulailler et calculé combien d’oiseaux il peut garder (≈10/m² à la fin).', 'I measured my house and worked out how many birds it can hold (≈10/m² at the end).', 'Nimepima banda langu na kuhesabu kuku wangapi linaweza kubeba (≈10/m² mwishoni).'],
    ['Le toit ne coule pas et l’eau de pluie n’entre pas.', 'The roof does not leak and rain water does not come in.', 'Paa halivuji na maji ya mvua hayaingii.'],
    ['J’ai des rideaux que je peux ouvrir le jour et fermer la nuit.', 'I have curtains I can open by day and close at night.', 'Nina mapazia ninayoweza kufungua mchana na kufunga usiku.'],
    ['J’ai assez de mangeoires et d’abreuvoirs pour mon nombre d’oiseaux.', 'I have enough feeders and drinkers for my number of birds.', 'Nina vyombo vya chakula na vyombo vya maji vya kutosha kwa idadi ya kuku wangu.'],
    ['J’ai une garde, une source de chaleur, un thermomètre et un plan B.', 'I have a chick guard, a heat source, a thermometer and a plan B.', 'Nina kizuizi, chanzo cha joto, kipimajoto na mpango B.'],
    ['Le grillage est fin, la porte ferme à clé, l’aliment est dans des fûts fermés.', 'The mesh is fine, the door locks, the feed is in closed drums.', 'Wavu una matundu madogo, mlango unafungwa kwa kufuli, chakula kiko kwenye mapipa yaliyofungwa.']
  ],
  quiz: [
    { q: ['Dans un poulailler ouvert, combien de poulets de 2 kg par m² à la fin, environ ?', 'In an open-sided house, about how many 2 kg chickens per m² at the end?', 'Katika banda lililo wazi, kuku wangapi wa kilo 2 kwa m² mwishoni, takriban?'], a: [['10 à 12', '10 to 12', '10 hadi 12'], ['20 à 25', '20 to 25', '20 hadi 25'], ['40', '40', '40']], c: 0,
      why: ['Le guide Ross dit 20–25 kg par m² au maximum ; avec des oiseaux de 2 kg, cela fait 10 à 12 oiseaux.', 'The Ross guide says 20–25 kg per m² at most; with 2 kg birds that is 10 to 12 birds.', 'Mwongozo wa Ross unasema kilo 20–25 kwa m² zaidi; kwa kuku wa kilo 2 ni kuku 10 hadi 12.'] },
    { q: ['Pourquoi éviter les courants d’air froids à Bukavu ?', 'Why avoid cold draughts in Bukavu?', 'Kwa nini kuepuka upepo wa baridi Bukavu?'], a: [['Ils font pondre moins', 'They make birds lay less', 'Unapunguza utagaji'], ['Le froid augmente le risque d’ascite en altitude', 'Cold raises the risk of ascites at altitude', 'Baridi inaongeza hatari ya ugonjwa wa maji tumboni kwenye milima'], ['Ils abîment la litière', 'They spoil the litter', 'Unaharibu matandiko']], c: 1,
      why: ['Le manuel MSD lie le froid des premières semaines à l’ascite, surtout au-dessus de 900 m.', 'The MSD manual links cold in the first weeks to ascites, especially above 900 m.', 'Kitabu cha MSD kinahusisha baridi ya wiki za kwanza na ugonjwa wa maji tumboni, hasa juu ya mita 900.'] },
    { q: ['Le monoxyde de carbone d’un brasero…', 'Carbon monoxide from a charcoal stove…', 'Kaboni monoksidi ya jiko la mkaa…'], a: [['se sent très fort', 'has a strong smell', 'ina harufu kali'], ['ne gêne que les adultes', 'only harms adults', 'inadhuru watu wazima tu'], ['est invisible, sans odeur et peut tuer', 'is invisible, has no smell and can kill', 'haionekani, haina harufu na inaweza kuua']], c: 2,
      why: ['On ne le voit pas et on ne le sent pas : il faut toujours une ouverture en haut.', 'You cannot see or smell it: there must always be an opening at the top.', 'Huioni wala huinusi: lazima daima kuwe na uwazi juu.'] },
    { q: ['Une mangeoire tube de 38 cm suffit pour environ…', 'A 38 cm tube feeder is enough for about…', 'Chombo cha chakula cha bomba cha sm 38 kinatosha kwa kuku karibu…'], a: [['20 oiseaux', '20 birds', '20'], ['200 oiseaux', '200 birds', '200'], ['70 oiseaux', '70 birds', '70']], c: 2,
      why: ['C’est le chiffre du guide Ross. Arrondissez vers le haut.', 'That is the Ross guide figure. Round up.', 'Hiyo ni namba ya mwongozo wa Ross. Ongeza juu.'] }
  ],
  sources: [SRC.rossHB, SRC.msdAscites, SRC.upAscites, SRC.bukavu26]
};

LESSONS[105] = {
  min: 11,
  goals: [
    ['Préparer l’aire de démarrage avant l’arrivée des poussins', 'Prepare the brooding area before the chicks arrive', 'Kuandaa eneo la kulelea kabla vifaranga hawajafika'],
    ['Connaître la bonne température jour après jour', 'Know the right temperature day by day', 'Kujua joto sahihi siku kwa siku'],
    ['Lire le comportement des poussins', 'Read the chicks’ behaviour', 'Kusoma tabia ya vifaranga'],
    ['Suivre une routine simple chaque jour', 'Follow a simple routine every day', 'Kufuata utaratibu rahisi kila siku']
  ],
  body: [
    { t: 'h', x: ['Pourquoi les 14 premiers jours comptent tant', 'Why the first 14 days matter so much', 'Kwa nini siku 14 za kwanza ni muhimu sana'] },
    { t: 'p', x: ['Le {{brooding|démarrage}}, c’est la période où le poussin ne sait pas encore garder sa chaleur. Selon le guide Cobb, un poussin passe d’environ 40 g à **570 g en 14 jours**. Un poussin qui a froid ou faim pendant ces jours-là grandit mal pendant **tout le lot**.',
      '{{brooding|Brooding}} is the period when the chick cannot yet keep itself warm. According to the Cobb guide, a chick goes from about 40 g to **570 g in 14 days**. A chick that is cold or hungry during those days grows badly for **the whole batch**.',
      '{{brooding|Kulea vifaranga}} ni kipindi ambacho kifaranga bado hakiwezi kujipatia joto. Kufuatana na mwongozo wa Cobb, kifaranga kinatoka karibu g 40 hadi **g 570 kwa siku 14**. Kifaranga kinachoona baridi au njaa siku hizo kinakua vibaya **kundi lote**.'] },
    { t: 'local', x: ['À Bukavu, les nuits tombent à 15–17 °C. C’est **beaucoup trop froid** pour un poussin, qui a besoin de 30–32 °C le premier jour. Et à 1 500 m, le froid des 3 premières semaines augmente fortement le risque d’{{ascites|ascite}} (manuel MSD). La chaleur de nuit est donc **la tâche la plus importante** du démarrage.',
      'In Bukavu, nights drop to 15–17 °C. That is **far too cold** for a chick, which needs 30–32 °C on day 1. And at 1,500 m, cold in the first 3 weeks strongly raises the risk of {{ascites}} (MSD manual). Night heat is therefore **the most important job** of brooding.',
      'Bukavu, usiku joto linashuka hadi 15–17 °C. Hiyo ni **baridi mno** kwa kifaranga, kinachohitaji 30–32 °C siku ya kwanza. Na kwenye mita 1 500, baridi ya wiki 3 za kwanza inaongeza sana hatari ya {{ascites|ugonjwa wa maji tumboni}} (kitabu cha MSD). Kwa hiyo joto la usiku ni **kazi muhimu zaidi** ya kulea vifaranga.'] },
    { t: 'h', x: ['Préparer 24 heures avant', 'Prepare 24 hours before', 'Andaa saa 24 kabla'] },
    { t: 'anim', k: 'steps', items: [
      ['🧹', ['Poulailler lavé, désinfecté et sec', 'House washed, disinfected and dry', 'Banda limeoshwa, limeuawa vijidudu na ni kavu']],
      ['🛏️', ['Litière sèche et garde en place', 'Dry litter and chick guard in place', 'Matandiko makavu na kizuizi viko tayari']],
      ['🔥', ['Chauffage allumé la veille : sol et litière chauds', 'Heat on the day before: floor and litter warm', 'Joto limewashwa siku moja kabla: sakafu na matandiko yana joto']],
      ['💧', ['Abreuvoirs remplis quelques heures avant (eau tiède)', 'Drinkers filled a few hours before (water not cold)', 'Vyombo vya maji vimejazwa saa chache kabla (maji yasiyo ya baridi)']],
      ['📰', ['Papier au sol avec l’aliment démarrage', 'Paper on the floor with starter feed', 'Karatasi sakafuni na chakula cha kuanzia']],
      ['🌡️', ['Thermomètre à hauteur des poussins', 'Thermometer at chick height', 'Kipimajoto kwenye usawa wa vifaranga']]
    ], cap: ['Tout doit être prêt et chaud **avant** que les poussins arrivent.', 'Everything must be ready and warm **before** the chicks arrive.', 'Kila kitu lazima kiwe tayari na chenye joto **kabla** vifaranga hawajafika.'] },
    { t: 'p', x: ['Le guide Ross demande, à l’arrivée : air à 30 °C (ou 32 °C au bord de la source de chaleur), **sol et litière à 28–30 °C**, et une humidité de 60–70 %. Un sol froid refroidit le ventre du poussin, même si l’air est chaud.',
      'The Ross guide asks, on arrival: air at 30 °C (or 32 °C at the edge of the heat source), **floor and litter at 28–30 °C**, and 60–70% humidity. A cold floor chills the chick’s belly, even if the air is warm.',
      'Mwongozo wa Ross unataka, vifaranga wanapofika: hewa ya 30 °C (au 32 °C kwenye ukingo wa chanzo cha joto), **sakafu na matandiko 28–30 °C**, na unyevu wa 60–70%. Sakafu ya baridi inapoza tumbo la kifaranga, hata kama hewa ina joto.'] },
    { t: 'h', x: ['La bonne température', 'The right temperature', 'Joto sahihi'] },
    { t: 'anim', k: 'btemp', cap: ['La chaleur baisse un peu chaque jour ou deux, jusqu’à environ 20 °C vers 4 semaines.', 'The heat goes down a little every day or two, to about 20 °C at around 4 weeks.', 'Joto linashuka kidogo kila siku moja au mbili, hadi karibu 20 °C karibu wiki 4.'] },
    { t: 'table', head: [['Âge (environ)', 'Age (approx.)', 'Umri (takriban)'], ['Poids du poussin', 'Chick weight', 'Uzito wa kifaranga'], ['Air du poulailler', 'House air', 'Hewa ya banda'], ['Bord de la source de chaleur', 'Edge of heat source', 'Ukingo wa chanzo cha joto']],
      rows: [
        [['Jour 1', 'Day 1', 'Siku 1'], '44 g', '30 °C', '32 °C'],
        [['Jours 2–3', 'Days 2–3', 'Siku 2–3'], '100 g', '28 °C', '30 °C'],
        [['Jour 6', 'Day 6', 'Siku 6'], '180 g', '27 °C', '28 °C'],
        [['Jours 11–12', 'Days 11–12', 'Siku 11–12'], '425 g', '25 °C', '26 °C'],
        [['Jour 21', 'Day 21', 'Siku 21'], '1 015 g', '22 °C', '23 °C'],
        [['Dès le jour 27', 'From day 27', 'Kuanzia siku 27'], '—', '20 °C', '—']
      ],
      note: ['Guide Ross 2025 (le guide donne la température selon le poids ; les âges sont approximatifs). Ce sont des conditions idéales : **regardez toujours les poussins**.', 'Ross guide 2025 (the guide gives temperature by weight; the ages are approximate). These are ideal conditions: **always watch the chicks**.', 'Mwongozo wa Ross 2025 (mwongozo unatoa joto kufuatana na uzito; umri ni wa takriban). Haya ni mazingira bora: **daima angalia vifaranga**.'] },
    { t: 'h', x: ['Lire le comportement des poussins', 'Reading chick behaviour', 'Kusoma tabia ya vifaranga'] },
    { t: 'anim', k: 'brooder', cap: ['Les poussins sont le meilleur thermomètre : regardez comment ils se répartissent.', 'Chicks are the best thermometer: look at how they spread out.', 'Vifaranga ni kipimajoto bora: angalia jinsi wanavyojitawanya.'] },
    { t: 'ul', x: [
      ['**Trop froid** : serrés sous la chaleur, cris aigus. → Ajoutez de la chaleur, fermez les rideaux.', '**Too cold**: crowded under the heat, loud distress calls. → Add heat, close the curtains.', '**Baridi mno**: wamejibana chini ya joto, wanalia kwa sauti kubwa. → Ongeza joto, funga mapazia.'],
      ['**Trop chaud** : loin de la chaleur, silencieux, bec ouvert, ailes et têtes tombantes. → Montez la lampe ou réduisez le feu.', '**Too hot**: away from the heat, silent, panting, wings and heads drooping. → Raise the lamp or lower the fire.', '**Joto mno**: wako mbali na joto, kimya, wanahema, mabawa na vichwa vimelegea. → Pandisha taa au punguza moto.'],
      ['**Courant d’air** : tous serrés d’un seul côté. → Cherchez le trou et bouchez-le.', '**Draught**: all huddled on one side. → Find the gap and block it.', '**Upepo mkali**: wote wamejibana upande mmoja. → Tafuta tundu na uliziba.'],
      ['**Bien** : répartis partout, ils mangent, boivent, dorment et font des petits bruits calmes.', '**Right**: spread everywhere, eating, drinking, sleeping and making soft, content sounds.', '**Sawa**: wametawanyika kila mahali, wanakula, wanakunywa, wanalala na wanatoa sauti za utulivu.']
    ] },
    { t: 'h', x: ['Première eau, premier aliment', 'First water, first feed', 'Maji ya kwanza, chakula cha kwanza'] },
    { t: 'p', x: ['Posez les poussins doucement près de l’eau et de l’aliment. **L’eau d’abord** : trempez le bec de quelques poussins, les autres suivent. Le guide Ross conseille environ **40 g d’aliment par poussin sur du papier** couvrant au moins 70 % du sol de l’aire de démarrage : le bruit des pattes sur le papier les attire.',
      'Put the chicks down gently near water and feed. **Water first**: dip the beak of a few chicks, the others follow. The Ross guide advises about **40 g of feed per chick on paper** covering at least 70% of the brooding floor: the sound of feet on the paper draws them in.',
      'Weka vifaranga taratibu karibu na maji na chakula. **Maji kwanza**: chovya mdomo wa vifaranga wachache, wengine watafuata. Mwongozo wa Ross unashauri karibu **g 40 za chakula kwa kila kifaranga juu ya karatasi** inayofunika angalau 70% ya sakafu ya eneo la kulelea: sauti ya miguu kwenye karatasi inawavutia.'] },
    { t: 'tip', x: ['Le lendemain matin, touchez doucement le {{crop|jabot}} (à la base du cou) de quelques poussins. **Plein et mou** = ils ont trouvé l’eau et l’aliment. Vide ou dur = il y a un problème d’eau, d’aliment ou de chaleur.', 'The next morning, gently feel the {{crop}} (at the base of the neck) of a few chicks. **Full and soft** = they found water and feed. Empty or hard = there is a problem with water, feed or heat.', 'Asubuhi inayofuata, gusa taratibu {{crop|gole}} (chini ya shingo) la vifaranga wachache. **Limejaa na laini** = wamepata maji na chakula. Tupu au gumu = kuna tatizo la maji, chakula au joto.'] },
    { t: 'h', x: ['La routine de chaque jour', 'The daily routine', 'Utaratibu wa kila siku'] },
    { t: 'ol', x: [
      ['**Matin** : regardez la répartition des poussins avant d’entrer, lisez le thermomètre.', '**Morning**: look at how the chicks are spread before you go in, read the thermometer.', '**Asubuhi**: angalia jinsi vifaranga wametawanyika kabla ya kuingia, soma kipimajoto.'],
      ['Ramassez et comptez les morts ; notez-les dans l’application.', 'Pick up and count the dead; record them in the app.', 'Okota na hesabu waliokufa; andika kwenye app.'],
      ['Lavez et remplissez les abreuvoirs ; ajoutez de l’aliment.', 'Wash and fill the drinkers; add feed.', 'Osha na jaza vyombo vya maji; ongeza chakula.'],
      ['Retirez la litière mouillée ; agrandissez la garde si les poussins sont serrés.', 'Remove wet litter; widen the chick guard if the chicks are crowded.', 'Ondoa matandiko yaliyolowa; panua kizuizi kama vifaranga wamebanana.'],
      ['**Midi** : ouvrez un peu les rideaux par le haut si l’air sent l’ammoniac.', '**Midday**: open the curtains a little from the top if the air smells of ammonia.', '**Mchana**: fungua mapazia kidogo kutoka juu kama hewa ina harufu ya amonia.'],
      ['**Soir et nuit** : fermez les rideaux, vérifiez le chauffage et le combustible. Repassez avant de dormir.', '**Evening and night**: close the curtains, check the heater and fuel. Check again before you sleep.', '**Jioni na usiku**: funga mapazia, angalia joto na mafuta/mkaa. Pita tena kabla ya kulala.']
    ] },
    { t: 'warn', x: ['Plusieurs poussins morts en un jour, ou des poussins qui ne mangent pas ? N’attendez pas. Ouvrez l’aide rapide et appelez votre {{agrovet}} ou un vétérinaire. L’enquête de Bukavu montre que 93 % des éleveurs n’ont pas accès à un vétérinaire : **vos notes et vos yeux** sont la première défense.', 'Several chicks dead in one day, or chicks not eating? Do not wait. Open the quick help and call your {{agrovet}} or a vet. The Bukavu survey shows that 93% of farmers have no access to a vet: **your records and your eyes** are the first defence.', 'Vifaranga kadhaa wamekufa siku moja, au vifaranga hawali? Usisubiri. Fungua msaada wa haraka na mpigie {{agrovet}} wako au daktari wa mifugo. Utafiti wa Bukavu unaonyesha kwamba 93% ya wafugaji hawana daktari wa mifugo: **kumbukumbu zako na macho yako** ndio kinga ya kwanza.'] },
    { t: 'tool', href: '#/help/chicks', x: ['🆘 Aide rapide : problèmes de poussins', '🆘 Quick help: chick problems', '🆘 Msaada wa haraka: matatizo ya vifaranga'] },
    { t: 'tool', href: '#/form/death', x: ['⚠️ Noter des morts', '⚠️ Record deaths', '⚠️ Andika vifo'] }
  ],
  tips: [
    ['Allumez le chauffage **la veille** : le sol doit être chaud quand les poussins arrivent.', 'Turn on the heat **the day before**: the floor must be warm when the chicks arrive.', 'Washa joto **siku moja kabla**: sakafu lazima iwe na joto vifaranga wanapofika.'],
    ['Regardez les poussins **avant d’entrer** : quand vous entrez, ils changent de place.', 'Look at the chicks **before you go in**: when you enter, they move.', 'Angalia vifaranga **kabla ya kuingia**: ukiingia, wanabadilisha mahali.'],
    ['La nuit est le moment le plus dangereux à Bukavu : vérifiez le chauffage **avant de dormir**.', 'Night is the most dangerous time in Bukavu: check the heat **before you sleep**.', 'Usiku ndio wakati wa hatari zaidi Bukavu: angalia joto **kabla ya kulala**.'],
    ['Gardez du combustible en réserve pour au moins quelques nuits.', 'Keep a fuel reserve for at least a few nights.', 'Weka akiba ya mkaa au mafuta kwa angalau siku chache.']
  ],
  mistakes: [
    ['Allumer le chauffage seulement quand les poussins arrivent : le sol reste froid.', 'Turning on the heat only when the chicks arrive: the floor stays cold.', 'Kuwasha joto tu vifaranga wanapofika: sakafu inabaki baridi.'],
    ['Se fier seulement au thermomètre et ne pas regarder les poussins.', 'Trusting only the thermometer and not looking at the chicks.', 'Kuamini kipimajoto tu bila kuangalia vifaranga.'],
    ['Fermer complètement le poulailler avec un brasero : danger de monoxyde de carbone.', 'Closing the house completely with a charcoal stove: carbon monoxide danger.', 'Kufunga banda kabisa na jiko la mkaa: hatari ya kaboni monoksidi.'],
    ['Enlever le chauffage trop tôt parce que les journées sont chaudes, alors que les nuits sont froides.', 'Removing the heat too early because days are warm, while nights are cold.', 'Kuondoa joto mapema mno kwa sababu mchana kuna joto, wakati usiku kuna baridi.']
  ],
  checklist: [
    ['Chauffage allumé et testé 24 h avant l’arrivée.', 'Heat on and tested 24 h before arrival.', 'Joto limewashwa na kujaribiwa saa 24 kabla ya kufika.'],
    ['Thermomètre posé à hauteur des poussins.', 'Thermometer placed at chick height.', 'Kipimajoto kimewekwa kwenye usawa wa vifaranga.'],
    ['Eau et aliment sur papier prêts avant l’arrivée.', 'Water and feed on paper ready before arrival.', 'Maji na chakula juu ya karatasi viko tayari kabla ya kufika.'],
    ['Jabots vérifiés le lendemain matin.', 'Crops checked the next morning.', 'Magole yamekaguliwa asubuhi inayofuata.'],
    ['Répartition des poussins regardée matin, soir et nuit.', 'Chick spread checked morning, evening and night.', 'Mtawanyiko wa vifaranga umeangaliwa asubuhi, jioni na usiku.'],
    ['Morts notés chaque jour dans l’application.', 'Deaths recorded every day in the app.', 'Vifo vinaandikwa kila siku kwenye app.'],
    ['Réserve de combustible pour plusieurs nuits.', 'Fuel reserve for several nights.', 'Akiba ya mkaa au mafuta kwa siku kadhaa.']
  ],
  quiz: [
    { q: ['Le premier jour, l’air au bord de la source de chaleur doit être d’environ…', 'On day 1, the air at the edge of the heat source should be about…', 'Siku ya kwanza, hewa kwenye ukingo wa chanzo cha joto inapaswa kuwa karibu…'], a: [['20 °C', '20 °C', '20 °C'], ['32 °C', '32 °C', '32 °C'], ['40 °C', '40 °C', '40 °C']], c: 1,
      why: ['Guide Ross : 30 °C pour l’air du poulailler, 32 °C au bord de la source de chaleur.', 'Ross guide: 30 °C for the house air, 32 °C at the edge of the heat source.', 'Mwongozo wa Ross: 30 °C kwa hewa ya banda, 32 °C kwenye ukingo wa chanzo cha joto.'] },
    { q: ['Les poussins sont serrés sous la chaleur et crient fort. Ils ont…', 'The chicks are crowded under the heat and calling loudly. They are…', 'Vifaranga wamejibana chini ya joto na wanalia kwa sauti. Wana…'], a: [['froid', 'cold', 'baridi'], ['trop chaud', 'too hot', 'joto mno'], ['faim seulement', 'only hungry', 'njaa tu']], c: 0,
      why: ['Ils cherchent la chaleur : ajoutez du chauffage et cherchez les courants d’air.', 'They are looking for heat: add heat and look for draughts.', 'Wanatafuta joto: ongeza joto na tafuta upepo mkali.'] },
    { q: ['Le lendemain de l’arrivée, un jabot plein et mou veut dire…', 'The day after arrival, a full and soft crop means…', 'Siku baada ya kufika, gole lililojaa na laini linamaanisha…'], a: [['que le poussin est malade', 'the chick is sick', 'kifaranga ni mgonjwa'], ['qu’il faut changer d’aliment', 'you must change feed', 'lazima ubadilishe chakula'], ['que le poussin a trouvé l’eau et l’aliment', 'the chick found water and feed', 'kifaranga kimepata maji na chakula']], c: 2,
      why: ['C’est le signe que le démarrage se passe bien.', 'It is the sign that brooding is going well.', 'Ni dalili kwamba kulea vifaranga kunaenda vizuri.'] },
    { q: ['Pourquoi garder les poussins bien au chaud les 3 premières semaines à Bukavu ?', 'Why keep chicks well warm in the first 3 weeks in Bukavu?', 'Kwa nini kuweka vifaranga na joto la kutosha wiki 3 za kwanza Bukavu?'], a: [['Pour qu’ils mangent moins', 'So they eat less', 'Ili wale kidogo'], ['Pour réduire le risque d’ascite en altitude', 'To reduce the risk of ascites at altitude', 'Kupunguza hatari ya ugonjwa wa maji tumboni kwenye milima'], ['Pour qu’ils boivent moins', 'So they drink less', 'Ili wanywe kidogo']], c: 1,
      why: ['Le manuel MSD lie le froid des premières semaines à l’ascite, et Bukavu est à 1 500 m.', 'The MSD manual links cold in the first weeks to ascites, and Bukavu is at 1,500 m.', 'Kitabu cha MSD kinahusisha baridi ya wiki za kwanza na ugonjwa wa maji tumboni, na Bukavu iko mita 1 500.'] },
    { q: ['Combien d’aliment mettre sur le papier par poussin au début (guide Ross) ?', 'How much feed to put on the paper per chick at the start (Ross guide)?', 'Chakula kiasi gani kuweka juu ya karatasi kwa kila kifaranga mwanzoni (mwongozo wa Ross)?'], a: [['Environ 40 g', 'About 40 g', 'Karibu g 40'], ['Environ 400 g', 'About 400 g', 'Karibu g 400'], ['Rien le premier jour', 'Nothing on day 1', 'Hakuna siku ya kwanza']], c: 0,
      why: ['Environ 40 g par poussin, sur du papier qui couvre au moins 70 % du sol.', 'About 40 g per chick, on paper covering at least 70% of the floor.', 'Karibu g 40 kwa kila kifaranga, juu ya karatasi inayofunika angalau 70% ya sakafu.'] }
  ],
  sources: [SRC.rossHB, SRC.cobb, SRC.msdAscites, SRC.bukavu26]
};

LESSONS[106] = {
  min: 11,
  goals: [
    ['Connaître les 3 aliments : démarrage, croissance, finition', 'Know the 3 feeds: starter, grower, finisher', 'Kujua aina 3 za chakula: cha kuanzia, cha ukuaji, cha kumalizia'],
    ['Savoir combien d’aliment un poulet mange', 'Know how much feed a chicken eats', 'Kujua kuku anakula chakula kiasi gani'],
    ['Donner assez d’eau propre', 'Give enough clean water', 'Kutoa maji safi ya kutosha'],
    ['Stocker l’aliment et prévoir les achats', 'Store feed and plan purchases', 'Kuhifadhi chakula na kupanga manunuzi']
  ],
  body: [
    { t: 'h', x: ['Trois aliments pour trois âges', 'Three feeds for three ages', 'Vyakula vitatu kwa umri mitatu'] },
    { t: 'p', x: ['Un {{broiler|poulet de chair}} grandit très vite. Ses besoins changent : beaucoup de protéines au début, plus d’énergie à la fin. On utilise donc **trois aliments** l’un après l’autre. L’application suit ces phases pour vous.',
      'A {{broiler}} grows very fast. Its needs change: lots of protein at first, more energy at the end. So you use **three feeds**, one after the other. The app follows these phases for you.',
      '{{broiler|Kuku wa nyama}} anakua haraka sana. Mahitaji yake yanabadilika: protini nyingi mwanzoni, nishati zaidi mwishoni. Kwa hiyo unatumia **vyakula vitatu**, kimoja baada ya kingine. App inafuata vipindi hivi kwa ajili yako.'] },
    { t: 'anim', k: 'bphases', cap: ['Démarrage, croissance, finition : chaque aliment à son âge.', 'Starter, grower, finisher: each feed at its age.', 'Cha kuanzia, cha ukuaji, cha kumalizia: kila chakula kwa umri wake.'] },
    { t: 'table', head: [['Aliment', 'Feed', 'Chakula'], ['Âge', 'Age', 'Umri'], ['Protéines', 'Protein', 'Protini'], ['Forme', 'Form', 'Umbo']],
      rows: [
        [['{{starter|Démarrage}}', '{{starter|Starter}}', '{{starter|Cha kuanzia}}'], ['Jours 0–12', 'Days 0–12', 'Siku 0–12'], '21–22 %', ['Miettes', 'Crumble', 'Chembechembe']],
        [['{{grower_feed|Croissance}}', '{{grower_feed|Grower}}', '{{grower_feed|Cha ukuaji}}'], ['Jours 13–28', 'Days 13–28', 'Siku 13–28'], '19–20 %', ['Granulés', 'Pellets', 'Vidonge (pellets)']],
        [['{{finisher|Finition}}', '{{finisher|Finisher}}', '{{finisher|Cha kumalizia}}'], ['Dès le jour 29', 'From day 29', 'Kuanzia siku 29'], ['18–19 % puis 17–18 %', '18–19% then 17–18%', '18–19% kisha 17–18%'], ['Granulés', 'Pellets', 'Vidonge (pellets)']]
      ],
      note: ['Guide Cobb 2022 (Cobb a un « croissance 2 » de 29 à 39 jours et une finition dès 40 jours ; l’application les regroupe). Le guide Ross conseille des miettes tamisées les 10 premiers jours.', 'Cobb guide 2022 (Cobb has a “grower 2” from day 29 to 39 and a finisher from day 40; the app groups them). The Ross guide advises sieved crumble for the first 10 days.', 'Mwongozo wa Cobb 2022 (Cobb ina “ukuaji 2” kutoka siku 29 hadi 39 na cha kumalizia kuanzia siku 40; app inaviunganisha). Mwongozo wa Ross unashauri chembechembe zilizochujwa siku 10 za kwanza.'] },
    { t: 'warn', x: ['**Pas de changement brusque.** Passez d’un aliment à l’autre sur 2–3 jours en mélangeant l’ancien et le nouveau. Un changement soudain (ou une nouvelle marque d’un coup) peut faire baisser l’appétit et donner de la diarrhée.', '**No sudden changes.** Move from one feed to the next over 2–3 days by mixing old and new. A sudden change (or a new brand all at once) can lower appetite and cause diarrhoea.', '**Usibadilishe ghafla.** Hamia kutoka chakula kimoja hadi kingine kwa siku 2–3 ukichanganya cha zamani na kipya. Mabadiliko ya ghafla (au aina mpya ya chakula mara moja) yanaweza kupunguza hamu ya kula na kuleta kuhara.'] },
    { t: 'h', x: ['Combien d’aliment ?', 'How much feed?', 'Chakula kiasi gani?'] },
    { t: 'p', x: ['Les guides Cobb et Ross donnent ce qu’un poulet mange **au total** depuis son arrivée. Ce sont des chiffres de **conditions idéales** : dans une petite ferme, comptez plus.',
      'The Cobb and Ross guides give what a chicken eats **in total** since arrival. These are **ideal-condition** figures: on a small farm, expect more.',
      'Miongozo ya Cobb na Ross inatoa chakula ambacho kuku anakula **jumla** tangu kufika. Hizi ni namba za **mazingira bora**: katika shamba dogo, tarajia zaidi.'] },
    { t: 'table', head: [['Âge', 'Age', 'Umri'], ['Poids (Cobb / Ross)', 'Weight (Cobb / Ross)', 'Uzito (Cobb / Ross)'], ['Aliment total mangé (Cobb / Ross)', 'Total feed eaten (Cobb / Ross)', 'Jumla ya chakula kilicholiwa (Cobb / Ross)']],
      rows: [
        [['7 jours', '7 days', 'Siku 7'], '202 / 213 g', '180 / 166 g'],
        [['14 jours', '14 days', 'Siku 14'], '570 / 533 g', '588 / 535 g'],
        [['21 jours', '21 days', 'Siku 21'], '1 116 / 1 012 g', '1 320 / 1 155 g'],
        [['28 jours', '28 days', 'Siku 28'], '1 783 / 1 616 g', '2 359 / 2 051 g'],
        [['35 jours', '35 days', 'Siku 35'], '2 521 / 2 296 g', '3 635 / 3 211 g'],
        [['42 jours', '42 days', 'Siku 42'], '3 278 / 2 998 g', '5 100 / 4 586 g']
      ],
      note: ['Cobb 500 (2022) et Ross 308 (2022). Ross dit que c’est « ce qu’une bonne gestion peut atteindre ».', 'Cobb 500 (2022) and Ross 308 (2022). Ross says this is “what good management can achieve”.', 'Cobb 500 (2022) na Ross 308 (2022). Ross inasema hii ni “kile ambacho usimamizi mzuri unaweza kufikia”.'] },
    { t: 'p', x: ['L’{{fcr|indice de consommation}} dit combien de kg d’aliment il faut pour 1 kg de poulet. Selon les guides, il est d’environ **1,4 à 35 jours et 1,5–1,6 à 42 jours**. Dans les petites fermes, il est **souvent autour de 2** (estimation : aucune mesure trouvée pour la région). Exemple : un poulet de 2 kg × 2 = **environ 4 kg d’aliment**, donc 100 poulets ≈ 400 kg, soit 8 sacs de 50 kg (notre calcul).',
      'The {{fcr|feed conversion ratio (FCR)}} tells how many kg of feed you need for 1 kg of chicken. According to the guides, it is about **1.4 at 35 days and 1.5–1.6 at 42 days**. On small farms it is **often around 2** (estimate: no measurement found for the region). Example: a 2 kg chicken × 2 = **about 4 kg of feed**, so 100 chickens ≈ 400 kg, that is 8 bags of 50 kg (our calculation).',
      '{{fcr|Ubadilishaji wa chakula (FCR)}} kinaonyesha kilo ngapi za chakula zinahitajika kwa kilo 1 ya kuku. Kufuatana na miongozo, ni karibu **1.4 kwa siku 35 na 1.5–1.6 kwa siku 42**. Katika mashamba madogo ni **mara nyingi karibu 2** (makadirio: hakuna kipimo kilichopatikana kwa eneo hili). Mfano: kuku wa kilo 2 × 2 = **karibu kilo 4 za chakula**, kwa hiyo kuku 100 ≈ kilo 400, yaani magunia 8 ya kilo 50 (hesabu yetu).'] },
    { t: 'tip', x: ['L’aliment représente environ **70 % du coût** d’un poulet (étude de 86 éleveurs en Afrique du Sud). Chaque gramme gaspillé coûte. Ne remplissez les mangeoires qu’aux **deux tiers**, et réglez leur hauteur au dos des oiseaux.', 'Feed is about **70% of the cost** of a chicken (study of 86 farmers in South Africa). Every gram wasted costs money. Fill feeders only **two-thirds** full, and set their height at the birds’ backs.', 'Chakula ni karibu **70% ya gharama** ya kuku (utafiti wa wafugaji 86 Afrika Kusini). Kila gramu inayopotea inagharimu pesa. Jaza vyombo vya chakula **theluthi mbili** tu, na weka urefu wake kwenye usawa wa mgongo wa kuku.'] },
    { t: 'h', x: ['L’eau : le premier aliment', 'Water: the first nutrient', 'Maji: chakula cha kwanza'] },
    { t: 'p', x: ['Un poulet boit environ **1,6 à 1,8 litre d’eau par kg d’aliment** à 21 °C, et environ 6,5 % de plus par degré au-dessus (guide Ross). Cela fait à peu près **0,14 L par oiseau et par jour à 14 jours** et **0,33 L à 35 jours** (estimation). S’ils boivent moins que d’habitude, c’est souvent le **premier signe de maladie**.',
      'A chicken drinks about **1.6 to 1.8 litres of water per kg of feed** at 21 °C, and about 6.5% more for each degree above (Ross guide). That is roughly **0.14 L per bird per day at 14 days** and **0.33 L at 35 days** (estimate). If they drink less than usual, it is often the **first sign of disease**.',
      'Kuku anakunywa karibu **lita 1.6 hadi 1.8 za maji kwa kila kilo ya chakula** kwa 21 °C, na karibu 6.5% zaidi kwa kila nyuzi juu ya hapo (mwongozo wa Ross). Hiyo ni karibu **lita 0.14 kwa kuku kwa siku katika siku 14** na **lita 0.33 katika siku 35** (makadirio). Wakinywa kidogo kuliko kawaida, mara nyingi ni **dalili ya kwanza ya ugonjwa**.'] },
    { t: 'calc', k: 'bwater' },
    { t: 'ul', x: [
      ['**Lavez les abreuvoirs chaque jour** : la saleté et les fientes y font pousser les microbes.', '**Wash drinkers every day**: dirt and droppings grow germs in them.', '**Osha vyombo vya maji kila siku**: uchafu na mavi vinaotesha vijidudu ndani yake.'],
      ['Utilisez de l’eau **propre**, comme celle que vous boiriez vous-même.', 'Use **clean** water, like water you would drink yourself.', 'Tumia maji **safi**, kama maji ambayo wewe mwenyewe ungekunywa.'],
      ['Ne laissez **jamais** les abreuvoirs vides, même la nuit.', '**Never** leave drinkers empty, even at night.', '**Kamwe** usiache vyombo vya maji vitupu, hata usiku.'],
      ['Médicaments et vaccins dans l’eau : suivez **l’étiquette** et votre vétérinaire ou agrovet, et respectez le {{withdrawal|délai d’attente}}.', 'Medicines and vaccines in water: follow **the label** and your vet or agrovet, and respect the {{withdrawal|withdrawal period}}.', 'Dawa na chanjo kwenye maji: fuata **maelekezo ya kifurushi** na daktari wa mifugo au agrovet wako, na heshimu {{withdrawal|muda wa kusubiri}}.']
    ] },
    { t: 'h', x: ['Acheter, stocker et prévoir l’aliment', 'Buying, storing and planning feed', 'Kununua, kuhifadhi na kupanga chakula'] },
    { t: 'p', x: ['Achetez un aliment complet de marque connue chez un fournisseur sérieux. **Ne fabriquez pas votre propre mélange** sans formation : un aliment mal équilibré fait perdre plus d’argent qu’il n’en économise.',
      'Buy a complete feed of a known brand from a reliable supplier. **Do not make your own mix** without training: a badly balanced feed loses more money than it saves.',
      'Nunua chakula kamili cha aina inayojulikana kutoka kwa muuzaji anayeaminika. **Usitengeneze mchanganyiko wako mwenyewe** bila mafunzo: chakula kisicho na uwiano mzuri kinapoteza pesa zaidi kuliko kinavyookoa.'] },
    { t: 'ul', x: [
      ['Gardez les sacs **au sec, sur des palettes**, loin du mur, à l’abri des rats.', 'Keep bags **dry, on pallets**, away from the wall, safe from rats.', 'Weka magunia **mahali pakavu, juu ya mbao**, mbali na ukuta, salama dhidi ya panya.'],
      ['Regardez la **date** sur le sac et utilisez d’abord les plus anciens.', 'Check the **date** on the bag and use the oldest first.', 'Angalia **tarehe** kwenye gunia na tumia ya zamani kwanza.'],
      ['Aliment **moisi**, mouillé ou qui sent mauvais : ne le donnez pas.', '**Mouldy**, wet or bad-smelling feed: do not give it.', 'Chakula chenye **ukungu**, kilicholowa au chenye harufu mbaya: usikitoe.']
    ] },
    { t: 'local', x: ['L’enquête de Bukavu montre que l’aliment est **surtout importé**. Les frontières avec le Rwanda ont été fermées en février 2025 et en mai 2026 (Ebola), et les commerçants de Bukavu ont parlé de pénuries. Avant d’acheter les poussins, ayez **l’aliment démarrage et croissance en stock**, et notez les prix réels dans l’application. Nous n’avons pas trouvé de prix publié pour Bukavu. Au Rwanda voisin, l’aliment poulet de chair est passé de 760 à 860 RWF/kg en 2025.',
      'The Bukavu survey shows that feed is **mostly imported**. Borders with Rwanda were closed in February 2025 and May 2026 (Ebola), and Bukavu traders spoke of shortages. Before buying chicks, have **starter and grower feed in stock**, and record real prices in the app. We found no published price for Bukavu. In neighbouring Rwanda, broiler feed rose from 760 to 860 RWF/kg in 2025.',
      'Utafiti wa Bukavu unaonyesha kwamba chakula **kinaletwa zaidi kutoka nje**. Mipaka na Rwanda ilifungwa Februari 2025 na Mei 2026 (Ebola), na wafanyabiashara wa Bukavu walizungumza juu ya upungufu. Kabla ya kununua vifaranga, kuwa na **chakula cha kuanzia na cha ukuaji akiba**, na andika bei za kweli kwenye app. Hatukupata bei iliyochapishwa ya Bukavu. Huko Rwanda jirani, chakula cha kuku wa nyama kilipanda kutoka RWF 760 hadi 860/kg mwaka 2025.'] },
    { t: 'tool', href: '#/prices', x: ['🏷️ Noter le prix de l’aliment', '🏷️ Record the feed price', '🏷️ Andika bei ya chakula'] },
    { t: 'tool', href: '#/plan', x: ['📋 Calculer l’aliment de mon lot', '📋 Work out feed for my batch', '📋 Hesabu chakula cha kundi langu'] }
  ],
  tips: [
    ['Comptez environ **4 kg d’aliment par poulet** de 2 kg pour prévoir vos achats (estimation).', 'Count about **4 kg of feed per 2 kg chicken** to plan your purchases (estimate).', 'Hesabu karibu **kilo 4 za chakula kwa kuku wa kilo 2** kupanga manunuzi yako (makadirio).'],
    ['Changez d’aliment **progressivement** sur 2–3 jours.', 'Change feed **gradually** over 2–3 days.', 'Badilisha chakula **polepole** kwa siku 2–3.'],
    ['Notez chaque sac ouvert : l’application calcule votre indice de consommation.', 'Record each bag opened: the app works out your FCR.', 'Andika kila gunia unalofungua: app inahesabu FCR yako.'],
    ['Regardez l’eau **avant** l’aliment chaque matin.', 'Check water **before** feed every morning.', 'Angalia maji **kabla** ya chakula kila asubuhi.']
  ],
  mistakes: [
    ['Acheter les poussins avant d’avoir l’aliment en stock.', 'Buying chicks before having feed in stock.', 'Kununua vifaranga kabla ya kuwa na chakula akiba.'],
    ['Remplir les mangeoires à ras bord : beaucoup d’aliment tombe dans la litière.', 'Filling feeders to the brim: a lot of feed falls into the litter.', 'Kujaza vyombo vya chakula hadi juu: chakula kingi kinaanguka kwenye matandiko.'],
    ['Donner de l’aliment moisi « pour ne pas le perdre ».', 'Giving mouldy feed “so as not to waste it”.', 'Kutoa chakula chenye ukungu “ili kisipotee”.'],
    ['Laisser les abreuvoirs sales ou vides.', 'Leaving drinkers dirty or empty.', 'Kuacha vyombo vya maji vichafu au vitupu.']
  ],
  checklist: [
    ['J’ai calculé l’aliment pour mon lot (≈ 4 kg par poulet, estimation).', 'I worked out feed for my batch (≈ 4 kg per chicken, estimate).', 'Nimehesabu chakula cha kundi langu (≈ kilo 4 kwa kuku, makadirio).'],
    ['L’aliment démarrage et croissance est en stock avant les poussins.', 'Starter and grower feed is in stock before the chicks.', 'Chakula cha kuanzia na cha ukuaji kiko akiba kabla ya vifaranga.'],
    ['Les sacs sont au sec, sur des palettes, à l’abri des rats.', 'Bags are dry, on pallets, safe from rats.', 'Magunia yako pakavu, juu ya mbao, salama dhidi ya panya.'],
    ['Je change d’aliment progressivement aux bons âges.', 'I change feed gradually at the right ages.', 'Ninabadilisha chakula polepole kwa umri sahihi.'],
    ['Je lave et remplis les abreuvoirs chaque jour.', 'I wash and fill the drinkers every day.', 'Ninaosha na kujaza vyombo vya maji kila siku.'],
    ['J’ai noté le prix réel de l’aliment dans l’application.', 'I recorded the real feed price in the app.', 'Nimeandika bei ya kweli ya chakula kwenye app.']
  ],
  quiz: [
    { q: ['Quel aliment de 0 à 12 jours ?', 'Which feed from day 0 to 12?', 'Chakula gani kutoka siku 0 hadi 12?'], a: [['Finition en granulés', 'Finisher pellets', 'Cha kumalizia (vidonge)'], ['Aliment ponte', 'Layer feed', 'Chakula cha kutaga'], ['Démarrage en miettes', 'Starter crumble', 'Cha kuanzia (chembechembe)']], c: 2,
      why: ['Le démarrage a le plus de protéines (21–22 %) et des miettes faciles à avaler.', 'Starter has the most protein (21–22%) and crumbs that are easy to swallow.', 'Cha kuanzia kina protini nyingi zaidi (21–22%) na chembechembe rahisi kumeza.'] },
    { q: ['Dans une petite ferme, l’indice de consommation est souvent autour de…', 'On a small farm, FCR is often around…', 'Katika shamba dogo, FCR mara nyingi ni karibu…'], a: [['2 (estimation)', '2 (estimate)', '2 (makadirio)'], ['0,5', '0.5', '0.5'], ['5', '5', '5']], c: 0,
      why: ['Les guides donnent 1,4–1,6 en conditions idéales ; en petite ferme, c’est souvent plus.', 'Guides give 1.4–1.6 in ideal conditions; on a small farm it is often more.', 'Miongozo inatoa 1.4–1.6 katika mazingira bora; katika shamba dogo mara nyingi ni zaidi.'] },
    { q: ['Comment passer d’un aliment à l’autre ?', 'How do you move from one feed to the next?', 'Unahamia namna gani kutoka chakula kimoja hadi kingine?'], a: [['D’un coup, le jour exact', 'All at once, on the exact day', 'Mara moja, siku kamili'], ['En mélangeant sur 2–3 jours', 'By mixing over 2–3 days', 'Kwa kuchanganya kwa siku 2–3'], ['Après une journée sans aliment', 'After a day without feed', 'Baada ya siku moja bila chakula']], c: 1,
      why: ['Un changement brusque peut couper l’appétit et donner de la diarrhée.', 'A sudden change can cut appetite and cause diarrhoea.', 'Mabadiliko ya ghafla yanaweza kupunguza hamu ya kula na kuleta kuhara.'] },
    { q: ['Les poulets boivent moins que d’habitude. Cela peut être…', 'The chickens drink less than usual. It may be…', 'Kuku wanakunywa kidogo kuliko kawaida. Inaweza kuwa…'], a: [['un bon signe', 'a good sign', 'dalili nzuri'], ['sans importance', 'not important', 'si muhimu'], ['le premier signe de maladie', 'the first sign of disease', 'dalili ya kwanza ya ugonjwa']], c: 2,
      why: ['Vérifiez les abreuvoirs, puis regardez les oiseaux de près.', 'Check the drinkers, then look at the birds closely.', 'Kagua vyombo vya maji, kisha angalia kuku kwa karibu.'] },
    { q: ['Pourquoi avoir l’aliment en stock avant les poussins à Bukavu ?', 'Why have feed in stock before the chicks in Bukavu?', 'Kwa nini kuwa na chakula akiba kabla ya vifaranga Bukavu?'], a: [['Il est surtout importé et les frontières peuvent fermer', 'It is mostly imported and borders can close', 'Kinaletwa zaidi kutoka nje na mipaka inaweza kufungwa'], ['Il devient meilleur en vieillissant', 'It gets better with age', 'Kinakuwa bora kikizeeka'], ['Les poussins le préfèrent', 'Chicks prefer it', 'Vifaranga wanakipenda zaidi']], c: 0,
      why: ['Fermetures en 2025 et 2026 : un lot sans aliment est un lot perdu.', 'Closures in 2025 and 2026: a batch without feed is a lost batch.', 'Mipaka ilifungwa 2025 na 2026: kundi bila chakula ni kundi lililopotea.'] }
  ],
  sources: [SRC.cobb, SRC.ross, SRC.rossHB, SRC.mopani, SRC.bukavu26, SRC.rwPrice, SRC.border]
};
