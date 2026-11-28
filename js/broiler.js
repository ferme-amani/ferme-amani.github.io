/* Meat chickens (broilers): calculations, screens, forms and example data.
   Shared pieces (contacts, money, settings, backup) live in the main files; this file adds the meat side. */

/* ---------- calculations ---------- */
C.modNum = function (id) { return id > 100 ? id - 100 : id; };
C.findModule = function (id) { return REF.modules.concat(REF.bModules).find(function (x) { return x.id === id; }); };
C.taskInMode = function (x) {
  var m = x.mode || (REF.tasks.concat(REF.bTasks).find(function (r) { return r.key && r.key === x.key; }) || {}).mode;
  return !m || m === C.mode();
};
C.seedBTasks = function () {
  var have = DB.all('tasks').map(function (x) { return x.key; });
  DB.addMany('tasks', REF.bTasks.filter(function (x) { return have.indexOf(x.key) < 0; }).map(function (x) { return { key: x.key, mode: 'broiler', freq: x.freq, icon: x.icon, title: x.title }; }));
};
/* breed guide at an age in days: weight (g), cumulative feed (g/bird), feed that day (g/bird) */
C.bGuide = function (day) {
  var c = REF.bCurve; day = Math.max(0, day);
  for (var i = 1; i < c.length; i++) if (day <= c[i][0] || i === c.length - 1) {
    var a = c[i - 1], b = c[i], k = (day - a[0]) / (b[0] - a[0]);
    return { w: a[1] + (b[1] - a[1]) * k, cum: a[2] + (b[2] - a[2]) * k, day: (b[2] - a[2]) / (b[0] - a[0]) };
  }
};
C.bBreed = function (f) { return REF.bBreeds.find(function (b) { return b.key === f.breed; }) || REF.bBreeds[REF.bBreeds.length - 1]; };
C.bTarget = function (f) { return +f.targetDays || 42; };
C.bSaleDate = function (f) { return C.addDays(f.arrival, C.bTarget(f)); };
C.bWeights = function (fid) { return DB.all('weights').filter(function (w) { return w.flockId === fid; }).sort(function (a, b) { return a.date < b.date ? -1 : 1; }); };
C.bLastWeight = function (f) { var w = C.bWeights(f.id); return w.length ? w[w.length - 1] : null; };
/* everything about one batch: birds, growth, feed, money */
C.bStats = function (f) {
  var today = C.today(), end = f.status === 'closed' ? (f.closedDate || today) : today;
  var age = C.ageDays(f, end), dead = C.deathsOf(f.id, end), sold = C.soldOf(f.id, end), alive = C.alive(f, end);
  var lw = C.bLastWeight(f), lwAge = lw ? C.ageDays(f, lw.date) : null, fresh = lw && C.diff(lw.date, end) <= 7;
  var feedKg = C.feedUsed('0000-01-01', '9999-12-31', null, f.id), feedCost = C.feedCost('0000-01-01', '9999-12-31', f.id);
  var chicks = f.amount ? C.recAmt(f) : 0;
  var meds = DB.all('treatments').filter(function (r) { return r.flockId === f.id && r.amount; }).reduce(function (s, r) { return s + C.recAmt(r); }, 0);
  var other = DB.all('expenses').filter(function (r) { return r.flockId === f.id; }).reduce(function (s, r) { return s + C.recAmt(r); }, 0);
  var sales = DB.all('sales').filter(function (r) { return r.flockId === f.id && r.item === 'broilers'; });
  var income = sales.reduce(function (s, r) { return s + C.recAmt(r); }, 0);
  var kgSold = sales.reduce(function (s, r) { return s + (r.unit === 'kg' ? +r.qty || 0 : (+r.birds || +r.qty || 0) * (lw ? lw.avgG / 1000 : 0)); }, 0);
  var cost = chicks + feedCost + meds + other, avgKg = lw ? lw.avgG / 1000 : null;
  var liveKg = avgKg ? alive * avgKg : null;
  /* feed conversion on the day of the last weighing: feed eaten up to that day ÷ live kg then (+ kg already sold) */
  var feedAtW = lw ? C.feedUsed('0000-01-01', lw.date, null, f.id) : 0, kgAtW = lw ? C.alive(f, lw.date) * avgKg + kgSold : 0;
  var fcr = fresh && feedAtW && kgAtW > 0 ? feedAtW / kgAtW : null;
  var beBird = alive > 0 ? Math.max(0, cost - income) / alive : null;
  var g = C.bGuide(age), breed = C.bBreed(f);
  var birdDays = Math.max(1, (+f.count || 0) - dead / 2 - sold / 2);
  return { age: age, target: C.bTarget(f), alive: alive, dead: dead, sold: sold, mort: f.count ? dead / f.count * 100 : 0,
    lw: lw, lwAge: lwAge, fresh: fresh, avgKg: avgKg, guide: g, curve: breed.curve, breed: breed,
    guideAtWeigh: lw ? C.bGuide(lwAge).w : null,
    feedKg: feedKg, feedCost: feedCost, feedPerBird: feedKg * 1000 / birdDays, chicks: chicks, meds: meds, other: other, cost: cost,
    income: income, result: income - cost, kgSold: kgSold, liveKg: liveKg, fcr: fcr,
    beBird: beBird, beKg: beBird != null && avgKg ? beBird / avgKg : null, daysLeft: C.bTarget(f) - age };
};
/* my average price per live bird over the last 60 days (for the competitor comparison) */
C.bMyBirdPrice = function () {
  var from = C.addDays(C.today(), -59), amt = 0, n = 0;
  DB.all('sales').forEach(function (r) { if (r.item === 'broilers' && r.date >= from) { amt += C.recAmt(r); n += r.unit === 'kg' ? +r.birds || 0 : +r.qty || 0; } });
  return n ? amt / n : null;
};
C.bAlerts = function () {
  var A = [], today = C.today();
  C.activeFlocks().forEach(function (f) {
    var s = C.bStats(f), left = s.daysLeft;
    if (s.alive > 0 && left <= 5 && left >= 0) A.push({ lvl: 'orange', icon: '📅', text: t('al_b_sale_soon', { f: f.name, d: left }), go: '#/flock/' + f.id, mod: 110 });
    if (s.alive > 0 && left < 0) A.push({ lvl: left < -3 ? 'red' : 'orange', icon: '📅', text: t('al_b_sale_late', { f: f.name, d: -left }), go: '#/flock/' + f.id, mod: 108 });
    DB.all('treatments').forEach(function (r) {
      if (r.flockId !== f.id || !+r.withdrawal) return;
      var end = C.addDays(r.endDate || r.date, +r.withdrawal);
      if (end > C.bSaleDate(f) && end >= today) A.push({ lvl: 'red', icon: '⛔', text: t('al_b_withdraw_sale', { f: f.name, d: C.fmtDate(end) }), go: '#/health', mod: 107 });
    });
    if (s.alive > 0 && s.age >= 8) {
      var since = s.lw ? C.diff(s.lw.date, today) : s.age;
      if (since > 8) A.push({ lvl: 'orange', icon: '⚖️', text: t('al_b_weigh', { f: f.name, d: since }), go: '#/form/weigh', mod: 108 });
      else if (s.curve && s.lw && s.lw.avgG < s.guideAtWeigh * 0.8) A.push({ lvl: 'orange', icon: '🐢', text: t('al_b_slow', { f: f.name, w: C.num(s.lw.avgG), g: C.num(s.guideAtWeigh) }), go: '#/flock/' + f.id, help: 'b_slow', mod: 108 });
    }
  });
  return A;
};

