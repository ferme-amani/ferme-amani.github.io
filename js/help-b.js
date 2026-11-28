/* Quick help for the broiler (meat chicken) course. Same format as help.js (uses VET_BASIC, DEAD_BIRDS, ISOLATE from there).
   No drug doses here: medicines only with advice from a vet or agrovet, and respect withdrawal periods. */

HELP.b_slow = {
  anim: 'bgrowth',
  now: [
    ['**Pesez 10 oiseaux** pris dans plusieurs coins du poulailler et notez-les (écran Pesée). L’application compare avec la courbe du guide.', '**Weigh 10 birds** taken from several corners of the house and record them (Weighing screen). The app compares with the guide curve.', '**Pima kuku 10** kutoka pembe mbalimbali za banda na uwaandike (skrini ya Kupima uzito). Programu inalinganisha na mstari wa mwongozo.'],
    ['Vérifiez **l’eau** : abreuvoirs pleins, propres, à la bonne hauteur ? Un poulet qui boit peu mange peu.', 'Check **water**: drinkers full, clean, at the right height? A chicken that drinks little eats little.', 'Angalia **maji**: vyombo vya maji vimejaa, ni safi, viko kwenye kimo sahihi? Kuku anayekunywa kidogo anakula kidogo.'],
    ['Vérifiez **l’aliment** : assez de mangeoires pour tous ? Le bon aliment pour l’âge (démarrage, croissance, {{finisher|finition}}) ? Pas moisi ?', 'Check **feed**: enough feeders for all? The right feed for the age (starter, grower, {{finisher}})? Not mouldy?', 'Angalia **chakula**: vyombo vya chakula vinatosha kwa wote? Chakula sahihi kwa umri (cha kuanzia, cha kukuza, {{finisher|cha kumalizia}})? Hakina ukungu?'],
    ['Regardez les oiseaux : serrés sous la chaleur (froid) ? Haletants, ailes écartées (chaud) ? Fientes anormales ?', 'Look at the birds: crowded under the heat (cold)? Panting, wings held out (hot)? Unusual droppings?', 'Angalia kuku: wamejibana chini ya joto (baridi)? Wanahema, mabawa yametanuliwa (joto)? Mavi si ya kawaida?']
  ],
  causes: [
    ['Pas assez d’eau ou d’aliment, ou trop d’oiseaux par mangeoire et abreuvoir', 'Not enough water or feed, or too many birds per feeder and drinker', 'Maji au chakula hakitoshi, au kuku wengi mno kwa kila chombo cha chakula na maji'],
    ['**Froid** (nuits fraîches de Bukavu) ou chaleur : l’oiseau dépense son énergie au lieu de grandir', '**Cold** (cool Bukavu nights) or heat: the bird spends its energy instead of growing', '**Baridi** (usiku wa baridi wa Bukavu) au joto: kuku anatumia nguvu zake badala ya kukua'],
    ['Poussins de mauvaise qualité au départ (faibles, nombril mal fermé, longs transports)', 'Poor chicks from the start (weak, badly closed navel, long transport)', 'Vifaranga dhaifu tangu mwanzo (wanyonge, kitovu hakijafunga vizuri, safari ndefu)'],
    ['{{coccidiosis|Coccidiose}} : fientes avec du sang, plumes ébouriffées, oiseaux tristes, surtout sur litière mouillée', '{{coccidiosis|Coccidiosis}}: bloody droppings, ruffled feathers, dull birds, especially on wet litter', '{{coccidiosis|Koksidiosisi}}: mavi yenye damu, manyoya yamesimama, kuku wamenyong’onyea, hasa kwenye matandiko yenye maji'],
    ['Autre maladie (Gumboro, Newcastle) ou vaccin oublié', 'Other disease (Gumboro, Newcastle) or a missed vaccine', 'Ugonjwa mwingine (Gumboro, Newcastle) au chanjo iliyosahaulika'],
    ['Lot **inégal** : les petits n’arrivent pas aux mangeoires, les gros les poussent', '**Uneven** flock: small birds cannot reach the feeders, big ones push them away', 'Kundi **lisilolingana**: kuku wadogo hawafikii vyombo vya chakula, wakubwa wanawasukuma']
  ],
  then: [
    ['Repères du guide (moyenne Cobb et Ross, conditions idéales) : ≈ 550 g à 14 jours, ≈ 1 060 g à 21 jours, ≈ 1 700 g à 28 jours, ≈ 2 400 g à 35 jours. En petite ferme, un peu moins est normal.', 'Guide marks (average of Cobb and Ross, ideal conditions): ≈ 550 g at 14 days, ≈ 1,060 g at 21 days, ≈ 1,700 g at 28 days, ≈ 2,400 g at 35 days. On a small farm, a bit less is normal.', 'Viwango vya mwongozo (wastani wa Cobb na Ross, hali bora kabisa): ≈ g 550 kwa siku 14, ≈ g 1,060 kwa siku 21, ≈ g 1,700 kwa siku 28, ≈ g 2,400 kwa siku 35. Kwenye shamba dogo, chini kidogo ni kawaida.'],
    ['Ajoutez des mangeoires et des abreuvoirs, et mettez les plus petits à part pour qu’ils mangent tranquillement.', 'Add feeders and drinkers, and put the smallest birds apart so they can eat in peace.', 'Ongeza vyombo vya chakula na maji, na uweke kuku wadogo kando ili wale kwa utulivu.'],
    ['Gardez la litière sèche : changez-la autour des abreuvoirs.', 'Keep the litter dry: change it around the drinkers.', 'Weka matandiko makavu: yabadilishe karibu na vyombo vya maji.'],
    ['Pesez de nouveau dans 7 jours. Si l’écart avec le guide grandit, cherchez la cause avec un vétérinaire ou un agrovet.', 'Weigh again in 7 days. If the gap with the guide grows, look for the cause with a vet or agrovet.', 'Pima tena baada ya siku 7. Tofauti na mwongozo ikiongezeka, tafuta sababu pamoja na daktari wa mifugo au agrovet.'],
    ['En altitude, ne cherchez pas à rattraper avec des poids très lourds : un poulet poussé trop vite risque l’{{ascites|ascite}}.', 'At altitude, do not try to catch up by pushing for very heavy weights: a chicken pushed too fast risks {{ascites}}.', 'Kwenye mwinuko, usijaribu kufidia kwa kulenga uzito mkubwa sana: kuku anayesukumwa kukua haraka mno yuko hatarini kupata {{ascites}}.']
  ],
  vet: [
    ['Du sang dans les fientes, ou des oiseaux tristes et ébouriffés', 'Blood in droppings, or dull, ruffled birds', 'Damu kwenye mavi, au kuku wamenyong’onyea na manyoya yamesimama'],
    VET_BASIC[0],
    ['Le poids reste loin du guide deux semaines de suite malgré assez d’eau, d’aliment et de chaleur', 'Weight stays far below the guide two weeks in a row despite enough water, feed and warmth', 'Uzito unabaki chini sana ya mwongozo wiki mbili mfululizo ingawa maji, chakula na joto vinatosha']
  ],
  sources: [SRC.cobb, SRC.ross, SRC.rossHB, SRC.msdDis, SRC.msdAscites]
};

