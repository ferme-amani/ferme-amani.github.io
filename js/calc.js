/* All calculations (ages, laying %, feed stock, money, alerts, reports). */
var C = {};

/* ---------- dates (ISO yyyy-mm-dd, local time) ---------- */
C.iso = function (d) { var z = new Date(d.getTime() - d.getTimezoneOffset() * 60000); return z.toISOString().slice(0, 10); };
C.today = function () { return C.iso(new Date()); };
C.parse = function (s) { var p = s.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); };
C.addDays = function (s, n) { var d = C.parse(s); d.setDate(d.getDate() + n); return C.iso(d); };
C.diff = function (a, b) { return Math.round((C.parse(b) - C.parse(a)) / 86400000); }; // b - a in days
C.weekStart = function (s) { var d = C.parse(s); var w = (d.getDay() + 6) % 7; d.setDate(d.getDate() - w); return C.iso(d); };
C.monthStart = function (s) { return s.slice(0, 8) + '01'; };
C.monthEnd = function (s) { var d = C.parse(C.monthStart(s)); d.setMonth(d.getMonth() + 1); d.setDate(0); return C.iso(d); };
C.inRange = function (s, a, b) { return s >= a && s <= b; };
C.fmtDate = function (s, opt) {
  if (!s) return '';
  var loc = { fr: 'fr-FR', en: 'en-GB', sw: 'sw-KE' }[I18N.lang] || 'fr-FR';
  try { return C.parse(s).toLocaleDateString(loc, opt || { day: 'numeric', month: 'short' }).replace(/\.$/, ''); } catch (e) { return s; }
};
C.relDate = function (s) {
  var d = C.diff(C.today(), s);
  if (d === 0) return t('today'); if (d === -1) return t('yesterday'); if (d === 1) return t('tomorrow');
  return C.fmtDate(s);
};

/* ---------- money ----------
   Records store {amount, cur, rate}. We convert to the display currency with the rate saved
   on the day of the record (so old totals do not jump when the rate changes). */
C.cur = function () { return DB.settings.currency; };
C.sym = function (cur) { return (cur || C.cur()) === 'CDF' ? 'FC' : '$'; };   // the one place that names the units: $ = US dollar, FC = Congolese franc
C.conv = function (amount, cur, rate, target) {
  amount = +amount || 0; target = target || C.cur(); cur = cur || target;
  if (cur === target) return amount;
  rate = +rate || +DB.settings.rate || 1;
  return cur === 'USD' ? amount * rate : amount / rate;
};
C.recAmt = function (r, field) { return C.conv(r[field || 'amount'], r.cur, r.rate); };
C.fmt = function (v, cur) {
  cur = cur || C.cur(); v = +v || 0;
  var neg = v < 0; v = Math.abs(v);
  var s;
  if (cur === 'CDF') s = Math.round(v).toLocaleString('fr-FR').replace(/ | /g, ' ') + ' FC';
  else s = '$' + (v >= 100 ? Math.round(v).toLocaleString('en-US') : v.toFixed(2));
  return (neg ? '−' : '') + s;
};
C.fmtRec = function (r, field) { return C.fmt(r[field || 'amount'], r.cur); };
C.num = function (v, dec) { v = +v || 0; return dec ? v.toFixed(dec).replace(/\.0+$/, '') : Math.round(v).toLocaleString('fr-FR').replace(/ | /g, ' '); };
C.pct = function (v) { return (isFinite(v) ? Math.round(v) : 0) + '%'; };
C.trays = function (n) { n = Math.max(0, Math.round(n)); return { t: Math.floor(n / 30), e: n % 30 }; };