/* ---------- forms ---------- */
C.bBatchFields = function (ex) {
  return [{ k: 'name', type: 'text', label: t('flock_name'), req: true, def: ({ fr: 'Bande ', en: 'Batch ', sw: 'Kundi ' }[I18N.lang]) + (DB.all('flocks').filter(C.isB).length + 1) },
    { k: 'breed', type: 'select', label: t('breed'), opts: REF.bBreeds.map(function (b) { return { v: b.key, l: tr(b.name) }; }), def: 'cobb' },
    { k: 'arrival', type: 'date', label: t('arrival'), req: true },
    { k: 'count', type: 'number', label: { fr: 'Nombre de poussins reçus', en: 'Number of chicks received', sw: 'Idadi ya vifaranga waliopokelewa' }[I18N.lang], req: true },
    { k: 'targetDays', type: 'chips', label: t('b_target_days'), hint: t('b_target_hint'), opts: [35, 42, 49, 56, 70, 84].map(function (d) { return { v: d, l: d + ' ' + t('b_days') }; }), def: function (v) { return (REF.bBreeds.find(function (b) { return b.key === v.breed; }) || {}).days || 42; } },
    { k: 'amount', type: 'money', label: t('cost') },
    { k: 'supplierId', type: 'contact', ctype: 'supplier', allowNew: true, label: t('supplier') },
    { k: 'notes', type: 'textarea', label: t('notes') }];
};
FORMS.weigh = {
  col: 'weights', title: function () { return '⚖️ ' + t('b_add_weigh'); }, back: '#/weights', needFlock: true,
  fields: function () {
    return [flockField(), { k: 'date', type: 'date', label: t('date'), req: true },
      { k: 'n', type: 'number', label: t('b_n_weighed'), req: true, def: 10 },
      { k: 'totalKg', type: 'number', label: t('b_total_kg'), hint: t('b_total_kg_h'), req: true }];
  },
  live: function (v) {
    var f = DB.get('flocks', v.flockId); if (!f || !v.n || !v.totalKg) return '';
    var avg = v.totalKg / v.n * 1000, age = C.ageDays(f, v.date), g = C.bGuide(age).w, curve = C.bBreed(f).curve, ok = avg >= g * 0.85;
    return '<div class="live ' + (curve ? (ok ? 'st-green' : 'st-orange') : '') + '"><b>' + t('b_avg_g') + ' : ' + C.num(avg) + ' g</b> · ' + t('b_day_of', { a: age, b: C.bTarget(f) }) +
      (curve ? '<br>' + t('b_guide_g') + ' ≈ ' + C.num(g) + ' g (' + C.pct(avg / g * 100) + ') · ' + t(ok ? 'b_weigh_live_ok' : 'b_weigh_live_low') : '') + '</div>';
  },
  save: function (v, ex) {
    var rec = { flockId: v.flockId, date: v.date, n: +v.n, totalKg: +v.totalKg, avgG: Math.round(+v.totalKg / +v.n * 1000) };
    return ex ? DB.update('weights', ex.id, rec) : DB.add('weights', rec);
  }
};

/* ---------- screens ---------- */
function bWeightChip(s) {
  if (!s.lw) return '<span class="pill st-orange">⚖️ ' + t('b_weigh_now') + '</span>';
  var lvl = !s.curve ? '' : (s.lw.avgG >= s.guideAtWeigh * 0.85 ? 'st-green' : (s.lw.avgG >= s.guideAtWeigh * 0.7 ? 'st-orange' : 'st-red'));
  return '<span class="pill ' + lvl + '">' + C.num(s.lw.avgG) + ' g</span>';
}
function bSaleLine(f, s) {
  if (f.status === 'closed') return t('closed');
  if (s.daysLeft > 0) return t('b_sale_in', { d: s.daysLeft, date: C.fmtDate(C.bSaleDate(f)) });
  if (s.daysLeft === 0) return t('b_sale_today');
  return '<span class="r">' + t('b_sale_past', { d: -s.daysLeft }) + '</span>';
}
S.bNewsCard = function () {
  if (DB.settings.farmType || DB.settings.bNewsSeen) return '';
  return '<div class="card st-green"><h3>🍗 ' + t('b_news_title') + '</h3><p>' + t('b_news_text') + '</p><div class="row2"><button class="btn green" data-act="bNewsYes">' + t('b_news_yes') + '</button><button class="btn ghost" data-act="bNewsNo">' + t('b_news_no') + '</button></div></div>';
};
ACT.bNewsYes = function () { DB.setSetting('farmType', 'both'); DB.setSetting('mode', 'broiler'); C.seedBTasks(); location.hash = '#/home'; APP.route(); };
ACT.bNewsNo = function () { DB.setSetting('bNewsSeen', true); APP.route(); };

