/* "My price list": one central place for the prices used to plan (chicks, feed, selling price, house, labour…).
   - Stored in settings.pricebook = { at: 'YYYY-MM-DD', layer: {...}, broiler: {...} }, amounts in USD like the planners.
   - It becomes the starting point of both planners (it replaces the app's estimates in PLAN_DEF / BPLAN_DEF).
   - "Take my latest market prices" copies the newest records from the Market prices screen.
   - A new project keeps a copy of the list (the prices at that time), so later she sees what changed. */
(function (W) { Object.keys(W).forEach(function (k) { STR.fr[k] = W[k][0]; STR.en[k] = W[k][1]; STR.sw[k] = W[k][2]; }); })({
  pricebook: ['Ma liste de prix', 'My price list', 'Orodha yangu ya bei'],
  pb_intro: ['Un seul endroit pour les prix qui servent à planifier. Chaque nouveau projet et chaque calcul partent de ces prix. Changez-les quand le marché change ; s’ils ne changent pas, ils restent pour le prochain projet.', 'One place for the prices you plan with. Every new project and every plan starts from these prices. Change them when the market changes; if nothing changes, they stay for the next project.', 'Mahali pamoja kwa bei unazotumia kupanga. Kila mradi mpya na kila hesabu huanza na bei hizi. Zibadilishe soko likibadilika; zisipobadilika, zinabaki kwa mradi ujao.'],
  pb_hint: ['Les prix qui servent à planifier vos prochains projets', 'The prices used to plan your next projects', 'Bei zinazotumika kupanga miradi yako ijayo'],
  pb_saved: ['Mise à jour : {d}', 'Updated: {d}', 'Imesasishwa: {d}'],
  pb_est: ['Ce sont encore les estimations de l’application. Remplacez-les par les vrais prix de Bukavu.', 'These are still the app’s estimates. Replace them with real Bukavu prices.', 'Hizi bado ni makadirio ya programu. Weka bei halisi za Bukavu.'],
  pb_fill: ['Prendre mes derniers prix du marché', 'Take my latest market prices', 'Chukua bei zangu za mwisho za soko'],
  pb_filled: ['Prix mis à jour : {n}', 'Prices updated: {n}', 'Bei zilizosasishwa: {n}'],
  pb_none: ['Aucun prix du marché noté pour ces articles. Notez-les d’abord dans Prix du marché.', 'No market prices noted for these items yet. Note them first in Market prices.', 'Bado hakuna bei za soko kwa vitu hivi. Ziandike kwanza kwenye Bei za soko.'],
  pb_market: ['Marché : {p} · {d}', 'Market: {p} · {d}', 'Soko: {p} · {d}'],
  pb_same: ['Mêmes prix que votre liste', 'Same prices as your list', 'Bei sawa na orodha yako'],
  pb_diff: ['Prix différents de votre liste : {n}', 'Prices different from your list: {n}', 'Bei tofauti na orodha yako: {n}'],
  pb_use: ['Utiliser ma liste', 'Use my list', 'Tumia orodha yangu'],
  pb_keep: ['Enregistrer ces prix dans ma liste', 'Save these prices to my list', 'Hifadhi bei hizi kwenye orodha yangu'],
  pb_open: ['Ouvrir ma liste de prix', 'Open my price list', 'Fungua orodha yangu ya bei'],
  pb_proj: ['Prix de la liste du {d}', 'Prices from the list of {d}', 'Bei za orodha ya {d}'],
  pb_proj_changed: ['prix changés depuis : {n}', 'prices changed since: {n}', 'bei zilizobadilika tangu hapo: {n}'],
  pb_proj_plan: ['Calculer ce projet', 'Plan this project', 'Hesabu mradi huu'],
  pb_proj_update: ['Prendre la liste d’aujourd’hui', 'Take today’s list', 'Chukua orodha ya leo'],
  pb_proj_note: ['Ce projet commence avec les prix de votre liste ({d}).', 'This project starts with the prices in your list ({d}).', 'Mradi huu unaanza na bei za orodha yako ({d}).']
});

