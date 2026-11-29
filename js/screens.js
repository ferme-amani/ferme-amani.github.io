/* Screens. Each returns an HTML string; APP.afterRender(root) may bind extra events. */
var S = {};
var ST = { healthTab: 'vax', moneyTab: 'sales', contactsTab: 'customer', feedTab: 'buy', repPeriod: 'week', repOffset: 0, priceItem: 'egg_tray', bPriceItem: 'b_live_bird', courseTab: null };

function lvlFor(v, good, watch) { return v >= good ? 'green' : (v >= watch ? 'orange' : 'red'); }
function row(main, sub, right, href, cls) {
  return '<a class="row ' + (cls || '') + '"' + (href ? ' href="' + href + '"' : '') + '><div class="row-main"><div>' + main + '</div>' + (sub ? '<small>' + sub + '</small>' : '') + '</div>' + (right ? '<div class="row-r">' + right + '</div>' : '') + '</a>';
}
function fab(href, label) { return '<a class="fab-mini" href="' + href + '">＋ ' + esc(label) + '</a>'; }
function flockName(id) { var f = DB.get('flocks', id); return f ? f.name : '—'; }
function contactName(id, fallback) { var c = id && DB.get('contacts', id); return c ? c.name : (fallback || ''); }

/* ================= HOME ================= */
S.home = function () {
  if (C.mode() === 'broiler') return S.bHome();
  var s = DB.settings, today = C.today(), h = '';
  var name = s.ownerName ? ', ' + esc(s.ownerName) : '';
  h += '<div class="home-head"><div><small>' + C.fmtDate(today, { weekday: 'long', day: 'numeric', month: 'long' }) + '</small><h1>' + t('hello') + name + ' 👋</h1></div></div>';
  if (s.sample) h += '<div class="banner">🧪 ' + t('sample_banner') + ' <button class="btn small ghost" data-act="clearSample">' + t('clear_sample') + '</button></div>';
  h += S.bNewsCard();

  var flocks = C.activeFlocks();
  if (!flocks.length) {
    return h + '<div class="card center welcome"><div class="big-emoji">🐔🥚</div><p>' + t('no_flock') + '</p>' +
      '<a class="btn green big" href="#/form/flock">＋ ' + t('add_flock') + '</a>' +
      '<a class="btn ghost big" href="#/plan">🧮 ' + t('plan') + '</a><a class="btn ghost big" href="#/course">📚 ' + t('course') + '</a></div>';
  }

  // eggs today
  var eggsT = C.eggsSum(today, today), tr_ = C.trays(eggsT - C.brokenSum(today, today)), hd = C.henDay(today, today), layers = C.layerFlocks(today);
  var guide = layers.length ? C.guideLay(C.ageWeeks(layers[0])) : null;
  var eggLvl = hd == null || guide == null ? 'none' : lvlFor(hd, guide - 12, guide - 25);
  h += '<a class="card hero st-' + eggLvl + '" href="' + (C.eggRecs(today, today).length ? '#/eggs' : '#/form/eggs') + '"><div class="hero-l"><small>' + t('eggs_today') + '</small>' +
    (C.eggRecs(today, today).length ? '<div class="hero-n">' + C.num(eggsT) + '</div><div>' + t('trays_and', { t: tr_.t, e: tr_.e }) + '</div>'
      : '<div class="hero-n muted">—</div><div class="btn green small">＋ ' + t('record_eggs') + '</div>') + '</div>' +
    (hd != null ? '<div class="hero-r"><div class="ring" style="--p:' + Math.min(100, hd) + '"><span>' + C.pct(hd) + '</span></div><small>' + t('laying_rate') + '</small></div>' : '') + '</a>';

  // alerts
  var al = C.alerts();
  h += '<h2>' + t('alerts') + '</h2>';
  if (!al.length) h += '<div class="alert st-green">✅ ' + t('all_good') + '</div>';
  al.slice(0, 6).forEach(function (a) {
    h += '<div class="alert st-' + a.lvl + '"><a href="' + a.go + '">' + a.icon + ' ' + esc(a.text) + '</a>' + (a.mod || a.help ? '<div class="alert-links">' + UI.lessonLink(a.mod, a.help) + '</div>' : '') + '</div>';
  });

  // tiles
  var ws = C.weekStart(today), span = C.diff(ws, today);
  var wNow = C.eggsSum(ws, today), wPrev = C.eggsSum(C.addDays(ws, -7), C.addDays(ws, -7 + span));
  var ms = C.monthStart(today), mi = C.moneyIn(ms, today), mo = C.moneyOut(ms, today);
  h += '<div class="tiles">';
  h += '<a class="tile" href="#/eggs"><small>🥚 ' + t('this_week') + '</small><b>' + C.num(wNow) + '</b><span class="' + (wNow >= wPrev ? 'up' : 'down') + '">' + (wPrev ? (wNow >= wPrev ? '▲ ' : '▼ ') + C.num(Math.abs(wNow - wPrev)) + ' vs ' + t('last_week').toLowerCase() : '') + '</span></a>';
  h += '<a class="tile" href="#/flocks"><small>🐔 ' + t('birds_alive') + '</small><b>' + C.num(C.totalAlive()) + '</b><span>' + flocks.length + ' ' + t('flock').toLowerCase() + (flocks.length > 1 ? 's' : '') + '</span></a>';
  C.neededFeedTypes().filter(function (x) { return x !== 'ingredient'; }).forEach(function (type) {
    var d = C.feedDaysLeft(type), lvl = d == null ? 'none' : (d <= 3 ? 'red' : (d <= 7 ? 'orange' : 'green'));
    h += '<a class="tile st-' + lvl + '" href="#/feed"><small>' + FEED_ICONS[type] + ' ' + t('feed_' + type) + '</small><b>' + C.num(Math.max(0, C.feedStock(type))) + ' kg</b><span>' + (d != null ? t('days_left', { d: d }) : '') + '</span></a>';
  });
  h += '<a class="tile wide" href="#/money"><small>💰 ' + t('month_money') + '</small><div class="mrow"><span>' + t('money_in') + '<b class="g">' + C.fmt(mi) + '</b></span><span>' + t('money_out') + '<b class="r">' + C.fmt(mo) + '</b></span><span>' + (mi - mo >= 0 ? t('profit') : t('loss')) + '<b class="' + (mi - mo >= 0 ? 'g' : 'r') + '">' + C.fmt(mi - mo) + '</b></span></div></a>';
  h += '</div>';

  // chart 14 days
  var bars = [], line = [];
  for (var i = 13; i >= 0; i--) {
    var d = C.addDays(today, -i), n = C.eggsSum(d, d);
    bars.push({ l: d.slice(8), v: n, c: d === today ? 'var(--green-d)' : 'var(--green)' });
  }
  h += '<div class="card"><h3>' + t('daily_eggs') + '</h3>' + UI.bars(bars, { h: 110 }) + '</div>';

  // upcoming
  var up = C.pendingVax().slice(0, 3);
  var tasks = C.homeTasks(), td = tasks.filter(function (x) { return C.taskDone(x); }).length, prep = tasks.length && tasks[0].freq === 'once';
  h += '<h2>' + t('upcoming') + '</h2><div class="card list">';
  h += row('✅ ' + t(prep ? 'prep_title' : 'tasks_today'), t('tasks_done', { a: td, b: tasks.length }), '<span class="pill ' + (td === tasks.length ? 'st-green' : 'st-orange') + '">' + td + '/' + tasks.length + '</span>', '#/tasks');
  up.forEach(function (v) {
    var dd = C.diff(today, v.due);
    h += row((v.kind === 'deworm' ? '🪱 ' : '💉 ') + esc(C.vaxName(v)), esc(flockName(v.flockId)) + ' · ' + C.vaxMethod(v), '<span class="pill ' + (dd < 0 ? 'st-red' : (dd <= 2 ? 'st-orange' : '')) + '">' + C.relDate(v.due) + '</span>', '#/health');
  });
  h += '</div>';
  return h;
};

/* ================= ADD MENU ================= */
S.add = function () {
  if (C.mode() === 'broiler') return S.bAdd();
  var items = [['eggs', '🥚', 'add_eggs'], ['feeduse', '🌽', 'add_feeduse'], ['sale', '💰', 'add_sale'], ['expense', '🧾', 'add_expense'],
    ['feedbuy', '🛍', 'add_feedbuy'], ['death', '⚠️', 'add_death'], ['treat', '💊', 'add_treat'], ['price', '🏷️', 'add_price'],
    ['vet', '🩺', 'add_vet'], ['flock', '🐣', 'add_flock'], ['contact', '👤', 'add_contact'], ['project', '🎯', 'add_project']];
  return UI.header(t('add_title')) + '<div class="grid-btns">' + items.map(function (i) {
    return '<a class="gbtn" href="#/form/' + i[0] + '"><span>' + i[1] + '</span>' + t(i[2]) + '</a>';
  }).join('') + '</div>';
};