S.bHome = function () {
  var s = DB.settings, today = C.today(), h = '';
  h += '<div class="home-head"><div><small>' + C.fmtDate(today, { weekday: 'long', day: 'numeric', month: 'long' }) + '</small><h1>' + t('hello') + (s.ownerName ? ', ' + esc(s.ownerName) : '') + ' 👋</h1></div></div>';
  if (s.sample) h += '<div class="banner">🧪 ' + t('sample_banner') + ' <button class="btn small ghost" data-act="clearSample">' + t('clear_sample') + '</button></div>';
  var flocks = C.activeFlocks();
  if (!flocks.length) {
    return h + '<div class="card center welcome"><div class="big-emoji">🐣🍗</div><p>' + t('b_no_batch') + '</p>' +
      '<a class="btn green big" href="#/form/flock">＋ ' + t('b_add_batch') + '</a>' +
      '<a class="btn ghost big" href="#/plan">🧮 ' + t('plan') + '</a><a class="btn ghost big" href="#/course">📚 ' + t('course') + '</a></div>';
  }
  flocks.slice().sort(function (a, b) { return a.arrival < b.arrival ? -1 : 1; }).forEach(function (f) {
    var st = C.bStats(f), pct = Math.min(100, Math.max(0, st.age / st.target * 100));
    var lvl = st.daysLeft < -3 ? 'red' : (st.daysLeft <= 5 ? 'orange' : 'green');
    h += '<a class="card hero st-' + lvl + '" href="#/flock/' + f.id + '"><div class="hero-l"><small>🍗 ' + esc(f.name) + '</small><div class="hero-n">' + t('b_day_of', { a: st.age, b: '' }).replace(/\s*\/\s*$/, '') + ' <small class="muted">/ ' + st.target + '</small></div><div>' + bSaleLine(f, st) + '</div>' +
      '<div class="mt">' + C.num(st.alive) + ' ' + t('alive') + ' · ' + bWeightChip(st) + '</div></div>' +
      '<div class="hero-r"><div class="ring" style="--p:' + pct + '"><span>' + Math.round(pct) + '%</span></div><small>' + t('b_days') + '</small></div></a>';
  });
  var al = C.alerts();
  h += '<h2>' + t('alerts') + '</h2>';
  if (!al.length) h += '<div class="alert st-green">✅ ' + t('all_good') + '</div>';
  al.slice(0, 6).forEach(function (a) {
    h += '<div class="alert st-' + a.lvl + '"><a href="' + a.go + '">' + a.icon + ' ' + esc(a.text) + '</a>' + (a.mod || a.help ? '<div class="alert-links">' + UI.lessonLink(a.mod, a.help) + '</div>' : '') + '</div>';
  });
  var ms = C.monthStart(today), mi = C.moneyIn(ms, today), mo = C.moneyOut(ms, today);
  h += '<div class="tiles"><a class="tile" href="#/flocks"><small>🍗 ' + t('birds_alive') + '</small><b>' + C.num(C.totalAlive()) + '</b><span>' + flocks.length + ' ' + t('b_nav_flocks').toLowerCase() + '</span></a>';
  h += '<a class="tile" href="#/weights"><small>⚖️ ' + t('b_weights') + '</small><b>' + (DB.all('weights').filter(C.inMode).length) + '</b><span>＋ ' + t('b_weigh_now') + '</span></a>';
  C.neededFeedTypes().filter(function (x) { return x !== 'ingredient'; }).forEach(function (type) {
    var d = C.feedDaysLeft(type), lvl = d == null ? 'none' : (d <= 3 ? 'red' : (d <= 7 ? 'orange' : 'green'));
    h += '<a class="tile st-' + lvl + '" href="#/feed"><small>' + FEED_ICONS[type] + ' ' + t('feed_' + type) + '</small><b>' + C.num(Math.max(0, C.feedStock(type))) + ' kg</b><span>' + (d != null ? t('days_left', { d: d }) : '') + '</span></a>';
  });
  h += '<a class="tile wide" href="#/money"><small>💰 ' + t('month_money') + (C.farmType() === 'both' ? ' · ' + t('b_whole_farm') : '') + '</small><div class="mrow"><span>' + t('money_in') + '<b class="g">' + C.fmt(mi) + '</b></span><span>' + t('money_out') + '<b class="r">' + C.fmt(mo) + '</b></span><span>' + (mi - mo >= 0 ? t('profit') : t('loss')) + '<b class="' + (mi - mo >= 0 ? 'g' : 'r') + '">' + C.fmt(mi - mo) + '</b></span></div></a></div>';
  var up = C.pendingVax().slice(0, 3), tasks = DB.all('tasks').filter(function (x) { return x.freq === 'daily' && C.taskInMode(x); }), td = tasks.filter(function (x) { return C.taskDone(x); }).length;
  h += '<h2>' + t('upcoming') + '</h2><div class="card list">' + row('✅ ' + t('tasks_today'), t('tasks_done', { a: td, b: tasks.length }), '<span class="pill ' + (td === tasks.length ? 'st-green' : 'st-orange') + '">' + td + '/' + tasks.length + '</span>', '#/tasks');
  up.forEach(function (v) { var dd = C.diff(today, v.due); h += row('💉 ' + esc(C.vaxName(v)), esc(flockName(v.flockId)) + ' · ' + C.vaxMethod(v), '<span class="pill ' + (dd < 0 ? 'st-red' : (dd <= 2 ? 'st-orange' : '')) + '">' + C.relDate(v.due) + '</span>', '#/health'); });
  return h + '</div>';
};

