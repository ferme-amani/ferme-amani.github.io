/* Quick help (emergencies). now = first hour, causes, then = next days, vet = when to call the vet.
   We never give drug doses here: medicines must come with advice from a vet or agrovet. */
var VET_BASIC = [
  ['Plusieurs oiseaux meurent en 1 à 2 jours', 'Several birds die within 1 to 2 days'],
  ['Les oiseaux toussent, ont la tête tordue ou des fientes vertes', 'Birds cough, have twisted necks or green droppings'],
  ['Vous ne savez pas quoi faire : appeler tôt coûte moins cher que perdre le lot', 'You do not know what to do: calling early costs less than losing the flock']
];
var DEAD_BIRDS = ['Retirez les oiseaux morts tout de suite. Brûlez-les ou enterrez-les profondément, loin de l’eau. Ne les vendez pas, ne les mangez pas, ne les jetez pas dans la rivière.',
  'Remove dead birds at once. Burn them or bury them deep, away from water. Do not sell them, eat them or throw them in the river.'];
var ISOLATE = ['Mettez les oiseaux malades à part, dans un endroit calme avec eau et aliment.', 'Put sick birds apart, in a quiet place with water and feed.'];

HELP.stopped = {
  anim: 'layingcurve',
  now: [
    ['Vérifiez **l’eau** : les abreuvoirs sont-ils pleins et propres ? Une journée sans eau peut arrêter la ponte.', 'Check **water**: are drinkers full and clean? One day without water can stop laying.'],
    ['Vérifiez **l’aliment** : assez ? Le bon aliment (ponte) ? Pas moisi ? Une nouvelle marque ?', 'Check **feed**: enough? The right one (layer feed)? Not mouldy? A new brand?'],
    ['Vérifiez **la lumière** : la lampe du matin marche-t-elle ? Coupure de courant ?', 'Check **light**: is the morning lamp working? Power cut?'],
    ['Regardez les poules : malades, toux, fientes anormales, plumes qui tombent ?', 'Look at the hens: sick, coughing, unusual droppings, losing feathers?']
  ],
  causes: [
    ['Manque d’eau ou d’aliment, ou changement brusque d’aliment', 'Lack of water or feed, or a sudden feed change'],
    ['Moins d’heures de lumière', 'Fewer hours of light'],
    ['Stress : chaleur, bruit, prédateur, transport, vaccination', 'Stress: heat, noise, predator, transport, vaccination'],
    ['Maladie (Newcastle, bronchite…) ou parasites (poux rouges, vers)', 'Disease (Newcastle, bronchitis…) or parasites (mites, worms)'],
    ['Âge : après le pic, la ponte baisse lentement. C’est normal.', 'Age: after the peak, laying goes down slowly. That is normal.'],
    ['Œufs volés ou mangés par les poules', 'Eggs stolen or eaten by hens']
  ],
  then: [
    ['Comparez votre courbe avec celle du guide dans Troupeau → votre lot.', 'Compare your curve with the guide curve in Flock → your flock.'],
    ['Regardez la nuit avec une lampe : poux rouges sur les perchoirs ?', 'Look at night with a torch: mites on the perches?'],
    ['Après un stress, la ponte revient en général en 1 à 2 semaines si la cause est corrigée.', 'After a stress, laying usually comes back in 1 to 2 weeks once the cause is fixed.']
  ],
  vet: VET_BASIC
};