/* ================= FLOCKS ================= */
S.flocks = function () {
  if (C.mode() === 'broiler') return S.bFlocks();
  var h = UI.header(t('flocks'), null, fab('#/form/flock', t('add')));
  var all = DB.all('flocks').filter(function (f) { return !C.isB(f); });
  if (!all.length) return h + UI.empty(t('flock_hint'));
  h += '<p class="muted">' + t('flock_hint') + '</p>';
  all.slice().sort(function (a, b) { return (a.status === 'closed') - (b.status === 'closed') || (a.arrival < b.arrival ? 1 : -1); }).forEach(function (f) {
    var st = C.stage(f), al = C.alive(f), dead = C.deathsOf(f.id, C.today()), mort = f.count ? dead / f.count * 100 : 0;
    h += '<a class="card flock' + (f.status === 'closed' ? ' closed' : '') + '" href="#/flock/' + f.id + '"><div class="flock-ic">' + FEED_ICONS[st] + '</div><div class="flock-b"><b>' + esc(f.name) + '</b> <span class="pill">' + (f.status === 'closed' ? t('closed') : t('stage_' + st)) + '</span><br><small>' +
      esc(tr((REF.breeds.find(function (b) { return b.key === f.breed; }) || {}).name || f.breed)) + ' · ' + t('age') + ': ' + C.ageWeeks(f) + ' ' + t('weeks') + '</small><div class="flock-n"><span><b>' + C.num(al) + '</b> ' + t('alive') + '</span><span class="' + (mort > 5 ? 'r' : '') + '">' + t('mortality') + ' ' + mort.toFixed(1) + '%</span></div></div></a>';
  });
  return h;
};

S.flock = function (id) {
  var f = DB.get('flocks', id); if (!f) return UI.empty();
  if (C.isB(f)) return S.bFlock(f);
  var today = C.today(), al = C.alive(f), dead = C.deathsOf(f.id, today), sold = C.soldOf(f.id, today), wk = C.ageWeeks(f), st = C.stage(f);
  var h = UI.header(f.name, '#/flocks', '<a class="icon-btn" href="#/form/flock/' + f.id + '">✏️</a>');
  h += '<div class="tiles"><div class="tile"><small>' + t('age') + '</small><b>' + wk + ' ' + t('weeks') + '</b><span>' + t('stage_' + st) + '</span></div>' +
    '<div class="tile"><small>' + t('birds_alive') + '</small><b>' + C.num(al) + '</b><span>/' + f.count + '</span></div>' +
    '<div class="tile"><small>' + t('deaths') + '</small><b>' + dead + '</b><span>' + (f.count ? (dead / f.count * 100).toFixed(1) : 0) + '%</span></div>' +
    '<div class="tile"><small>' + t('sold') + '</small><b>' + sold + '</b><span></span></div></div>';
  // laying curve: weekly hen-day by age vs guide
  var breed = REF.breeds.find(function (b) { return b.key === f.breed; }) || {};
  var weeks = {};
  C.eggRecs('0000', '9999', f.id).forEach(function (e) {
    var w = C.ageWeeks(f, e.date); weeks[w] = weeks[w] || { e: 0, h: 0 }; weeks[w].e += +e.collected; weeks[w].h += C.alive(f, e.date);
  });
  var you = Object.keys(weeks).map(Number).sort(function (a, b) { return a - b; }).map(function (w) { return [w, weeks[w].e / weeks[w].h * 100]; });
  if (wk >= 16 || you.length) {
    var series = [];
    if (breed.curve) { var g = []; for (var w = 17; w <= Math.max(wk + 4, 40); w++) g.push([w, C.guideLay(w)]); series.push({ pts: g, c: 'var(--muted)', dash: true, w: 2 }); }
    if (you.length) series.push({ pts: you, c: 'var(--green)', dots: true });
    if (series.length) h += '<div class="card"><h3>' + t('production_curve') + '</h3>' + UI.lines(series, { y0: 0, y1: 100, xl: [t('week_n', { n: 17 }), t('week_n', { n: Math.max(wk + 4, 40) })], yl: ['0', '100%'] }) +
      UI.legend([{ c: 'var(--green)', l: t('curve_you') }].concat(breed.curve ? [{ c: 'var(--muted)', l: t('curve_guide') }] : [])) + '<p class="hint">' + t('curve_note') + '</p></div>';
  }
  // vaccines for this flock
  var vx = DB.all('vaccinations').filter(function (v) { return v.flockId === f.id; }).sort(function (a, b) { return a.due < b.due ? -1 : 1; });
  h += '<h2>💉 ' + t('vaccines') + '</h2>' + (f.ageArrival > 0 ? '<div class="note">' + t('vax_record_note') + '</div>' : '') + '<div class="card list">' + vx.slice(0, 40).map(vaxRow).join('') + '</div><p class="hint">' + t('vax_example') + '</p>';
  h += '<div class="row2 mt"><button class="btn ghost" data-act="toggleFlock" data-id="' + f.id + '">' + (f.status === 'closed' ? t('reopen') : t('close_flock')) + '</button><a class="btn ghost" href="#/form/death">⚠️ ' + t('add_death') + '</a></div>';
  return h;
};

function vaxRow(v) {
  var dd = C.diff(C.today(), v.due), lvl = v.done ? 'green' : (dd < 0 ? 'red' : (dd <= 2 ? 'orange' : ''));
  var right = v.done ? '<span class="pill st-green">✓ ' + C.fmtDate(v.doneDate) + '</span>' : '<button class="btn small ' + (lvl === 'red' ? 'red' : 'green') + '" data-act="vaxDone" data-id="' + v.id + '">' + t('mark_done') + '</button>';
  return '<div class="row' + (v.done ? ' done' : '') + '"><div class="row-main"><div>' + (v.kind === 'deworm' ? '🪱 ' : '💉 ') + esc(C.vaxName(v)) + '</div><small>' +
    (v.done ? '' : '<span class="pill ' + (lvl ? 'st-' + lvl : '') + '">' + (dd < 0 ? t('late') + ' · ' : '') + C.relDate(v.due) + '</span> ') + C.vaxMethod(v) + ' · ' + t('week_n', { n: Math.floor(v.day / 7) }) + ' · ' + esc(flockName(v.flockId)) + '</small></div><div class="row-r">' + right + '</div></div>';
}

/* ================= EGGS ================= */
S.eggs = function () {
  var today = C.today(), h = UI.header(t('eggs'), '#/home', fab('#/form/eggs', t('add')));
  var from = C.addDays(today, -29), bars = [], line = [];
  for (var i = 29; i >= 0; i--) {
    var d = C.addDays(today, -i), hd = C.henDay(d, d);
    bars.push({ l: d.slice(8), v: hd || 0, c: hd == null ? 'var(--line)' : (hd >= 75 ? 'var(--green)' : (hd >= 55 ? 'var(--orange)' : 'var(--red)')) });
    var lf = C.layerFlocks(d)[0]; line.push(lf && (REF.breeds.find(function (b) { return b.key === lf.breed; }) || {}).curve ? C.guideLay(C.ageWeeks(lf, d)) : null);
  }
  var hd30 = C.henDay(from, today);
  h += '<div class="tiles"><div class="tile"><small>' + t('last30') + '</small><b>' + C.num(C.eggsSum(from, today)) + '</b><span>' + t('trays_and', C.trays(C.eggsSum(from, today) - C.brokenSum(from, today))) + '</span></div>' +
    '<div class="tile"><small>' + t('hen_day') + '</small><b>' + (hd30 == null ? '—' : C.pct(hd30)) + '</b><span>' + t('eggs_broken') + ': ' + C.brokenSum(from, today) + '</span></div></div>';
  h += '<div class="card"><h3>' + t('hen_day') + ' · ' + t('last30') + '</h3>' + UI.bars(bars, { max: 100, line: line, fmt: function (v) { return Math.round(v) + '%'; } }) +
    UI.legend([{ c: 'var(--green)', l: '≥ 75%' }, { c: 'var(--orange)', l: '55–75%' }, { c: 'var(--red)', l: '< 55%' }, { c: 'var(--muted)', l: t('curve_guide') }]) +
    '<p class="hint">ℹ️ ' + t('hen_day_help') + '</p>' + UI.lessonLink(7, 'stopped') + '</div>';
  var recs = DB.all('eggs').slice().sort(function (a, b) { return a.date < b.date ? 1 : -1; }).slice(0, 40);
  h += '<div class="card list">' + (recs.length ? recs.map(function (e) {
    var f = DB.get('flocks', e.flockId), al = f ? C.alive(f, e.date) : 0, p = al ? e.collected / al * 100 : 0, tr_ = C.trays(e.collected - e.broken);
    return row('<b>' + e.collected + '</b> 🥚 ' + (e.broken ? '<small class="r">(' + e.broken + ' ✗)</small>' : ''), C.relDate(e.date) + ' · ' + esc(flockName(e.flockId)) + ' · ' + t('trays_and', tr_), '<span class="pill st-' + lvlFor(p, 75, 55) + '">' + C.pct(p) + '</span>', '#/form/eggs/' + e.id);
  }).join('') : UI.empty()) + '</div>';
  return h;
};