/* ---------- flocks ---------- */
C.ageDays = function (f, date) { return C.diff(f.arrival, date || C.today()) + (+f.ageArrival || 0) * 7; };
C.ageWeeks = function (f, date) { return Math.floor(C.ageDays(f, date) / 7); };
C.stage = function (f, date) {
  if (C.isB(f)) { var d = C.ageDays(f, date); return d <= REF.bPhase.starter ? 'b_starter' : (d <= REF.bPhase.grower ? 'b_grower' : 'b_finisher'); }
  var w = C.ageDays(f, date) / 7; return w < 6 ? 'chick' : (w < 18 ? 'grower' : 'layer');
};
/* ---------- farm mode: layers (eggs) or broilers (meat). Every flock has kind 'layer' (default) or 'broiler'. ---------- */
C.farmType = function () { return DB.settings.farmType || 'layer'; };
C.mode = function () { var ft = C.farmType(); return ft === 'both' ? (DB.settings.mode === 'broiler' ? 'broiler' : 'layer') : ft; };
C.isB = function (f) { return !!f && f.kind === 'broiler'; };
C.kindOf = function (f) { return f && f.kind === 'broiler' ? 'broiler' : 'layer'; };
/* a record belongs to the current mode if it has no flock, or its flock is of the current kind */
C.inMode = function (r) { var f = r && r.flockId && DB.get('flocks', r.flockId); return !f || C.kindOf(f) === C.mode(); };
C.feedTypes = function (mode) { return (mode || C.mode()) === 'broiler' ? REF.bFeedTypes : REF.feedTypes; };
C.feedInMode = function (type) { return C.feedTypes().indexOf(type) >= 0; };
C.feedTypeFor = function (stage) { return stage; };
C.deathsOf = function (fid, upto, from) {
  return DB.all('deaths').filter(function (d) { return d.flockId === fid && d.date <= upto && (!from || d.date >= from); })
    .reduce(function (s, d) { return s + (+d.count || 0); }, 0);
};
C.soldOf = function (fid, upto) {
  return DB.all('sales').filter(function (s) { return (s.item === 'hens' || s.item === 'broilers') && s.flockId === fid && s.date <= upto; })
    .reduce(function (s, r) { return s + (r.unit === 'kg' ? (+r.birds || 0) : (+r.qty || 0)); }, 0);
};
C.alive = function (f, date) {
  date = date || C.today();
  if (date < f.arrival) return 0;
  return Math.max(0, (+f.count || 0) - C.deathsOf(f.id, date) - C.soldOf(f.id, date));
};
C.allActive = function () { return DB.all('flocks').filter(function (f) { return f.status !== 'closed'; }); };
/* active flocks of the current mode (layers or broilers): what the screens and forms show */
C.activeFlocks = function () { var m = C.mode(); return C.allActive().filter(function (f) { return C.kindOf(f) === m; }); };
C.totalAlive = function (date) { return C.activeFlocks().reduce(function (s, f) { return s + C.alive(f, date); }, 0); };
C.layerFlocks = function (date) { return C.activeFlocks().filter(function (f) { return C.stage(f, date) === 'layer'; }); };

/* ---------- eggs ---------- */
C.eggRecs = function (from, to, fid) {
  return DB.all('eggs').filter(function (e) { return e.date >= from && e.date <= to && (!fid || e.flockId === fid); });
};
C.eggsSum = function (from, to, fid) { return C.eggRecs(from, to, fid).reduce(function (s, e) { return s + (+e.collected || 0); }, 0); };
C.brokenSum = function (from, to, fid) { return C.eggRecs(from, to, fid).reduce(function (s, e) { return s + (+e.broken || 0); }, 0); };
/* Hen-day %: eggs ÷ hens alive that day, only on days that have a record. */
C.henDay = function (from, to, fid) {
  var recs = C.eggRecs(from, to, fid), eggs = 0, henDays = 0;
  recs.forEach(function (e) {
    var f = DB.get('flocks', e.flockId); if (!f) return;
    eggs += +e.collected || 0; henDays += C.alive(f, e.date);
  });
  return henDays ? eggs / henDays * 100 : null;
};
C.daysRecorded = function (from, to) {
  var s = {}; C.eggRecs(from, to).forEach(function (e) { s[e.date] = 1; }); return Object.keys(s).length;
};
C.guideLay = function (weeks) {
  var c = REF.layerCurve;
  if (weeks <= c[0][0]) return c[0][1];
  for (var i = 1; i < c.length; i++) if (weeks <= c[i][0]) {
    var a = c[i - 1], b = c[i]; return a[1] + (b[1] - a[1]) * (weeks - a[0]) / (b[0] - a[0]);
  }
  return c[c.length - 1][1];
};

