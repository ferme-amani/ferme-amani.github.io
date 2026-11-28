/* App controller: routing, bottom nav, actions, onboarding, guided tour, example data. */
var APP = { afterRender: null };

var NAV = [
  { k: 'home', icon: '🏠', l: 'nav_home', href: '#/home' },
  { k: 'flocks', icon: '🐔', l: 'nav_flocks', href: '#/flocks' },
  { k: 'add', icon: '＋', l: 'nav_add', href: '#/add', main: true },
  { k: 'money', icon: '💰', l: 'nav_money', href: '#/money' },
  { k: 'course', icon: '📚', l: 'nav_course', href: '#/course' }
];

APP.renderNav = function (active) {
  var bm = C.mode() === 'broiler';
  document.getElementById('nav').innerHTML = NAV.map(function (n) {
    var icon = n.k === 'flocks' && bm ? '🍗' : n.icon, l = n.k === 'flocks' && bm ? 'b_nav_flocks' : n.l;
    return '<a href="' + n.href + '" id="nav-' + n.k + '" class="' + (n.main ? 'nav-main ' : '') + (n.k === active ? 'on' : '') + '"><span>' + icon + '</span><small>' + t(l) + '</small></a>';
  }).join('');
  var s = DB.settings, both = C.farmType() === 'both';
  /* with both kinds of birds, a switch in the top bar moves between the layer side and the meat side */
  var sw = both ? '<button class="mode-btn" data-act="switchMode" aria-label="' + esc(t('switch_mode')) + '"><span class="' + (bm ? '' : 'on') + '">🥚</span><span class="' + (bm ? 'on' : '') + '">🍗</span></button>' : '';
  document.getElementById('topbar').innerHTML = '<a href="#/home" class="brand">' + (bm ? '🍗 ' : '🐔 ') + esc(s.farmName || t(bm ? 'b_app_name' : 'app_name')) + '</a>' +
    '<div class="top-r">' + sw + '<button class="lang-btn" data-act="cycleLang" aria-label="' + t('language') + '">🌍 ' + s.lang.toUpperCase() + '</button><a class="icon-btn" href="#/more" aria-label="' + t('more') + '">☰</a></div>';
};