/* ================= FEED ================= */
S.feed = function () {
  var today = C.today(), from = C.addDays(today, -29), h = UI.header(t('feed'), '#/home');
  h += '<div class="row2"><a class="btn green" href="#/form/feeduse">🌽 ' + t('add_feeduse') + '</a><a class="btn ghost" href="#/form/feedbuy">🛍 ' + t('add_feedbuy') + '</a></div>';
  h += '<div class="tiles">';
  C.feedTypes().forEach(function (type) {
    var stock = C.feedStock(type), use = C.dailyUse(type), d = C.feedDaysLeft(type);
    if (!stock && !use.kg && type !== 'layer' && type !== 'b_starter') return;
    var lvl = d == null ? 'none' : (d <= 3 ? 'red' : (d <= 7 ? 'orange' : 'green'));
    h += '<div class="tile st-' + lvl + '"><small>' + FEED_ICONS[type] + ' ' + t('feed_' + type) + '</small><b>' + C.num(Math.max(0, stock)) + ' kg</b><span>' + (stock > 0 ? '≈ ' + (stock / 50).toFixed(1) + ' ' + t('bags') : '') + (d != null && type !== 'ingredient' ? ' · ' + t('days_left', { d: d }) : '') + '</span>' +
      (use.kg && type !== 'ingredient' ? '<span class="hint">' + C.num(use.kg, 1) + ' kg/' + ({ fr: 'jour', en: 'day', sw: 'siku' }[I18N.lang]) + (use.est ? ' — ' + t('est_use') : '') + '</span>' : '') + '</div>';
  });
  h += '</div>';
  var eggs = C.mode() === 'broiler' ? 0 : C.eggsSum(from, today), fc = C.feedCost(from, today);
  if (eggs && fc) h += '<div class="card"><h3>' + t('last30') + '</h3><div class="mrow"><span>' + t('feed_cost_egg') + '<b>' + C.fmt(fc / eggs) + '</b></span><span>' + t('feed_cost_tray') + '<b>' + C.fmt(fc / eggs * 30) + '</b></span><span>' + t('feed_used') + '<b>' + C.num(C.feedUsed(from, today)) + ' kg</b></span></div></div>';
  h += UI.tabs([{ k: 'buy', l: t('purchases') }, { k: 'use', l: t('usage') }], ST.feedTab, 'feedTab');
  if (ST.feedTab === 'buy') {
    var b = DB.all('feedBuys').filter(function (r) { return C.feedInMode(r.type); }).sort(function (a, c) { return a.date < c.date ? 1 : -1; });
    h += '<div class="card list">' + (b.length ? b.map(function (r) {
      return row(FEED_ICONS[r.type] + ' ' + t('feed_' + r.type) + ' · <b>' + C.num(r.kg) + ' kg</b>', C.relDate(r.date) + (r.supplierId ? ' · ' + esc(contactName(r.supplierId)) : '') + (r.paid === false ? ' · <span class="r">' + t('owed') + '</span>' : ''), C.fmtRec(r), '#/form/feedbuy/' + r.id);
    }).join('') : UI.empty()) + '</div>';
  } else {
    var u = DB.all('feedUse').filter(function (r) { return C.feedInMode(r.type); }).sort(function (a, c) { return a.date < c.date ? 1 : -1; }).slice(0, 60);
    h += '<div class="card list">' + (u.length ? u.map(function (r) {
      var f = DB.get('flocks', r.flockId), al = f ? C.alive(f, r.date) : 0;
      return row(FEED_ICONS[r.type] + ' <b>' + C.num(r.kg, 1) + ' kg</b>', C.relDate(r.date) + ' · ' + esc(flockName(r.flockId)), al ? Math.round(r.kg * 1000 / al) + ' ' + t('per_bird_day') : '', '#/form/feeduse/' + r.id);
    }).join('') : UI.empty()) + '</div>';
  }
  return h + (C.mode() === 'broiler' ? UI.lessonLink(106, 'mould') : UI.lessonLink(8, 'mould'));
};

/* ================= HEALTH ================= */
S.health = function () {
  var h = UI.header(t('health'), '#/home');
  h += '<div class="row2"><a class="btn ghost" href="#/form/death">⚠️ ' + t('add_death') + '</a><a class="btn ghost" href="#/form/treat">💊 ' + t('add_treat') + '</a></div>';
  h += UI.tabs([{ k: 'vax', l: '💉 ' + t('vaccines') }, { k: 'treat', l: '💊 ' + t('treatments') }, { k: 'death', l: '⚠️ ' + t('deaths') }, { k: 'vet', l: '🩺 ' + t('vet_visits') }], ST.healthTab, 'healthTab');
  if (ST.healthTab === 'vax') {
    var pend = C.pendingVax(), done = DB.all('vaccinations').filter(function (v) { return v.done && C.inMode(v); }).sort(function (a, b) { return a.doneDate < b.doneDate ? 1 : -1; });
    h += '<div class="note">⚠️ ' + t('vax_example') + '</div>';
    h += '<div class="card list">' + (pend.length ? pend.slice(0, 15).map(vaxRow).join('') : UI.empty()) + '</div>';
    if (done.length) h += '<h3>✓ ' + t('done') + '</h3><div class="card list">' + done.slice(0, 15).map(vaxRow).join('') + '</div>';
    h += C.mode() === 'broiler' ? UI.lessonLink(107) : UI.lessonLink(11);
  } else if (ST.healthTab === 'treat') {
    var tr_ = DB.all('treatments').filter(C.inMode).sort(function (a, b) { return a.date < b.date ? 1 : -1; });
    h += '<div class="card list">' + (tr_.length ? tr_.map(function (r) {
      var end = C.addDays(r.endDate || r.date, r.withdrawal || 0), active = r.withdrawal && end >= C.today();
      return row('💊 ' + esc(r.product), C.relDate(r.date) + ' · ' + esc(flockName(r.flockId)) + (r.reason ? ' · ' + esc(r.reason) : '') + (active ? '<br><span class="r">⛔ ' + t('al_withdraw', { p: '', d: C.fmtDate(end) }).replace('()', '') + '</span>' : ''), r.amount ? C.fmtRec(r) : '', '#/form/treat/' + r.id);
    }).join('') : UI.empty()) + '</div>';
  } else if (ST.healthTab === 'death') {
    var d = DB.all('deaths').filter(C.inMode).sort(function (a, b) { return a.date < b.date ? 1 : -1; });
    h += '<div class="card list">' + (d.length ? d.map(function (r) {
      return row('⚠️ <b>' + r.count + '</b> · ' + t('c_' + (r.cause || 'unknown')), C.relDate(r.date) + ' · ' + esc(flockName(r.flockId)) + (r.notes ? ' · ' + esc(r.notes) : ''), '', '#/form/death/' + r.id);
    }).join('') : UI.empty()) + '</div>' + (C.mode() === 'broiler' ? UI.lessonLink(107, 'deaths') : UI.lessonLink(12, 'deaths'));
  } else {
    var v = DB.all('vetVisits').slice().sort(function (a, b) { return a.date < b.date ? 1 : -1; });
    h += fab('#/form/vet', t('add_vet')) + '<div class="card list">' + (v.length ? v.map(function (r) {
      return row('🩺 ' + esc(r.vet || t('add_vet')), C.relDate(r.date) + (r.advice ? ' · ' + esc(r.advice) : ''), r.amount ? C.fmtRec(r) : '', '#/form/vet/' + r.id);
    }).join('') : UI.empty()) + '</div>';
  }
  return h;
};

/* ================= MONEY ================= */
S.money = function () {
  var today = C.today(), ms = C.monthStart(today), mi = C.moneyIn(ms, today), mo = C.moneyOut(ms, today);
  var h = UI.header(t('money'));
  h += '<div class="row2"><a class="btn green" href="#/form/sale">💰 ' + t('add_sale') + '</a><a class="btn ghost" href="#/form/expense">🧾 ' + t('add_expense') + '</a></div>';
  h += '<div class="card"><h3>' + t('money_month') + '</h3><div class="mrow"><span>' + t('money_in') + '<b class="g">' + C.fmt(mi) + '</b></span><span>' + t('money_out') + '<b class="r">' + C.fmt(mo) + '</b></span><span>' + (mi >= mo ? t('profit') : t('loss')) + '<b class="' + (mi >= mo ? 'g' : 'r') + '">' + C.fmt(mi - mo) + '</b></span></div></div>';
  var debts = C.debtsByCustomer();
  if (debts.length) h += '<h3>🟠 ' + t('unpaid_customers') + '</h3><div class="card list">' + debts.map(function (d) {
    var age = C.diff(d.oldest, today);
    return row(esc(d.name), age + ' j · ' + C.fmtDate(d.oldest), '<b class="' + (age > 14 ? 'r' : 'o') + '">' + C.fmt(d.amt) + '</b>', d.key.indexOf('name:') === 0 ? null : '#/contact/' + d.key);
  }).join('') + '</div>';
  var sd = C.supplierDebts();
  if (sd.length) h += '<h3>' + t('unpaid_suppliers') + '</h3><div class="card list">' + sd.map(function (d) { return row(esc(d.name), '', '<b class="r">' + C.fmt(d.amt) + '</b>', d.key !== '?' ? '#/contact/' + d.key : null); }).join('') + '</div>';
  h += UI.tabs([{ k: 'sales', l: t('sales') }, { k: 'exp', l: t('expenses') }], ST.moneyTab, 'moneyTab');
  if (ST.moneyTab === 'sales') {
    var s = DB.all('sales').slice().sort(function (a, b) { return a.date < b.date ? 1 : -1; }).slice(0, 60);
    h += '<div class="card list">' + (s.length ? s.map(function (r) {
      var owed = C.saleOwed(r);
      return row(ITEM_ICONS[r.item] + ' ' + C.num(r.qty, 1) + ' ' + t('u_' + (r.unit || 'other')) + ' · ' + esc(contactName(r.customerId, r.customerName) || t('i_' + r.item)),
        C.relDate(r.date) + ' · ' + t('p_' + (r.method || 'cash')) + (owed > 0 ? ' · <span class="r">' + t('owed') + ' ' + C.fmt(owed) + '</span> <button class="btn small green" data-act="markPaid" data-id="' + r.id + '">' + t('mark_paid') + '</button>' : ''),
        '<b class="g">' + C.fmtRec(r) + '</b>', '#/form/sale/' + r.id);
    }).join('') : UI.empty()) + '</div>';
  } else {
    var o = C.outRecords('0000-01-01', '9999-12-31').slice(0, 80);
    var formOf = { expenses: 'expense', feedBuys: 'feedbuy', flocks: 'flock', treatments: 'treat', vetVisits: 'vet' };
    h += '<div class="card list">' + (o.length ? o.map(function (r) {
      return row(CAT_ICONS[r.cat] + ' ' + esc(r.label), C.relDate(r.date) + ' · ' + t('cat_' + r.cat) + (r.rec.paid === false ? ' · <span class="r">' + t('owed') + '</span>' : ''), '<b class="r">' + C.fmtRec(r.rec) + '</b>', '#/form/' + formOf[r.src] + '/' + r.id);
    }).join('') : UI.empty()) + '</div>';
  }
  return h + (C.mode() === 'broiler' ? UI.lessonLink(111) : UI.lessonLink(15));
};