var PB = {
  EST: { layer: Object.assign({}, PLAN_DEF), broiler: Object.assign({}, BPLAN_DEF) },   // the app's own estimates
  KEYS: {
    layer: [['pricePol', 'pi_pol'], ['priceDoc', 'pi_doc'], ['feedBag', 'plan_feed_price'], ['growBag', 'plan_grow_feed_price'], ['tray', 'plan_tray_price'],
      ['heat', 'plan_heat'], ['labour', 'plan_labour'], ['transport', 'plan_transport'], ['other', 'plan_other'], ['house', 'plan_house']],
    broiler: [['chick', 'b_plan_chick'], ['feedBag', 'b_plan_feed'], ['priceBird', 'b_plan_price_bird'], ['priceKg', 'b_plan_price_kg'],
      ['heat', 'b_plan_heat'], ['meds', 'b_plan_meds'], ['other', 'b_plan_other'], ['labour', 'b_plan_labour'], ['house', 'b_plan_house']]
  },
  /* which Market prices item feeds which price (broiler feed: average of the three feeds she noted) */
  MARKET: {
    layer: { pricePol: ['pol'], priceDoc: ['doc'], feedBag: ['feed_layer'], growBag: ['feed_chick'], tray: ['egg_tray'] },
    broiler: { chick: ['b_doc'], feedBag: ['feed_b_starter', 'feed_b_grower', 'feed_b_finisher'], priceBird: ['b_live_bird'], priceKg: ['b_live_kg'] }
  }
};
PB.book = function () { return DB.settings.pricebook || {}; };
PB.sides = function () { var f = C.farmType(); return f === 'both' ? ['layer', 'broiler'] : [f]; };
PB.def = function (side) { return side === 'broiler' ? BPLAN_DEF : PLAN_DEF; };
/* the list replaces the estimates as the planners' starting point */
PB.apply = function () { var b = PB.book(); Object.assign(PLAN_DEF, PB.EST.layer, b.layer || {}); Object.assign(BPLAN_DEF, PB.EST.broiler, b.broiler || {}); };
PB.values = function (side) { var d = PB.def(side), o = {}; PB.KEYS[side].forEach(function (k) { o[k[0]] = d[k[0]]; }); return o; };
PB.save = function (side, vals) {
  var b = Object.assign({}, PB.book()); b[side] = Object.assign({}, b[side] || {}, vals); b.at = C.today();
  DB.setSetting('pricebook', b); PB.apply();
};
PB.latest = function (item) {
  var r = DB.all('prices').filter(function (p) { return p.item === item; }).sort(function (a, b) { return a.date < b.date ? 1 : -1; })[0];
  return r ? { usd: C.conv(r.amount, r.cur, r.rate, 'USD'), date: r.date } : null;
};
PB.market = function (side, key) {
  var items = (PB.MARKET[side] || {})[key]; if (!items) return null;
  var got = items.map(PB.latest).filter(Boolean); if (!got.length) return null;
  return { usd: got.reduce(function (s, x) { return s + x.usd; }, 0) / got.length, date: got.map(function (x) { return x.date; }).sort().pop() };
};
PB.diff = function (a, b) { return Object.keys(a).filter(function (k) { return b[k] != null && Math.abs((+a[k] || 0) - (+b[k] || 0)) > 0.005; }).length; };
PB.planOf = function (side) { return Object.assign({}, PB.def(side), DB.settings[side === 'broiler' ? 'bplan' : 'plan'] || {}); };
PB.dateTxt = function (d) { return C.fmtDate(d, { day: 'numeric', month: 'short', year: 'numeric' }); };
PB.apply();