S.bAdd = function () {
  var items = [['feeduse', '🌽', 'add_feeduse'], ['weigh', '⚖️', 'b_add_weigh'], ['death', '⚠️', 'add_death'], ['sale', '💰', 'add_sale'],
    ['expense', '🧾', 'add_expense'], ['feedbuy', '🛍', 'add_feedbuy'], ['treat', '💊', 'add_treat'], ['price', '🏷️', 'add_price'],
    ['vet', '🩺', 'add_vet'], ['flock', '🐣', 'b_add_batch'], ['contact', '👤', 'add_contact'], ['project', '🎯', 'add_project']];
  return UI.header(t('add_title')) + '<div class="grid-btns">' + items.map(function (i) { return '<a class="gbtn" href="#/form/' + i[0] + '"><span>' + i[1] + '</span>' + t(i[2]) + '</a>'; }).join('') + '</div>';
};

S.bFlocks = function () {
  var h = UI.header(t('b_batches'), null, fab('#/form/flock', t('add')));
  var all = DB.all('flocks').filter(C.isB);
  if (!all.length) return h + UI.empty(t('b_batch_hint')) + UI.lessonLink(101);
  h += '<p class="muted">' + t('b_batch_hint') + '</p>';
  all.slice().sort(function (a, b) { return (a.status === 'closed') - (b.status === 'closed') || (a.arrival < b.arrival ? 1 : -1); }).forEach(function (f) {
    var s = C.bStats(f);
    h += '<a class="card flock' + (f.status === 'closed' ? ' closed' : '') + '" href="#/flock/' + f.id + '"><div class="flock-ic">' + (f.status === 'closed' ? '✅' : FEED_ICONS[C.stage(f)]) + '</div><div class="flock-b"><b>' + esc(f.name) + '</b> <span class="pill">' + (f.status === 'closed' ? t('closed') : t('stage_' + C.stage(f))) + '</span><br><small>' +
      esc(tr(s.breed.name)) + ' · ' + (f.status === 'closed' ? C.fmtDate(f.arrival) : t('b_day_of', { a: s.age, b: s.target })) + '</small><div class="flock-n"><span><b>' + C.num(s.alive) + '</b> ' + t('alive') + '</span><span class="' + (s.mort > 8 ? 'r' : '') + '">' + t('mortality') + ' ' + s.mort.toFixed(1) + '%</span>' +
      (f.status === 'closed' ? '<span class="' + (s.result >= 0 ? 'g' : 'r') + '">' + C.fmt(s.result) + '</span>' : bWeightChip(s)) + '</div></div></a>';
  });
  return h;
};

S.bFlock = function (f) {
  var s = C.bStats(f), closed = f.status === 'closed';
  var h = UI.header('🍗 ' + f.name, '#/flocks', '<a class="icon-btn" href="#/form/flock/' + f.id + '">✏️</a>');
  h += '<div class="card"><div class="flex"><b>' + t('b_day_of', { a: s.age, b: s.target }) + '</b><small>' + bSaleLine(f, s) + '</small></div><div class="bar"><i style="width:' + Math.min(100, s.age / s.target * 100) + '%"></i></div><small class="muted">' + esc(tr(s.breed.name)) + ' · ' + t('stage_' + C.stage(f)) + '</small></div>';
  h += '<div class="tiles"><div class="tile"><small>' + t('birds_alive') + '</small><b>' + C.num(s.alive) + '</b><span>/' + f.count + (s.sold ? ' · ' + s.sold + ' ' + t('sold') : '') + '</span></div>' +
    '<div class="tile st-' + (s.mort > 10 ? 'red' : (s.mort > 5 ? 'orange' : 'green')) + '"><small>' + t('deaths') + '</small><b>' + s.dead + '</b><span>' + s.mort.toFixed(1) + '%</span></div>' +
    '<a class="tile" href="#/form/weigh"><small>' + t('b_avg_weight') + '</small><b>' + (s.lw ? C.num(s.lw.avgG) + ' g' : '—') + '</b><span>' + (s.lw ? C.relDate(s.lw.date) + (s.curve ? ' · ' + t('b_guide_g').toLowerCase() + ' ≈ ' + C.num(s.guideAtWeigh) : '') : '⚖️ ' + t('b_weigh_now')) + '</span></a>' +
    '<div class="tile"><small>' + t('b_feed_per_bird') + '</small><b>' + C.num(s.feedPerBird / 1000, 2) + ' kg</b><span>' + (s.curve ? t('b_guide_g') + ' ≈ ' + C.num(s.guide.cum / 1000, 2) : '') + '</span></div></div>';
  // growth chart: her weighings against the breed guide
  var ws = C.bWeights(f.id), maxD = Math.max(s.target, s.age) + 2, series = [];
  if (s.curve) { var g = []; for (var d = 0; d <= maxD; d += 2) g.push([d, C.bGuide(d).w]); series.push({ pts: g, c: 'var(--muted)', dash: true, w: 2 }); }
  if (ws.length) series.push({ pts: [[0, 42]].concat(ws.map(function (w) { return [C.ageDays(f, w.date), w.avgG]; })), c: 'var(--green)', dots: true });
  if (series.length) h += '<div class="card"><h3>' + t('b_growth_curve') + '</h3>' + UI.lines(series, { y0: 0, xl: ['0', maxD + ' ' + t('b_days')], yl: ['0', C.num(Math.max(s.curve ? C.bGuide(maxD).w : 0, ws.length ? Math.max.apply(null, ws.map(function (w) { return w.avgG; })) : 0)) + ' g'] }) +
    UI.legend([{ c: 'var(--green)', l: t('curve_you') }].concat(s.curve ? [{ c: 'var(--muted)', l: t('b_guide_g') }] : [])) + '<p class="hint">' + t('b_curve_note') + '</p></div>';
  // money of this batch
  h += '<div class="card"><h3>💰 ' + t('b_batch_money') + '</h3>' +
    '<div class="res"><span>🐣 ' + t('b_cost_chicks') + '</span><b>' + C.fmt(s.chicks) + '</b></div>' +
    '<div class="res"><span>🌽 ' + t('b_cost_feed') + ' (' + C.num(s.feedKg) + ' kg)</span><b>' + C.fmt(s.feedCost) + '</b></div>' +
    '<div class="res"><span>💊 ' + t('b_cost_meds') + '</span><b>' + C.fmt(s.meds) + '</b></div>' +
    '<div class="res"><span>🧾 ' + t('b_cost_other') + '</span><b>' + C.fmt(s.other) + '</b></div>' +
    '<div class="res"><span>' + t('b_cost_total') + '</span><b class="r">' + C.fmt(s.cost) + '</b></div>' +
    '<div class="res"><span>' + t('b_income') + '</span><b class="g">' + C.fmt(s.income) + '</b></div>' +
    '<div class="res big st-' + (s.result >= 0 ? 'green' : (closed ? 'red' : 'orange')) + '"><span>' + t('b_result') + '</span><b>' + C.fmt(s.result) + '</b></div>' +
    (!closed && s.beBird != null ? '<div class="res"><span>' + t('b_be_bird') + '</span><b>' + C.fmt(s.beBird) + '</b></div>' + (s.beKg ? '<div class="res"><span>' + t('b_be_kg') + '</span><b>' + C.fmt(s.beKg) + '</b></div>' : '') + '<p class="hint">ℹ️ ' + t('b_be_help') + '</p>' : '') +
    (s.fcr ? '<div class="res"><span>' + t('b_fcr') + '</span><b class="' + (s.fcr > 2.3 ? 'r' : (s.fcr > 1.9 ? 'o' : 'g')) + '">' + s.fcr.toFixed(2) + '</b></div><p class="hint">ℹ️ ' + t('b_fcr_help') + '</p>' : '') +
    '<p class="hint">' + t('b_for_batch_h') + '</p></div>';
  h += '<div class="grid-btns"><a class="gbtn" href="#/form/weigh"><span>⚖️</span>' + t('b_weigh_now') + '</a><a class="gbtn" href="#/form/feeduse"><span>🌽</span>' + t('add_feeduse') + '</a><a class="gbtn" href="#/form/death"><span>⚠️</span>' + t('add_death') + '</a><a class="gbtn" href="#/form/sale"><span>💰</span>' + t('b_sell') + '</a></div>';
  var vx = DB.all('vaccinations').filter(function (v) { return v.flockId === f.id; }).sort(function (a, b) { return a.due < b.due ? -1 : 1; });
  if (vx.length) h += '<h2>💉 ' + t('vaccines') + '</h2><div class="card list">' + vx.map(vaxRow).join('') + '</div><p class="hint">' + t('vax_example') + '</p>';
  h += '<p class="hint">💡 ' + t('b_close_hint') + '</p><button class="btn ghost big" data-act="toggleFlock" data-id="' + f.id + '">' + (closed ? t('reopen') : t('close_flock')) + '</button>' + UI.lessonLink(108, 'b_slow');
  return h;
};