/* ---------- feed ---------- */
C.feedStock = function (type) {
  var b = DB.all('feedBuys').filter(function (r) { return r.type === type; }).reduce(function (s, r) { return s + (+r.kg || 0); }, 0);
  var u = DB.all('feedUse').filter(function (r) { return r.type === type; }).reduce(function (s, r) { return s + (+r.kg || 0); }, 0);
  return b - u;
};
C.feedUsed = function (from, to, type, fid) {
  return DB.all('feedUse').filter(function (r) { return r.date >= from && r.date <= to && (!type || r.type === type) && (!fid || r.flockId === fid); })
    .reduce(function (s, r) { return s + (+r.kg || 0); }, 0);
};
/* average daily use over last 7 days with records; falls back to a guide estimate */
C.dailyUse = function (type) {
  var to = C.today(), from = C.addDays(to, -6);
  var recs = DB.all('feedUse').filter(function (r) { return r.type === type && r.date >= from && r.date <= to; });
  var days = {}; recs.forEach(function (r) { days[r.date] = 1; });
  var n = Object.keys(days).length;
  if (n >= 2) return { kg: recs.reduce(function (s, r) { return s + (+r.kg || 0); }, 0) / n, est: false };
  var birds = C.activeFlocks().filter(function (f) { return C.stage(f) === type; }).reduce(function (s, f) { return s + C.alive(f); }, 0);
  if (type.indexOf('b_') === 0) return { kg: C.activeFlocks().filter(function (f) { return C.stage(f) === type; }).reduce(function (s, f) { return s + C.alive(f) * C.bGuide(C.ageDays(f)).day; }, 0) / 1000, est: true };
  return { kg: birds * (REF.feedPerBird[type] || 0) / 1000, est: true };
};
C.feedDaysLeft = function (type) {
  var u = C.dailyUse(type).kg; if (!u) return null;
  return Math.max(0, Math.floor(C.feedStock(type) / u));
};
C.pricePerKg = function (type) {
  var recs = DB.all('feedBuys').filter(function (r) { return r.type === type && +r.kg > 0; });
  var kg = 0, money = 0; recs.forEach(function (r) { kg += +r.kg; money += C.recAmt(r); });
  return kg ? money / kg : 0;
};
C.feedCost = function (from, to, fid, modeOnly) {
  var cost = 0;
  DB.all('feedUse').forEach(function (r) {
    if (r.date >= from && r.date <= to && (!fid || r.flockId === fid) && (!modeOnly || C.feedInMode(r.type))) cost += (+r.kg || 0) * C.pricePerKg(r.type);
  });
  return cost;
};
C.neededFeedTypes = function () {
  var s = {}; C.activeFlocks().forEach(function (f) { s[C.stage(f)] = 1; });
  DB.all('feedBuys').forEach(function (r) { if (r.type !== 'ingredient' && C.feedStock(r.type) > 0) s[r.type] = 1; });
  return C.feedTypes().filter(function (x) { return s[x]; });
};

