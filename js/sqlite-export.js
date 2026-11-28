/* Export everything as a SQLite database file (.sqlite): one table per kind of record, plus "settings".
   Uses sql.js (vendor/sqljs), loaded only when the button is pressed. The service worker keeps a copy after the
   first use, so it also works offline afterwards. Open the file with "DB Browser for SQLite", Python, Excel (via ODBC)… */
(function (W) { Object.keys(W).forEach(function (k) { STR.fr[k] = W[k][0]; STR.en[k] = W[k][1]; STR.sw[k] = W[k][2]; }); })({
  sq_btn: ['Exporter en base SQLite (.sqlite)', 'Export as SQLite database (.sqlite)', 'Hamisha kama hifadhidata ya SQLite (.sqlite)'],
  sq_hint: ['Pour ouvrir les données sur un ordinateur (ex. « DB Browser for SQLite »). « Restaurer une sauvegarde » ouvre aussi un fichier .sqlite fait par cette application.', 'To open the data on a computer (e.g. “DB Browser for SQLite”). “Restore a backup” also opens a .sqlite file made by this app.', 'Kufungua data kwenye kompyuta (mfano “DB Browser for SQLite”). “Rejesha nakala” inafungua pia faili ya .sqlite iliyotengenezwa na programu hii.'],
  sq_wait: ['Préparation du fichier SQLite…', 'Preparing the SQLite file…', 'Inaandaa faili ya SQLite…'],
  sq_bad: ['Ce fichier SQLite ne vient pas de cette application.', 'This SQLite file does not come from this app.', 'Faili hii ya SQLite haitoki kwenye programu hii.'],
  sq_fail: ['Impossible d’utiliser SQLite. La première fois, il faut internet.', 'Could not use SQLite. The first time, internet is needed.', 'Imeshindwa kutumia SQLite. Mara ya kwanza, intaneti inahitajika.']
});