S.weights = function () {
  var h = UI.header('⚖️ ' + t('b_weights'), '#/home', fab('#/form/weigh', t('add')));
  var list = DB.all('weights').filter(C.inMode).sort(function (a, b) { return a.date < b.date ? 1 : -1; });
  h += '<p class="hint">' + t('b_total_kg_h') + '</p><div class="card list">' + (list.length ? list.map(function (w) {
    var f = DB.get('flocks', w.flockId), age = f ? C.ageDays(f, w.date) : 0, g = f && C.bBreed(f).curve ? C.bGuide(age).w : null;
    return row('<b>' + C.num(w.avgG) + ' g</b> · ' + w.n + ' 🐔', C.relDate(w.date) + ' · ' + esc(flockName(w.flockId)) + ' · ' + t('b_day_of', { a: age, b: f ? C.bTarget(f) : '?' }), g ? '<span class="pill st-' + (w.avgG >= g * 0.85 ? 'green' : (w.avgG >= g * 0.7 ? 'orange' : 'red')) + '">' + C.pct(w.avgG / g * 100) + '</span>' : '', '#/form/weigh/' + w.id);
  }).join('') : UI.empty()) + '</div>';
  return h + UI.lessonLink(108, 'b_slow');
};

S.bReports = function () {
  var R = repRange(), r = C.report(R.from, R.to), both = C.farmType() === 'both';
  var sales = DB.all('sales').filter(function (x) { return x.item === 'broilers' && C.inRange(x.date, R.from, R.to); });
  var birds = sales.reduce(function (s, x) { return s + (x.unit === 'kg' ? +x.birds || 0 : +x.qty || 0); }, 0), kg = sales.filter(function (x) { return x.unit === 'kg'; }).reduce(function (s, x) { return s + (+x.qty || 0); }, 0);
  var bInc = sales.reduce(function (s, x) { return s + C.recAmt(x); }, 0);
  var h = UI.header(t('reports'), '#/more') + UI.tabs([{ k: 'week', l: t('week') }, { k: 'month', l: t('month') }], ST.repPeriod, 'repPeriod');
  h += '<div class="period"><button class="icon-btn" data-act="repShift" data-v="-1">‹</button><b>' + C.fmtDate(R.from, { day: 'numeric', month: 'short' }) + ' – ' + C.fmtDate(R.toFull, { day: 'numeric', month: 'short', year: 'numeric' }) + '</b><button class="icon-btn" data-act="repShift" data-v="1"' + (ST.repOffset >= 0 ? ' disabled' : '') + '>›</button></div>';
  h += '<div id="print-area"><h2 class="print-only">' + esc(DB.settings.farmName || t('b_app_name')) + ' — ' + t('report_of') + ' ' + R.from + ' → ' + R.toFull + '</h2><div class="tiles">' +
    '<div class="tile"><small>🍗 ' + t('b_birds_sold') + '</small><b>' + C.num(birds) + '</b><span>' + (kg ? C.num(kg) + ' kg · ' : '') + C.fmt(bInc) + '</span></div>' +
    '<div class="tile st-' + (r.mortality > 3 ? 'red' : (r.mortality > 1.5 ? 'orange' : 'green')) + '"><small>⚠️ ' + t('mortality_rate') + '</small><b>' + r.mortality.toFixed(1) + '%</b><span>' + r.deaths + ' ' + t('dead') + '</span></div>' +
    '<div class="tile"><small>🌽 ' + t('feed_used') + '</small><b>' + C.num(r.feedKg) + ' kg</b><span>' + C.fmt(r.feedCost) + '</span></div>' +
    '<div class="tile st-' + (r.profit >= 0 ? 'green' : 'red') + '"><small>💰 ' + (r.profit >= 0 ? t('profit') : t('loss')) + (both ? ' · ' + t('b_whole_farm') : '') + '</small><b>' + C.fmt(r.profit) + '</b><span>' + t('income') + ' ' + C.fmt(r.income) + '</span></div></div>';
  var batches = DB.all('flocks').filter(C.isB).sort(function (a, b) { return a.arrival < b.arrival ? 1 : -1; });
  if (batches.length) h += '<div class="card"><h3>' + t('b_batch_results') + '</h3><div class="tbl"><table><thead><tr><th>' + t('flock') + '</th><th>🐣</th><th>' + t('mortality') + '</th><th>' + t('b_avg_weight') + '</th><th>FCR</th><th>' + t('b_result') + '</th></tr></thead><tbody>' + batches.map(function (f) {
    var s = C.bStats(f);
    return '<tr><td><a href="#/flock/' + f.id + '">' + esc(f.name) + '</a>' + (f.status === 'closed' ? ' ✅' : '') + '</td><td>' + f.count + '</td><td>' + s.mort.toFixed(1) + '%</td><td>' + (s.lw ? C.num(s.lw.avgG) + ' g' : '—') + '</td><td>' + (s.fcr ? s.fcr.toFixed(2) : '—') + '</td><td class="' + (s.result >= 0 ? 'g' : 'r') + '">' + C.fmt(s.result) + '</td></tr>';
  }).join('') + '</tbody></table></div></div>';
  h += '</div><div class="stack"><button class="btn green big" data-act="shareSummary">💬 ' + t('share_summary') + '</button><button class="btn ghost big" data-act="printReport">📄 ' + t('export_pdf') + '</button>' +
    '<div class="field"><label>' + t('export_csv') + '</label><div class="row2"><select id="csv-table">' + [['sales', t('sales')], ['out', t('expenses')], ['feedUse', t('feed') + ' (' + t('usage') + ')'], ['deaths', t('deaths')], ['weights', t('b_weights')], ['batches', t('b_batch_results')]].map(function (o) { return '<option value="' + o[0] + '">' + o[1] + '</option>'; }).join('') +
    '</select><button class="btn ghost" data-act="exportCsv">⬇ CSV</button></div></div></div>';
  return h + UI.lessonLink(111);
};
(function () {
  var summary = S.summaryText, csv = S.csvRows;
  S.summaryText = function () {
    if (C.mode() !== 'broiler') return summary();
    var R = repRange(), r = C.report(R.from, R.to), s = DB.settings, lines = ['🍗 ' + (s.farmName || t('b_app_name')), t('report_of') + ': ' + C.fmtDate(R.from) + ' – ' + C.fmtDate(R.to), ''];
    C.activeFlocks().forEach(function (f) { var b = C.bStats(f); lines.push('🐣 ' + f.name + ': ' + t('b_day_of', { a: b.age, b: b.target }) + ' · ' + b.alive + ' ' + t('alive') + (b.lw ? ' · ' + b.lw.avgG + ' g' : '') + ' · ' + t('mortality') + ' ' + b.mort.toFixed(1) + '%'); });
    lines.push('🌽 ' + t('feed_used') + ': ' + C.num(r.feedKg) + ' kg', '💰 ' + t('income') + ': ' + C.fmt(r.income), '🧾 ' + t('costs') + ': ' + C.fmt(r.cost), (r.profit >= 0 ? '✅ ' + t('profit') : '🔻 ' + t('loss')) + ': ' + C.fmt(r.profit));
    var al = C.alerts(); if (al.length) lines.push('', '⚠️ ' + al.slice(0, 4).map(function (a) { return a.text; }).join('\n⚠️ '));
    return lines.join('\n');
  };
  S.csvRows = function (which) {
    if (which === 'weights') return [[t('date'), t('flock'), t('b_n_weighed'), 'kg', 'g']].concat(DB.all('weights').map(function (w) { return [w.date, flockName(w.flockId), w.n, w.totalKg, w.avgG]; }));
    if (which === 'batches') return [[t('flock'), t('arrival'), t('count'), t('deaths'), t('mortality'), t('b_avg_weight') + ' (g)', 'FCR', t('b_cost_total'), t('b_income'), t('b_result'), t('currency')]].concat(DB.all('flocks').filter(C.isB).map(function (f) {
      var s = C.bStats(f); return [f.name, f.arrival, f.count, s.dead, s.mort.toFixed(1), s.lw ? s.lw.avgG : '', s.fcr ? s.fcr.toFixed(2) : '', s.cost.toFixed(2), s.income.toFixed(2), s.result.toFixed(2), C.cur()];
    }));
    return csv(which);
  };
})();