/* ---------- money in / out ---------- */
C.outRecords = function (from, to) {
  var out = [];
  DB.all('expenses').forEach(function (r) { if (C.inRange(r.date, from, to)) out.push({ src: 'expenses', id: r.id, date: r.date, cat: r.category, amt: C.recAmt(r), rec: r, label: r.note || t('cat_' + r.category) }); });
  DB.all('feedBuys').forEach(function (r) { if (C.inRange(r.date, from, to)) out.push({ src: 'feedBuys', id: r.id, date: r.date, cat: 'feed', amt: C.recAmt(r), rec: r, label: t('feed_' + r.type) + ' · ' + C.num(r.kg) + ' kg' }); });
  DB.all('flocks').forEach(function (r) { if (r.amount && C.inRange(r.arrival, from, to)) out.push({ src: 'flocks', id: r.id, date: r.arrival, cat: 'chicks', amt: C.recAmt(r), rec: r, label: r.name + ' · ' + r.count }); });
  DB.all('treatments').forEach(function (r) { if (r.amount && C.inRange(r.date, from, to)) out.push({ src: 'treatments', id: r.id, date: r.date, cat: 'medicine', amt: C.recAmt(r), rec: r, label: r.product }); });
  DB.all('vetVisits').forEach(function (r) { if (r.amount && C.inRange(r.date, from, to)) out.push({ src: 'vetVisits', id: r.id, date: r.date, cat: 'medicine', amt: C.recAmt(r), rec: r, label: r.vet || t('add_vet') }); });
  return out.sort(function (a, b) { return a.date < b.date ? 1 : -1; });
};
C.moneyIn = function (from, to) { return DB.all('sales').filter(function (r) { return C.inRange(r.date, from, to); }).reduce(function (s, r) { return s + C.recAmt(r); }, 0); };
C.moneyOut = function (from, to) { return C.outRecords(from, to).reduce(function (s, r) { return s + r.amt; }, 0); };
C.outByCat = function (from, to) {
  var m = {}; C.outRecords(from, to).forEach(function (r) { m[r.cat] = (m[r.cat] || 0) + r.amt; }); return m;
};
C.saleOwed = function (r) { return Math.max(0, C.recAmt(r) - (r.paid ? C.recAmt(r) : C.conv(r.paidAmount || 0, r.cur, r.rate))); };
C.debtsByCustomer = function () {
  var m = {};
  DB.all('sales').forEach(function (r) {
    var o = C.saleOwed(r); if (o <= 0.001) return;
    var k = r.customerId || ('name:' + (r.customerName || '?'));
    if (!m[k]) m[k] = { key: k, name: r.customerId ? ((DB.get('contacts', r.customerId) || {}).name || '?') : (r.customerName || '?'), amt: 0, oldest: r.date };
    m[k].amt += o; if (r.date < m[k].oldest) m[k].oldest = r.date;
  });
  return Object.keys(m).map(function (k) { return m[k]; }).sort(function (a, b) { return b.amt - a.amt; });
};
C.supplierDebts = function () {
  var m = {};
  ['expenses', 'feedBuys'].forEach(function (col) {
    DB.all(col).forEach(function (r) {
      if (r.paid !== false) return;
      var k = r.supplierId || '?';
      if (!m[k]) m[k] = { key: k, name: (DB.get('contacts', r.supplierId) || {}).name || '?', amt: 0 };
      m[k].amt += C.recAmt(r);
    });
  });
  return Object.keys(m).map(function (k) { return m[k]; });
};
C.contactBalance = function (c) {
  if (c.type === 'customer') return DB.all('sales').filter(function (r) { return r.customerId === c.id; }).reduce(function (s, r) { return s + C.saleOwed(r); }, 0);
  var x = 0; ['expenses', 'feedBuys'].forEach(function (col) { DB.all(col).forEach(function (r) { if (r.supplierId === c.id && r.paid === false) x += C.recAmt(r); }); });
  return x;
};

/* ---------- vaccinations & tasks ---------- */
C.makeSchedule = function (f) {
  var startDay = (+f.ageArrival || 0) * 7, list = [];
  function push(kind, key, day, name) {
    if (day < startDay) return;
    list.push({ flockId: f.id, kind: kind, key: key, day: day, due: C.addDays(f.arrival, day - startDay), done: false, name: name || null });
  }
  if (C.isB(f)) { REF.bVaccines.forEach(function (v) { if (v.day > 0 && v.day < (+f.targetDays || 42)) push('vax', v.key, v.day); }); return list; }
  REF.vaccines.forEach(function (v) { if (v.day > 0 || startDay === 0) push('vax', v.key, v.day); });
  for (var d = 200; d <= 560; d += REF.ndBoosterEveryDays) push('vax', 'ndb', d);
  REF.dewormDays.forEach(function (d) { push('deworm', 'deworm', d); });
  for (var e = 200; e <= 560; e += REF.dewormEveryDays) push('deworm', 'deworm', e + 7);
  return list;
};
C.vaxName = function (v) {
  if (v.kind === 'deworm') return t('deworm');
  if (v.key === 'ndb') return 'Newcastle ' + ({ fr: 'rappel (ponte)', en: 'booster (laying)', sw: 'nyongeza (kutaga)' }[I18N.lang] || 'booster');
  if (v.name) return v.name;
  var r = REF.vaccines.concat(REF.bVaccines).find(function (x) { return x.key === v.key; }); return r ? tr(r.name) : v.key;
};
C.vaxMethod = function (v) {
  if (v.kind === 'deworm') return t('m_water');
  var r = REF.vaccines.concat(REF.bVaccines).find(function (x) { return x.key === v.key; }); return t('m_' + (r ? r.method : 'water'));
};
C.pendingVax = function () {
  var active = {}; C.activeFlocks().forEach(function (f) { active[f.id] = f; });
  return DB.all('vaccinations').filter(function (v) { return !v.done && active[v.flockId]; }).sort(function (a, b) { return a.due < b.due ? -1 : 1; });
};
C.periodKey = function (freq, date) {
  date = date || C.today();
  if (freq === 'weekly') return 'W' + C.weekStart(date);
  if (freq === 'monthly') return 'M' + date.slice(0, 7);
  if (freq === 'once') return 'once';
  return 'D' + date;
};
C.taskDone = function (task, date) {
  var k = C.periodKey(task.freq, date);
  return DB.all('taskLog').some(function (l) { return l.taskId === task.id && l.period === k; });
};

