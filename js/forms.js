/* Entry forms for every record type. Route: #/form/<type>[/<id>] */
var FORMS = {};

function optsOf(list, prefix, icons) { return list.map(function (k) { return { v: k, l: t(prefix + k), icon: icons ? icons[k] : null }; }); }
function flockField(req, preferStage) {
  var fl = C.activeFlocks(), pick = fl.length ? fl[fl.length - 1] : null;
  if (preferStage) { var p = fl.filter(function (f) { return C.stage(f) === preferStage; }); if (p.length) pick = p[0]; }
  return { k: 'flockId', type: 'flock', label: t('flock'), req: req !== false, def: pick ? pick.id : '', show: function () { return C.activeFlocks().length > 1; } };
}
function withMoney(rec, vals, existing) {
  rec.amount = +vals.amount || 0; rec.cur = vals.cur || C.cur();
  rec.rate = existing && existing.cur === rec.cur && existing.rate ? existing.rate : +DB.settings.rate;
  return rec;
}
/* returns contact id, creating a new contact from the "new name" box if needed */
function resolveContact(vals, k, type) {
  if (vals[k]) return vals[k];
  var nm = (vals[k + 'Name'] || '').trim(); if (!nm) return '';
  var ex = DB.all('contacts').find(function (c) { return c.name.toLowerCase() === nm.toLowerCase() && c.type === type; });
  return ex ? ex.id : DB.add('contacts', { type: type, name: nm }).id;
}
var FEED_ICONS = { chick: '🐣', grower: '🐥', layer: '🐔', ingredient: '🌽', b_starter: '🐣', b_grower: '🐥', b_finisher: '🍗' };
var CAT_ICONS = { chicks: '🐣', feed: '🌽', medicine: '💊', labour: '👷', transport: '🚚', rent: '🏠', electricity: '⚡', equipment: '🔧', other: '📦' };
var PAY_ICONS = { cash: '💵', mpesa: '📱', airtel: '📱', orange: '📱' };
var ITEM_ICONS = { eggs: '🥚', hens: '🐔', broilers: '🍗', manure: '💩', other: '📦' };

FORMS.eggs = {
  col: 'eggs', title: function () { return '🥚 ' + t('add_eggs'); }, back: '#/eggs', needFlock: true,
  fields: function () {
    return [flockField(true, 'layer'), { k: 'date', type: 'date', label: t('date'), req: true },
      { k: 'collected', type: 'number', label: t('eggs_collected'), req: true },
      { k: 'broken', type: 'number', label: t('eggs_broken'), def: 0 }];
  },
  live: function (v) {
    var f = DB.get('flocks', v.flockId); if (!f) return '';
    var exId = location.hash.split('/')[3], dup = DB.all('eggs').find(function (e) { return e.date === v.date && e.flockId === v.flockId && e.id !== exId; });
    var note = dup ? '<div class="live st-orange">ℹ️ ' + esc(t('eggs_dup', { n: dup.collected })).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>') + '</div>' : '';
    if (!v.collected) return note;
    var tr_ = C.trays(v.collected - (v.broken || 0)), alive = C.alive(f, v.date), hd = alive ? v.collected / alive * 100 : 0;
    var lvl = hd >= 75 ? 'green' : (hd >= 55 ? 'orange' : 'red');
    if (C.stage(f, v.date) === 'chick' || hd > 100) return '<div class="live st-red">⚠ ' + esc(f.name) + ' : ' + t('stage_' + C.stage(f, v.date)) + ' (' + C.ageWeeks(f, v.date) + ' ' + t('weeks') + ') — ' + t('flock') + ' ?</div>' + note;
    return note + '<div class="live st-' + lvl + '"><b>' + t('trays_and', { t: tr_.t, e: tr_.e }) + '</b><br>' + t('hen_day') + ': <b>' + C.pct(hd) + '</b> (' + v.collected + ' ÷ ' + alive + ')</div>';
  },
  save: function (v, ex) {
    var dup = DB.all('eggs').find(function (e) { return e.date === v.date && e.flockId === v.flockId && (!ex || e.id !== ex.id); });
    if (dup) DB.remove('eggs', dup.id);
    var rec = { date: v.date, flockId: v.flockId, collected: +v.collected, broken: +v.broken || 0 };
    return ex ? DB.update('eggs', ex.id, rec) : DB.add('eggs', rec);
  }
};