/* ---------- planner for one batch ---------- */
/* Default prices are ESTIMATES (no Bukavu broiler prices were found in Nov 2026 research): she replaces them. */
var BPLAN_DEF = { birds: 150, chick: 1.2, feedBag: 32, weight: 2, fcr: 2, mort: 8, days: 42, down: 14, sellBy: 'bird', priceBird: 7, priceKg: 3.5, heat: 25, meds: 0.15, other: 30, labour: 50, house: 900 };
S.bPlan = function () {
  var P = Object.assign({}, BPLAN_DEF, DB.settings.bplan || {}), k = C.cur() === 'CDF' ? +DB.settings.rate : 1;
  function inp(key, label, hint, money) {
    var v = P[key]; if (money) v = Math.round(v * k * 100) / 100;
    var box = '<input class="green-in" type="number" inputmode="decimal" data-bplan="' + key + '"' + (money ? ' data-money="1"' : '') + ' value="' + v + '">';
    if (money) box = '<div class="money-in">' + box + '<span class="unit">' + C.sym() + '</span></div>';
    return '<div class="field"><label>' + label + '</label>' + box + (hint ? '<div class="hint">' + hint + '</div>' : '') + '</div>';
  }
  var h = UI.header('🍗 ' + t('plan'), '#/more') + '<div class="note">💡 ' + t('b_plan_advice') + '</div>';
  h += '<p class="muted">' + t('b_plan_intro') + '</p><div class="note st-orange">⚠️ ' + t('plan_est') + '</div><p class="hint">💵 ' + t('plan_cur', { s: C.sym() === 'FC' ? 'FC (CDF)' : '$ (USD)' }) + ' <a href="#/settings">' + t('settings') + ' →</a></p>';
  h += '<div class="card"><div class="field"><label>' + t('b_plan_birds') + '</label><div class="chips">' + [100, 150, 200, 300, 500].map(function (n) { return '<button class="chip' + (+P.birds === n ? ' on' : '') + '" data-act="bPlanSet" data-k="birds" data-v="' + n + '">' + n + '</button>'; }).join('') + '</div>' +
    '<input class="green-in" type="number" inputmode="numeric" min="1" data-bplan="birds" value="' + P.birds + '" aria-label="' + esc(t('b_plan_birds')) + '"><div class="hint">✏️ ' + t('plan_birds_any') + '</div></div>' +
    inp('chick', t('b_plan_chick'), null, true) + inp('feedBag', t('b_plan_feed'), null, true) +
    '<div class="field"><label>' + t('b_plan_sellby') + '</label><div class="chips"><button class="chip' + (P.sellBy === 'bird' ? ' on' : '') + '" data-act="bPlanSet" data-k="sellBy" data-v="bird">🐔 ' + t('b_sell_bird') + '</button><button class="chip' + (P.sellBy === 'kg' ? ' on' : '') + '" data-act="bPlanSet" data-k="sellBy" data-v="kg">⚖️ ' + t('b_sell_kg') + '</button></div></div>' +
    (P.sellBy === 'kg' ? inp('priceKg', t('b_plan_price_kg'), null, true) : inp('priceBird', t('b_plan_price_bird'), null, true)) +
    inp('weight', t('b_plan_weight')) + inp('fcr', t('b_plan_fcr'), t('b_plan_fcr_h')) + inp('mort', t('b_plan_mort'), '≈ 7,6 % : 444 ' + ({ fr: 'éleveurs en Zambie (2025)', en: 'farmers in Zambia (2025)', sw: 'wafugaji Zambia (2025)' }[I18N.lang])) +
    inp('days', t('b_plan_days')) + inp('down', t('b_plan_down')) + inp('heat', t('b_plan_heat'), null, true) + inp('meds', t('b_plan_meds'), null, true) +
    inp('other', t('b_plan_other'), null, true) + inp('labour', t('b_plan_labour'), null, true) + inp('house', t('b_plan_house'), null, true) + '</div>';
  h += '<div class="card" id="bplan-out">' + bPlanResult(P) + '</div><a class="btn ghost big" href="#/house/plan">🏠 ' + t('hp_see', { n: C.num(P.birds) }) + '</a>' + UI.lessonLink(102);
  return h;
};
function bPlanResult(P) {
  var sold = P.birds * (1 - P.mort / 100), liveKg = sold * P.weight;
  var feedKg = liveKg * P.fcr * 1.03, bags = feedKg / 50;   // +3%: birds that died also ate
  var months = (P.days + P.down) / 30.4;
  var feed = bags * P.feedBag, chicks = P.birds * P.chick, labour = P.labour * months;
  var cost = chicks + feed + P.heat + P.meds * P.birds + P.other + labour;
  var income = P.sellBy === 'kg' ? liveKg * P.priceKg : sold * P.priceBird, profit = income - cost;
  var perYear = Math.floor(365 / Math.max(1, P.days + P.down));
  var f = function (v) { return C.fmt(C.conv(v, 'USD', DB.settings.rate)); }, lvl = profit <= 0 ? 'red' : (profit / cost < 0.1 ? 'orange' : 'green');
  return '<h3>📊 ' + t('b_pr_title') + '</h3>' +
    '<div class="res"><span>' + t('b_pr_sold') + '</span><b>' + C.num(sold) + '</b></div>' +
    '<div class="res"><span>' + t('b_pr_bags') + '</span><b>' + C.num(bags, 1) + '</b></div>' +
    '<div class="res"><span>' + t('b_pr_cost') + '</span><b class="r">' + f(cost) + '</b></div>' +
    '<div class="res"><span>' + t('b_pr_income') + '</span><b class="g">' + f(income) + '</b></div>' +
    '<div class="res big st-' + lvl + '"><span>' + t('b_pr_profit') + '</span><b>' + f(profit) + '</b></div>' +
    '<div class="res"><span>' + t('b_pr_per_bird') + '</span><b>' + f(sold ? profit / sold : 0) + '</b></div>' +
    '<div class="res st-' + lvl + '"><span>' + t('b_pr_be_bird') + '</span><b>' + f(sold ? cost / sold : 0) + '</b></div>' +
    '<div class="res"><span>' + t('b_pr_be_kg') + '</span><b>' + f(liveKg ? cost / liveKg : 0) + '</b></div>' +
    '<div class="res"><span>' + t('b_pr_feed_share') + '</span><b>' + C.pct(feed / cost * 100) + '</b></div>' +
    '<div class="res"><span>' + t('b_pr_batches') + '</span><b>' + perYear + '</b></div>' +
    '<div class="res"><span>' + t('b_pr_year') + '</span><b class="' + (profit >= 0 ? 'g' : 'r') + '">' + f(profit * perYear) + '</b></div>' +
    '<div class="res"><span>' + t('b_pr_startup') + '</span><b>' + f(P.house + cost) + '</b></div>' +
    '<p class="hint">📐 ' + t('b_pr_space', { m2: C.num(P.birds / 10) }) + '</p><p class="hint">ℹ️ ' + t('b_pr_note') + '</p>';
}
ACT.bPlanSet = function (el) {
  var P = Object.assign({}, BPLAN_DEF, DB.settings.bplan || {}), k = el.getAttribute('data-k'), v = el.getAttribute('data-v');
  P[k] = k === 'sellBy' ? v : +v; DB.setSetting('bplan', P); APP.route();
};
(function () {
  var bind = APP.bindPage;
  APP.bindPage = function (root, name) {
    bind(root, name);
    if (name !== 'plan' || C.mode() !== 'broiler') return;
    root.addEventListener('input', function (e) {
      var el = e.target.closest('[data-bplan]'); if (!el) return;
      var P = Object.assign({}, BPLAN_DEF, DB.settings.bplan || {}), v = +el.value || 0;
      if (el.getAttribute('data-money') && C.cur() === 'CDF') v = v / (+DB.settings.rate || 1);
      P[el.getAttribute('data-bplan')] = v; DB.setSetting('bplan', P);
      if (el.getAttribute('data-bplan') === 'birds') UI.$$('[data-k="birds"]', root).forEach(function (b) { b.classList.toggle('on', +b.getAttribute('data-v') === v); });
      root.querySelector('#bplan-out').innerHTML = bPlanResult(P);
    });
  };
  /* opening a lesson from the other side's course keeps its list as the "back" page */
  var lesson = S.lesson;
  S.lesson = function (id) { var side = +id > 100 ? 'broiler' : 'layer'; ST.courseTab = side === C.mode() ? ST.courseTab : side; return lesson(id); };
  /* quick-help pages opened from the meat side point to the meat course */
  if (window.renderHelp) {
    var help = renderHelp;
    renderHelp = function (id) {
      var meta = REF.help.find(function (x) { return x.id === id; }) || {}, keep = meta.module;
      if (C.mode() === 'broiler' && B_HELP_MOD[id]) meta.module = B_HELP_MOD[id];
      try { return help(id); } finally { meta.module = keep; }
    };
  }
  /* closing a batch remembers the day (for its final result) */
  var toggle = ACT.toggleFlock;
  ACT.toggleFlock = function (el) {
    var f = DB.get('flocks', el.getAttribute('data-id'));
    if (f && C.isB(f)) DB.update('flocks', f.id, { closedDate: f.status === 'closed' ? null : C.today() });
    toggle(el);
  };
})();

