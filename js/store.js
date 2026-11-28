/* Local data store. Everything lives on the phone in localStorage (one JSON document).
   Collections are arrays of records with an "id". Small data: a few thousand records per year. */
var DB = (function () {
  var KEY = 'layerfarm_v1';
  var COLS = ['flocks', 'eggs', 'feedBuys', 'feedUse', 'deaths', 'treatments', 'vaccinations', 'vetVisits',
              'sales', 'expenses', 'contacts', 'prices', 'projects', 'tasks', 'taskLog', 'weights'];
  var defaults = function () {
    var d = { version: 1, settings: {
      lang: 'fr', currency: 'USD', rate: 2300, rateDate: null, farmName: '', ownerName: '',
      zone: 'kavumu', kmMarket: null, onboarded: false, tourDone: false, lastBackup: null, sample: false
    } };
    COLS.forEach(function (c) { d[c] = []; });
    return d;
  };
  var data;
  function load() {
    try { data = JSON.parse(localStorage.getItem(KEY)); } catch (e) { data = null; }
    if (!data || typeof data !== 'object') data = defaults();
    var def = defaults();
    COLS.forEach(function (c) { if (!Array.isArray(data[c])) data[c] = []; });
    data.settings = Object.assign(def.settings, data.settings || {});
  }
  function persist() {
    try { localStorage.setItem(KEY, JSON.stringify(data)); return true; }
    catch (e) { alert('Storage full / Mémoire pleine. Make a backup.'); return false; }
  }
  function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }
  load();
  return {
    COLS: COLS,
    get settings() { return data.settings; },
    setSetting: function (k, v) { data.settings[k] = v; persist(); },
    all: function (col) { return data[col]; },
    get: function (col, id) { return data[col].find(function (r) { return r.id === id; }); },
    add: function (col, rec) { rec.id = rec.id || uid(); rec.created = rec.created || new Date().toISOString(); data[col].push(rec); persist(); return rec; },
    addMany: function (col, recs) { recs.forEach(function (r) { r.id = r.id || uid(); data[col].push(r); }); persist(); },
    update: function (col, id, patch) { var r = this.get(col, id); if (r) { Object.assign(r, patch); persist(); } return r; },
    remove: function (col, id) { data[col] = data[col].filter(function (r) { return r.id !== id; }); persist(); },
    removeWhere: function (col, fn) { data[col] = data[col].filter(function (r) { return !fn(r); }); persist(); },
    exportJSON: function () { return JSON.stringify(Object.assign({ app: 'layerfarm', exported: new Date().toISOString() }, data)); },
    importJSON: function (txt) {
      var d = JSON.parse(txt);
      if (!d || d.app !== 'layerfarm' || !d.settings) throw new Error('bad');
      delete d.app; delete d.exported;
      var def = defaults();
      data = Object.assign(def, d);
      data.settings = Object.assign(defaults().settings, d.settings);
      COLS.forEach(function (c) { if (!Array.isArray(data[c])) data[c] = []; });
      persist();
    },
    reset: function (keepSettings) {
      var s = data.settings; data = defaults();
      if (keepSettings) { data.settings = s; data.settings.sample = false; }
      persist();
    },
    uid: uid
  };
})();

/* Ask the browser to keep our storage even when the phone is low on space. */
if (navigator.storage && navigator.storage.persist) { navigator.storage.persist().catch(function () {}); }
