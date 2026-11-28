/* Export everything as a SQLite database file (.sqlite): one table per kind of record, plus "settings".
   Uses sql.js (vendor/sqljs), loaded only when the button is pressed. The service worker keeps a copy after the
   first use, so it also works offline afterwards. Open the file with "DB Browser for SQLite", Python, Excel (via ODBC)… */
(function (W) { Object.keys(W).forEach(function (k) { STR.fr[k] = W[k][0]; STR.en[k] = W[k][1]; STR.sw[k] = W[k][2]; }); })({
  sq_btn: ['Exporter en base SQLite (.sqlite)', 'Export as SQLite database (.sqlite)', 'Hamisha kama hifadhidata ya SQLite (.sqlite)'],
  sq_hint: ['Pour ouvrir les données sur un ordinateur (ex. « DB Browser for SQLite »). Pour restaurer sur un téléphone, utilisez la sauvegarde .json.', 'To open the data on a computer (e.g. “DB Browser for SQLite”). To restore on a phone, use the .json backup.', 'Kufungua data kwenye kompyuta (mfano “DB Browser for SQLite”). Kurejesha kwenye simu, tumia nakala ya .json.'],
  sq_wait: ['Préparation du fichier SQLite…', 'Preparing the SQLite file…', 'Inaandaa faili ya SQLite…'],
  sq_fail: ['Impossible de créer le fichier SQLite. La première fois, il faut internet.', 'Could not create the SQLite file. The first time, internet is needed.', 'Imeshindwa kutengeneza faili ya SQLite. Mara ya kwanza, intaneti inahitajika.']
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
  var db = new SQL.Database(), q = function (n) { return '"' + String(n).replace(/"/g, '""') + '"'; };
  var val = function (v) { return v == null ? null : (typeof v === 'boolean' ? (v ? 1 : 0) : (typeof v === 'object' ? JSON.stringify(v) : v)); };
  DB.COLS.forEach(function (col) {
    var rows = DB.all(col), cols = ['id'];
    rows.forEach(function (r) { Object.keys(r).forEach(function (k) { if (cols.indexOf(k) < 0) cols.push(k); }); });
    /* flocks saved before meat chickens existed have no kind: they are layers */
    if (col === 'flocks') { if (cols.indexOf('kind') < 0) cols.push('kind'); rows = rows.map(function (r) { return r.kind ? r : Object.assign({}, r, { kind: 'layer' }); }); }
    var type = function (k) { var x = rows.map(function (r) { return r[k]; }).filter(function (v) { return v != null; }); return x.length && x.every(function (v) { return typeof v === 'number' || typeof v === 'boolean'; }) ? 'NUMERIC' : 'TEXT'; };
    db.run('CREATE TABLE ' + q(col) + ' (' + cols.map(function (k) { return q(k) + ' ' + (k === 'id' ? 'TEXT PRIMARY KEY' : type(k)); }).join(', ') + ')');
    if (!rows.length) return;
    var st = db.prepare('INSERT INTO ' + q(col) + ' VALUES (' + cols.map(function () { return '?'; }).join(',') + ')');
    db.run('BEGIN');
    rows.forEach(function (r) { st.run(cols.map(function (k) { return val(r[k]); })); });
    db.run('COMMIT'); st.free();
  });
  db.run('CREATE TABLE settings (key TEXT PRIMARY KEY, value)');
  var s = DB.settings, st2 = db.prepare('INSERT INTO settings VALUES (?, ?)');
  Object.keys(s).forEach(function (k) { st2.run([k, val(s[k])]); });
  st2.run(['exported', new Date().toISOString()]); st2.run(['app', 'layerfarm']); st2.free();
  var out = db.export(); db.close(); return out;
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