HELP.deaths = {
  now: [
    ['Comptez les morts et notez-les dans l’application (Noter → Mort).', 'Count the dead and record them in the app (Record → Death).'],
    ISOLATE,
    DEAD_BIRDS,
    ['**Fermez la ferme** : pas de visiteurs, pas de vente d’oiseaux, lavez-vous les mains et changez de chaussures.', '**Close the farm**: no visitors, no selling birds, wash hands and change shoes.'],
    ['Appelez le vétérinaire **aujourd’hui**. Gardez 1 ou 2 oiseaux morts frais (au frais, dans un sac) pour qu’il les examine.', 'Call the vet **today**. Keep 1 or 2 fresh dead birds (cool, in a bag) for examination.']
  ],
  causes: [
    ['Maladie contagieuse (Newcastle, Gumboro, typhose, grippe aviaire)', 'Contagious disease (Newcastle, Gumboro, fowl typhoid, avian influenza)'],
    ['Chaleur ou froid extrême, manque d’eau', 'Extreme heat or cold, lack of water'],
    ['Monoxyde de carbone (brasero dans un poulailler fermé)', 'Carbon monoxide (brazier in a closed house)'],
    ['Prédateur, entassement (poussins écrasés), poison, aliment moisi', 'Predator, piling (crushed chicks), poison, mouldy feed']
  ],
  then: [
    ['Suivez les conseils du vétérinaire et notez le traitement dans l’application (Noter → Traitement), avec le délai d’attente.', 'Follow the vet’s advice and record the treatment in the app (Record → Treatment), with the withdrawal period.'],
    ['Vérifiez les dates de vaccins dans Santé.', 'Check vaccine dates in Health.']
  ],
  vet: [
    ['TOUJOURS si plusieurs oiseaux meurent en même temps', 'ALWAYS if several birds die at the same time'],
    ['Si vous pensez à Newcastle ou à la grippe aviaire, prévenez aussi les services vétérinaires de l’État (IPAPEL).', 'If you suspect Newcastle or avian influenza, also tell the state veterinary services (IPAPEL).']
  ]
};

HELP.blood = {
  now: [
    ISOLATE,
    ['Enlevez la litière mouillée, surtout autour des abreuvoirs, et mettez de la litière sèche.', 'Remove wet litter, especially around drinkers, and put down dry litter.'],
    ['Lavez et remplissez les abreuvoirs avec de l’eau propre.', 'Wash and refill drinkers with clean water.'],
    ['Appelez le vétérinaire ou l’agrovet : la {{coccidiosis|coccidiose}} se traite avec un anticoccidien, à la bonne dose.', 'Call the vet or agrovet: {{coccidiosis}} is treated with an anticoccidial, at the right dose.']
  ],
  causes: [
    ['**Sang** dans les fientes, oiseaux tristes, plumes ébouriffées : souvent coccidiose (jeunes oiseaux, litière mouillée).', '**Blood** in droppings, dull birds, ruffled feathers: often coccidiosis (young birds, wet litter).'],
    ['Fientes **vertes** + toux ou tête tordue : peut-être Newcastle → vétérinaire tout de suite.', '**Green** droppings + coughing or twisted neck: maybe Newcastle → vet at once.'],
    ['Fientes **blanches** et collantes : Gumboro (jeunes), typhose, ou autre.', '**White**, sticky droppings: Gumboro (young birds), fowl typhoid, or other.'],
    ['Fientes très **liquides** sans autre signe : chaleur (elles boivent beaucoup), changement d’aliment.', 'Very **watery** droppings with no other sign: heat (drinking a lot), feed change.']
  ],
  then: [
    ['Notez le médicament et son délai d’attente : ne vendez pas les œufs pendant ce délai.', 'Record the medicine and its withdrawal period: do not sell eggs during that time.']
  ],
  vet: VET_BASIC
};