APP.route = function () {
  var hash = location.hash || '#/home', parts = hash.replace(/^#\//, '').split('/'), name = parts[0] || 'home';
  if (!DB.settings.onboarded && name !== 'onboard') { location.replace('#/onboard'); return; }
  I18N.lang = DB.settings.lang; document.documentElement.lang = I18N.lang;
  APP.afterRender = null; UI.closeSheet();
  var html;
  switch (name) {
    case 'onboard': html = APP.onboard(); break;
    case 'form': html = renderForm(parts[1], parts[2]); break;
    case 'flock': html = S.flock(parts[1]); break;
    case 'contact': html = S.contact(parts[1]); break;
    case 'course': html = parts[1] ? S.lesson(parts[1]) : S.course(); break;
    case 'help': html = S.help(parts[1]); break;
    default: html = (S[name] || S.home)(parts[1]);
  }
  var main = document.getElementById('main');
  main.innerHTML = html; main.scrollTop = 0; window.scrollTo(0, 0);
  var navKey = { form: 'add', flock: 'flocks', contact: 'money', help: 'course', glossary: 'course' }[name] || name;
  document.body.classList.toggle('no-nav', name === 'onboard');
  APP.renderNav(navKey);
  if (APP.afterRender) APP.afterRender(main);
  APP.bindPage(main, name);
};

/* page-specific bindings that are not simple clicks */
APP.bindPage = function (root, name) {
  if (name === 'settings') {
    UI.$$('[data-set]', root).forEach(function (el) {
      el.addEventListener('change', function () {
        var k = el.getAttribute('data-set'); DB.setSetting(k, el.type === 'number' ? +el.value : el.value);
        if (k === 'zone') { DB.setSetting('kmMarket', null); APP.route(); } else { UI.toast(t('saved')); APP.renderNav('more'); }
      });
    });
    var rf = root.querySelector('#restore-file');
    if (rf) rf.addEventListener('change', function () {
      var file = rf.files[0]; if (!file) return;
      var rd = new FileReader();
      rd.onload = function () {
        var bytes = new Uint8Array(rd.result); rf.value = '';
        if (window.SQ && SQ.isSqlite(bytes)) return SQ.open(bytes);   // a .sqlite file made by this app
        APP.restorePreview(new TextDecoder('utf-8').decode(bytes));
      };
      rd.readAsArrayBuffer(file);
    });
  }
  if (name === 'plan') {
    root.addEventListener('input', function (e) {
      var el = e.target.closest('[data-plan]'); if (!el) return;
      var P = Object.assign({}, PLAN_DEF, DB.settings.plan || {}), v = +el.value || 0;
      if (el.getAttribute('data-money') && C.cur() === 'CDF') v = v / (+DB.settings.rate || 1);
      P[el.getAttribute('data-plan')] = v; DB.setSetting('plan', P);
      if (el.getAttribute('data-plan') === 'birds') UI.$$('[data-act="planBirds"]', root).forEach(function (b) { b.classList.toggle('on', +b.getAttribute('data-v') === v); });
      var z = REF.zones.find(function (x) { return x.key === DB.settings.zone; }) || REF.zones[0];
      root.querySelector('#plan-out').innerHTML = planResult(P, z);
    });
  }
  if (name === 'prices') {
    var sel = root.querySelector('[data-act-change="priceItem"]');
    if (sel) sel.addEventListener('change', function () { if (C.mode() === 'broiler') ST.bPriceItem = sel.value; else ST.priceItem = sel.value; APP.route(); });
  }
};

/* ---------- click actions ---------- */
var ACT = {
  closeSheet: function () { UI.closeSheet(); },
  cycleLang: function () {
    var i = LANGS.findIndex(function (l) { return l.key === DB.settings.lang; });
    DB.setSetting('lang', LANGS[(i + 1) % LANGS.length].key); APP.route();
  },
  setLang: function (el) { DB.setSetting('lang', el.getAttribute('data-v')); APP.route(); },
  setFarmType: function (el) {
    var v = el.getAttribute('data-v'); DB.setSetting('farmType', v); DB.setSetting('mode', v === 'both' ? (DB.settings.mode || 'layer') : v);
    ST.courseTab = null; if (v !== 'layer') C.seedBTasks(); UI.toast(t('saved')); APP.route();
  },
  switchMode: function () {
    DB.setSetting('mode', C.mode() === 'broiler' ? 'layer' : 'broiler'); ST.courseTab = null;
    UI.toast(C.mode() === 'broiler' ? '🍗 ' + t('ft_broiler') : '🥚 ' + t('ft_layer'));
    /* pages that show one record go back to the list of the new side */
    var n = (location.hash.replace(/^#\//, '').split('/')[0]) || 'home';
    if (['flock', 'form', 'eggs', 'weights', 'course', 'help'].indexOf(n) >= 0 && location.hash !== '#/course') location.hash = { flock: '#/flocks', form: '#/add', eggs: '#/home', weights: '#/home', course: '#/course', help: '#/help' }[n];
    else APP.route();
  },
  courseTab: function (el) { ST.courseTab = el.getAttribute('data-v'); APP.route(); },
  setCur: function (el) { DB.setSetting('currency', el.getAttribute('data-v')); APP.route(); },
  saveRate: function () {
    var v = +document.getElementById('set-rate').value;
    if (v > 0) { DB.setSetting('rate', v); DB.setSetting('rateDate', C.today()); UI.toast(t('saved')); APP.route(); }
  },
  healthTab: function (el) { ST.healthTab = el.getAttribute('data-v'); APP.route(); },
  moneyTab: function (el) { ST.moneyTab = el.getAttribute('data-v'); APP.route(); },
  contactsTab: function (el) { ST.contactsTab = el.getAttribute('data-v'); APP.route(); },
  addCompSeeds: function () {
    var have = DB.all('contacts').map(function (c) { return c.seed; });
    var bm = C.mode() === 'broiler';
    ((bm ? REF.bCompSeeds : REF.compSeeds) || []).forEach(function (s) {
      if (have.indexOf(s.seed) < 0) DB.add('contacts', { type: 'competitor', mode: bm ? 'broiler' : 'layer', seed: s.seed, kind: s.kind, birds: s.birds || null, place: s.place, name: tr(s.name), notes: tr(s.notes),
        products: s.products ? tr(s.products) : '', strong: s.strong ? tr(s.strong) : '', weak: s.weak ? tr(s.weak) : '', priceUnit: s.priceUnit || (bm ? 'bird' : 'tray'), amount: null, priceHistory: [] });
    });
    UI.toast(t('saved')); APP.route();
  },
  feedTab: function (el) { ST.feedTab = el.getAttribute('data-v'); APP.route(); },
  repPeriod: function (el) { ST.repPeriod = el.getAttribute('data-v'); ST.repOffset = 0; APP.route(); },
  repShift: function (el) { ST.repOffset = Math.min(0, ST.repOffset + +el.getAttribute('data-v')); APP.route(); },
  vaxDone: function (el) { DB.update('vaccinations', el.getAttribute('data-id'), { done: true, doneDate: C.today() }); UI.toast(t('saved')); APP.route(); },
  markPaid: function (el) { DB.update('sales', el.getAttribute('data-id'), { paid: true, paidAmount: null, paidDate: C.today() }); UI.toast(t('saved')); APP.route(); },
  markSupPaid: function (el) {
    var id = el.getAttribute('data-id'), col = DB.get('feedBuys', id) ? 'feedBuys' : 'expenses';
    DB.update(col, id, { paid: true }); UI.toast(t('saved')); APP.route();
  },
  toggleFlock: function (el) { var f = DB.get('flocks', el.getAttribute('data-id')); DB.update('flocks', f.id, { status: f.status === 'closed' ? 'active' : 'closed' }); APP.route(); },
  taskToggle: function (el) {
    var task = DB.get('tasks', el.getAttribute('data-id')), k = C.periodKey(task.freq);
    if (el.checked) DB.add('taskLog', { taskId: task.id, period: k, date: C.today() });
    else DB.removeWhere('taskLog', function (l) { return l.taskId === task.id && l.period === k; });
    if (el.checked && 'vibrate' in navigator) navigator.vibrate(30);
  },
  projStep: function (el) {
    var p = DB.get('projects', el.getAttribute('data-id')), steps = (p.steps || []).slice();
    steps[+el.getAttribute('data-i')].done = el.checked; DB.update('projects', p.id, { steps: steps }); APP.route();
  },
  planStart: function (el) { var P = Object.assign({}, PLAN_DEF, DB.settings.plan || {}); P.start = el.getAttribute('data-v'); DB.setSetting('plan', P); APP.route(); },
  planBirds: function (el) { var P = Object.assign({}, PLAN_DEF, DB.settings.plan || {}); P.birds = +el.getAttribute('data-v'); DB.setSetting('plan', P); APP.route(); },
  shareSummary: function () {
    var txt = S.summaryText();
    if (navigator.share) navigator.share({ text: txt }).catch(function () {});
    else location.href = 'https://wa.me/?text=' + encodeURIComponent(txt);
  },
  printReport: function () { window.print(); },
  exportCsv: function () {
    var which = document.getElementById('csv-table').value;
    UI.download('ferme-' + which + '-' + C.today() + '.csv', UI.csv(S.csvRows(which)), 'text/csv');
  },
  backupShare: function () { UI.shareFile(APP.backupName(), DB.exportJSON(), 'application/json').then(function () { DB.setSetting('lastBackup', new Date().toISOString()); APP.route(); }).catch(function () {}); },
  backupDownload: function () { UI.download(APP.backupName(), DB.exportJSON(), 'application/json'); DB.setSetting('lastBackup', new Date().toISOString()); APP.route(); },
  replayTour: function () { location.hash = '#/home'; setTimeout(APP.tour, 200); },
  loadSample: function () { SAMPLE.load(); location.hash = '#/home'; APP.route(); },
  clearSample: function () { UI.confirm(t('clear_sample') + ' ?', function () { DB.reset(true); APP.seedTasks(); location.hash = '#/home'; APP.route(); }); },
  resetAll: function () { UI.confirm(t('reset_confirm'), function () { DB.reset(false); location.hash = '#/onboard'; APP.route(); }, true); },
  // onboarding
  obLang: function (el) { DB.setSetting('lang', el.getAttribute('data-v')); APP.ob = 1; APP.route(); },
  obType: function (el) { var v = el.getAttribute('data-v'); DB.setSetting('farmType', v); DB.setSetting('mode', v === 'both' ? 'layer' : v); APP.ob = 2; APP.route(); },
  obNext: function () { APP.obSave(); APP.ob++; APP.route(); },
  obBack: function () { APP.ob = Math.max(0, APP.ob - 1); APP.route(); },
  obZone: function (el) { DB.setSetting('zone', el.getAttribute('data-v')); APP.route(); },
  obCur: function (el) { DB.setSetting('currency', el.getAttribute('data-v')); APP.route(); },
  obFinish: function (el) {
    APP.obSave();
    var mode = el.getAttribute('data-v');
    DB.setSetting('onboarded', true);
    if (mode === 'sample') SAMPLE.load(); else APP.seedTasks();
    if (C.farmType() !== 'layer') C.seedBTasks();
    location.hash = mode === 'flock' ? '#/form/flock' : '#/home';
    APP.route(); if (mode !== 'flock') setTimeout(APP.tour, 300);
  },
  tourNext: function () { APP.tourStep++; APP.showTour(); },
  tourEnd: function () { APP.endTour(); }
};
APP.backupName = function () { return 'ferme-sauvegarde-' + C.today() + '.json'; };
APP.seedTasks = function () {
  if (DB.all('tasks').length) return;
  DB.addMany('tasks', REF.tasks.map(function (x) { return { key: x.key, freq: x.freq, icon: x.icon, title: x.title }; }));
  if (C.farmType() !== 'layer') C.seedBTasks();
};

document.addEventListener('click', function (e) {
  var el = e.target.closest('[data-act]'); if (!el) { var g = e.target.closest('[data-go]'); if (g) location.hash = g.getAttribute('data-go'); return; }
  var a = el.getAttribute('data-act');
  if (ACT[a]) { if (el.tagName !== 'INPUT') e.preventDefault(); e.stopPropagation(); ACT[a](el, e); }
});

/* ---------- onboarding ---------- */
APP.ob = 0;
APP.obSave = function () {
  UI.$$('[data-ob]').forEach(function (el) { DB.setSetting(el.getAttribute('data-ob'), el.type === 'number' ? +el.value : el.value.trim()); });
  if (document.querySelector('[data-ob="rate"]')) DB.setSetting('rateDate', C.today());
};
APP.onboard = function () {
  var s = DB.settings, step = APP.ob, dots = '<div class="dots">' + [0, 1, 2, 3, 4, 5].map(function (i) { return '<i class="' + (i === step ? 'on' : '') + '"></i>'; }).join('') + '</div>';
  var nav = '<div class="row2 mt"><button class="btn ghost" data-act="obBack">← ' + t('back') + '</button><button class="btn green" data-act="obNext">' + t('next') + ' →</button></div>';
  var h = '<div class="onboard">' + dots;
  if (step === 0) {
    h += '<div class="big-emoji">🐔🥚</div><h1>Bienvenue · Welcome · Karibu</h1><p>' + t('ob_lang') + '</p><div class="stack">' +
      LANGS.map(function (l) { return '<button class="btn big ' + (s.lang === l.key ? 'green' : 'ghost') + '" data-act="obLang" data-v="' + l.key + '">' + l.label + '</button>'; }).join('') + '</div>';
  } else if (step === 1) {
    h += '<div class="big-emoji">🥚🍗</div><h1>' + t('ob_type') + '</h1><p class="muted">' + t('farm_type_hint') + '</p><div class="stack">' +
      ['layer', 'broiler', 'both'].map(function (k) { return '<button class="zone' + (C.farmType() === k && s.farmType ? ' on' : '') + '" data-act="obType" data-v="' + k + '"><b>' + FT_ICONS[k] + ' ' + t('ft_' + k) + '</b><small>' + t('ft_' + k + '_d') + '</small></button>'; }).join('') +
      '</div><button class="btn ghost mt" data-act="obBack">← ' + t('back') + '</button>';
  } else if (step === 2) {
    h += '<div class="big-emoji">🏡</div><h1>' + t('ob_farm') + '</h1><div class="field"><label>' + t('owner_name') + '</label><input data-ob="ownerName" value="' + esc(s.ownerName) + '"></div>' +
      '<div class="field"><label>' + t('farm_name') + '</label><input data-ob="farmName" value="' + esc(s.farmName) + '" placeholder="' + esc(t('app_name')) + '"></div>' + nav;
  } else if (step === 3) {
    h += '<div class="big-emoji">📍</div><h1>' + t('ob_zone') + '</h1><p class="muted">' + t('ob_zone_help') + '</p><div class="stack">' +
      REF.zones.map(function (z) {
        return '<button class="zone' + (s.zone === z.key ? ' on' : '') + '" data-act="obZone" data-v="' + z.key + '"><b>' + (z.climate === 'hot' ? '☀️ ' : '⛰️ ') + esc(tr(z.name)) + '</b>' + (z.recommended ? '<span class="pill st-green">⭐ ' + t('ob_recommended') + '</span>' : '') +
          '<small>' + esc(z.alt) + ' · ≈ ' + z.km + ' km → ' + z.market + '</small><small>' + esc(tr(z.note)) + '</small></button>';
      }).join('') + '</div>' + nav;
  } else if (step === 4) {
    h += '<div class="big-emoji">💵</div><h1>' + t('ob_money') + '</h1><div class="field"><label>' + t('main_currency') + '</label><div class="chips"><button class="chip' + (s.currency === 'USD' ? ' on' : '') + '" data-act="obCur" data-v="USD">$ USD</button><button class="chip' + (s.currency === 'CDF' ? ' on' : '') + '" data-act="obCur" data-v="CDF">FC (CDF)</button></div></div>' +
      '<div class="field"><label>' + t('rate') + '</label><div class="hint">' + t('rate_hint') + '</div><input type="number" inputmode="decimal" data-ob="rate" value="' + esc(s.rate) + '"></div>' + nav;
  } else {
    var obB = C.mode() === 'broiler';
    h += '<div class="big-emoji">🐣</div><h1>' + t(obB ? 'b_ob_flock' : 'ob_flock') + '</h1><p>' + t(obB ? 'b_ob_flock_help' : 'ob_flock_help') + '</p><div class="stack">' +
      '<button class="btn green big" data-act="obFinish" data-v="flock">' + (obB ? '🍗 ' : '🐔 ') + t(obB ? 'b_ob_have' : 'ob_have_birds') + '</button>' +
      '<button class="btn ghost big" data-act="obFinish" data-v="none">⏳ ' + t('ob_no_birds') + '</button>' +
      '<button class="btn ghost big" data-act="obFinish" data-v="sample">🧪 ' + t('ob_try_sample') + '</button></div>' +
      '<button class="btn ghost mt" data-act="obBack">← ' + t('back') + '</button>';
  }
  return h + '</div>';
};

/* ---------- guided tour (5 steps, highlights real UI) ---------- */
APP.tourStep = 0;
APP.tour = function () { APP.tourStep = 0; APP.showTour(); };
APP.showTour = function () {
  var steps = [[null, 'tour_1'], ['#nav-add', 'tour_2'], ['#nav-flocks', 'tour_3'], ['#nav-money', 'tour_4'], ['#nav-course', 'tour_5']];
  var el = document.getElementById('tour');
  if (APP.tourStep >= steps.length) return APP.endTour();
  UI.$$('.tour-hi').forEach(function (x) { x.classList.remove('tour-hi'); });
  var target = steps[APP.tourStep][0] && document.querySelector(steps[APP.tourStep][0]); if (target) target.classList.add('tour-hi');
  var last = APP.tourStep === steps.length - 1;
  el.innerHTML = '<div class="tour-box ' + (APP.tourStep === 0 ? 'top' : '') + '"><div class="dots">' + steps.map(function (_, i) { return '<i class="' + (i === APP.tourStep ? 'on' : '') + '"></i>'; }).join('') + '</div><p>' + t(steps[APP.tourStep][1]) + '</p>' +
    '<div class="row2"><button class="btn ghost" data-act="tourEnd">' + t('skip') + '</button><button class="btn green" data-act="' + (last ? 'tourEnd' : 'tourNext') + '">' + (last ? t('done') + ' ✓' : t('next') + ' →') + '</button></div></div>';
  el.classList.add('open');
};
APP.endTour = function () {
  document.getElementById('tour').classList.remove('open');
  UI.$$('.tour-hi').forEach(function (x) { x.classList.remove('tour-hi'); });
  DB.setSetting('tourDone', true);
};

/* ---------- example data: 300 ISA Brown pullets + 200 chicks, 8 weeks of records ---------- */
var SAMPLE = {
  load: function () {
    DB.reset(true);
    var today = C.today(), rate = +DB.settings.rate || 2300;
    APP.seedTasks();
    var sup = DB.add('contacts', { type: 'supplier', name: 'Couvoir (exemple)', phone: '+250 700 000 000', place: 'Rusizi' });
    var feedSup = DB.add('contacts', { type: 'supplier', name: 'Dépôt aliment Nyawera', phone: '0990000000', place: 'Bukavu' });
    var cust = [['Alimentation Maman Rose', 'Kadutu'], ['Hôtel du Lac (exemple)', 'Ibanda'], ['Restaurant Kivu', 'Nyawera'], ['École Saint-Paul', 'Bagira']].map(function (c) {
      return DB.add('contacts', { type: 'customer', name: c[0], phone: '0970000000', place: c[1] });
    });
    // Flock 1: point-of-lay arrived 9 weeks ago at 17 weeks
    var f1 = DB.add('flocks', { name: 'Lot 1 – ISA Brown', breed: 'isa', arrival: C.addDays(today, -63), ageArrival: 17, count: 300, amount: 2400, cur: 'USD', rate: rate, supplierId: sup.id, status: 'active' });
    // Flock 2: day-old chicks arrived 4 weeks ago
    var f2 = DB.add('flocks', { name: 'Lot 2 – Poussins', breed: 'lohmann', arrival: C.addDays(today, -26), ageArrival: 0, count: 200, amount: 300, cur: 'USD', rate: rate, supplierId: sup.id, status: 'active' });
    [f1, f2].forEach(function (f) { DB.addMany('vaccinations', C.makeSchedule(f).map(function (v) { if (v.due < C.addDays(today, -1)) { v.done = true; v.doneDate = v.due; } return v; })); });
    // deaths
    DB.addMany('deaths', [{ flockId: f1.id, date: C.addDays(today, -50), count: 2, cause: 'unknown' }, { flockId: f1.id, date: C.addDays(today, -20), count: 1, cause: 'pecking' },
      { flockId: f2.id, date: C.addDays(today, -24), count: 4, cause: 'cold' }, { flockId: f2.id, date: C.addDays(today, -22), count: 2, cause: 'unknown' }, { flockId: f1.id, date: C.addDays(today, -3), count: 1, cause: 'disease' }]);
    // feed purchases
    DB.addMany('feedBuys', [
      { date: C.addDays(today, -63), type: 'layer', kg: 1000, kgPerBag: 50, amount: 540, cur: 'USD', rate: rate, supplierId: feedSup.id, paid: true },
      { date: C.addDays(today, -35), type: 'layer', kg: 1000, kgPerBag: 50, amount: 1260000, cur: 'CDF', rate: rate, supplierId: feedSup.id, paid: true },
      { date: C.addDays(today, -12), type: 'layer', kg: 750, kgPerBag: 50, amount: 420, cur: 'USD', rate: rate, supplierId: feedSup.id, paid: false },
      { date: C.addDays(today, -26), type: 'chick', kg: 250, kgPerBag: 50, amount: 145, cur: 'USD', rate: rate, supplierId: feedSup.id, paid: true }]);
    var eggs = [], use = [], sales = [], seed = 7, stockEggs = 0;
    function rnd() { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; }
    for (var d = 62; d >= 0; d--) {
      var date = C.addDays(today, -d), alive1 = C.alive(f1, date), wk = C.ageWeeks(f1, date);
      var target = C.guideLay(wk) * 0.88 * (d <= 5 && d >= 2 ? 0.93 : 1);
      var coll = Math.round(alive1 * target / 100 * (0.95 + rnd() * 0.08));
      if (d > 0 || new Date().getHours() >= 10) { if (coll > 0) eggs.push({ flockId: f1.id, date: date, collected: coll, broken: Math.round(coll * (0.01 + rnd() * 0.02)) }); }
      use.push({ flockId: f1.id, date: date, type: 'layer', kg: Math.round(alive1 * (wk < 20 ? 0.095 : 0.113) * (0.97 + rnd() * 0.06) * 10) / 10 });
      if (d <= 25) { var a2 = C.alive(f2, date), w2 = C.ageDays(f2, date); use.push({ flockId: f2.id, date: date, type: 'chick', kg: Math.round(a2 * (8 + w2 * 0.9) / 100) / 10 }); }
      if (eggs.length && eggs[eggs.length - 1].date === date) stockEggs += eggs[eggs.length - 1].collected - eggs[eggs.length - 1].broken;
      if (d % 2 === 0 && stockEggs >= 60 && d > 0) {
        var c = cust[Math.floor(rnd() * cust.length)], qty = Math.floor(stockEggs / 30), unpaid = d < 20 && rnd() < 0.2;
        stockEggs -= qty * 30;
        sales.push({ date: date, item: 'eggs', unit: 'tray', qty: qty, amount: qty * 6, cur: 'USD', rate: rate, customerId: c.id, method: rnd() < 0.5 ? 'cash' : 'mpesa', paid: !unpaid, paidAmount: unpaid ? 0 : null });
      }
    }
    DB.addMany('eggs', eggs); DB.addMany('feedUse', use); DB.addMany('sales', sales);
    DB.addMany('sales', [{ date: C.addDays(today, -15), item: 'manure', unit: 'bag', qty: 10, amount: 15000, cur: 'CDF', rate: rate, customerId: '', customerName: 'Agriculteur Kabare', method: 'cash', paid: true }]);
    DB.addMany('expenses', [
      { date: C.addDays(today, -70), category: 'equipment', amount: 650, cur: 'USD', rate: rate, note: 'Mangeoires, abreuvoirs, nids', paid: true },
      { date: C.addDays(today, -70), category: 'rent', amount: 100, cur: 'USD', rate: rate, note: 'Location terrain (mois)', paid: true },
      { date: C.addDays(today, -40), category: 'rent', amount: 100, cur: 'USD', rate: rate, note: 'Location terrain (mois)', paid: true },
      { date: C.addDays(today, -10), category: 'rent', amount: 100, cur: 'USD', rate: rate, note: 'Location terrain (mois)', paid: true },
      { date: C.addDays(today, -60), category: 'labour', amount: 60, cur: 'USD', rate: rate, note: 'Ouvrier', paid: true },
      { date: C.addDays(today, -30), category: 'labour', amount: 60, cur: 'USD', rate: rate, note: 'Ouvrier', paid: true },
      { date: C.addDays(today, -2), category: 'labour', amount: 60, cur: 'USD', rate: rate, note: 'Ouvrier', paid: true },
      { date: C.addDays(today, -26), category: 'electricity', amount: 80000, cur: 'CDF', rate: rate, note: 'Charbon pour chauffer les poussins', paid: true },
      { date: C.addDays(today, -21), category: 'medicine', amount: 25, cur: 'USD', rate: rate, note: 'Vaccins Gumboro + La Sota', paid: true }]);
    for (var w = 0; w < 8; w++) {
      var dd = C.addDays(today, -w * 7 - 1);
      DB.addMany('expenses', [{ date: dd, category: 'transport', amount: 20000, cur: 'CDF', rate: rate, note: 'Moto vers Bukavu', paid: true }]);
      DB.addMany('prices', [{ date: dd, item: 'egg_tray', amount: Math.round((13000 + w * 150 + rnd() * 800) / 100) * 100, cur: 'CDF', rate: rate, place: 'Marché de Kadutu' }]);
    }
    DB.addMany('prices', [{ date: C.addDays(today, -30), item: 'feed_layer', amount: 27, cur: 'USD', rate: rate, place: 'Nyawera' }, { date: C.addDays(today, -5), item: 'feed_layer', amount: 29, cur: 'USD', rate: rate, place: 'Nyawera' }]);
    DB.add('treatments', { flockId: f1.id, date: C.addDays(today, -3), product: 'Anticoccidien (exemple)', reason: 'Fientes molles', dose: '1 g / L', days: 3, endDate: C.addDays(today, -1), withdrawal: 3, amount: 12, cur: 'USD', rate: rate });
    DB.add('projects', { name: 'Nouveau poulailler (500 poules)', birds: 500, kind: 'layer', amount: 2500, cur: 'USD', rate: rate, saved: 600, deadline: C.addDays(today, 180), steps: [{ text: 'Trouver le terrain', done: true }, { text: 'Demander 3 devis pour les tôles', done: false }, { text: 'Construire les murs', done: false }, { text: 'Acheter mangeoires et abreuvoirs', done: false }] });
    if (C.farmType() !== 'layer') SAMPLE.broiler(rate, feedSup, cust);
    if (C.farmType() === 'broiler') { var lf = DB.all('flocks').filter(function (f) { return !C.isB(f); }).map(function (f) { return f.id; });
      ['eggs', 'feedUse', 'deaths', 'treatments', 'vaccinations'].forEach(function (c) { DB.removeWhere(c, function (r) { return lf.indexOf(r.flockId) >= 0; }); });
      DB.removeWhere('flocks', function (f) { return lf.indexOf(f.id) >= 0; }); DB.removeWhere('sales', function (r) { return r.item === 'eggs'; }); DB.removeWhere('feedBuys', function (r) { return !/^b_/.test(r.type); }); DB.removeWhere('prices', function (r) { return !/^b_|^feed_b/.test(r.item); }); }
    DB.setSetting('sample', true); DB.setSetting('onboarded', true); DB.setSetting('rateDate', today);
    if (!DB.settings.farmName) DB.setSetting('farmName', 'Ferme Amani');
  }
};

/* ---------- start ---------- */
window.addEventListener('hashchange', APP.route);
window.addEventListener('DOMContentLoaded', function () {
  APP.route();
  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    var hadSW = !!navigator.serviceWorker.controller, reloaded = false;
    navigator.serviceWorker.register('sw.js').catch(function () {});
    /* A new version was installed: reload once to use it, unless she is typing in a form. */
    navigator.serviceWorker.addEventListener('controllerchange', function () {
      if (!hadSW || reloaded) return;
      if (/^#\/(form|onboard)/.test(location.hash)) { UI.toast('🔄 ' + t('update_ready')); return; }
      reloaded = true; location.reload();
    });
  }
});
