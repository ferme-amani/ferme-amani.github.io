/* Quick help (emergencies). now = first hour, causes, then = next days, vet = when to call the vet.
   We never give drug doses here: medicines must come with advice from a vet or agrovet. */
var VET_BASIC = [
  ['Plusieurs oiseaux meurent en 1 à 2 jours', 'Several birds die within 1 to 2 days', 'Ndege kadhaa wanakufa ndani ya siku 1 hadi 2'],
  ['Les oiseaux toussent, ont la tête tordue ou des fientes vertes', 'Birds cough, have twisted necks or green droppings', 'Ndege wanakohoa, shingo zimepinda au mavi ni ya kijani'],
  ['Vous ne savez pas quoi faire : appeler tôt coûte moins cher que perdre le lot', 'You do not know what to do: calling early costs less than losing the flock', 'Hujui la kufanya: kupiga simu mapema ni bei nafuu kuliko kupoteza kundi']
];
var DEAD_BIRDS = ['Retirez les oiseaux morts tout de suite. Brûlez-les ou enterrez-les profondément, loin de l’eau. Ne les vendez pas, ne les mangez pas, ne les jetez pas dans la rivière.',
  'Remove dead birds at once. Burn them or bury them deep, away from water. Do not sell them, eat them or throw them in the river.',
  'Ondoa ndege waliokufa mara moja. Wachome au uwazike chini sana, mbali na maji. Usiwauze, usiwale, usiwatupe mtoni.'];
var ISOLATE = ['Mettez les oiseaux malades à part, dans un endroit calme avec eau et aliment.', 'Put sick birds apart, in a quiet place with water and feed.', 'Weka ndege wagonjwa peke yao, mahali patulivu wenye maji na chakula.'];

HELP.stopped = {
  anim: 'layingcurve',
  now: [
    ['Vérifiez **l’eau** : les abreuvoirs sont-ils pleins et propres ? Une journée sans eau peut arrêter la ponte.', 'Check **water**: are drinkers full and clean? One day without water can stop laying.', 'Angalia **maji**: vyombo vya maji vimejaa na ni safi? Siku moja bila maji inaweza kusimamisha utagaji.'],
    ['Vérifiez **l’aliment** : assez ? Le bon aliment (ponte) ? Pas moisi ? Une nouvelle marque ?', 'Check **feed**: enough? The right one (layer feed)? Not mouldy? A new brand?', 'Angalia **chakula**: kinatosha? Ni kile sahihi (chakula cha kuku wa mayai)? Hakina ukungu? Ni aina mpya?'],
    ['Vérifiez **la lumière** : la lampe du matin marche-t-elle ? Coupure de courant ?', 'Check **light**: is the morning lamp working? Power cut?', 'Angalia **mwanga**: taa ya asubuhi inawaka? Umeme umekatika?'],
    ['Regardez les poules : malades, toux, fientes anormales, plumes qui tombent ?', 'Look at the hens: sick, coughing, unusual droppings, losing feathers?', 'Angalia kuku: ni wagonjwa, wanakohoa, mavi si ya kawaida, manyoya yanadondoka?']
  ],
  causes: [
    ['Manque d’eau ou d’aliment, ou changement brusque d’aliment', 'Lack of water or feed, or a sudden feed change', 'Ukosefu wa maji au chakula, au kubadilisha chakula ghafla'],
    ['Moins d’heures de lumière', 'Fewer hours of light', 'Saa chache za mwanga'],
    ['Stress : chaleur, bruit, prédateur, transport, vaccination', 'Stress: heat, noise, predator, transport, vaccination', 'Hofu na shida: joto, kelele, mnyama mwindaji, safari, chanjo'],
    ['Maladie (Newcastle, bronchite…) ou parasites (poux rouges, vers)', 'Disease (Newcastle, bronchitis…) or parasites (mites, worms)', 'Ugonjwa (Newcastle, bronkaitisi…) au vimelea (utitiri, minyoo)'],
    ['Âge : après le pic, la ponte baisse lentement. C’est normal.', 'Age: after the peak, laying goes down slowly. That is normal.', 'Umri: baada ya kilele, utagaji unashuka polepole. Ni kawaida.'],
    ['Œufs volés ou mangés par les poules', 'Eggs stolen or eaten by hens', 'Mayai yameibwa au yameliwa na kuku']
  ],
  then: [
    ['Comparez votre courbe avec celle du guide dans Troupeau → votre lot.', 'Compare your curve with the guide curve in Flock → your flock.', 'Linganisha mstari wako na mstari wa mwongozo katika Kuku → kundi lako.'],
    ['Regardez la nuit avec une lampe : poux rouges sur les perchoirs ?', 'Look at night with a torch: mites on the perches?', 'Angalia usiku kwa tochi: kuna utitiri kwenye vitulio?'],
    ['Après un stress, la ponte revient en général en 1 à 2 semaines si la cause est corrigée.', 'After a stress, laying usually comes back in 1 to 2 weeks once the cause is fixed.', 'Baada ya shida, utagaji kwa kawaida unarudi baada ya wiki 1 hadi 2 sababu ikirekebishwa.']
  ],
  vet: VET_BASIC
};