/* ================= CONTACTS ================= */
S.contacts = function (tab) {
  if (tab) { ST.contactsTab = tab; history.replaceState(null, '', '#/contacts'); }
  var h = UI.header(t('contacts'), '#/more', fab('#/form/contact', t('add')));
  h += UI.tabs([{ k: 'customer', l: '🛒 ' + t('customers') }, { k: 'supplier', l: '🚚 ' + t('suppliers') }, { k: 'competitor', l: '🏭 ' + t('competitors') }], ST.contactsTab, 'contactsTab');
  var list = DB.all('contacts').filter(function (c) { return c.type === ST.contactsTab && (c.type !== 'competitor' || (c.mode || 'layer') === C.mode()); }).sort(function (a, b) { return a.name.localeCompare(b.name); });
  if (ST.contactsTab === 'competitor') return h + compCompare() + '<div class="card list">' + (list.length ? list.map(function (c) {
    var meta = [COMP_ICONS[c.kind || 'farm'] + ' ' + compKind(c), c.place, c.birds ? '≈ ' + C.num(c.birds) + ' 🐔' : ''].filter(Boolean).join(' · ');
    return row('<b>' + esc(c.name) + '</b>', esc(meta), c.amount ? '<b>' + C.fmt(C.recAmt(c)) + '</b><small> / ' + t('u_per_' + compUnit(c)) + '</small>' : '', '#/contact/' + c.id);
  }).join('') : '<p class="muted center">' + t(C.mode() === 'broiler' ? 'comp_none_b' : 'comp_none') + '</p>') + '</div>' +
    (compSeeds().some(function (s) { return !DB.all('contacts').some(function (c) { return c.seed === s.seed; }); }) ? '<div class="card"><p>🔎 ' + t(C.mode() === 'broiler' ? 'b_comp_seed_intro' : 'comp_seed_intro') + '</p><button class="btn green big" data-act="addCompSeeds">＋ ' + t(C.mode() === 'broiler' ? 'b_comp_seed_btn' : 'comp_seed_btn') + '</button></div>' : '') +
    '<p class="hint">💡 ' + t(C.mode() === 'broiler' ? 'b_comp_help' : 'comp_help') + '</p>' + (C.mode() === 'broiler' ? UI.lessonLink(110) : UI.lessonLink(14));
  h += '<div class="card list">' + (list.length ? list.map(function (c) {
    var bal = C.contactBalance(c);
    return row('<b>' + esc(c.name) + '</b>', esc([c.place, c.phone].filter(Boolean).join(' · ')), bal > 0 ? '<b class="' + (c.type === 'customer' ? 'o' : 'r') + '">' + C.fmt(bal) + '</b>' : '', '#/contact/' + c.id);
  }).join('') : UI.empty()) + '</div>';
  return h;
};
/* average price per tray: my egg sales in the last 30 days, and competitors' recorded prices */
function myTrayPrice() {
  if (C.mode() === 'broiler') return C.bMyBirdPrice();
  var from = C.addDays(C.today(), -29), amt = 0, trays = 0;
  DB.all('sales').forEach(function (r) { if (r.item === 'eggs' && C.inRange(r.date, from, C.today())) { amt += C.recAmt(r); trays += r.unit === 'egg' ? (+r.qty || 0) / 30 : (+r.qty || 0); } });
  return trays ? amt / trays : null;
}
/* competitors: one side (layers or meat), each price in its own unit (tray, chicken or kg) */
function compSeeds() { return (C.mode() === 'broiler' ? REF.bCompSeeds : REF.compSeeds) || []; }
function compUnit(c) { return c.priceUnit || ((c.mode || 'layer') === 'broiler' ? 'bird' : 'tray'); }
function compKind(c) { return t(((c.mode || 'layer') === 'broiler' ? 'b_ck_' : 'ck_') + (c.kind || 'farm')); }
function myPrice(unit) {
  if (unit === 'tray') return C.mode() === 'broiler' ? null : myTrayPrice();
  var from = C.addDays(C.today(), -29), amt = 0, n = 0;
  DB.all('sales').forEach(function (r) {
    if (r.item !== 'broilers' || r.date < from) return;
    if (unit === 'kg' && r.unit === 'kg') { amt += C.recAmt(r); n += +r.qty || 0; }
    if (unit === 'bird' && r.unit !== 'kg') { amt += C.recAmt(r); n += +r.qty || 0; }
  });
  return n ? amt / n : null;
}
function compPrices() { return DB.all('contacts').filter(function (c) { return c.type === 'competitor' && c.amount && (c.mode || 'layer') === C.mode(); }); }
function compCompare() {
  var cs = compPrices(); if (!cs.length) return '';
  var h = '<div class="card"><h3>⚖️ ' + t('comp_vs') + '</h3>';
  ['tray', 'bird', 'kg'].forEach(function (unit) {
    var list = cs.filter(function (c) { return compUnit(c) === unit; }); if (!list.length) return;
    var vals = list.map(function (c) { return C.recAmt(c); }), avg = vals.reduce(function (a, v) { return a + v; }, 0) / vals.length, mine = myPrice(unit);
    h += '<p class="muted">/ ' + t('u_per_' + unit) + '</p><div class="mrow"><span>' + t('my_price') + '<b>' + (mine ? C.fmt(mine) : '—') + '</b></span><span>' + t('comp_avg') + '<b>' + C.fmt(avg) + '</b></span><span>' + t('min') + ' / ' + t('max') + '<b>' + C.fmt(Math.min.apply(null, vals)) + ' – ' + C.fmt(Math.max.apply(null, vals)) + '</b></span></div>';
    if (mine) h += '<p class="hint">' + (mine < avg * 0.95 ? '🟢 ' + t('comp_cheaper') : (mine > avg * 1.05 ? '🟠 ' + t('comp_dearer') : '✅ ' + t('comp_same'))) + '</p>';
  });
  return h + '</div>';
}
S.contact = function (id) {
  var c = DB.get('contacts', id); if (!c) return UI.empty();
  var bal = C.contactBalance(c), tel = (c.phone || '').replace(/[^\d+]/g, ''), wa = tel.replace(/^\+/, '').replace(/^0/, '243');
  var h = UI.header(c.name, '#/contacts', '<a class="icon-btn" href="#/form/contact/' + c.id + '">✏️</a>');
  if (c.type === 'competitor') {
    var old = c.priceDate && C.diff(c.priceDate, C.today()) > 30;
    var hist = (c.priceHistory || []).slice().reverse();
    return h + '<div class="card"><p>🏭 ' + t('ct_competitor') + ' · ' + COMP_ICONS[c.kind || 'farm'] + ' ' + compKind(c) + (c.place ? ' · ' + esc(c.place) : '') + '</p>' +
      (c.birds ? '<p>🐔 ≈ ' + C.num(c.birds) + ' ' + t((c.mode || 'layer') === 'broiler' ? 'b_comp_birds_short' : 'comp_birds_short') + '</p>' : '') +
      (c.amount ? '<p class="big-q">' + C.fmt(C.recAmt(c)) + ' <small class="muted">/ ' + t('u_per_' + compUnit(c)) + '</small></p><p class="hint' + (old ? ' o' : '') + '">' + t('comp_price_seen', { d: C.fmtDate(c.priceDate) }) + (old ? ' · ' + t('comp_price_old') : '') + '</p>' : '') +
      (c.products ? '<p>📦 <b>' + t('comp_products') + ' :</b> ' + esc(c.products) + '</p>' : '') +
      (c.sellsTo ? '<p>🛒 <b>' + t('comp_sells') + ' :</b> ' + esc(c.sellsTo) + '</p>' : '') +
      (c.strong ? '<p>💪 <b>' + t('comp_strong') + ' :</b> ' + esc(c.strong) + '</p>' : '') +
      (c.weak ? '<p>🎯 <b>' + t('comp_weak') + ' :</b> ' + esc(c.weak) + '</p>' : '') +
      (c.notes ? '<p class="muted">' + esc(c.notes) + '</p>' : '') +
      (tel ? '<div class="row2"><a class="btn green" href="tel:' + esc(tel) + '">📞 ' + t('call') + '</a><a class="btn ghost" href="https://wa.me/' + esc(wa) + '">💬 ' + t('whatsapp') + '</a></div>' : '') +
      '<div class="row2 mt"><a class="btn green" href="#/form/contact/' + c.id + '">✏️ ' + t('comp_edit') + '</a><a class="btn ghost" href="#/form/contact/' + c.id + '">🏷️ ' + t('comp_update') + '</a></div><p class="hint">' + t('comp_edit_hint') + '</p></div>' +
      (hist.length ? '<h3>📈 ' + t('comp_history') + '</h3><div class="card list">' + hist.map(function (p) { return row(C.fmt(C.conv(p.amount, p.cur, p.rate)) + ' / ' + t('u_per_' + (p.unit || compUnit(c))), C.fmtDate(p.date, { day: 'numeric', month: 'short', year: 'numeric' }), ''); }).join('') + '</div>' : '') + compCompare();
  }
  h += '<div class="card"><p>' + (c.type === 'customer' ? '🛒 ' + t('ct_customer') : '🚚 ' + t('ct_supplier')) + (c.place ? ' · ' + esc(c.place) : '') + '</p>' + (c.notes ? '<p class="muted">' + esc(c.notes) + '</p>' : '') +
    (bal > 0 ? '<p class="big-q ' + (c.type === 'customer' ? 'o' : 'r') + '">' + (c.type === 'customer' ? t('owes_you') : t('you_owe')) + ': ' + C.fmt(bal) + '</p>' : '') +
    (tel ? '<div class="row2"><a class="btn green" href="tel:' + esc(tel) + '">📞 ' + t('call') + '</a><a class="btn ghost" href="https://wa.me/' + esc(wa) + '">💬 ' + t('whatsapp') + '</a></div>' : '') + '</div>';
  var recs = c.type === 'customer' ? DB.all('sales').filter(function (r) { return r.customerId === c.id; }) : DB.all('feedBuys').concat(DB.all('expenses')).filter(function (r) { return r.supplierId === c.id; });
  recs.sort(function (a, b) { return a.date < b.date ? 1 : -1; });
  h += '<div class="card list">' + (recs.length ? recs.slice(0, 50).map(function (r) {
    if (c.type === 'customer') { var o = C.saleOwed(r); return row(ITEM_ICONS[r.item] + ' ' + C.num(r.qty, 1) + ' ' + t('u_' + (r.unit || 'other')), C.relDate(r.date) + (o > 0 ? ' · <span class="r">' + t('owed') + ' ' + C.fmt(o) + '</span> <button class="btn small green" data-act="markPaid" data-id="' + r.id + '">' + t('mark_paid') + '</button>' : ''), C.fmtRec(r), '#/form/sale/' + r.id); }
    return row(r.type ? t('feed_' + r.type) + ' · ' + C.num(r.kg) + ' kg' : t('cat_' + r.category), C.relDate(r.date) + (r.paid === false ? ' · <span class="r">' + t('owed') + '</span> <button class="btn small green" data-act="markSupPaid" data-id="' + r.id + '">' + t('mark_paid') + '</button>' : ''), C.fmtRec(r));
  }).join('') : UI.empty()) + '</div>';
  return h;
};