var SQ = { lib: null };
SQ.load = function () {
  if (SQ.lib) return Promise.resolve(SQ.lib);
  return new Promise(function (ok, fail) {
    if (window.initSqlJs) return ok();
    var s = document.createElement('script'); s.src = 'vendor/sqljs/sql-wasm.min.js'; s.onload = ok; s.onerror = fail; document.head.appendChild(s);
  }).then(function () { return initSqlJs({ locateFile: function (f) { return 'vendor/sqljs/' + f; } }); }).then(function (lib) { SQ.lib = lib; return lib; });
};
/* table columns = every field found in the records; numbers stay numbers, lists and objects become JSON text */
SQ.build = function (SQL) {
  var kinds = [], db = new SQL.Database(), q = function (n) { return '"' + String(n).replace(/"/g, '""') + '"'; };
  var val = function (v) { return v == null ? null : (typeof v === 'boolean' ? (v ? 1 : 0) : (typeof v === 'object' ? JSON.stringify(v) : v)); };
  DB.COLS.forEach(function (col) {
    var rows = DB.all(col), cols = ['id'];
    rows.forEach(function (r) { Object.keys(r).forEach(function (k) { if (cols.indexOf(k) < 0) cols.push(k); }); });
    /* flocks saved before meat chickens existed have no kind: they are layers */
    if (col === 'flocks') { if (cols.indexOf('kind') < 0) cols.push('kind'); rows = rows.map(function (r) { return r.kind ? r : Object.assign({}, r, { kind: 'layer' }); }); }
    /* all numbers → NUMERIC, all text → TEXT, mixed → no type (each value keeps its own kind, so importing gives back the same data) */
    var type = function (k) {
      var x = rows.map(function (r) { return r[k]; }).filter(function (v) { return v != null; });
      var num = function (v) { return typeof v === 'number' || typeof v === 'boolean'; };
      if (x.some(function (v) { return typeof v === 'boolean'; })) kinds.push([col, k, 'bool']);
      if (x.some(function (v) { return typeof v === 'object'; })) kinds.push([col, k, 'json']);
      return !x.length || x.every(function (v) { return typeof v === 'string' || typeof v === 'object'; }) ? 'TEXT' : x.every(num) ? 'NUMERIC' : '';
    };
    db.run('CREATE TABLE ' + q(col) + ' (' + cols.map(function (k) { return (q(k) + ' ' + (k === 'id' ? 'TEXT PRIMARY KEY' : type(k))).trim(); }).join(', ') + ')');
    if (!rows.length) return;
    var st = db.prepare('INSERT INTO ' + q(col) + ' VALUES (' + cols.map(function () { return '?'; }).join(',') + ')');
    db.run('BEGIN');
    rows.forEach(function (r) { st.run(cols.map(function (k) { return val(r[k]); })); });
    db.run('COMMIT'); st.free();
  });
  db.run('CREATE TABLE settings (key TEXT PRIMARY KEY, value)');
  var s = DB.settings, st2 = db.prepare('INSERT INTO settings VALUES (?, ?)');
  Object.keys(s).forEach(function (k) { st2.run([k, val(s[k])]); });
  st2.run(['exported', new Date().toISOString()]); st2.run(['app', 'layerfarm']); if (DB.savedAt()) st2.run(['savedAt', DB.savedAt()]); st2.free();
  Object.keys(s).forEach(function (k) { if (typeof s[k] === 'boolean') kinds.push(['settings', k, 'bool']); else if (s[k] && typeof s[k] === 'object') kinds.push(['settings', k, 'json']); });
  /* what each field held (yes/no or a list), so the file can be opened again in the app */
  db.run('CREATE TABLE _fields ("table" TEXT, field TEXT, kind TEXT)');
  var st3 = db.prepare('INSERT INTO _fields VALUES (?, ?, ?)'); kinds.forEach(function (k) { st3.run(k); }); st3.free();
  var out = db.export(); db.close(); return out;
};
/* Read a .sqlite file back into the app's backup format (then the usual "Open this data file?" check runs) */
SQ.isSqlite = function (bytes) { return bytes.length > 16 && String.fromCharCode.apply(null, bytes.subarray(0, 15)) === 'SQLite format 3'; };
SQ.toJSON = function (SQL, bytes) {
  var db = new SQL.Database(bytes);
  try {
    var rows = function (sql) { var st = db.prepare(sql), out = []; while (st.step()) out.push(st.getAsObject()); st.free(); return out; };
    var q = function (n) { return '"' + String(n).replace(/"/g, '""') + '"'; };
    var tables = rows("SELECT name FROM sqlite_master WHERE type = 'table'").map(function (r) { return r.name; });
    if (tables.indexOf('settings') < 0) throw new Error('bad');
    var kinds = {}, has = tables.indexOf('_fields') >= 0;
    if (has) rows('SELECT * FROM _fields').forEach(function (r) { kinds[r.table + '.' + r.field] = r.kind; });
    var def = { paid: 'bool', done: 'bool', active: 'bool' };   // files exported before _fields existed
    var conv = function (tbl, k, v, base) {
      var kind = kinds[tbl + '.' + k] || (!has && base && base[k]);
      if (kind === 'bool') return v === 1 || v === '1' || v === 'true' || v === true;
      if (kind === 'json' || (!has && typeof v === 'string' && /^[\[{]/.test(v))) { try { return JSON.parse(v); } catch (e) { return v; } }
      if (v instanceof Uint8Array) return null;
      return v;
    };
    var setDef = {}; Object.keys(DB.settings).forEach(function (k) { if (typeof DB.settings[k] === 'boolean') setDef[k] = 'bool'; });
    var out = { app: 'layerfarm', version: 1, settings: {} };
    rows('SELECT * FROM settings').forEach(function (r) {
      var v = conv('settings', r.key, r.value, setDef);
      if (r.key === 'app') out.fromApp = v; else if (r.key === 'exported' || r.key === 'savedAt') out[r.key] = v; else if (v != null) out.settings[r.key] = v;
    });
    if (out.fromApp !== 'layerfarm') throw new Error('bad');
    delete out.fromApp;
    DB.COLS.forEach(function (col) {
      out[col] = tables.indexOf(col) < 0 ? [] : rows('SELECT * FROM ' + q(col)).map(function (r) {
        var o = {}; Object.keys(r).forEach(function (k) { var v = conv(col, k, r[k], def); if (v != null) o[k] = v; });
        if (o.id != null) o.id = String(o.id); return o;
      }).filter(function (o) { return o.id; });
    });
    return JSON.stringify(out);
  } finally { db.close(); }
};
SQ.open = function (bytes) {
  UI.toast('⏳ ' + t('sq_wait'));
  SQ.load().then(function (SQL) {
    var txt; try { txt = SQ.toJSON(SQL, bytes); } catch (e) { UI.toast('⚠ ' + t('sq_bad')); return; }
    APP.restorePreview(txt);
  }).catch(function () { UI.toast('⚠ ' + t('sq_fail')); });
};

ACT.exportSqlite = function () {
  UI.toast('⏳ ' + t('sq_wait'));
  SQ.load().then(function (SQL) {
    var bytes = SQ.build(SQL), name = APP.backupName().replace(/\.json$/, '.sqlite');
    return UI.shareFile(name, bytes, 'application/vnd.sqlite3');
  }).catch(function () { UI.toast('⚠ ' + t('sq_fail')); });
};
/* the button sits in Settings, under the backup buttons */
(function () {
  var settings = S.settings;
  S.settings = function () {
    var h = settings(), mark = '<label class="btn ghost">⬆ ';
    var btn = '<button class="btn ghost" data-act="exportSqlite">🗄️ ' + t('sq_btn') + '</button><p class="hint">' + t('sq_hint') + '</p>';
    return h.indexOf(mark) >= 0 ? h.replace(mark, btn + mark) : h;
  };
})();