HELP.deaths = {
  now: [
    ['Comptez les morts et notez-les dans l’application (Noter → Mort).', 'Count the dead and record them in the app (Record → Death).', 'Hesabu waliokufa na uwaandike kwenye programu (Andika → Kifo).'],
    ISOLATE,
    DEAD_BIRDS,
    ['**Fermez la ferme** : pas de visiteurs, pas de vente d’oiseaux, lavez-vous les mains et changez de chaussures.', '**Close the farm**: no visitors, no selling birds, wash hands and change shoes.', '**Funga shamba**: hakuna wageni, hakuna kuuza ndege, osha mikono na ubadilishe viatu.'],
    ['Appelez le vétérinaire **aujourd’hui**. Gardez 1 ou 2 oiseaux morts frais (au frais, dans un sac) pour qu’il les examine.', 'Call the vet **today**. Keep 1 or 2 fresh dead birds (cool, in a bag) for examination.', 'Mpigie daktari wa mifugo **leo**. Weka ndege 1 au 2 waliokufa karibuni (mahali pa baridi, ndani ya mfuko) ili awachunguze.']
  ],
  causes: [
    ['Maladie contagieuse (Newcastle, Gumboro, typhose, grippe aviaire)', 'Contagious disease (Newcastle, Gumboro, fowl typhoid, avian influenza)', 'Ugonjwa wa kuambukiza (Newcastle, Gumboro, homa ya matumbo ya kuku, mafua ya ndege)'],
    ['Chaleur ou froid extrême, manque d’eau', 'Extreme heat or cold, lack of water', 'Joto au baridi kali sana, ukosefu wa maji'],
    ['Monoxyde de carbone (brasero dans un poulailler fermé)', 'Carbon monoxide (brazier in a closed house)', 'Kaboni monoksidi (jiko la makaa ndani ya banda lililofungwa)'],
    ['Prédateur, entassement (poussins écrasés), poison, aliment moisi', 'Predator, piling (crushed chicks), poison, mouldy feed', 'Mnyama mwindaji, kurundikana (vifaranga waliobanwa), sumu, chakula chenye ukungu']
  ],
  then: [
    ['Suivez les conseils du vétérinaire et notez le traitement dans l’application (Noter → Traitement), avec le délai d’attente.', 'Follow the vet’s advice and record the treatment in the app (Record → Treatment), with the withdrawal period.', 'Fuata ushauri wa daktari wa mifugo na uandike matibabu kwenye programu (Andika → Matibabu), pamoja na muda wa kusubiri.'],
    ['Vérifiez les dates de vaccins dans Santé.', 'Check vaccine dates in Health.', 'Angalia tarehe za chanjo katika Afya.']
  ],
  vet: [
    ['TOUJOURS si plusieurs oiseaux meurent en même temps', 'ALWAYS if several birds die at the same time', 'KILA MARA ndege kadhaa wakifa wakati mmoja'],
    ['Si vous pensez à Newcastle ou à la grippe aviaire, prévenez aussi les services vétérinaires de l’État (IPAPEL).', 'If you suspect Newcastle or avian influenza, also tell the state veterinary services (IPAPEL).', 'Ukidhani ni Newcastle au mafua ya ndege, waambie pia huduma za mifugo za serikali (IPAPEL).']
  ]
};