FORMS.feeduse = {
  col: 'feedUse', title: function () { return '🌽 ' + t('add_feeduse'); }, back: '#/feed', needFlock: true,
  fields: function () {
    return [flockField(), { k: 'date', type: 'date', label: t('date'), req: true },
      { k: 'type', type: 'chips', label: t('feed_type'), req: true, opts: optsOf(C.feedTypes().filter(function (x) { return x !== 'ingredient'; }), 'feed_', FEED_ICONS), def: function (v) { var f = DB.get('flocks', v.flockId); return f ? C.stage(f) : C.feedTypes()[0]; } },
      { k: 'kg', type: 'number', label: t('kg_used'), req: true, hint: t('bag_hint') }];
  },
  live: function (v) {
    var f = DB.get('flocks', v.flockId); if (!f || !v.kg) return '';
    var al = C.alive(f, v.date), g = al ? v.kg * 1000 / al : 0, guide = C.isB(f) ? Math.round(C.bGuide(C.ageDays(f, v.date)).day) : REF.feedPerBird[C.stage(f, v.date)];
    return '<div class="live">' + Math.round(g) + ' ' + t('per_bird_day') + ' <small>(guide ≈ ' + guide + ')</small><br>' + t('stock') + ': ' + C.num(C.feedStock(v.type) - v.kg) + ' kg</div>';
  },
  save: function (v, ex) {
    var rec = { date: v.date, flockId: v.flockId, type: v.type, kg: +v.kg };
    return ex ? DB.update('feedUse', ex.id, rec) : DB.add('feedUse', rec);
  }
};

FORMS.feedbuy = {
  col: 'feedBuys', title: function () { return '🛍 ' + t('add_feedbuy'); }, back: '#/feed',
  fields: function (ex) {
    return [{ k: 'date', type: 'date', label: t('date'), req: true },
      { k: 'type', type: 'chips', label: t('feed_type'), req: true, opts: optsOf(C.feedTypes(), 'feed_', FEED_ICONS), def: C.feedTypes()[C.mode() === 'broiler' ? 0 : 2] },
      { k: 'bags', type: 'number', label: t('quantity') + ' (' + t('bags') + ')', req: true, def: ex ? +(ex.kg / (ex.kgPerBag || 50)).toFixed(2) : '' },
      { k: 'kgPerBag', type: 'number', label: 'kg / ' + t('bags').replace(/s$/, ''), def: ex ? ex.kgPerBag || 50 : 50 },
      { k: 'amount', type: 'money', label: t('total'), req: true },
      { k: 'supplierId', type: 'contact', ctype: 'supplier', allowNew: true, label: t('supplier') },
      { k: 'paid', type: 'toggle', label: t('paid'), def: true }];
  },
  live: function (v) {
    if (!v.bags || !v.amount) return '';
    var kg = v.bags * (v.kgPerBag || 50);
    return '<div class="live">' + C.num(kg) + ' kg · ' + C.fmt(v.amount / v.bags, v.cur) + ' / ' + t('bags').replace(/s$/, '') + ' · ' + C.fmt(v.amount / kg, v.cur) + ' / kg</div>';
  },
  save: function (v, ex) {
    var rec = withMoney({ date: v.date, type: v.type, kgPerBag: +v.kgPerBag || 50, kg: (+v.bags) * (+v.kgPerBag || 50), paid: v.paid,
      supplierId: resolveContact(v, 'supplierId', 'supplier') }, v, ex);
    return ex ? DB.update('feedBuys', ex.id, rec) : DB.add('feedBuys', rec);
  }
};