/* ---------- alerts (green/orange/red) ---------- */
C.alerts = function () {
  var A = [], today = C.today(), S = DB.settings;
  var flocks = C.activeFlocks();
  if (!flocks.length) return A;

  // feed running out
  C.neededFeedTypes().forEach(function (type) {
    if (type === 'ingredient') return;
    var d = C.feedDaysLeft(type); if (d == null) return;
    if (d <= 3) A.push({ lvl: 'red', icon: '🌽', text: t('al_feed_red', { type: t('feed_' + type).replace(/^Aliment |^Chakula /, ''), d: d }), go: '#/feed', mod: 8 });
    else if (d <= 7) A.push({ lvl: 'orange', icon: '🌽', text: t('al_feed_orange', { type: t('feed_' + type).replace(/^Aliment |^Chakula /, ''), d: d }), go: '#/feed', mod: 8 });
  });

  // treatment withdrawal (food safety)
  DB.all('treatments').forEach(function (r) {
    var w = +r.withdrawal || 0; if (!w || !C.inMode(r)) return;
    var end = C.addDays(r.endDate || r.date, w);
    if (end >= today) A.push({ lvl: 'red', icon: '💊', text: t(C.mode() === 'broiler' ? 'al_withdraw_b' : 'al_withdraw', { p: r.product, d: C.fmtDate(end) }), go: '#/health' });
  });

  // deaths last 24h / this week
  var alive = C.totalAlive(today) || 1;
  var d24 = DB.all('deaths').filter(function (d) { return d.date >= C.addDays(today, -1) && C.inMode(d); }).reduce(function (s, d) { return s + (+d.count || 0); }, 0);
  var d7 = DB.all('deaths').filter(function (d) { return d.date >= C.addDays(today, -6) && C.inMode(d); }).reduce(function (s, d) { return s + (+d.count || 0); }, 0);
  if (d24 >= Math.max(3, alive * 0.005)) A.push({ lvl: 'red', icon: '⚠️', text: t('al_death_red', { n: d24 }), go: '#/health', help: 'deaths', mod: 12 });
  else if (d7 / (alive + d7) * 100 >= 1) A.push({ lvl: 'orange', icon: '⚠️', text: t('al_death_orange', { p: (d7 / (alive + d7) * 100).toFixed(1) }), go: '#/health', mod: 12 });

  // production drop (last 7 days vs previous 7 days), only for flocks past peak build-up
  var layers = C.layerFlocks(today).filter(function (f) { return C.ageWeeks(f) >= 24; });
  if (layers.length) {
    var a = C.henDay(C.addDays(today, -6), today), b = C.henDay(C.addDays(today, -13), C.addDays(today, -7));
    if (a != null && b != null && b > 0 && C.daysRecorded(C.addDays(today, -6), today) >= 3) {
      var drop = (b - a) / b * 100;
      if (drop >= 15) A.push({ lvl: 'red', icon: '📉', text: t('al_drop_red', { p: Math.round(drop) }), go: '#/eggs', help: 'stopped', mod: 7 });
      else if (drop >= 7) A.push({ lvl: 'orange', icon: '📉', text: t('al_drop_orange', { p: Math.round(drop) }), go: '#/eggs', help: 'stopped', mod: 7 });
    }
  }

  // vaccines
  C.pendingVax().forEach(function (v) {
    var f = DB.get('flocks', v.flockId), dd = C.diff(today, v.due);
    if (dd < 0) A.push({ lvl: 'red', icon: '💉', text: t('al_vax_late', { v: C.vaxName(v), f: f.name }), go: '#/health', mod: 11 });
    else if (dd <= 2) A.push({ lvl: 'orange', icon: '💉', text: t('al_vax_soon', { v: C.vaxName(v), f: f.name, when: dd === 0 ? t('today').toLowerCase() : (dd === 1 ? t('tomorrow') : t('in_days', { d: dd })) }), go: '#/health', mod: 11 });
  });

  // eggs not recorded today (after 17:00)
  if (C.layerFlocks(today).length && !C.eggRecs(today, today).length && new Date().getHours() >= 17)
    A.push({ lvl: 'orange', icon: '🥚', text: t('al_noeggs'), go: '#/form/eggs' });
  if (C.mode() === 'broiler' && C.bAlerts) A = A.concat(C.bAlerts());

  // debts older than 14 days
  C.debtsByCustomer().forEach(function (d) {
    var age = C.diff(d.oldest, today);
    if (age > 14) A.push({ lvl: 'orange', icon: '💰', text: t('al_debt', { name: d.name, amt: C.fmt(d.amt), d: age }), go: '#/money' });
  });

  // stale exchange rate / backup
  if (S.rateDate && C.diff(S.rateDate, today) > 30) A.push({ lvl: 'orange', icon: '💱', text: t('al_rate', { d: C.diff(S.rateDate, today) }), go: '#/settings' });
  var lb = S.lastBackup ? C.diff(S.lastBackup.slice(0, 10), today) : null;
  if (!S.sample && DB.all('eggs').length + DB.all('feedUse').length > 7 && (lb == null || lb > 14)) A.push({ lvl: 'orange', icon: '💾', text: t('al_backup', { d: lb == null ? '∞' : lb }), go: '#/settings' });

  if (C.mode() === 'broiler') A.forEach(function (x) { if (x.mod && x.mod < 100) x.mod = { 8: 106, 11: 107, 12: 107 }[x.mod] || null; });
  var order = { red: 0, orange: 1 };
  return A.sort(function (x, y) { return order[x.lvl] - order[y.lvl]; });
};