HELP.blood = {
  now: [
    ISOLATE,
    ['Enlevez la litière mouillée, surtout autour des abreuvoirs, et mettez de la litière sèche.', 'Remove wet litter, especially around drinkers, and put down dry litter.', 'Ondoa matandiko yenye maji, hasa karibu na vyombo vya maji, na uweke matandiko makavu.'],
    ['Lavez et remplissez les abreuvoirs avec de l’eau propre.', 'Wash and refill drinkers with clean water.', 'Osha vyombo vya maji na uvijaze maji safi.'],
    ['Appelez le vétérinaire ou l’agrovet : la {{coccidiosis|coccidiose}} se traite avec un anticoccidien, à la bonne dose.', 'Call the vet or agrovet: {{coccidiosis}} is treated with an anticoccidial, at the right dose.', 'Mpigie daktari wa mifugo au agrovet: {{coccidiosis|koksidiosisi}} inatibiwa kwa dawa ya koksidiosisi, kwa kipimo sahihi.']
  ],
  causes: [
    ['**Sang** dans les fientes, oiseaux tristes, plumes ébouriffées : souvent coccidiose (jeunes oiseaux, litière mouillée).', '**Blood** in droppings, dull birds, ruffled feathers: often coccidiosis (young birds, wet litter).', '**Damu** kwenye mavi, ndege wamenyong’onyea, manyoya yamesimama: mara nyingi ni koksidiosisi (ndege wachanga, matandiko yenye maji).'],
    ['Fientes **vertes** + toux ou tête tordue : peut-être Newcastle → vétérinaire tout de suite.', '**Green** droppings + coughing or twisted neck: maybe Newcastle → vet at once.', 'Mavi ya **kijani** + kukohoa au shingo kupinda: labda ni Newcastle → daktari wa mifugo mara moja.'],
    ['Fientes **blanches** et collantes : Gumboro (jeunes), typhose, ou autre.', '**White**, sticky droppings: Gumboro (young birds), fowl typhoid, or other.', 'Mavi **meupe** yanayonata: Gumboro (ndege wachanga), homa ya matumbo ya kuku, au mengine.'],
    ['Fientes très **liquides** sans autre signe : chaleur (elles boivent beaucoup), changement d’aliment.', 'Very **watery** droppings with no other sign: heat (drinking a lot), feed change.', 'Mavi ya **maji** sana bila dalili nyingine: joto (wanakunywa sana), kubadilisha chakula.']
  ],
  then: [
    ['Notez le médicament et son délai d’attente : ne vendez pas les œufs pendant ce délai.', 'Record the medicine and its withdrawal period: do not sell eggs during that time.', 'Andika dawa na muda wake wa kusubiri: usiuze mayai katika muda huo.']
  ],
  vet: VET_BASIC
};

HELP.breathing = {
  now: [
    ISOLATE,
    ['Vérifiez l’air : odeur d’ammoniac ? Ouvrez les rideaux le jour, enlevez la litière mouillée.', 'Check the air: ammonia smell? Open curtains in the day, remove wet litter.', 'Angalia hewa: kuna harufu ya amonia? Fungua mapazia mchana, ondoa matandiko yenye maji.'],
    ['Pas de courant d’air froid la nuit à la hauteur des oiseaux.', 'No cold draught at night at bird height.', 'Usiku kusiwe na upepo baridi kwenye kimo cha ndege.'],
    ['Appelez le vétérinaire si plusieurs oiseaux sont touchés.', 'Call the vet if several birds are affected.', 'Mpigie daktari wa mifugo ikiwa ndege kadhaa wameathirika.']
  ],
  causes: [
    ['Maladies respiratoires (Newcastle, bronchite infectieuse, coryza, mycoplasmose)', 'Respiratory diseases (Newcastle, infectious bronchitis, coryza, mycoplasma)', 'Magonjwa ya kupumua (Newcastle, bronkaitisi ya kuambukiza, koriza, mycoplasma)'],
    ['Ammoniac, poussière, litière moisie', 'Ammonia, dust, mouldy litter', 'Amonia, vumbi, matandiko yenye ukungu'],
    ['Froid et humidité la nuit', 'Cold and damp at night', 'Baridi na unyevu usiku']
  ],
  then: [['Vérifiez que les vaccins Newcastle et bronchite sont à jour (Santé).', 'Check that Newcastle and bronchitis vaccines are up to date (Health).', 'Hakikisha chanjo za Newcastle na bronkaitisi zimetolewa kwa wakati (Afya).']],
  vet: VET_BASIC
};

