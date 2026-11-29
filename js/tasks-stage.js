/* Tasks that follow the farm's stage.
   - Before any birds have arrived (on this side): "Getting ready" steps (plan, prices, buyers, house, equipment, order, clean, warm up).
   - Care tasks (water, feed, litter…) only once birds are there; egg tasks only once hens lay; heat checks only while chicks are small.
   A flock whose arrival date is in the future counts as "ordered", not arrived. Tasks she added herself always show. */
(function (W) { Object.keys(W).forEach(function (k) { STR.fr[k] = W[k][0]; STR.en[k] = W[k][1]; STR.sw[k] = W[k][2]; }); })({
  prep_title: ['Pour se préparer', 'Getting ready', 'Kujiandaa'],
  prep_hint: ['Ces étapes viennent avant l’arrivée des oiseaux. Les tâches de soins (eau, aliment, litière…) apparaîtront quand vous enregistrerez vos oiseaux.', 'These steps come before the birds arrive. Care tasks (water, feed, litter…) will appear when you record your birds.', 'Hatua hizi ni kabla kuku hawajafika. Kazi za matunzo (maji, chakula, matandiko…) zitaonekana utakapoandikisha kuku wako.'],
});

/* what each built-in task needs: lay = hens laying, grow = pullets growing, lbrood/bbrood = small chicks, birds = any birds on this side */
var TASK_NEED = { collect: 'lay', record: 'lay', deepclean: 'lay', weigh: 'grow', heat_l: 'lbrood',
  water: 'birds', feed: 'birds', look: 'birds', feeders: 'birds', litter: 'birds', stock: 'birds', rats: 'birds',
  b_heat: 'bbrood', b_record: 'birds', b_weigh: 'birds', b_buyers: 'birds', b_next: 'birds' };

var T3 = function (fr, en, sw) { return { fr: fr, en: en, sw: sw }; };
REF.tasks.push({ key: 'heat_l', mode: 'layer', freq: 'daily', icon: '🔥', title: T3('Poussins : vérifier la chaleur matin, soir et nuit (6 premières semaines)', 'Chicks: check the heat morning, evening and night (first 6 weeks)', 'Vifaranga: angalia joto asubuhi, jioni na usiku (wiki 6 za kwanza)') });
REF.prepTasks = [
  { key: 'prep_plan', icon: '🧮', href: '#/plan', title: T3('Calculer le projet dans le calculateur', 'Work out the project in the planner', 'Hesabu mradi kwenye kikokotoo') },
  { key: 'prep_prices', icon: '📒', href: '#/pricebook', title: T3('Noter les vrais prix du marché et enregistrer ma liste de prix', 'Note real market prices and save my price list', 'Andika bei halisi za soko na uhifadhi orodha yangu ya bei') },
  { key: 'prep_buyers_l', mode: 'layer', icon: '📞', href: '#/contacts', title: T3('Trouver des acheteurs d’œufs (boutiques, restaurants, voisins)', 'Find egg buyers (shops, restaurants, neighbours)', 'Tafuta wanunuzi wa mayai (maduka, migahawa, majirani)') },
  { key: 'prep_buyers_b', mode: 'broiler', icon: '📞', href: '#/contacts', title: T3('Trouver les acheteurs AVANT d’acheter les poussins', 'Find buyers BEFORE buying the chicks', 'Tafuta wanunuzi KABLA ya kununua vifaranga') },
  { key: 'prep_house', icon: '🏠', href: '#/house', title: T3('Construire ou réparer le poulailler (voir le plan du poulailler)', 'Build or repair the house (see the house plan)', 'Jenga au tengeneza banda (ona mpango wa banda)') },
  { key: 'prep_equip_l', mode: 'layer', icon: '🧰', href: '#/house', title: T3('Acheter mangeoires, abreuvoirs, nids, perchoirs, lampes (avec minuterie) et chauffage si poussins', 'Buy feeders, drinkers, nests, perches, lamps (with a timer), and heaters if you start with chicks', 'Nunua vyombo vya chakula na maji, viota, vitulio, taa (na kipima muda), na vifaa vya joto ukianza na vifaranga') },
  { key: 'prep_equip_b', mode: 'broiler', icon: '🧰', href: '#/house', title: T3('Acheter garde, chauffage, lampes, mini-abreuvoirs, mangeoires, thermomètre et balance', 'Buy chick guard, heaters, lamps, mini drinkers, feeders, thermometer and scale', 'Nunua kizuizi, vifaa vya joto, taa, vyombo vidogo vya maji, vyombo vya chakula, kipimajoto na mizani') },
  { key: 'prep_order_l', mode: 'layer', icon: '🐣', title: T3('Choisir le fournisseur et commander poussins ou poulettes (demander la carte des vaccins)', 'Choose the supplier and order chicks or pullets (ask for the vaccination card)', 'Chagua muuzaji na agiza vifaranga au vijike (omba kadi ya chanjo)') },
  { key: 'prep_order_b', mode: 'broiler', icon: '🐣', title: T3('Commander les poussins 3 semaines avant, avec un plan B si la frontière ferme', 'Order the chicks 3 weeks ahead, with a plan B if the border closes', 'Agiza vifaranga wiki 3 kabla, na mpango B mpaka ukifungwa') },
  { key: 'prep_feed', icon: '🌽', title: T3('Acheter le premier aliment et le ranger au sec, sur des palettes', 'Buy the first feed and store it dry, on pallets', 'Nunua chakula cha kwanza na ukiweke pakavu, juu ya mbao') },
  { key: 'prep_clean', icon: '🧹', title: T3('Nettoyer et désinfecter le poulailler, puis mettre la litière sèche', 'Clean and disinfect the house, then lay dry litter', 'Safisha na tia dawa banda, kisha weka matandiko makavu') },
  { key: 'prep_warm', icon: '🔥', title: T3('Poussins : allumer le chauffage 24 à 48 h avant leur arrivée, tester la nuit', 'Chicks: turn the heaters on 24 to 48 h before they arrive, test at night', 'Vifaranga: washa joto saa 24 hadi 48 kabla hawajafika, jaribu usiku') },
  { key: 'prep_record', icon: '📱', href: '#/form/flock', title: T3('À l’arrivée : enregistrer les oiseaux dans l’application', 'On arrival: record the birds in the app', 'Wakifika: andikisha kuku kwenye programu') }
];
REF.prepTasks.forEach(function (x) { x.freq = 'once'; x.need = 'prep'; TASK_NEED[x.key] = 'prep'; });