HELP.breathing = {
  now: [
    ISOLATE,
    ['Vérifiez l’air : odeur d’ammoniac ? Ouvrez les rideaux le jour, enlevez la litière mouillée.', 'Check the air: ammonia smell? Open curtains in the day, remove wet litter.'],
    ['Pas de courant d’air froid la nuit à la hauteur des oiseaux.', 'No cold draught at night at bird height.'],
    ['Appelez le vétérinaire si plusieurs oiseaux sont touchés.', 'Call the vet if several birds are affected.']
  ],
  causes: [
    ['Maladies respiratoires (Newcastle, bronchite infectieuse, coryza, mycoplasmose)', 'Respiratory diseases (Newcastle, infectious bronchitis, coryza, mycoplasma)'],
    ['Ammoniac, poussière, litière moisie', 'Ammonia, dust, mouldy litter'],
    ['Froid et humidité la nuit', 'Cold and damp at night']
  ],
  then: [['Vérifiez que les vaccins Newcastle et bronchite sont à jour (Santé).', 'Check that Newcastle and bronchitis vaccines are up to date (Health).']],
  vet: VET_BASIC
};

HELP.chicks = {
  anim: 'brooder',
  now: [
    ['**Serrés sous le chauffage** et ils crient : trop froid → baissez la lampe, ajoutez du charbon, fermez les courants d’air.', '**Huddled under the heater** and crying: too cold → lower the lamp, add charcoal, close draughts.'],
    ['**Loin du chauffage**, bec ouvert : trop chaud → montez la lampe, ouvrez un peu, donnez de l’eau fraîche.', '**Far from the heater**, beaks open: too hot → raise the lamp, open a little, give cool water.'],
    ['**Tous d’un côté** : courant d’air → fermez le trou ou le rideau de l’autre côté.', '**All on one side**: draught → close the gap or curtain on the other side.'],
    ['Brasero : vérifiez qu’il y a une ouverture pour l’air (monoxyde de carbone).', 'Brazier: check there is an opening for air (carbon monoxide).']
  ],
  then: [['Regardez de nouveau après 30 minutes, puis toute la nuit.', 'Look again after 30 minutes, then through the night.']],
  vet: [['Des poussins meurent malgré une bonne température', 'Chicks die even with the right temperature']]
};

HELP.eggeating = {
  now: [
    ['Ramassez les œufs plus souvent (3 à 4 fois par jour).', 'Collect eggs more often (3 to 4 times a day).'],
    ['Enlevez vite tous les œufs cassés et nettoyez le nid.', 'Quickly remove every broken egg and clean the nest.'],
    ['Rendez les nids plus sombres (rideau devant).', 'Make nests darker (a curtain in front).'],
    ['Repérez la poule qui mange les œufs (jaune sur le bec) et mettez-la à part.', 'Find the hen eating eggs (yolk on the beak) and put her apart.']
  ],
  causes: [
    ['Coquilles fines qui cassent (manque de {{calcium}})', 'Thin shells that break (lack of {{calcium}})'],
    ['Pas assez de nids, nids trop éclairés', 'Too few nests, nests too bright'],
    ['Ennui, trop d’oiseaux, manque de protéines', 'Boredom, too many birds, lack of protein']
  ],
  then: [['Vérifiez que vous donnez bien un aliment ponte complet.', 'Check that you give a complete layer feed.']]
};

HELP.pecking = {
  now: [
    ['Séparez les oiseaux blessés : le rouge du sang attire les autres.', 'Separate wounded birds: the red of blood attracts the others.'],
    ['Diminuez la lumière trop forte (lampe moins puissante ou ombre).', 'Reduce very bright light (weaker lamp or shade).'],
    ['Donnez de quoi s’occuper : herbe, chou suspendu, paille.', 'Give them something to do: grass, hanging cabbage, straw.']
  ],
  causes: [
    ['Trop d’oiseaux pour la place', 'Too many birds for the space'],
    ['Lumière trop forte, chaleur', 'Light too bright, heat'],
    ['Aliment pauvre en protéines ou en sel, changement d’aliment', 'Feed low in protein or salt, feed change'],
    ['Parasites (poux, acariens) qui démangent', 'Itchy parasites (lice, mites)']
  ],
  then: [['Comptez la place : environ 4–5 pondeuses par m² en litière profonde.', 'Check space: about 4–5 layers per m² on deep litter.']],
  vet: [['Beaucoup d’oiseaux blessés ou des blessures infectées', 'Many wounded birds or infected wounds']]
};