HELP.b_legs = {
  now: [
    ['Mettez l’aliment et l’eau **à portée** des oiseaux qui marchent mal (petite mangeoire et abreuvoir posés près d’eux).', 'Put feed and water **within reach** of birds that walk badly (small feeder and drinker placed near them).', 'Weka chakula na maji **karibu** na kuku wanaotembea vibaya (chombo kidogo cha chakula na maji karibu nao).'],
    ISOLATE,
    ['Touchez la litière : mouillée ou collante ? Enlevez-la et mettez de la litière sèche.', 'Feel the litter: wet or caked? Remove it and put down dry litter.', 'Gusa matandiko: yana maji au yamegandana? Yaondoe na uweke matandiko makavu.'],
    ['Un oiseau qui souffre beaucoup, ne peut plus atteindre l’eau ni l’aliment et ne va pas mieux : **abattez-le rapidement et sans cruauté**. Ne le vendez pas et ne le mangez pas s’il est malade.', 'A bird in great pain that can no longer reach water or feed and is not improving: **kill it quickly and humanely**. Do not sell or eat it if it is sick.', 'Kuku anayeumia sana, asiyeweza tena kufikia maji wala chakula na hapati nafuu: **mchinje haraka bila kumtesa**. Usimuuze wala usimle kama ni mgonjwa.']
  ],
  causes: [
    ['**Croissance très rapide** : les pattes portent un corps qui grossit plus vite qu’elles', '**Very fast growth**: the legs carry a body that grows faster than they do', '**Ukuaji wa haraka sana**: miguu inabeba mwili unaokua haraka kuliko miguu yenyewe'],
    ['Litière mouillée : brûlures sous les pattes, oiseaux qui restent couchés', 'Wet litter: burns under the feet, birds that stay lying down', 'Matandiko yenye maji: vidonda chini ya miguu, kuku wanaobaki wamelala'],
    ['Trop d’oiseaux par m² (en fin de lot, environ 10 à 12 oiseaux de 2 kg par m² au maximum dans un poulailler ouvert)', 'Too many birds per m² (at the end, about 10 to 12 birds of 2 kg per m² at most in an open-sided house)', 'Kuku wengi mno kwa m² (mwishoni, karibu kuku 10 hadi 12 wa kg 2 kwa m² zaidi kabisa kwenye banda lililo wazi pembeni)'],
    ['Mauvais aliment : aliment fait maison, mal mélangé ou trop vieux', 'Poor feed: home-made, badly mixed or too old', 'Chakula kibaya: kilichotengenezwa nyumbani, kilichochanganywa vibaya au cha zamani mno'],
    ['Infections des articulations ou maladies : pattes gonflées, chaudes, oiseaux fiévreux', 'Joint infections or disease: swollen, hot legs, feverish birds', 'Maambukizi ya viungo au magonjwa: miguu imevimba, ina joto, kuku wana homa']
  ],
  then: [
    ['Notez chaque jour combien d’oiseaux boitent et combien sont morts (Noter → Mort).', 'Record each day how many birds limp and how many died (Record → Death).', 'Andika kila siku kuku wangapi wanachechemea na wangapi wamekufa (Andika → Kifo).'],
    ['Pour le prochain lot : moins d’oiseaux par m², litière sèche et épaisse, assez d’abreuvoirs sans fuites.', 'For the next batch: fewer birds per m², thick dry litter, enough drinkers without leaks.', 'Kwa kundi lijalo: kuku wachache kwa m², matandiko makavu na mengi, vyombo vya maji vya kutosha visivyovuja.'],
    ['Achetez l’aliment chez un fournisseur sérieux et suivez les phases (démarrage, croissance, finition).', 'Buy feed from a reliable supplier and follow the phases (starter, grower, finisher).', 'Nunua chakula kwa muuzaji anayeaminika na ufuate hatua (cha kuanzia, cha kukuza, cha kumalizia).'],
    ['Pensez à vendre un peu plus tôt (vers 2 kg) plutôt que de pousser vers des poids très lourds.', 'Think about selling a bit earlier (around 2 kg) rather than pushing for very heavy weights.', 'Fikiria kuuza mapema kidogo (karibu kg 2) badala ya kulenga uzito mkubwa sana.'],
    ['Pas de médicament sans l’avis d’un vétérinaire ou d’un agrovet. Après un traitement, respectez le {{withdrawal|délai d’attente}} avant de vendre.', 'No medicine without advice from a vet or agrovet. After a treatment, respect the {{withdrawal|withdrawal period}} before selling.', 'Hakuna dawa bila ushauri wa daktari wa mifugo au agrovet. Baada ya matibabu, heshimu {{withdrawal|muda wa kusubiri}} kabla ya kuuza.']
  ],
  vet: [
    ['Beaucoup d’oiseaux boitent en même temps, ou le nombre augmente chaque jour', 'Many birds limp at the same time, or the number rises every day', 'Kuku wengi wanachechemea wakati mmoja, au idadi inaongezeka kila siku'],
    ['Pattes ou articulations gonflées et chaudes', 'Swollen, hot legs or joints', 'Miguu au viungo vimevimba na vina joto'],
    VET_BASIC[0]
  ],
  sources: [SRC.rossHB, SRC.cobb]
};