/* ================= PRICES ================= */
S.prices = function () {
  var h = UI.header(t('prices'), '#/more', fab('#/form/price', t('add')));
  var bm = C.mode() === 'broiler', items = bm ? REF.bPriceItems : REF.priceItems, cur = bm ? ST.bPriceItem : ST.priceItem;
  h += '<select class="sel-big" data-act-change="priceItem">' + items.map(function (k) { return '<option value="' + k + '"' + (k === cur ? ' selected' : '') + '>' + t('pi_' + k) + '</option>'; }).join('') + '</select>';
  var recs = DB.all('prices').filter(function (p) { return p.item === cur; }).sort(function (a, b) { return a.date < b.date ? -1 : 1; });
  if (recs.length) {
    var vals = recs.map(function (r) { return C.recAmt(r); }), avg = vals.reduce(function (s, v) { return s + v; }, 0) / vals.length;
    var t0 = C.parse(recs[0].date).getTime();
    h += '<div class="card"><div class="mrow"><span>' + t('avg') + '<b>' + C.fmt(avg) + '</b></span><span>' + t('min') + '<b>' + C.fmt(Math.min.apply(null, vals)) + '</b></span><span>' + t('max') + '<b>' + C.fmt(Math.max.apply(null, vals)) + '</b></span></div>' +
      (recs.length > 1 ? UI.lines([{ pts: recs.map(function (r, i) { return [(C.parse(r.date).getTime() - t0) / 864e5, vals[i]]; }), c: 'var(--green)', dots: true }], { xl: [C.fmtDate(recs[0].date), C.fmtDate(recs[recs.length - 1].date)] }) : '') + '</div>';
    if (!bm && ST.priceItem === 'egg_tray') {
      var to = C.today(), from = C.addDays(to, -29), r = C.report(from, to);
      if (r.costPerEgg) {
        var cost = r.costPerEgg * 30, sug = Math.max(cost * 1.2, avg * 0.95);
        h += '<div class="card st-green"><h3>💡 ' + t('suggested_price') + '</h3><div class="mrow"><span>' + t('your_cost_tray') + '<b>' + C.fmt(cost) + '</b></span><span>' + t('avg') + '<b>' + C.fmt(avg) + '</b></span><span>' + t('suggested_price') + '<b class="g">' + C.fmt(sug) + '</b></span></div><p class="hint">' + t('suggested_help') + '</p></div>';
      }
    }
    h += '<div class="card list">' + recs.slice().reverse().map(function (r) { return row(C.fmtRec(r), C.relDate(r.date) + (r.place ? ' · ' + esc(r.place) : ''), '', '#/form/price/' + r.id); }).join('') + '</div>';
  } else h += UI.empty();
  if (cur === 'egg_tray' || cur === 'b_live_bird') h += compCompare() + '<a class="btn ghost big" href="#/contacts/competitor">🏭 ' + t('competitors') + ' →</a>';
  return h + (bm ? UI.lessonLink(110) : UI.lessonLink(14));
};

/* ================= PROJECTS ================= */
S.projects = function () {
  var h = UI.header(t('projects'), '#/more', fab('#/form/project', t('add')));
  var list = DB.all('projects');
  if (!list.length) return h + UI.empty();
  list.forEach(function (p) {
    var steps = p.steps || [], done = steps.filter(function (s) { return s.done; }).length, pct = steps.length ? done / steps.length * 100 : 0;
    var money = p.amount ? Math.min(100, (p.saved || 0) / p.amount * 100) : 0, late = p.deadline && p.deadline < C.today() && pct < 100;
    h += '<div class="card"><div class="flex"><h3>🎯 ' + esc(p.name) + '</h3><a class="icon-btn" href="#/form/project/' + p.id + '">✏️</a></div>' +
      '<small>' + t('deadline') + ': <span class="' + (late ? 'r' : '') + '">' + C.fmtDate(p.deadline, { day: 'numeric', month: 'short', year: 'numeric' }) + '</span></small>' +
      '<div class="bar"><i style="width:' + pct + '%"></i></div><small>' + t('progress') + ': ' + done + '/' + steps.length + '</small>' +
      (p.amount ? '<div class="bar money"><i style="width:' + money + '%"></i></div><small>' + t('saved_money') + ': ' + C.fmt(p.saved || 0, p.cur) + ' / ' + C.fmtRec(p) + '</small>' : '') +
      '<div class="steps">' + steps.map(function (s, i) { return '<label class="check"><input type="checkbox" data-act="projStep" data-id="' + p.id + '" data-i="' + i + '"' + (s.done ? ' checked' : '') + '><span>' + esc(s.text) + '</span></label>'; }).join('') + '</div>' +
      (+p.birds > 0 ? '<a class="btn ghost" href="#/house/' + p.id + '">🏠 ' + t('hp_see', { n: C.num(p.birds) }) + '</a>' : '') + (window.pbProj ? pbProj(p) : '') + '</div>';
  });
  return h + (C.mode() === 'broiler' ? UI.lessonLink(112) : UI.lessonLink(17));
};

/* ================= TASKS ================= */
S.tasks = function () {
  var h = UI.header(t('tasks'), '#/more', fab('#/form/task', t('add')));
  var prep = C.prepActive();
  (prep ? ['once', 'daily', 'weekly', 'monthly'] : ['daily', 'weekly', 'monthly', 'once']).forEach(function (fq) {
    var list = DB.all('tasks').filter(function (x) { return x.freq === fq && C.taskInMode(x); }); if (!list.length) return;
    var d = list.filter(function (x) { return C.taskDone(x); }).length, isPrep = prep && fq === 'once';
    h += '<h2>' + t(isPrep ? 'prep_title' : fq) + ' <small>' + t('tasks_done', { a: d, b: list.length }) + '</small></h2>' + (isPrep ? '<p class="hint">' + t('prep_hint') + '</p>' : '') + '<div class="card">' + list.map(function (x) {
      return '<div class="flex"><label class="check big"><input type="checkbox" data-act="taskToggle" data-id="' + x.id + '"' + (C.taskDone(x) ? ' checked' : '') + '><span>' + (x.icon || '✅') + ' ' + esc(tr(x.title)) + '</span></label>' + (x.href ? '<a class="icon-btn sm" href="' + esc(x.href) + '" aria-label="' + esc(t('see')) + '">→</a>' : '') + '<a class="icon-btn sm" href="#/form/task/' + x.id + '">✏️</a></div>';
    }).join('') + '</div>';
  });
  var vx = C.pendingVax().filter(function (v) { return C.diff(C.today(), v.due) <= 7; });
  if (vx.length) h += '<h2>💉 ' + t('vaccines') + '</h2><div class="card list">' + vx.map(vaxRow).join('') + '</div>';
  return h;
};

