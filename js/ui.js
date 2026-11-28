/* Small UI helpers: escaping, toasts, bottom sheets, form builder, tiny SVG charts. */
var UI = {};

UI.esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
var esc = UI.esc;
UI.$ = function (sel, root) { return (root || document).querySelector(sel); };
UI.$$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

UI.toast = function (msg) {
  var el = document.getElementById('toast');
  el.textContent = msg; el.classList.add('show');
  clearTimeout(UI._tt); UI._tt = setTimeout(function () { el.classList.remove('show'); }, 2200);
};

/* ---------- bottom sheet (modal) ---------- */
UI.sheet = function (html, onMount) {
  var wrap = document.getElementById('sheet');
  wrap.innerHTML = '<div class="sheet-bg" data-act="closeSheet"></div><div class="sheet-body" role="dialog" aria-modal="true">' + html + '</div>';
  wrap.classList.add('open');
  if (onMount) onMount(wrap.querySelector('.sheet-body'));
};
UI.closeSheet = function () { var w = document.getElementById('sheet'); w.classList.remove('open'); w.innerHTML = ''; };

UI.confirm = function (msg, onYes, danger) {
  UI.sheet('<p class="big-q">' + esc(msg) + '</p><div class="row2"><button class="btn ghost" data-act="closeSheet">' + t('cancel') +
    '</button><button class="btn ' + (danger ? 'red' : 'green') + '" id="cf-yes">' + t('yes') + '</button></div>', function (b) {
    b.querySelector('#cf-yes').onclick = function () { UI.closeSheet(); onYes(); };
  });
};

/* ---------- pieces ---------- */
UI.statusClass = function (lvl) { return lvl === 'red' ? 'st-red' : (lvl === 'orange' ? 'st-orange' : 'st-green'); };
UI.empty = function (txt) { return '<div class="empty">🐔<br>' + esc(txt || t('empty')) + '</div>'; };
UI.header = function (title, backHash, extra) {
  return '<div class="page-head">' + (backHash ? '<button class="icon-btn" data-go="' + backHash + '" aria-label="' + t('back') + '">←</button>' : '') +
    '<h1>' + esc(title) + '</h1>' + (extra || '') + '</div>';
};
UI.tabs = function (items, active, act) {
  return '<div class="tabs">' + items.map(function (it) {
    return '<button class="tab' + (it.k === active ? ' on' : '') + '" data-act="' + act + '" data-v="' + it.k + '">' + esc(it.l) + '</button>';
  }).join('') + '</div>';
};
UI.lessonLink = function (mod, helpId) {
  var h = '';
  if (helpId) { var hp = REF.help.find(function (x) { return x.id === helpId; }); if (hp) h += '<a class="lesson-link" href="#/help/' + helpId + '">🆘 ' + esc(tr(hp.title)) + '</a>'; }
  if (mod) { var m = REF.modules.find(function (x) { return x.id === mod; }); if (m) h += '<a class="lesson-link" href="#/course/' + mod + '">📚 ' + esc(tr(m.title)) + '</a>'; }
  return h;
};

/* ---------- form builder ----------
   field: {k, type, label, req, opts:[{v,l,icon}], def, hint, min, step, show(vals)}
   types: number | text | textarea | date | select | chips | money | toggle | contact | flock */