HELP.chicks = {
  anim: 'brooder',
  now: [
    ['**Serrés sous le chauffage** et ils crient : trop froid → baissez la lampe, ajoutez du charbon, fermez les courants d’air.', '**Huddled under the heater** and crying: too cold → lower the lamp, add charcoal, close draughts.', '**Wamebanana chini ya joto** na wanalia: baridi sana → shusha taa, ongeza makaa, ziba njia za upepo.'],
    ['**Loin du chauffage**, bec ouvert : trop chaud → montez la lampe, ouvrez un peu, donnez de l’eau fraîche.', '**Far from the heater**, beaks open: too hot → raise the lamp, open a little, give cool water.', '**Mbali na joto**, midomo wazi: joto sana → pandisha taa, fungua kidogo, wape maji baridi.'],
    ['**Tous d’un côté** : courant d’air → fermez le trou ou le rideau de l’autre côté.', '**All on one side**: draught → close the gap or curtain on the other side.', '**Wote upande mmoja**: upepo → ziba tundu au funga pazia upande mwingine.'],
    ['Brasero : vérifiez qu’il y a une ouverture pour l’air (monoxyde de carbone).', 'Brazier: check there is an opening for air (carbon monoxide).', 'Jiko la makaa: hakikisha kuna nafasi ya hewa kuingia (kaboni monoksidi).']
  ],
  then: [['Regardez de nouveau après 30 minutes, puis toute la nuit.', 'Look again after 30 minutes, then through the night.', 'Angalia tena baada ya dakika 30, kisha usiku mzima.']],
  vet: [['Des poussins meurent malgré une bonne température', 'Chicks die even with the right temperature', 'Vifaranga wanakufa hata joto likiwa sawa']]
};

HELP.eggeating = {
  now: [
    ['Ramassez les œufs plus souvent (3 à 4 fois par jour).', 'Collect eggs more often (3 to 4 times a day).', 'Kusanya mayai mara nyingi zaidi (mara 3 hadi 4 kwa siku).'],
    ['Enlevez vite tous les œufs cassés et nettoyez le nid.', 'Quickly remove every broken egg and clean the nest.', 'Ondoa haraka kila yai lililovunjika na usafishe kiota.'],
    ['Rendez les nids plus sombres (rideau devant).', 'Make nests darker (a curtain in front).', 'Fanya viota viwe na giza zaidi (pazia mbele).'],
    ['Repérez la poule qui mange les œufs (jaune sur le bec) et mettez-la à part.', 'Find the hen eating eggs (yolk on the beak) and put her apart.', 'Tafuta kuku anayekula mayai (kiini cha yai kwenye mdomo) na umweke peke yake.']
  ],
  causes: [
    ['Coquilles fines qui cassent (manque de {{calcium}})', 'Thin shells that break (lack of {{calcium}})', 'Maganda membamba yanayovunjika (ukosefu wa {{calcium}})'],
    ['Pas assez de nids, nids trop éclairés', 'Too few nests, nests too bright', 'Viota havitoshi, viota vina mwanga mwingi'],
    ['Ennui, trop d’oiseaux, manque de protéines', 'Boredom, too many birds, lack of protein', 'Kuchoka bila kazi, ndege wengi mno, ukosefu wa protini']
  ],
  then: [['Vérifiez que vous donnez bien un aliment ponte complet.', 'Check that you give a complete layer feed.', 'Hakikisha unatoa chakula kamili cha kuku wa mayai.']]
};