FORMS.sale = {
  col: 'sales', title: function () { return '💰 ' + t('add_sale'); }, back: '#/money',
  fields: function (ex) {
    var bm = C.mode() === 'broiler', items = bm ? REF.bSaleItems : REF.saleItems;
    var lastP = function (item, unit) { var last = DB.all('sales').filter(function (s) { return s.item === item && s.unit === unit; }).slice(-1)[0]; return last ? +(last.amount / last.qty).toFixed(2) : ''; };
    return [{ k: 'date', type: 'date', label: t('date'), req: true },
      { k: 'item', type: 'chips', label: t('item'), req: true, opts: optsOf(items, 'i_', ITEM_ICONS), def: items[0] },
      { k: 'unit', type: 'chips', label: t('unit'), opts: [{ v: 'tray', l: t('u_tray') }, { v: 'egg', l: t('u_egg') }], def: 'tray', show: function (v) { return v.item === 'eggs'; } },
      { k: 'bunit', type: 'chips', label: t('unit'), opts: [{ v: 'bird', l: t('u_bird_live') }, { v: 'kg', l: t('u_kg_live') }, { v: 'dressed', l: t('u_bird_dressed') }], def: 'bird', show: function (v) { return v.item === 'broilers'; } },
      { k: 'qty', type: 'number', label: t('quantity'), req: true },
      { k: 'birds', type: 'number', label: t('b_birds_in_sale'), hint: t('b_birds_in_sale_h'), req: false, show: function (v) { return v.item === 'broilers' && v.bunit === 'kg'; } },
      { k: 'unitPrice', type: 'money', label: t('unit_price'), req: true, def: ex ? +(ex.amount / (ex.qty || 1)).toFixed(2) : (bm ? lastP('broilers', 'bird') : lastP('eggs', 'tray')) },
      { k: 'flockId', type: 'flock', label: t(bm ? 'b_from_batch' : 'hens_from'), show: function (v) { return v.item === 'hens' || v.item === 'broilers'; }, def: (C.activeFlocks()[0] || {}).id },
      { k: 'customerId', type: 'contact', ctype: 'customer', allowNew: true, label: t('customer') },
      { k: 'method', type: 'chips', label: t('pay_method'), opts: optsOf(REF.payMethods, 'p_', PAY_ICONS), def: 'cash' },
      { k: 'paid', type: 'toggle', label: t('fully_paid'), def: true },
      { k: 'paidAmount', type: 'number', curUnit: true, label: t('paid_amount'), show: function (v) { return !v.paid; }, def: 0 }];
  },
  values: function (ex) { if (ex) return Object.assign({}, ex, { unitPrice: +(ex.amount / (ex.qty || 1)).toFixed(2), bunit: ex.item === 'broilers' ? ex.unit : 'bird' }); },
  live: function (v) {
    if (!v.qty || !v.unitPrice) return '';
    var x = '';
    if (v.item === 'broilers' && v.bunit === 'kg' && v.birds) x = '<br><small>' + C.num(v.qty / v.birds, 2) + ' ' + t('b_kg_per_bird') + ' · ' + C.fmt(v.qty * v.unitPrice / v.birds, v.cur) + ' / ' + t('u_bird') + '</small>';
    return '<div class="live big">' + t('total') + ': <b>' + C.fmt(v.qty * v.unitPrice, v.cur) + '</b>' + x + '</div>';
  },
  save: function (v, ex) {
    var unit = v.item === 'eggs' ? v.unit : (v.item === 'hens' ? 'bird' : (v.item === 'broilers' ? (v.bunit || 'bird') : 'other'));
    var rec = withMoney({ date: v.date, item: v.item, unit: unit, qty: +v.qty, birds: v.item === 'broilers' ? (unit === 'kg' ? +v.birds || 0 : +v.qty) : null,
      flockId: v.item === 'hens' || v.item === 'broilers' ? v.flockId : null, method: v.method, paid: v.paid, paidAmount: v.paid ? null : (+v.paidAmount || 0),
      customerId: resolveContact(v, 'customerId', 'customer') }, { amount: v.qty * v.unitPrice, cur: v.cur }, ex);
    return ex ? DB.update('sales', ex.id, rec) : DB.add('sales', rec);
  }
};