UI.form = function (cfg) {
  var vals = Object.assign({}, cfg.values || {});
  cfg.fields.forEach(function (f) { if (vals[f.k] === undefined && f.def !== undefined) vals[f.k] = typeof f.def === 'function' ? f.def(vals) : f.def; });
  if (cfg.fields.some(function (f) { return f.type === 'money'; })) {
    if (!vals.cur) vals.cur = C.cur();
  }
  function fieldHtml(f) {
    var v = vals[f.k], id = 'f_' + f.k, lab = '<label for="' + id + '">' + esc(f.label) + (f.req ? '' : ' <small>(' + t('optional') + ')</small>') + '</label>';
    var hint = f.hint ? '<div class="hint">' + esc(f.hint) + '</div>' : '';
    var inner = '';
    switch (f.type) {
      case 'number':
        inner = '<input id="' + id + '" data-k="' + f.k + '" type="number" inputmode="decimal" min="' + (f.min != null ? f.min : 0) + '" step="' + (f.step || 'any') + '" value="' + (v == null ? '' : esc(v)) + '">';
        /* amount in the same currency as the form's money field: show $ or FC next to it */
        if (f.curUnit) inner = '<div class="money-in">' + inner + '<span class="unit" data-cur-unit>' + C.sym(vals.cur) + '</span></div>';
        break;
      case 'date':
        inner = '<input id="' + id + '" data-k="' + f.k + '" type="date" value="' + esc(v || C.today()) + '">'; break;
      case 'textarea':
        inner = '<textarea id="' + id + '" data-k="' + f.k + '" rows="2">' + esc(v || '') + '</textarea>'; break;
      case 'select': case 'flock': case 'contact':
        var opts = f.opts || [];
        if (f.type === 'flock') opts = C.activeFlocks().map(function (x) { return { v: x.id, l: x.name + ' (' + C.alive(x) + ')' }; });
        if (f.type === 'contact') opts = [{ v: '', l: '—' }].concat(DB.all('contacts').filter(function (c) { return !f.ctype || c.type === f.ctype; }).map(function (c) { return { v: c.id, l: c.name }; }));
        inner = '<select id="' + id + '" data-k="' + f.k + '">' + opts.map(function (o) { return '<option value="' + esc(o.v) + '"' + (String(o.v) === String(v) ? ' selected' : '') + '>' + esc(o.l) + '</option>'; }).join('') + '</select>';
        if (f.type === 'contact' && f.allowNew) inner += '<input class="mt" data-k="' + f.k + 'Name" placeholder="' + esc(t('new_customer')) + '" value="' + esc(vals[f.k + 'Name'] || '') + '">';
        break;
      case 'chips':
        inner = '<div class="chips" data-chips="' + f.k + '">' + f.opts.map(function (o) {
          return '<button type="button" class="chip' + (String(o.v) === String(v) ? ' on' : '') + '" data-v="' + esc(o.v) + '">' + (o.icon ? o.icon + ' ' : '') + esc(o.l) + '</button>';
        }).join('') + '</div><input type="hidden" data-k="' + f.k + '" value="' + esc(v == null ? '' : v) + '">'; break;
      case 'toggle':
        inner = '<div class="chips" data-chips="' + f.k + '"><button type="button" class="chip' + (v ? ' on' : '') + '" data-v="1">✓ ' + t('yes') + '</button><button type="button" class="chip' + (!v ? ' on' : '') + '" data-v="">✗ ' + t('no') + '</button></div><input type="hidden" data-k="' + f.k + '" value="' + (v ? '1' : '') + '">'; break;
      case 'money':
        inner = '<div class="money-in"><input id="' + id + '" data-k="' + f.k + '" type="number" inputmode="decimal" min="0" step="any" value="' + (v == null ? '' : esc(v)) + '">' +
          '<div class="chips cur" data-chips="cur"><button type="button" class="chip' + (vals.cur === 'USD' ? ' on' : '') + '" data-v="USD">$</button><button type="button" class="chip' + (vals.cur === 'CDF' ? ' on' : '') + '" data-v="CDF">FC</button></div><input type="hidden" data-k="cur" value="' + esc(vals.cur) + '"></div>'; break;
      default:
        inner = '<input id="' + id + '" data-k="' + f.k + '" type="' + (f.type === 'tel' ? 'tel' : 'text') + '" value="' + esc(v || '') + '">';
    }
    return '<div class="field" data-field="' + f.k + '">' + lab + inner + hint + '</div>';
  }
  var html = '<form class="form" novalidate>' + (cfg.intro ? '<div class="note">' + cfg.intro + '</div>' : '') +
    cfg.fields.map(fieldHtml).join('') + '<div class="calc-out" id="calc-out"></div>' +
    '<div class="form-actions">' + (cfg.onDelete ? '<button type="button" class="btn ghost red-t" data-fa="del">🗑 ' + t('delete') + '</button>' : '') +
    '<button type="submit" class="btn green big">✓ ' + t('save') + '</button></div></form>';

  function read(root) {
    var o = {};
    UI.$$('[data-k]', root).forEach(function (el) { o[el.getAttribute('data-k')] = el.value; });
    cfg.fields.forEach(function (f) {
      if ((f.type === 'number' || f.type === 'money') && o[f.k] !== '' && o[f.k] != null) o[f.k] = +o[f.k];
      if (f.type === 'toggle') o[f.k] = !!o[f.k];
    });
    return o;
  }
  function refresh(root) {
    var cur = read(root);
    cfg.fields.forEach(function (f) { if (f.show) { var el = root.querySelector('[data-field="' + f.k + '"]'); if (el) el.style.display = f.show(cur) ? '' : 'none'; } });
    UI.$$('[data-cur-unit]', root).forEach(function (s) { s.textContent = C.sym(cur.cur); });
    if (cfg.live) root.querySelector('#calc-out').innerHTML = cfg.live(cur) || '';
  }
  return {
    html: html,
    mount: function (root) {
      var form = root.querySelector('form');
      form.addEventListener('click', function (e) {
        var chip = e.target.closest('.chip'); if (chip) {
          var box = chip.parentNode, k = box.getAttribute('data-chips');
          UI.$$('.chip', box).forEach(function (c) { c.classList.toggle('on', c === chip); });
          box.parentNode.querySelector('[data-k="' + k + '"]').value = chip.getAttribute('data-v');
          refresh(form); if (cfg.onChange) cfg.onChange(read(form), form);
        }
        if (e.target.closest('[data-fa="del"]')) UI.confirm(t('confirm_delete'), cfg.onDelete, true);
      });
      form.addEventListener('input', function () { refresh(form); if (cfg.onChange) cfg.onChange(read(form), form); });
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var v = read(form), bad = null;
        cfg.fields.forEach(function (f) {
          if (bad || !f.req) return; if (f.show && !f.show(v)) return;
          if (v[f.k] === '' || v[f.k] == null || (f.type === 'contact' && !v[f.k] && !v[f.k + 'Name'])) bad = f;
        });
        if (bad) { UI.toast('⚠ ' + bad.label); var el = form.querySelector('[data-field="' + bad.k + '"]'); el.classList.add('err'); el.scrollIntoView({ block: 'center' }); return; }
        cfg.onSave(v);
      });
      refresh(form);
    }
  };
};