/* ---------- report for a period ---------- */
C.report = function (from, to) {
  var eggs = C.eggsSum(from, to), broken = C.brokenSum(from, to);
  var out = C.outByCat(from, to);
  var running = 0; for (var k in out) if (k !== 'chicks' && k !== 'equipment') running += out[k];
  var inc = C.moneyIn(from, to), cost = C.moneyOut(from, to);
  var startAlive = C.activeFlocks().reduce(function (s, f) { return s + (f.arrival < from ? C.alive(f, C.addDays(from, -1)) : (f.arrival <= to ? +f.count : 0)); }, 0);
  var deaths = DB.all('deaths').filter(function (d) { return C.inRange(d.date, from, to) && C.inMode(d); }).reduce(function (s, d) { return s + (+d.count || 0); }, 0);
  var feedKg = C.feedTypes().reduce(function (s, ty) { return s + C.feedUsed(from, to, ty); }, 0), feedCost = C.feedCost(from, to, null, true);
  var salesBy = {}; DB.all('sales').forEach(function (r) { if (C.inRange(r.date, from, to)) salesBy[r.item] = (salesBy[r.item] || 0) + C.recAmt(r); });
  var traysSold = DB.all('sales').filter(function (r) { return r.item === 'eggs' && C.inRange(r.date, from, to); })
    .reduce(function (s, r) { return s + (r.unit === 'egg' ? (+r.qty || 0) / 30 : (+r.qty || 0)); }, 0);
  return {
    from: from, to: to, eggs: eggs, broken: broken, good: eggs - broken, henDay: C.henDay(from, to),
    income: inc, cost: cost, profit: inc - cost, outByCat: out, salesBy: salesBy, traysSold: traysSold,
    runningCost: running, costPerEgg: eggs ? running / eggs : null, feedCostPerEgg: eggs ? feedCost / eggs : null,
    feedKg: feedKg, feedCost: feedCost, deaths: deaths, startAlive: startAlive,
    mortality: startAlive ? deaths / startAlive * 100 : 0, aliveEnd: C.totalAlive(to)
  };
};