FORMS.expense = {
  col: 'expenses', title: function () { return '🧾 ' + t('add_expense'); }, back: '#/money',
  fields: function () {
    return [{ k: 'date', type: 'date', label: t('date'), req: true },
      { k: 'category', type: 'chips', label: t('category'), req: true, opts: optsOf(REF.expenseCats, 'cat_', CAT_ICONS), def: 'transport' },
      { k: 'amount', type: 'money', label: t('amount'), req: true },
      { k: 'note', type: 'text', label: t('notes') },
      { k: 'supplierId', type: 'contact', ctype: 'supplier', allowNew: true, label: t('supplier') },
      { k: 'flockId', type: 'select', label: t('b_for_batch'), hint: t('b_for_batch_h'), opts: [{ v: '', l: '— ' + t('b_whole_farm') }].concat(C.activeFlocks().map(function (f) { return { v: f.id, l: f.name }; })), def: '', show: function () { return C.mode() === 'broiler' && C.activeFlocks().length > 0; } },
      { k: 'paid', type: 'toggle', label: t('paid'), def: true }];
  },
  live: function (v) { return v.category === 'feed' ? '<div class="live st-orange">' + t('expense_feed_hint') + ' <a href="#/form/feedbuy">→</a></div>' : ''; },
  save: function (v, ex) {
    var rec = withMoney({ date: v.date, category: v.category, note: v.note, paid: v.paid, supplierId: resolveContact(v, 'supplierId', 'supplier'), flockId: v.flockId || (ex && ex.flockId && C.mode() !== 'broiler' ? ex.flockId : null) }, v, ex);
    return ex ? DB.update('expenses', ex.id, rec) : DB.add('expenses', rec);
  }
};

FORMS.death = {
  col: 'deaths', title: function () { return '⚠️ ' + t('add_death'); }, back: '#/health', needFlock: true,
  fields: function () {
    return [flockField(), { k: 'date', type: 'date', label: t('date'), req: true },
      { k: 'count', type: 'number', label: t('number'), req: true, def: 1 },
      { k: 'cause', type: 'chips', label: t('cause'), opts: optsOf(REF.deathCauses, 'c_'), def: 'unknown' },
      { k: 'notes', type: 'textarea', label: t('notes') }];
  },
  live: function (v) {
    var f = DB.get('flocks', v.flockId); if (!f || !v.count) return '';
    var al = C.alive(f, v.date), p = al ? v.count / al * 100 : 0;
    return p >= 0.5 || v.count >= 3 ? '<div class="live st-red">' + t('al_death_red', { n: v.count }) + UI.lessonLink(12, 'deaths') + '</div>' : '';
  },
  save: function (v, ex) {
    var rec = { date: v.date, flockId: v.flockId, count: +v.count, cause: v.cause, notes: v.notes };
    return ex ? DB.update('deaths', ex.id, rec) : DB.add('deaths', rec);
  }
};

FORMS.treat = {
  col: 'treatments', title: function () { return '💊 ' + t('add_treat'); }, back: '#/health', needFlock: true,
  fields: function () {
    return [flockField(), { k: 'date', type: 'date', label: t('date'), req: true },
      { k: 'product', type: 'text', label: t('product'), req: true },
      { k: 'reason', type: 'text', label: t('reason') },
      { k: 'dose', type: 'text', label: t('dose') },
      { k: 'days', type: 'number', label: { fr: 'Nombre de jours de traitement', en: 'Number of treatment days', sw: 'Siku za matibabu' }[I18N.lang], def: 1 },
      { k: 'withdrawal', type: 'number', label: t('withdrawal'), hint: t('withdrawal_hint'), def: 0 },
      { k: 'amount', type: 'money', label: t('price') }];
  },
  save: function (v, ex) {
    var rec = withMoney({ date: v.date, flockId: v.flockId, product: v.product, reason: v.reason, dose: v.dose, days: +v.days || 1,
      endDate: C.addDays(v.date, (+v.days || 1) - 1), withdrawal: +v.withdrawal || 0 }, v, ex);
    return ex ? DB.update('treatments', ex.id, rec) : DB.add('treatments', rec);
  }
};

FORMS.vet = {
  col: 'vetVisits', title: function () { return '🩺 ' + t('add_vet'); }, back: '#/health',
  fields: function () {
    return [{ k: 'date', type: 'date', label: t('date'), req: true }, { k: 'vet', type: 'text', label: t('vet_name') },
      { k: 'advice', type: 'textarea', label: t('advice') }, { k: 'amount', type: 'money', label: t('price') }];
  },
  save: function (v, ex) { var rec = withMoney({ date: v.date, vet: v.vet, advice: v.advice }, v, ex); return ex ? DB.update('vetVisits', ex.id, rec) : DB.add('vetVisits', rec); }
};