HELP.pecking = {
  now: [
    ['Séparez les oiseaux blessés : le rouge du sang attire les autres.', 'Separate wounded birds: the red of blood attracts the others.', 'Tenganisha ndege waliojeruhiwa: rangi nyekundu ya damu inawavuta wengine.'],
    ['Diminuez la lumière trop forte (lampe moins puissante ou ombre).', 'Reduce very bright light (weaker lamp or shade).', 'Punguza mwanga mkali sana (taa yenye nguvu kidogo au kivuli).'],
    ['Donnez de quoi s’occuper : herbe, chou suspendu, paille.', 'Give them something to do: grass, hanging cabbage, straw.', 'Wape kitu cha kufanya: nyasi, kabichi iliyoning’inizwa, majani makavu.']
  ],
  causes: [
    ['Trop d’oiseaux pour la place', 'Too many birds for the space', 'Ndege wengi mno kwa nafasi iliyopo'],
    ['Lumière trop forte, chaleur', 'Light too bright, heat', 'Mwanga mkali sana, joto'],
    ['Aliment pauvre en protéines ou en sel, changement d’aliment', 'Feed low in protein or salt, feed change', 'Chakula chenye protini au chumvi kidogo, kubadilisha chakula'],
    ['Parasites (poux, acariens) qui démangent', 'Itchy parasites (lice, mites)', 'Vimelea vinavyowasha (chawa, utitiri)']
  ],
  then: [['Comptez la place : environ 4–5 pondeuses par m² en litière profonde.', 'Check space: about 4–5 layers per m² on deep litter.', 'Pima nafasi: karibu kuku wa mayai 4–5 kwa m² kwenye matandiko mazito.']],
  vet: [['Beaucoup d’oiseaux blessés ou des blessures infectées', 'Many wounded birds or infected wounds', 'Ndege wengi wamejeruhiwa au vidonda vimeoza']]
};

HELP.mould = {
  now: [
    ['**Ne donnez pas** l’aliment moisi, même mélangé avec du bon.', '**Do not feed** mouldy feed, even mixed with good feed.', '**Usiwape** chakula chenye ukungu, hata kikichanganywa na kizuri.'],
    ['Retirez-le des mangeoires et lavez-les.', 'Remove it from the feeders and wash them.', 'Kiondoe kwenye vyombo vya chakula na uvioshe.'],
    ['Donnez un autre sac en bon état. Si vous n’en avez pas, achetez aujourd’hui.', 'Give another bag in good condition. If you have none, buy today.', 'Toa gunia lingine lililo salama. Kama huna, nunua leo.'],
    ['Montrez le sac au vendeur et demandez un remplacement.', 'Show the bag to the seller and ask for a replacement.', 'Mwonyeshe muuzaji gunia na uombe akubadilishie.']
  ],
  causes: [['Humidité : sacs sur le sol, toit qui fuit, aliment gardé trop longtemps', 'Moisture: bags on the floor, leaking roof, feed kept too long', 'Unyevu: magunia sakafuni, paa linavuja, chakula kimekaa muda mrefu mno']],
  then: [
    ['Rangez les sacs sur des palettes, loin des murs, dans un magasin sec.', 'Store bags on pallets, away from walls, in a dry store.', 'Weka magunia juu ya mbao (pallets), mbali na kuta, ndani ya stoo kavu.'],
    ['N’achetez pas plus d’aliment que pour 3–4 semaines à la fois (sauf réserve bien gardée).', 'Do not buy more feed than for 3–4 weeks at a time (except a well-kept reserve).', 'Usinunue chakula zaidi ya cha wiki 3–4 kwa wakati mmoja (isipokuwa akiba iliyohifadhiwa vizuri).']
  ],
  vet: [['Les oiseaux deviennent malades ou la ponte chute après avoir mangé l’aliment douteux', 'Birds get sick or laying drops after eating doubtful feed', 'Ndege wanaugua au utagaji unashuka baada ya kula chakula cha mashaka']]
};