/* ---------- the screen ---------- */
S.pricebook = function () {
  var b = PB.book(), k = C.cur() === 'CDF' ? +DB.settings.rate : 1;
  var h = UI.header('📒 ' + t('pricebook'), '#/prices');
  h += '<p class="muted">' + t('pb_intro') + '</p>';
  h += b.at ? '<p class="hint">✅ ' + t('pb_saved', { d: PB.dateTxt(b.at) }) + '</p>' : '<div class="note st-orange">⚠️ ' + t('pb_est') + '</div>';
  h += '<p class="hint">💵 ' + t('plan_cur', { s: C.sym() === 'FC' ? 'FC (CDF)' : '$ (USD)' }) + ' <a href="#/settings">' + t('settings') + ' →</a></p>';
  h += '<button class="btn green big" data-act="pbFill">🏷️ ' + t('pb_fill') + '</button>';
  PB.sides().forEach(function (side) {
    var d = PB.def(side);
    h += '<h2>' + (side === 'broiler' ? '🍗 ' + t('ft_broiler') : '🥚 ' + t('ft_layer')) + '</h2><div class="card">' + PB.KEYS[side].map(function (kk) {
      var v = Math.round(d[kk[0]] * k * 100) / 100, m = PB.market(side, kk[0]);
      return '<div class="field"><label>' + t(kk[1]) + '</label><div class="money-in"><input class="green-in" type="number" inputmode="decimal" data-pb="' + side + '.' + kk[0] + '" value="' + v + '"><span class="unit">' + C.sym() + '</span></div>' +
        (m ? '<div class="hint">🏷️ ' + t('pb_market', { p: C.fmt(C.conv(m.usd, 'USD', DB.settings.rate)), d: C.relDate(m.date) }) + '</div>' : '') + '</div>';
    }).join('') + '</div>';
  });
  return h + '<a class="btn ghost big" href="#/plan">🧮 ' + t('plan') + ' →</a>';
};
ACT.pbFill = function () {
  var n = 0;
  PB.sides().forEach(function (side) {
    var vals = {};
    Object.keys(PB.MARKET[side]).forEach(function (key) { var m = PB.market(side, key); if (m && Math.abs(m.usd - PB.def(side)[key]) > 0.005) { vals[key] = Math.round(m.usd * 100) / 100; n++; } });
    var anyMarket = Object.keys(PB.MARKET[side]).some(function (key) { return PB.market(side, key); });
    if (n || anyMarket) PB.save(side, vals);
  });
  var any = PB.sides().some(function (side) { return Object.keys(PB.MARKET[side]).some(function (key) { return PB.market(side, key); }); });
  UI.toast(any ? '✅ ' + t('pb_filled', { n: n }) : '⚠ ' + t('pb_none')); APP.route();
};

/* ---------- the planners: show the list and let her use it or update it ---------- */
function pbCard(side) {
  var b = PB.book(), P = PB.planOf(side), list = PB.values(side), mine = {};
  Object.keys(list).forEach(function (k) { mine[k] = P[k]; });
  var n = PB.diff(mine, list);
  return '<div class="card" id="pb-card"><div class="flex"><h3>📒 ' + t('pricebook') + '</h3><a class="btn small ghost" href="#/pricebook">' + t('see') + ' →</a></div>' +
    '<p class="hint">' + (b.at ? t('pb_saved', { d: PB.dateTxt(b.at) }) : '⚠️ ' + t('pb_est')) + '</p>' +
    (n ? '<p class="o">' + t('pb_diff', { n: n }) + '</p><div class="row2"><button class="btn green" data-act="pbUse" data-side="' + side + '">' + t('pb_use') + '</button><button class="btn ghost" data-act="pbKeep" data-side="' + side + '">💾 ' + t('pb_keep') + '</button></div>'
      : '<p class="g">✓ ' + t('pb_same') + '</p>') + '</div>';
}
ACT.pbUse = function (el) {
  var side = el.getAttribute('data-side'), key = side === 'broiler' ? 'bplan' : 'plan';
  DB.setSetting(key, Object.assign({}, DB.settings[key] || {}, PB.values(side))); UI.toast(t('saved')); APP.route();
};
ACT.pbKeep = function (el) {
  var side = el.getAttribute('data-side'), P = PB.planOf(side), vals = {};
  Object.keys(PB.values(side)).forEach(function (k) { vals[k] = +P[k] || 0; });
  PB.save(side, vals); UI.toast(t('saved')); APP.route();
};