FORMS.price = {
  col: 'prices', title: function () { return '🏷️ ' + t('add_price'); }, back: '#/prices',
  fields: function () {
    return [{ k: 'date', type: 'date', label: t('date'), req: true },
      { k: 'item', type: 'select', label: t('item'), req: true, opts: optsOf(C.mode() === 'broiler' ? REF.bPriceItems : REF.priceItems, 'pi_'), def: C.mode() === 'broiler' ? ST.bPriceItem : ST.priceItem },
      { k: 'amount', type: 'money', label: t('price'), req: true },
      { k: 'place', type: 'text', label: t('place') }];
  },
  save: function (v, ex) { var rec = withMoney({ date: v.date, item: v.item, place: v.place }, v, ex); return ex ? DB.update('prices', ex.id, rec) : DB.add('prices', rec); }
};

FORMS.flock = {
  col: 'flocks', title: function (ex) { return (C.mode() === 'broiler' ? '🍗 ' : '🐔 ') + (ex ? ex.name : t(C.mode() === 'broiler' ? 'b_add_batch' : 'add_flock')); }, back: '#/flocks',
  intro: function () { return t(C.mode() === 'broiler' ? 'b_batch_hint' : 'flock_hint'); },
  fields: function (ex) {
    if (ex ? C.isB(ex) : C.mode() === 'broiler') return C.bBatchFields(ex);
    return [{ k: 'name', type: 'text', label: t('flock_name'), req: true, def: (I18N.lang === 'en' ? 'Flock ' : (I18N.lang === 'sw' ? 'Kundi ' : 'Lot ')) + (DB.all('flocks').length + 1) },
      { k: 'breed', type: 'select', label: t('breed'), opts: REF.breeds.map(function (b) { return { v: b.key, l: tr(b.name) }; }), def: 'isa' },
      { k: 'arrival', type: 'date', label: t('arrival'), req: true },
      { k: 'ageArrival', type: 'chips', label: t('age_arrival'), hint: t('age_arrival_hint'), opts: [{ v: 0, l: '0 (' + t('stage_chick').toLowerCase() + ')' }, { v: 16, l: '16' }, { v: 17, l: '17' }, { v: 18, l: '18' }], def: 0 },
      { k: 'count', type: 'number', label: t('count'), req: true },
      { k: 'amount', type: 'money', label: t('cost') },
      { k: 'supplierId', type: 'contact', ctype: 'supplier', allowNew: true, label: t('supplier') },
      { k: 'notes', type: 'textarea', label: t('notes') }];
  },
  save: function (v, ex) {
    var rec = withMoney({ name: v.name, breed: v.breed, arrival: v.arrival, ageArrival: +v.ageArrival || 0, count: +v.count, notes: v.notes,
      supplierId: resolveContact(v, 'supplierId', 'supplier'), status: ex ? ex.status : 'active' }, v, ex);
    if (ex ? C.isB(ex) : C.mode() === 'broiler') { rec.kind = 'broiler'; rec.ageArrival = 0; rec.targetDays = +v.targetDays || 42; }
    var changedTarget = ex && C.isB(ex) && (+ex.targetDays || 42) !== rec.targetDays;
    if (ex) {
      var changed = ex.arrival !== rec.arrival || ex.ageArrival !== rec.ageArrival || changedTarget;
      DB.update('flocks', ex.id, rec);
      if (changed) { DB.removeWhere('vaccinations', function (x) { return x.flockId === ex.id && !x.done; }); DB.addMany('vaccinations', C.makeSchedule(ex).filter(function (x) { return !DB.all('vaccinations').some(function (y) { return y.flockId === ex.id && y.key === x.key && y.day === x.day; }); })); }
      return ex;
    }
    var f = DB.add('flocks', rec);
    DB.addMany('vaccinations', C.makeSchedule(f));
    return f;
  },
  afterNew: function (f) { location.hash = '#/flock/' + f.id; return true; }
};