/* the farm's stage on one side (layer or broiler) */
C.stageOf = function (side) {
  var fl = C.allActive().filter(function (f) { return C.kindOf(f) === side && C.diff(f.arrival, C.today()) >= 0; });   // arrived (not only ordered)
  var st = { birds: fl.length > 0, lay: false, grow: false, lbrood: false, bbrood: false };
  fl.forEach(function (f) {
    if (side === 'broiler') { if (C.ageDays(f) <= 21) st.bbrood = true; return; }
    var s = C.stage(f); if (s === 'layer') st.lay = true; else st.grow = true; if (s === 'chick') st.lbrood = true;
  });
  st.prep = !st.birds; return st;
};
C.prepActive = function () { return C.stageOf(C.mode()).prep; };
(function () {
  var inMode = C.taskInMode;
  C.taskInMode = function (x) {
    if (!inMode(x)) return false;
    var need = x.key && TASK_NEED[x.key]; if (!need) return true;
    return !!C.stageOf(C.mode())[need];
  };
})();
C.prepTasks = function () { return DB.all('tasks').filter(function (x) { return x.freq === 'once' && TASK_NEED[x.key] === 'prep' && C.taskInMode(x); }); };
/* home screen: before the birds arrive, show the getting-ready steps instead of "0/0 today" */
C.homeTasks = function () {
  var daily = DB.all('tasks').filter(function (x) { return x.freq === 'daily' && C.taskInMode(x); });
  return daily.length || !C.prepActive() ? daily : C.prepTasks();
};

APP.seedPrep = function () {
  var have = DB.all('tasks').map(function (x) { return x.key; });
  var add = REF.prepTasks.concat(REF.tasks.filter(function (x) { return x.key === 'heat_l'; })).filter(function (x) { return have.indexOf(x.key) < 0; })
    .map(function (x) { var o = { key: x.key, freq: x.freq, icon: x.icon, title: x.title }; if (x.mode) o.mode = x.mode; if (x.href) o.href = x.href; return o; });
  if (add.length) DB.addMany('tasks', add);
};
(function () {
  var seed = APP.seedTasks;
  APP.seedTasks = function () { seed.apply(this, arguments); APP.seedPrep(); };
  /* phones set up before this version: add the new steps once (if she already has the usual tasks) */
  if (DB.settings.onboarded && !DB.settings.tasksStage && DB.all('tasks').length) { APP.seedPrep(); DB.setSetting('tasksStage', true); }
  else if (!DB.settings.tasksStage) DB.setSetting('tasksStage', true);
})();