HELP.b_sudden = {
  now: [
    ['**S’il fait chaud** (souvent l’après-midi) et que les oiseaux halètent : ouvrez les rideaux, faites de l’ombre, donnez beaucoup d’eau fraîche, ne les dérangez pas.', '**If it is hot** (often in the afternoon) and birds are panting: open the curtains, make shade, give lots of cool water, do not disturb them.', '**Kama kuna joto** (mara nyingi mchana) na kuku wanahema: fungua mapazia, weka kivuli, toa maji baridi mengi, usiwasumbue.'],
    ['**Si les morts ont le ventre gonflé de liquide, la crête bleue, ou si d’autres respirent fort** : c’est peut-être l’{{ascites|ascite}}. Réduisez le stress : pas de bruit, pas de manipulation, chaleur la nuit mais **air frais sans courant d’air**.', '**If the dead have a belly swollen with fluid, a blue comb, or others breathe hard**: it may be {{ascites}}. Reduce stress: no noise, no handling, warmth at night but **fresh air without draughts**.', '**Kama waliokufa wana tumbo lililojaa maji, kilemba cha bluu, au wengine wanapumua kwa shida**: labda ni {{ascites}}. Punguza hofu: hakuna kelele, usiwashike, joto usiku lakini **hewa safi bila upepo mkali**.'],
    ['Vérifiez **l’eau** : abreuvoirs pleins et propres pour tous ?', 'Check **water**: drinkers full and clean for all?', 'Angalia **maji**: vyombo vya maji vimejaa na ni safi kwa wote?'],
    ['Comptez les morts et notez-les dans l’application (Noter → Mort).', 'Count the dead and record them in the app (Record → Death).', 'Hesabu waliokufa na uwaandike kwenye programu (Andika → Kifo).'],
    DEAD_BIRDS,
    ['**Plusieurs morts d’un coup** ou oiseaux qui toussent, tête tordue, fientes vertes : fermez la ferme et appelez le vétérinaire **aujourd’hui**.', '**Several deaths at once**, or birds coughing, twisted necks, green droppings: close the farm and call the vet **today**.', '**Vifo kadhaa kwa wakati mmoja**, au kuku wanakohoa, shingo zimepinda, mavi ya kijani: funga shamba na umpigie daktari wa mifugo **leo**.']
  ],
  causes: [
    ['**Coup de chaleur** : gros poulets, après-midi chaud, poulailler trop plein ou mal aéré', '**Heat stress**: big chickens, hot afternoon, house too full or poorly ventilated', '**Joto kali**: kuku wakubwa, mchana wa joto, banda limejaa mno au halina hewa ya kutosha'],
    ['{{ascites|Ascite}} : fréquente **en altitude** (Bukavu ≈ 1 500 m ; au-dessus de 900 m, le risque est élevé) et après du froid les 3 premières semaines', '{{ascites|Ascites}}: common **at altitude** (Bukavu ≈ 1,500 m; above 900 m the risk is high) and after cold in the first 3 weeks', '{{ascites|Ascites}}: inatokea sana **kwenye mwinuko** (Bukavu ≈ m 1,500; juu ya m 900 hatari ni kubwa) na baada ya baridi katika wiki 3 za kwanza'],
    ['Mort subite : des poulets qui grandissent très vite, en bonne santé, tombent sur le dos et meurent en quelques minutes', 'Sudden death: very fast-growing, healthy-looking chickens flip onto their back and die within minutes', 'Kifo cha ghafla: kuku wanaokua haraka sana, wanaoonekana wazima, wanaanguka chali na kufa ndani ya dakika chache'],
    ['Maladie contagieuse (Newcastle, Gumboro) si beaucoup meurent en peu de jours', 'Contagious disease (Newcastle, Gumboro) if many die within a few days', 'Ugonjwa wa kuambukiza (Newcastle, Gumboro) kama wengi wanakufa ndani ya siku chache'],
    ['Monoxyde de carbone (brasero au charbon dans un poulailler fermé)', 'Carbon monoxide (charcoal stove in a closed house)', 'Kaboni monoksidi (jiko la makaa ndani ya banda lililofungwa)']
  ],
  then: [
    ['Pour le prochain lot en altitude : gardez les poussins **bien au chaud les 3 premières semaines**, aérez sans courants d’air.', 'For the next batch at altitude: keep chicks **well warm for the first 3 weeks**, ventilate without draughts.', 'Kwa kundi lijalo kwenye mwinuko: weka vifaranga **na joto la kutosha wiki 3 za kwanza**, ingiza hewa bila upepo mkali.'],
    ['Ne poussez pas vers des poids très lourds : vendez vers 2 kg, ou essayez une {{improved_breed|race améliorée}} qui grandit plus lentement.', 'Do not push for very heavy weights: sell around 2 kg, or try an {{improved_breed}} that grows more slowly.', 'Usilenge uzito mkubwa sana: uza karibu kg 2, au jaribu {{improved_breed|kuku wa mbegu iliyoboreshwa}} anayekua polepole.'],
    ['Moins d’oiseaux par m², des rideaux qu’on ouvre l’après-midi, de l’ombre sur le toit.', 'Fewer birds per m², curtains you open in the afternoon, shade on the roof.', 'Kuku wachache kwa m², mapazia unayofungua mchana, kivuli juu ya paa.'],
    ['Vérifiez les dates de vaccins dans Santé.', 'Check vaccine dates in Health.', 'Angalia tarehe za chanjo katika Afya.']
  ],
  vet: [
    ['TOUJOURS si plusieurs oiseaux meurent en même temps', 'ALWAYS if several birds die at the same time', 'KILA MARA ndege kadhaa wakifa wakati mmoja'],
    VET_BASIC[1],
    ['Si vous pensez à Newcastle ou à la grippe aviaire, prévenez aussi les services vétérinaires de l’État (IPAPEL).', 'If you suspect Newcastle or avian influenza, also tell the state veterinary services (IPAPEL).', 'Ukidhani ni Newcastle au mafua ya ndege, waambie pia huduma za mifugo za serikali (IPAPEL).']
  ],
  sources: [SRC.msdAscites, SRC.upAscites, SRC.rossHB, SRC.msdDis, SRC.bukavu26]
};