HELP.shells = {
  now: [
    ['Vérifiez que vous donnez de l’**aliment ponte** (pas croissance) en quantité suffisante.', 'Check you give **layer feed** (not grower) in enough quantity.', 'Hakikisha unatoa **chakula cha kuku wa mayai** (si cha ukuaji) cha kutosha.'],
    ['Ajoutez du {{calcium}} à part : coquilles d’huîtres ou calcaire en grains, dans une petite mangeoire, l’après-midi.', 'Add separate {{calcium}}: oyster shell or limestone grit, in a small feeder, in the afternoon.', 'Ongeza {{calcium}} peke yake: maganda ya chaza au chokaa ya mawe, kwenye chombo kidogo cha chakula, mchana.'],
    ['Ramassez les œufs plus souvent et mettez assez de litière dans les nids.', 'Collect eggs more often and put enough litter in the nests.', 'Kusanya mayai mara nyingi zaidi na uweke matandiko ya kutosha kwenye viota.']
  ],
  causes: [
    ['Manque de calcium ou mauvais aliment', 'Lack of calcium or poor feed', 'Ukosefu wa kalsiamu au chakula kibaya'],
    ['Chaleur (les poules mangent moins)', 'Heat (hens eat less)', 'Joto (kuku wanakula kidogo)'],
    ['Poules âgées : la coquille devient plus fine', 'Older hens: shells get thinner', 'Kuku wazee: maganda yanakuwa membamba zaidi'],
    ['Maladies (bronchite infectieuse, Newcastle)', 'Diseases (infectious bronchitis, Newcastle)', 'Magonjwa (bronkaitisi ya kuambukiza, Newcastle)']
  ],
  vet: [['Œufs déformés, rugueux ou sans coquille chez beaucoup de poules', 'Misshapen, rough or shell-less eggs from many hens', 'Mayai yenye umbo baya, yanayokwaruza au bila ganda kutoka kwa kuku wengi']]
};

HELP.heat = {
  now: [
    ['Donnez beaucoup d’**eau fraîche** (abreuvoirs à l’ombre, renouvelez souvent).', 'Give lots of **cool water** (drinkers in the shade, refill often).', 'Toa **maji baridi** mengi (vyombo vya maji kivulini, badilisha maji mara nyingi).'],
    ['Ouvrez tous les rideaux, faites de l’ombre (branches, sacs mouillés sur le toit).', 'Open all curtains, make shade (branches, wet sacks on the roof).', 'Fungua mapazia yote, weka kivuli (matawi, magunia yenye maji juu ya paa).'],
    ['Donnez l’aliment aux heures fraîches (tôt le matin, le soir).', 'Feed in the cool hours (early morning, evening).', 'Toa chakula wakati wa baridi (asubuhi mapema, jioni).'],
    ['Ne dérangez pas les oiseaux aux heures chaudes. Pas de vaccination ni de transport.', 'Do not disturb birds in the hot hours. No vaccination or transport.', 'Usisumbue ndege wakati wa joto. Hakuna chanjo wala safari.']
  ],
  causes: [['Chaleur, trop d’oiseaux, toit en tôle sans plafond, pas assez d’air', 'Heat, too many birds, iron roof with no ceiling, not enough air', 'Joto, ndege wengi mno, paa la mabati bila dari, hewa haitoshi']],
  then: [['Prévoyez un plafond ou de l’herbe sous les tôles, et des arbres autour.', 'Plan a ceiling or grass under the iron sheets, and trees around.', 'Panga kuweka dari au nyasi chini ya mabati, na miti kuzunguka.']],
  vet: [['Des oiseaux tombent ou meurent', 'Birds collapse or die', 'Ndege wanaanguka au wanakufa']]
};

Object.keys(HELP).forEach(function (k) { HELP[k].sources = [SRC.fao2004, SRC.hyline]; });