/* ================= REPORTS ================= */
function repRange() {
  var today = C.today(), from, to;
  if (ST.repPeriod === 'week') { from = C.addDays(C.weekStart(today), ST.repOffset * 7); to = C.addDays(from, 6); }
  else { var d = C.parse(C.monthStart(today)); d.setMonth(d.getMonth() + ST.repOffset); from = C.iso(d); to = C.monthEnd(from); }
  return { from: from, to: to > today ? today : to, toFull: to };
}
S.reports = function () {
  if (C.mode() === 'broiler') return S.bReports();
  var R = repRange(), r = C.report(R.from, R.to);
  var h = UI.header(t('reports'), '#/more');
  h += UI.tabs([{ k: 'week', l: t('week') }, { k: 'month', l: t('month') }], ST.repPeriod, 'repPeriod');
  h += '<div class="period"><button class="icon-btn" data-act="repShift" data-v="-1">‹</button><b>' + C.fmtDate(R.from, { day: 'numeric', month: 'short' }) + ' – ' + C.fmtDate(R.toFull, { day: 'numeric', month: 'short', year: 'numeric' }) + '</b><button class="icon-btn" data-act="repShift" data-v="1"' + (ST.repOffset >= 0 ? ' disabled' : '') + '>›</button></div>';
  h += '<div id="print-area"><h2 class="print-only">' + esc(DB.settings.farmName || t('app_name')) + ' — ' + t('report_of') + ' ' + R.from + ' → ' + R.toFull + '</h2>';
  h += '<div class="tiles">' +
    '<div class="tile"><small>🥚 ' + t('eggs_total') + '</small><b>' + C.num(r.eggs) + '</b><span>' + t('trays_and', C.trays(r.good)) + '</span></div>' +
    '<div class="tile"><small>📈 ' + t('avg_lay') + '</small><b>' + (r.henDay == null ? '—' : C.pct(r.henDay)) + '</b><span>' + t('eggs_broken') + ': ' + r.broken + '</span></div>' +
    '<div class="tile st-' + (r.profit >= 0 ? 'green' : 'red') + '"><small>💰 ' + (r.profit >= 0 ? t('profit') : t('loss')) + '</small><b>' + C.fmt(r.profit) + '</b><span>' + t('income') + ' ' + C.fmt(r.income) + '</span></div>' +
    '<div class="tile st-' + (r.mortality > 2 ? 'red' : (r.mortality > 0.7 ? 'orange' : 'green')) + '"><small>⚠️ ' + t('mortality_rate') + '</small><b>' + r.mortality.toFixed(1) + '%</b><span>' + r.deaths + ' ' + t('dead') + '</span></div>' +
    '<div class="tile"><small>🥚 ' + t('cost_per_egg') + '</small><b>' + (r.costPerEgg ? C.fmt(r.costPerEgg) : '—') + '</b><span>' + t('cost_per_tray') + ': ' + (r.costPerEgg ? C.fmt(r.costPerEgg * 30) : '—') + '</span></div>' +
    '<div class="tile"><small>🌽 ' + t('feed_used') + '</small><b>' + C.num(r.feedKg) + ' kg</b><span>' + C.fmt(r.feedCost) + '</span></div></div>';
  h += '<p class="hint">ℹ️ ' + ({ fr: 'Coût par œuf = coûts de la période sans l’achat des oiseaux ni le matériel, divisés par les œufs.', en: 'Cost per egg = period costs without buying birds or equipment, divided by eggs.', sw: 'Gharama kwa yai = gharama za kipindi bila kununua kuku wala vifaa, gawanya kwa mayai.' }[I18N.lang]) + '</p>';
  // daily chart
  var bars = [], n = C.diff(R.from, R.toFull) + 1;
  for (var i = 0; i < n; i++) { var d = C.addDays(R.from, i); bars.push({ l: d.slice(8), v: d <= R.to ? C.eggsSum(d, d) : 0 }); }
  h += '<div class="card"><h3>' + t('daily_eggs') + '</h3>' + UI.bars(bars, { h: 110 }) + '</div>';
  // in/out by category
  var cats = Object.keys(r.outByCat).sort(function (a, b) { return r.outByCat[b] - r.outByCat[a]; });
  var maxv = Math.max.apply(null, [r.income, 1].concat(cats.map(function (c) { return r.outByCat[c]; })));
  h += '<div class="card"><h3>' + t('income') + ' / ' + t('costs') + '</h3>';
  Object.keys(r.salesBy).forEach(function (k) { h += '<div class="hbar"><span>' + ITEM_ICONS[k] + ' ' + t('i_' + k) + '</span><i class="g" style="width:' + (r.salesBy[k] / maxv * 100) + '%"></i><b>' + C.fmt(r.salesBy[k]) + '</b></div>'; });
  cats.forEach(function (c) { h += '<div class="hbar"><span>' + CAT_ICONS[c] + ' ' + t('cat_' + c) + '</span><i class="r" style="width:' + (r.outByCat[c] / maxv * 100) + '%"></i><b>' + C.fmt(r.outByCat[c]) + '</b></div>'; });
  if (!cats.length && !Object.keys(r.salesBy).length) h += UI.empty();
  h += '</div></div>';
  h += '<div class="stack"><button class="btn green big" data-act="shareSummary">💬 ' + t('share_summary') + '</button><button class="btn ghost big" data-act="printReport">📄 ' + t('export_pdf') + '</button>' +
    '<div class="field"><label>' + t('export_csv') + '</label><div class="row2"><select id="csv-table">' + [['summary', t('reports')], ['eggs', t('eggs')], ['sales', t('sales')], ['out', t('expenses')], ['feedUse', t('feed') + ' (' + t('usage') + ')'], ['deaths', t('deaths')]].map(function (o) { return '<option value="' + o[0] + '">' + o[1] + '</option>'; }).join('') +
    '</select><button class="btn ghost" data-act="exportCsv">⬇ CSV</button></div></div></div>';
  if (r.mortality > 0.7) h += UI.lessonLink(12, 'deaths');
  return h;
};
S.summaryText = function () {
  var R = repRange(), r = C.report(R.from, R.to), s = DB.settings;
  var tr_ = C.trays(r.good);
  return '🐔 ' + (s.farmName || t('app_name')) + '\n' + t('report_of') + ': ' + C.fmtDate(R.from) + ' – ' + C.fmtDate(R.to) + '\n\n' +
    '🥚 ' + t('eggs_total') + ': ' + r.eggs + ' (' + t('trays_and', tr_) + ')\n' +
    '📈 ' + t('avg_lay') + ': ' + (r.henDay == null ? '—' : C.pct(r.henDay)) + '\n' +
    '🐔 ' + t('birds_alive') + ': ' + r.aliveEnd + ' · ' + t('deaths') + ': ' + r.deaths + ' (' + r.mortality.toFixed(1) + '%)\n' +
    '🌽 ' + t('feed_used') + ': ' + C.num(r.feedKg) + ' kg\n' +
    '💰 ' + t('income') + ': ' + C.fmt(r.income) + '\n🧾 ' + t('costs') + ': ' + C.fmt(r.cost) + '\n' +
    (r.profit >= 0 ? '✅ ' + t('profit') : '🔻 ' + t('loss')) + ': ' + C.fmt(r.profit) + '\n' +
    (r.costPerEgg ? '🥚 ' + t('cost_per_tray') + ': ' + C.fmt(r.costPerEgg * 30) + '\n' : '') +
    (C.alerts().length ? '\n⚠️ ' + C.alerts().slice(0, 4).map(function (a) { return a.text; }).join('\n⚠️ ') : '');
};
S.csvRows = function (which) {
  var R = repRange(), H = [];
  if (which === 'summary') { var r = C.report(R.from, R.to); return [[t('period'), R.from, R.to], [t('eggs_total'), r.eggs], [t('eggs_broken'), r.broken], [t('avg_lay'), r.henDay == null ? '' : r.henDay.toFixed(1)], [t('income'), r.income.toFixed(2), C.cur()], [t('costs'), r.cost.toFixed(2), C.cur()], [t('profit'), r.profit.toFixed(2), C.cur()], [t('cost_per_egg'), r.costPerEgg ? r.costPerEgg.toFixed(4) : ''], [t('feed_used'), r.feedKg], [t('deaths'), r.deaths], [t('mortality_rate'), r.mortality.toFixed(2)]]; }
  if (which === 'eggs') return [[t('date'), t('flock'), t('eggs_collected'), t('eggs_broken'), t('hen_day')]].concat(DB.all('eggs').slice().sort(function (a, b) { return a.date < b.date ? -1 : 1; }).map(function (e) { var f = DB.get('flocks', e.flockId), al = f ? C.alive(f, e.date) : 0; return [e.date, flockName(e.flockId), e.collected, e.broken, al ? (e.collected / al * 100).toFixed(1) : '']; }));
  if (which === 'sales') return [[t('date'), t('item'), t('quantity'), t('unit'), t('amount'), t('currency'), t('rate'), t('customer'), t('pay_method'), t('owed')]].concat(DB.all('sales').map(function (r) { return [r.date, t('i_' + r.item), r.qty, t('u_' + (r.unit || 'other')), r.amount, r.cur, r.rate, contactName(r.customerId, r.customerName), t('p_' + r.method), C.saleOwed(r).toFixed(2)]; }));
  if (which === 'out') return [[t('date'), t('category'), t('notes'), t('amount'), t('currency'), t('rate'), t('paid')]].concat(C.outRecords('0000', '9999').map(function (r) { return [r.date, t('cat_' + r.cat), r.label, r.rec.amount, r.rec.cur, r.rec.rate, r.rec.paid === false ? t('no') : t('yes')]; }));
  if (which === 'feedUse') return [[t('date'), t('flock'), t('feed_type'), 'kg']].concat(DB.all('feedUse').map(function (r) { return [r.date, flockName(r.flockId), t('feed_' + r.type), r.kg]; }));
  if (which === 'deaths') return [[t('date'), t('flock'), t('number'), t('cause'), t('notes')]].concat(DB.all('deaths').map(function (r) { return [r.date, flockName(r.flockId), r.count, t('c_' + r.cause), r.notes]; }));
  return H;
};