FORMS.contact = {
  col: 'contacts', title: function (ex) { return ex && ex.type === 'competitor' ? '🏭 ' + ex.name : '👤 ' + t('add_contact'); }, back: '#/contacts',
  fields: function (ex) {
    var comp = function (v) { return v.type === 'competitor'; }, side = ex && ex.mode ? ex.mode : C.mode(), bm = side === 'broiler';
    var kindL = function (k) { return t((bm ? 'b_ck_' : 'ck_') + k); };
    return [{ k: 'type', type: 'chips', label: t('type'), opts: [{ v: 'customer', l: t('ct_customer'), icon: '🛒' }, { v: 'supplier', l: t('ct_supplier'), icon: '🚚' }, { v: 'competitor', l: t('ct_competitor'), icon: '🏭' }], def: 'customer' },
      { k: 'mode', type: 'chips', label: t('comp_for'), opts: [{ v: 'layer', l: t('ft_layer'), icon: '🥚' }, { v: 'broiler', l: t('ft_broiler'), icon: '🍗' }], def: side, show: function (v) { return comp(v) && C.farmType() === 'both'; } },
      { k: 'kind', type: 'chips', label: t('comp_kind'), opts: COMP_KINDS.map(function (k) { return { v: k, l: kindL(k), icon: COMP_ICONS[k] }; }), def: 'farm', show: comp },
      { k: 'name', type: 'text', label: t('name'), req: true }, { k: 'phone', type: 'tel', label: t('phone') },
      { k: 'place', type: 'text', label: t('place') },
      { k: 'products', type: 'text', label: t('comp_products'), show: comp },
      { k: 'birds', type: 'number', label: t(bm ? 'b_comp_birds' : 'comp_birds'), show: comp },
      { k: 'priceUnit', type: 'chips', label: t('comp_unit'), opts: (bm ? ['bird', 'kg'] : ['tray']).map(function (u) { return { v: u, l: t('u_per_' + u) }; }), def: bm ? 'bird' : 'tray', show: function (v) { return comp(v) && bm; } },
      { k: 'amount', type: 'money', label: t('price'), show: comp },
      { k: 'priceDate', type: 'date', label: t('comp_price_date'), show: comp },
      { k: 'sellsTo', type: 'text', label: t('comp_sells'), show: comp },
      { k: 'strong', type: 'textarea', label: t('comp_strong'), show: comp },
      { k: 'weak', type: 'textarea', label: t('comp_weak'), show: comp },
      { k: 'notes', type: 'textarea', label: t('notes') }];
  },
  values: function (ex) { return ex ? Object.assign({}, ex, { mode: ex.mode || 'layer' }) : { type: (typeof ST !== 'undefined' && ST.contactsTab) || 'customer', mode: C.mode() }; },
  save: function (v, ex) {
    var rec = { type: v.type, name: v.name.trim(), phone: v.phone, place: v.place, notes: v.notes };
    if (v.type === 'competitor') {
      rec.mode = v.mode || (ex && ex.mode) || C.mode(); rec.kind = v.kind || 'farm'; rec.birds = v.birds === '' || v.birds == null ? null : +v.birds;
      rec.sellsTo = v.sellsTo; rec.products = v.products; rec.strong = v.strong; rec.weak = v.weak;
      rec.priceUnit = rec.mode === 'broiler' ? (v.priceUnit === 'kg' ? 'kg' : 'bird') : 'tray';
      var hist = ex && ex.priceHistory ? ex.priceHistory.slice() : [];
      if (v.amount !== '' && v.amount != null) {
        withMoney(rec, v, ex);
        var same = ex && ex.amount === rec.amount && ex.cur === rec.cur && (ex.priceUnit || rec.priceUnit) === rec.priceUnit;
        rec.priceDate = v.priceDate || (same && ex.priceDate ? ex.priceDate : C.today());
        /* a new price: the old one goes into the history (nothing is lost) */
        if (ex && ex.amount && !same) hist.push({ date: ex.priceDate || C.today(), amount: ex.amount, cur: ex.cur, rate: ex.rate, unit: ex.priceUnit || (ex.mode === 'broiler' ? 'bird' : 'tray') });
      } else { rec.amount = null; rec.priceDate = null; }
      rec.priceHistory = hist;
    }
    return ex ? DB.update('contacts', ex.id, rec) : DB.add('contacts', rec);
  },
  afterNew: function (c) { if (c.type === 'competitor') { location.hash = '#/contact/' + c.id; return true; } }
};
var COMP_KINDS = ['farm', 'import', 'backyard', 'trader'], COMP_ICONS = { farm: '🏭', import: '🚛', backyard: '🏡', trader: '🏪' };