/* ---------- example data: one batch of 200 Cobb chicks, 24 days old ---------- */
SAMPLE.broiler = function (rate, feedSup, cust) {
  var today = C.today(), age = 24, sup = DB.add('contacts', { type: 'supplier', name: 'Couvoir poussins chair (exemple)', phone: '+250 700 000 001', place: 'Rusizi' });
  var b = DB.add('flocks', { kind: 'broiler', name: 'Bande 1 – Cobb', breed: 'cobb', arrival: C.addDays(today, -age), ageArrival: 0, count: 200, targetDays: 42, amount: 240, cur: 'USD', rate: rate, supplierId: sup.id, status: 'active' });
  DB.addMany('vaccinations', C.makeSchedule(b).map(function (v) { if (v.due < today) { v.done = true; v.doneDate = v.due; } return v; }));
  DB.addMany('deaths', [{ flockId: b.id, date: C.addDays(today, -age + 1), count: 3, cause: 'cold' }, { flockId: b.id, date: C.addDays(today, -age + 3), count: 2, cause: 'unknown' }, { flockId: b.id, date: C.addDays(today, -9), count: 1, cause: 'unknown' }]);
  DB.addMany('feedBuys', [
    { date: C.addDays(today, -age), type: 'b_starter', kg: 150, kgPerBag: 50, amount: 102, cur: 'USD', rate: rate, supplierId: feedSup.id, paid: true },
    { date: C.addDays(today, -age + 12), type: 'b_grower', kg: 300, kgPerBag: 50, amount: 192, cur: 'USD', rate: rate, supplierId: feedSup.id, paid: true }]);
  var use = [];
  for (var d = 0; d < age; d++) {
    var date = C.addDays(today, -age + d), al = C.alive(b, date), g = C.bGuide(d).day * 0.92;
    use.push({ flockId: b.id, date: date, type: d <= REF.bPhase.starter ? 'b_starter' : 'b_grower', kg: Math.round(al * g / 100) / 10 });
  }
  DB.addMany('feedUse', use);
  DB.addMany('weights', [7, 14, 21].map(function (d, i) { var avg = [185, 470, 900][i]; return { flockId: b.id, date: C.addDays(today, -age + d), n: 10, totalKg: avg / 100, avgG: avg }; }));
  DB.addMany('expenses', [{ date: C.addDays(today, -age), category: 'electricity', amount: 45000, cur: 'CDF', rate: rate, note: 'Charbon pour les poussins', paid: true, flockId: b.id },
    { date: C.addDays(today, -age - 1), category: 'other', amount: 15, cur: 'USD', rate: rate, note: 'Copeaux de bois (litière)', paid: true, flockId: b.id }]);
  DB.add('treatments', { flockId: b.id, date: C.addDays(today, -6), product: 'Vitamines (exemple)', reason: 'Après vaccin', dose: '1 g / L', days: 3, endDate: C.addDays(today, -4), withdrawal: 0, amount: 6, cur: 'USD', rate: rate });
  DB.addMany('prices', [{ date: C.addDays(today, -20), item: 'b_live_bird', amount: 16000, cur: 'CDF', rate: rate, place: 'Marché de Kadutu' }, { date: C.addDays(today, -5), item: 'b_live_bird', amount: 17000, cur: 'CDF', rate: rate, place: 'Marché de Kadutu' },
    { date: C.addDays(today, -age), item: 'b_doc', amount: 1.2, cur: 'USD', rate: rate, place: 'Rusizi' }]);
  C.seedBTasks();
};