/* ---------- charts (inline SVG, no library) ---------- */
UI.bars = function (data, o) {
  o = o || {}; var W = 320, H = o.h || 140, pad = 18, n = data.length || 1;
  var max = Math.max.apply(null, data.map(function (d) { return d.v || 0; }).concat(o.line ? o.line.map(function (x) { return x || 0; }) : []).concat([o.max || 1]));
  var bw = (W - 4) / n, s = '<svg class="chart" viewBox="0 0 ' + W + ' ' + (H + pad) + '" preserveAspectRatio="none" role="img">';
  data.forEach(function (d, i) {
    var h = (d.v || 0) / max * (H - 6), x = 2 + i * bw;
    s += '<rect x="' + (x + bw * 0.12).toFixed(1) + '" y="' + (H - h).toFixed(1) + '" width="' + (bw * 0.76).toFixed(1) + '" height="' + h.toFixed(1) + '" rx="2" fill="' + (d.c || 'var(--green)') + '"><title>' + esc(d.l + ': ' + (o.fmt ? o.fmt(d.v) : d.v)) + '</title></rect>';
    if (d.l && (n <= 12 || i % Math.ceil(n / 8) === 0)) s += '<text x="' + (x + bw / 2).toFixed(1) + '" y="' + (H + 13) + '" text-anchor="middle" class="ct">' + esc(d.l) + '</text>';
  });
  if (o.line) {
    var pts = o.line.map(function (v, i) { return v == null ? null : ((2 + i * bw + bw / 2).toFixed(1) + ',' + (H - v / max * (H - 6)).toFixed(1)); }).filter(Boolean);
    s += '<polyline points="' + pts.join(' ') + '" fill="none" stroke="var(--muted)" stroke-width="2" stroke-dasharray="4 3"/>';
  }
  return s + '<line x1="0" x2="' + W + '" y1="' + H + '" y2="' + H + '" stroke="var(--line)"/></svg>';
};
UI.lines = function (series, o) {
  o = o || {}; var W = 320, H = o.h || 150, pad = 18;
  var xs = [], ys = [];
  series.forEach(function (s) { s.pts.forEach(function (p) { xs.push(p[0]); ys.push(p[1]); }); });
  if (!xs.length) return '';
  var x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs), y0 = o.y0 != null ? o.y0 : Math.min.apply(null, ys), y1 = o.y1 != null ? o.y1 : Math.max.apply(null, ys);
  if (x1 === x0) x1 = x0 + 1; if (y1 === y0) y1 = y0 + 1;
  var X = function (x) { return (4 + (x - x0) / (x1 - x0) * (W - 8)).toFixed(1); }, Y = function (y) { return (H - 4 - (y - y0) / (y1 - y0) * (H - 10)).toFixed(1); };
  var svg = '<svg class="chart" viewBox="0 0 ' + W + ' ' + (H + pad) + '" role="img">';
  series.forEach(function (s) {
    svg += '<polyline points="' + s.pts.map(function (p) { return X(p[0]) + ',' + Y(p[1]); }).join(' ') + '" fill="none" stroke="' + s.c + '" stroke-width="' + (s.w || 2.5) + '"' + (s.dash ? ' stroke-dasharray="5 4"' : '') + ' stroke-linejoin="round"/>';
    if (s.dots) s.pts.forEach(function (p) { svg += '<circle cx="' + X(p[0]) + '" cy="' + Y(p[1]) + '" r="3" fill="' + s.c + '"/>'; });
  });
  if (o.xl) svg += '<text x="4" y="' + (H + 14) + '" class="ct">' + esc(o.xl[0]) + '</text><text x="' + (W - 4) + '" y="' + (H + 14) + '" text-anchor="end" class="ct">' + esc(o.xl[1]) + '</text>';
  if (o.yl) svg += '<text x="4" y="12" class="ct">' + esc(o.yl[1]) + '</text>';
  return svg + '</svg>';
};
UI.legend = function (items) { return '<div class="legend">' + items.map(function (i) { return '<span><i style="background:' + i.c + '"></i>' + esc(i.l) + '</span>'; }).join('') + '</div>'; };

/* ---------- files ---------- */
UI.download = function (name, text, mime) {
  var blob = new Blob([text], { type: mime || 'text/plain' });
  var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name;
  document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
};
UI.shareFile = function (name, text, mime) {
  try {
    var file = new File([text], name, { type: mime || 'application/json' });
    if (navigator.canShare && navigator.canShare({ files: [file] })) return navigator.share({ files: [file], title: name }).then(function () { return true; });
  } catch (e) {}
  UI.download(name, text, mime); return Promise.resolve(true);
};
UI.csv = function (rows) {
  return '﻿' + rows.map(function (r) { return r.map(function (c) { c = c == null ? '' : String(c); return /[",;\n]/.test(c) ? '"' + c.replace(/"/g, '""') + '"' : c; }).join(','); }).join('\r\n');
};