FORMS.project = {
  col: 'projects', title: function () { return '🎯 ' + t('add_project'); }, back: '#/projects',
  fields: function () {
    return [{ k: 'name', type: 'text', label: t('name'), req: true }, { k: 'amount', type: 'money', label: t('budget') },
      { k: 'saved', type: 'number', curUnit: true, label: t('saved_money'), def: 0 }, { k: 'deadline', type: 'date', label: t('deadline'), def: C.addDays(C.today(), 90) },
      { k: 'birds', type: 'number', label: t('proj_birds') },
      { k: 'kind', type: 'chips', label: t('proj_kind'), opts: [{ v: 'layer', l: t('ft_layer'), icon: '🥚' }, { v: 'broiler', l: t('ft_broiler'), icon: '🍗' }], def: C.mode(), show: function () { return C.farmType() === 'both'; } },
      { k: 'stepsText', type: 'textarea', label: t('steps') + ' (1 / ' + ({ fr: 'ligne', en: 'line', sw: 'mstari' }[I18N.lang]) + ')' }];
  },
  values: function (ex) { if (ex) return Object.assign({}, ex, { stepsText: (ex.steps || []).map(function (s) { return s.text; }).join('\n') }); },
  save: function (v, ex) {
    var old = ex ? ex.steps || [] : [];
    var steps = (v.stepsText || '').split('\n').map(function (s) { return s.trim(); }).filter(Boolean).map(function (s) {
      var o = old.find(function (x) { return x.text === s; }); return { text: s, done: o ? o.done : false };
    });
    var rec = withMoney({ name: v.name, saved: +v.saved || 0, deadline: v.deadline, steps: steps, birds: +v.birds > 0 ? Math.round(+v.birds) : null, kind: v.kind || (ex && ex.kind) || C.mode() }, v, ex);
    return ex ? DB.update('projects', ex.id, rec) : DB.add('projects', rec);
  }
};

FORMS.task = {
  col: 'tasks', title: function () { return '✅ ' + t('add_task'); }, back: '#/tasks',
  fields: function () {
    return [{ k: 'title', type: 'text', label: t('task_title'), req: true },
      { k: 'freq', type: 'chips', label: t('frequency'), opts: ['daily', 'weekly', 'monthly', 'once'].map(function (k) { return { v: k, l: t(k) }; }), def: 'daily' }];
  },
  values: function (ex) { if (ex) return Object.assign({}, ex, { title: tr(ex.title) }); },
  save: function (v, ex) { var rec = { title: v.title, freq: v.freq, icon: ex ? ex.icon : '✅' }; return ex ? DB.update('tasks', ex.id, rec) : DB.add('tasks', rec); }
};

function renderForm(type, id) {
  var F = FORMS[type]; if (!F) return '<p>?</p>';
  if (F.needFlock && !C.activeFlocks().length) {
    return UI.header(F.title(), '#/add') + '<div class="card center"><p>' + t('no_flock') + '</p><a class="btn green big" href="#/form/flock">＋ ' + t('add_flock') + '</a></div>';
  }
  var ex = id ? DB.get(F.col, id) : null;
  var vals = (F.values && F.values(ex)) || (ex ? Object.assign({}, ex) : {});
  var form = UI.form({
    fields: F.fields(ex), values: vals, live: F.live, intro: F.intro ? F.intro(ex) : null,
    onSave: function (v) {
      var rec = F.save(v, ex);
      UI.toast(t('saved'));
      if (!ex && F.afterNew && F.afterNew(rec)) return;
      history.length > 1 ? history.back() : (location.hash = F.back);
    },
    onDelete: ex ? function () {
      DB.remove(F.col, ex.id);
      if (F.col === 'flocks') ['eggs', 'feedUse', 'deaths', 'treatments', 'vaccinations', 'weights'].forEach(function (c) { DB.removeWhere(c, function (r) { return r.flockId === ex.id; }); });
      UI.toast(t('deleted')); location.hash = F.back;
    } : null
  });
  APP.afterRender = function (root) { form.mount(root); };
  return UI.header(F.title(ex), F.back) + form.html;
}