HELP.mould = {
  now: [
    ['**Ne donnez pas** l’aliment moisi, même mélangé avec du bon.', '**Do not feed** mouldy feed, even mixed with good feed.'],
    ['Retirez-le des mangeoires et lavez-les.', 'Remove it from the feeders and wash them.'],
    ['Donnez un autre sac en bon état. Si vous n’en avez pas, achetez aujourd’hui.', 'Give another bag in good condition. If you have none, buy today.'],
    ['Montrez le sac au vendeur et demandez un remplacement.', 'Show the bag to the seller and ask for a replacement.']
  ],
  causes: [['Humidité : sacs sur le sol, toit qui fuit, aliment gardé trop longtemps', 'Moisture: bags on the floor, leaking roof, feed kept too long']],
  then: [
    ['Rangez les sacs sur des palettes, loin des murs, dans un magasin sec.', 'Store bags on pallets, away from walls, in a dry store.'],
    ['N’achetez pas plus d’aliment que pour 3–4 semaines à la fois (sauf réserve bien gardée).', 'Do not buy more feed than for 3–4 weeks at a time (except a well-kept reserve).']
  ],
  vet: [['Les oiseaux deviennent malades ou la ponte chute après avoir mangé l’aliment douteux', 'Birds get sick or laying drops after eating doubtful feed']]
};

HELP.shells = {
  now: [
    ['Vérifiez que vous donnez de l’**aliment ponte** (pas croissance) en quantité suffisante.', 'Check you give **layer feed** (not grower) in enough quantity.'],
    ['Ajoutez du {{calcium}} à part : coquilles d’huîtres ou calcaire en grains, dans une petite mangeoire, l’après-midi.', 'Add separate {{calcium}}: oyster shell or limestone grit, in a small feeder, in the afternoon.'],
    ['Ramassez les œufs plus souvent et mettez assez de litière dans les nids.', 'Collect eggs more often and put enough litter in the nests.']
  ],
  causes: [
    ['Manque de calcium ou mauvais aliment', 'Lack of calcium or poor feed'],
    ['Chaleur (les poules mangent moins)', 'Heat (hens eat less)'],
    ['Poules âgées : la coquille devient plus fine', 'Older hens: shells get thinner'],
    ['Maladies (bronchite infectieuse, Newcastle)', 'Diseases (infectious bronchitis, Newcastle)']
  ],
  vet: [['Œufs déformés, rugueux ou sans coquille chez beaucoup de poules', 'Misshapen, rough or shell-less eggs from many hens']]
};

HELP.heat = {
  now: [
    ['Donnez beaucoup d’**eau fraîche** (abreuvoirs à l’ombre, renouvelez souvent).', 'Give lots of **cool water** (drinkers in the shade, refill often).'],
    ['Ouvrez tous les rideaux, faites de l’ombre (branches, sacs mouillés sur le toit).', 'Open all curtains, make shade (branches, wet sacks on the roof).'],
    ['Donnez l’aliment aux heures fraîches (tôt le matin, le soir).', 'Feed in the cool hours (early morning, evening).'],
    ['Ne dérangez pas les oiseaux aux heures chaudes. Pas de vaccination ni de transport.', 'Do not disturb birds in the hot hours. No vaccination or transport.']
  ],
  causes: [['Chaleur, trop d’oiseaux, toit en tôle sans plafond, pas assez d’air', 'Heat, too many birds, iron roof with no ceiling, not enough air']],
  then: [['Prévoyez un plafond ou de l’herbe sous les tôles, et des arbres autour.', 'Plan a ceiling or grass under the iron sheets, and trees around.']],
  vet: [['Des oiseaux tombent ou meurent', 'Birds collapse or die']]
};

Object.keys(HELP).forEach(function (k) { HELP[k].sources = [SRC.fao2004, SRC.hyline]; });