/* ================= MORE ================= */
S.more = function () {
  var items = [['#/feed', '🌽', 'feed'], ['#/health', '💉', 'health'], C.mode() === 'broiler' ? ['#/weights', '⚖️', 'b_weights'] : ['#/eggs', '🥚', 'eggs'], ['#/reports', '📊', 'reports'],
    ['#/contacts', '👥', 'contacts'], ['#/prices', '🏷️', 'prices'], ['#/projects', '🎯', 'projects'], ['#/tasks', '✅', 'tasks'],
    ['#/plan', '🧮', 'plan'], ['#/house', '🏠', 'house_plan'], ['#/help', '🆘', 'quick_help'], ['#/glossary', '📖', 'glossary'], ['#/settings', '⚙️', 'settings']];
  return UI.header(t('more')) + '<div class="grid-btns">' + items.map(function (i) { return '<a class="gbtn" href="' + i[0] + '"><span>' + i[1] + '</span>' + t(i[2]) + '</a>'; }).join('') + '</div>';
};

/* ================= SETTINGS ================= */
S.settings = function () {
  var s = DB.settings, h = UI.header(t('settings'), '#/more');
  h += '<div class="card"><div class="field"><label>🌍 ' + t('language') + '</label><div class="chips">' + LANGS.map(function (l) { return '<button class="chip' + (s.lang === l.key ? ' on' : '') + '" data-act="setLang" data-v="' + l.key + '">' + l.label + '</button>'; }).join('') + '</div></div>' +
    '<div class="field"><label>💵 ' + t('main_currency') + '</label><div class="chips"><button class="chip' + (s.currency === 'USD' ? ' on' : '') + '" data-act="setCur" data-v="USD">$ USD</button><button class="chip' + (s.currency === 'CDF' ? ' on' : '') + '" data-act="setCur" data-v="CDF">FC (CDF)</button></div></div>' +
    '<div class="field"><label for="set-rate">💱 ' + t('rate') + '</label><div class="hint">' + t('rate_hint') + '</div><div class="row2"><input id="set-rate" type="number" inputmode="decimal" value="' + esc(s.rate) + '"><button class="btn green" data-act="saveRate">' + t('save') + '</button></div><div class="hint">1 $ = ' + C.num(s.rate) + ' FC' + (s.rateDate ? ' · ' + t('rate_updated', { d: C.fmtDate(s.rateDate, { day: 'numeric', month: 'short', year: 'numeric' }) }) : '') + '</div></div></div>';
  h += '<div class="card"><div class="field"><label>🐔 ' + t('farm_type') + '</label><div class="chips">' + ['layer', 'broiler', 'both'].map(function (k) { return '<button class="chip' + (C.farmType() === k ? ' on' : '') + '" data-act="setFarmType" data-v="' + k + '">' + FT_ICONS[k] + ' ' + t('ft_' + k) + '</button>'; }).join('') + '</div><div class="hint">' + t('farm_type_hint') + '</div></div></div>';
  h += '<div class="card"><div class="field"><label for="set-farm">🏡 ' + t('farm_name') + '</label><input id="set-farm" data-set="farmName" value="' + esc(s.farmName) + '"></div>' +
    '<div class="field"><label for="set-owner">🙂 ' + t('owner_name') + '</label><input id="set-owner" data-set="ownerName" value="' + esc(s.ownerName) + '"></div>' +
    '<div class="field"><label for="set-zone">📍 ' + t('zone') + '</label><select id="set-zone" data-set="zone">' + REF.zones.map(function (z) { return '<option value="' + z.key + '"' + (s.zone === z.key ? ' selected' : '') + '>' + esc(tr(z.name)) + '</option>'; }).join('') + '</select><div class="hint">' + esc(tr((REF.zones.find(function (z) { return z.key === s.zone; }) || {}).note)) + '</div></div>' +
    '<div class="field"><label for="set-km">🚚 ' + t('km_market') + '</label><input id="set-km" type="number" data-set="kmMarket" value="' + esc(s.kmMarket != null ? s.kmMarket : (REF.zones.find(function (z) { return z.key === s.zone; }) || {}).km) + '"></div></div>';
  h += '<div class="card"><h3>💾 ' + t('backup') + '</h3><p class="hint">' + t('last_backup', { d: s.lastBackup ? C.fmtDate(s.lastBackup.slice(0, 10), { day: 'numeric', month: 'short', year: 'numeric' }) : t('never') }) + '</p>' +
    '<div class="stack"><button class="btn green big" data-act="backupShare">📤 ' + t('backup_share') + '</button><button class="btn ghost" data-act="backupDownload">⬇ ' + t('backup_do') + '</button>' +
    '<label class="btn ghost">⬆ ' + t('restore') + '<input type="file" accept=".json,application/json,.sqlite,.sqlite3,.db,application/vnd.sqlite3,application/x-sqlite3,application/octet-stream" id="restore-file" hidden></label></div><p class="hint">👀 ' + t('viewer_note') + '</p></div>';
  h += '<div class="stack"><button class="btn ghost" data-act="replayTour">🧭 ' + t('replay_tour') + '</button>' + (DB.all('flocks').length ? '' : '<button class="btn ghost" data-act="loadSample">🧪 ' + t('load_sample') + '</button>') + '<button class="btn ghost red-t" data-act="resetAll">🗑 ' + t('reset_all') + '</button></div>';
  h += '<p class="hint center">' + t('app_name') + ' · v1 · ' + t('storage_ok') + '</p>';
  return h;
};

/* ================= PLANNING CALCULATOR ================= */
/* Default prices are rough 2026 estimates from regional reports (Kinshasa/Kamanyola egg & feed
   prices, Rwanda/Uganda/Kenya chick prices) — she must replace them with Bukavu prices. */