/* ---------- projects keep the prices of the day they were created ---------- */
function pbProj(p) {
  var side = p.kind || 'layer', now = PB.values(side), snap = p.prices && p.prices.v;
  var n = snap ? PB.diff(snap, now) : 0;
  return '<div class="hint">📒 ' + (snap ? t('pb_proj', { d: PB.dateTxt(p.prices.at) }) + (n ? ' · <span class="o">' + t('pb_proj_changed', { n: n }) + '</span>' : '') : t('pricebook')) + '</div>' +
    '<div class="row2"><button class="btn ghost" data-act="pbPlanProj" data-id="' + p.id + '">🧮 ' + t('pb_proj_plan') + '</button>' +
    (!snap || n ? '<button class="btn ghost" data-act="pbProjUpdate" data-id="' + p.id + '">📒 ' + t('pb_proj_update') + '</button>' : '') + '</div>';
}
PB.snap = function (side) { return { at: PB.book().at || C.today(), v: PB.values(side) }; };
ACT.pbProjUpdate = function (el) {
  var p = DB.get('projects', el.getAttribute('data-id')); if (!p) return;
  DB.update('projects', p.id, { prices: PB.snap(p.kind || 'layer') }); UI.toast(t('saved')); APP.route();
};
ACT.pbPlanProj = function (el) {
  var p = DB.get('projects', el.getAttribute('data-id')); if (!p) return;
  var side = p.kind || 'layer', key = side === 'broiler' ? 'bplan' : 'plan';
  var P = Object.assign({}, DB.settings[key] || {}, p.prices ? p.prices.v : PB.values(side));
  if (+p.birds > 0) P.birds = +p.birds;
  DB.setSetting(key, P);
  if (C.farmType() === 'both' && C.mode() !== side) DB.setSetting('mode', side);
  location.hash = '#/plan';
};

(function () {
  /* planner: the card sits above the first card of the page */
  var plan = S.plan;
  S.plan = function () {
    var h = plan.apply(this, arguments), i = h.indexOf('<div class="card">');
    return i >= 0 ? h.slice(0, i) + pbCard(C.mode()) + h.slice(i) : h;
  };
  /* market prices: a link to the list */
  var prices = S.prices;
  S.prices = function () {
    var h = prices.apply(this, arguments), mark = '<select class="sel-big"';
    var link = '<a class="btn ghost big" href="#/pricebook">📒 ' + t('pricebook') + '<small class="hint"> · ' + t('pb_hint') + '</small></a>';
    return h.indexOf(mark) >= 0 ? h.replace(mark, link + mark) : h + link;
  };
  /* new project: keep a copy of the list */
  var save = FORMS.project.save;
  FORMS.project.save = function (v, ex) {
    var rec = save.apply(this, arguments);
    if (!ex && rec && rec.id) DB.update('projects', rec.id, { prices: PB.snap(rec.kind || 'layer') });
    return rec;
  };
  var intro = FORMS.project.intro;
  FORMS.project.intro = function (ex) {
    var s = intro ? intro(ex) : '';
    return ex || !PB.book().at ? s : (s ? s + ' ' : '') + t('pb_proj_note', { d: PB.dateTxt(PB.book().at) });
  };
  var bind = APP.bindPage;
  APP.bindPage = function (root, name) {
    bind(root, name);
    if (name === 'pricebook') root.addEventListener('change', function (e) {
      var el = e.target.closest('[data-pb]'); if (!el) return;
      var p = el.getAttribute('data-pb').split('.'), v = +el.value || 0, o = {};
      if (C.cur() === 'CDF') v = v / (+DB.settings.rate || 1);
      o[p[1]] = v; PB.save(p[0], o); UI.toast(t('saved'));
      var hint = root.querySelector('.hint'); if (hint && !/✅/.test(hint.textContent)) APP.route();
    });
    if (name === 'plan') root.addEventListener('input', function (e) {
      if (!e.target.closest('[data-plan],[data-bplan]')) return;
      var c = root.querySelector('#pb-card'); if (c) c.outerHTML = pbCard(C.mode());
    });
  };
})();