var PLAN_DEF = { birds: 300, start: 'pol', priceDoc: 1.5, pricePol: 8, feedBag: 27, growBag: 28, tray: 6, house: 1500, labour: 60, transport: 8, trips: 2, lay: 75, mort: 5, other: 40, heat: 60 };
S.plan = function () {
  if (C.mode() === 'broiler') return S.bPlan();
  var P = Object.assign({}, PLAN_DEF, DB.settings.plan || {}), z = REF.zones.find(function (x) { return x.key === DB.settings.zone; }) || REF.zones[0];
  var cur = C.cur(), k = cur === 'CDF' ? +DB.settings.rate : 1;
  function inp(key, label, hint, money) {
    var v = P[key]; if (money) v = Math.round(v * k * 100) / 100;
    var box = '<input class="green-in" type="number" inputmode="decimal" data-plan="' + key + '"' + (money ? ' data-money="1"' : '') + ' value="' + v + '">';
    if (money) box = '<div class="money-in">' + box + '<span class="unit">' + C.sym() + '</span></div>';
    return '<div class="field"><label>' + label + '</label>' + box + (hint ? '<div class="hint">' + hint + '</div>' : '') + '</div>';
  }
  var h = UI.header(t('plan'), '#/more');
  h += '<div class="note">💡 ' + ({ fr: 'Notre conseil pour une débutante : commencer avec 200 à 300 poulettes prêtes à pondre (16–18 semaines), d’un fournisseur qui donne la carte des vaccins. Les premiers œufs arrivent vite, et on apprend sur un petit nombre. Ensuite, ajoutez un 2e lot de poussins quand tout va bien.',
    en: 'Our advice for a beginner: start with 200 to 300 point-of-lay pullets (16–18 weeks) from a supplier who gives the vaccination card. Eggs come quickly and you learn on a small number. Then add a 2nd batch of chicks when everything is going well.',
    sw: 'Ushauri wetu kwa anayeanza: anza na vijike 200 hadi 300 tayari kutaga (wiki 16–18) kutoka kwa muuzaji anayetoa kadi ya chanjo. Mayai yanakuja haraka na unajifunza kwa idadi ndogo. Kisha ongeza kundi la 2 la vifaranga mambo yakienda vizuri.' }[I18N.lang]) + '</div>';
  h += '<p class="muted">' + t('plan_intro') + '</p><div class="note st-orange">⚠️ ' + t('plan_est') + '</div><p class="hint">💵 ' + t('plan_cur', { s: C.sym() === 'FC' ? 'FC (CDF)' : '$ (USD)' }) + ' <a href="#/settings">' + t('settings') + ' →</a></p>';
  h += '<div class="card"><div class="field"><label>' + t('plan_start') + '</label><div class="chips"><button class="chip' + (P.start === 'pol' ? ' on' : '') + '" data-act="planStart" data-v="pol">🐔 ' + t('start_pol') + '</button><button class="chip' + (P.start === 'doc' ? ' on' : '') + '" data-act="planStart" data-v="doc">🐣 ' + t('start_doc') + '</button></div></div>' +
    '<div class="field"><label>' + t('plan_birds') + '</label><div class="chips">' + [100, 200, 300, 500, 1000].map(function (n) { return '<button class="chip' + (+P.birds === n ? ' on' : '') + '" data-act="planBirds" data-v="' + n + '">' + C.num(n) + '</button>'; }).join('') + '</div>' +
    '<input class="green-in" type="number" inputmode="numeric" min="1" step="1" data-plan="birds" value="' + P.birds + '" aria-label="' + esc(t('plan_birds')) + '"><div class="hint">✏️ ' + t('plan_birds_any') + '</div></div>' +
    inp(P.start === 'pol' ? 'pricePol' : 'priceDoc', t('plan_bird_price'), null, true) +
    (P.start === 'doc' ? inp('growBag', t('plan_grow_feed_price'), null, true) + inp('heat', t('plan_heat'), z.climate === 'cool' ? '🌡️ ' + tr(z.name) : null, true) : '') +
    inp('feedBag', t('plan_feed_price'), null, true) + inp('tray', t('plan_tray_price'), null, true) + inp('house', t('plan_house'), null, true) +
    inp('labour', t('plan_labour'), null, true) + inp('transport', t('plan_transport'), '📍 ' + esc(tr(z.name)) + ' · ≈ ' + (DB.settings.kmMarket || z.km) + ' km', true) + inp('trips', t('plan_trips')) +
    inp('other', t('plan_other'), null, true) + inp('lay', t('plan_lay'), t('plan_lay_note')) + inp('mort', t('plan_mort')) + '</div>';
  h += '<div class="card" id="plan-out">' + planResult(P, z) + '</div><a class="btn ghost big" href="#/house/plan">🏠 ' + t('hp_see', { n: C.num(P.birds) }) + '</a>' + UI.lessonLink(2);
  return h;
};
function planResult(P, z) {
  var hot = z.climate === 'hot', lay = P.lay * (hot ? 0.95 : 1) / 100;
  var hens = P.birds * (1 - P.mort / 100);
  var growWeeks = P.start === 'doc' ? 18 : 2;
  // feed during growing (DOC): about 6–7 kg per bird to 18 weeks (brown-layer guides) — estimate
  var growFeedKg = P.start === 'doc' ? P.birds * 6.5 : 0;
  var birdCost = P.birds * (P.start === 'doc' ? P.priceDoc : P.pricePol);
  var growCost = growFeedKg / 50 * P.growBag + (P.start === 'doc' ? P.heat + (P.labour + P.other) * 4 : 0);
  var startup = birdCost + P.house + growCost + (P.labour + P.other) * 1; // + 1 month running buffer
  var traysMonth = hens * lay * 30.4 / 30;
  var feedBagsMonth = hens * 0.115 * 30.4 / 50;
  var monthIn = traysMonth * P.tray;
  var monthOut = feedBagsMonth * P.feedBag + P.labour + P.other + P.transport * P.trips * 4.33;
  var profit = monthIn - monthOut;
  var be = profit > 0 ? Math.ceil(startup / profit + growWeeks / 4.33) : null;
  var f = function (v) { return C.fmt(C.conv(v, 'USD', DB.settings.rate)); };
  var lvl = profit <= 0 ? 'red' : (be > 24 ? 'orange' : 'green');
  return '<h3>📊 ' + t('plan_results') + '</h3>' +
    '<div class="res"><span>' + t('plan_startup') + '</span><b>' + f(startup) + '</b></div>' +
    '<div class="res"><span>' + t('plan_wait') + '</span><b>' + (growWeeks / 4.33).toFixed(1) + '</b></div>' +
    '<div class="res"><span>' + t('plan_trays_month') + '</span><b>' + C.num(traysMonth) + '</b></div>' +
    '<div class="res"><span>' + t('plan_feed_month') + '</span><b>' + C.num(feedBagsMonth, 1) + '</b></div>' +
    '<div class="res"><span>' + t('plan_month_in') + '</span><b class="g">' + f(monthIn) + '</b></div>' +
    '<div class="res"><span>' + t('plan_month_out') + '</span><b class="r">' + f(monthOut) + '</b></div>' +
    '<div class="res big st-' + lvl + '"><span>' + t('plan_month_profit') + '</span><b>' + f(profit) + '</b></div>' +
    '<div class="res st-' + lvl + '"><span>' + t('plan_breakeven') + '</span><b>' + (be ? t('plan_months', { n: be }) : t('plan_never')) + '</b></div>' +
    '<div class="res"><span>' + t('plan_feed_share') + '</span><b>' + C.pct(feedBagsMonth * P.feedBag / monthOut * 100) + '</b></div>' +
    (P.birds > 500 ? '<div class="note st-orange">⚠️ ' + t('plan_big', { m2: C.num(P.birds / 4.5) }) + '</div>' : '') +
    (hot ? '<p class="hint">🌡️ ' + t('plan_climate') + '</p>' : '') +
    '<p class="hint">ℹ️ ' + ({ fr: 'Calcul simplifié : ≈115 g d’aliment par poule et par jour en ponte, ≈6,5 kg par poussin jusqu’à 18 semaines (guides des races, estimation).', en: 'Simplified: ≈115 g feed per hen per day in lay, ≈6.5 kg per chick to 18 weeks (breed guides, estimate).', sw: 'Hesabu rahisi: ≈g 115 za chakula kwa kuku kwa siku, ≈kg 6.5 kwa kifaranga hadi wiki 18 (makadirio).' }[I18N.lang]) + '</p>';
}

/* ================= COURSE (index; lessons come in phase 3) ================= */
S.course = function () {
  var h = UI.header(t('course'));
  var tab = ST.courseTab || C.mode(), MODS = tab === 'broiler' ? REF.bModules : REF.modules;
  if (C.farmType() === 'both' || tab !== C.mode()) h += UI.tabs([{ k: 'layer', l: '🥚 ' + t('ft_layer') }, { k: 'broiler', l: '🍗 ' + t('ft_broiler') }], tab, 'courseTab');
  else h += '<p class="hint">' + t('course_other', { c: C.mode() === 'broiler' ? '🥚 ' + t('ft_layer') : '🍗 ' + t('ft_broiler') }) + ' <button class="btn small ghost" data-act="courseTab" data-v="' + (C.mode() === 'broiler' ? 'layer' : 'broiler') + '">' + t('see') + ' →</button></p>';
  var doneN = MODS.filter(function (m) { return ((DB.settings.progress || {})[m.id] || {}).done; }).length;
  h += '<div class="card"><small>' + t('progress') + ' : ' + doneN + ' / ' + MODS.length + '</small><div class="bar"><i style="width:' + (doneN / MODS.length * 100) + '%"></i></div></div>';
  h += '<div class="row2"><a class="btn red" href="#/help">🆘 ' + t('quick_help') + '</a><a class="btn ghost" href="#/glossary">📖 ' + t('glossary') + '</a></div>';
  h += '<div class="card list">' + MODS.map(function (m) {
    var has = window.LESSONS && LESSONS[m.id], p = (DB.settings.progress || {})[m.id] || {};
    var right = !has ? '⏳' : (p.done ? '<span class="pill st-green">✓ ' + (p.score || '') + '/' + LESSONS[m.id].quiz.length + '</span>' : '›');
    return row(m.icon + ' <b>' + C.modNum(m.id) + '.</b> ' + esc(tr(m.title)), has ? '⏱ ' + (LESSONS[m.id].min || 8) + ' min' : t('coming_soon'), right, '#/course/' + m.id);
  }).join('') + '</div>';
  return h;
};
S.lesson = function (id) {
  if (window.LESSONS && LESSONS[id] && window.renderLesson) return renderLesson(+id);
  var m = C.findModule(+id) || {};
  return UI.header(m.icon + ' ' + tr(m.title), '#/course') + '<div class="card center"><div class="big-emoji">📚⏳</div><p>' + t('coming_soon') + '</p></div>';
};
S.help = function (id) {
  if (id && window.renderHelp) return renderHelp(id);
  var h = UI.header('🆘 ' + t('quick_help'), '#/course');
  if (id) { var hp = REF.help.find(function (x) { return x.id === id; }) || {}; return UI.header(hp.icon + ' ' + tr(hp.title), '#/help') + '<div class="card center"><p>' + t('coming_soon') + '</p>' + UI.lessonLink(hp.module) + '</div>'; }
  return h + '<div class="card list">' + REF.help.filter(function (x) { return !x.mode || x.mode === C.mode(); }).map(function (x) { return row(x.icon + ' ' + esc(tr(x.title)), '', '›', '#/help/' + x.id); }).join('') + '</div>';
};
S.glossary = function () {
  if (window.renderGlossary) return renderGlossary();
  return UI.header('📖 ' + t('glossary'), '#/course') + '<div class="card center"><p>' + t('coming_soon') + '</p></div>';
};
