/* Course engine: renders lessons, quick-help pages and the glossary.
   Content uses bilingual pairs [fr, en]. Swahili is an optional third element; without it, Swahili readers see French.
   In text, {{key}} or {{key|shown words}} marks a glossary term (tap to see the meaning). */
var LESSONS = {}, HELP = {}, GLOSSARY = {};

function bi(x) {
  if (x == null) return '';
  if (typeof x === 'string') return x;
  if (Array.isArray(x)) return I18N.lang === 'en' ? (x[1] || x[0]) : (I18N.lang === 'sw' && x[2] ? x[2] : x[0]);
  return tr(x);
}
var LT = {
  minutes: ['{n} min de lecture', '{n} min read', 'dakika {n} kusoma'],
  in_lesson: ['Dans cette leçon', 'In this lesson', 'Katika somo hili'],
  tip: ['💡 Astuce', '💡 Tip', '💡 Ushauri'],
  mistakes: ['❌ Erreurs à éviter', '❌ Mistakes to avoid', '❌ Makosa ya kuepuka'],
  checklist: ['✅ Ma liste à cocher', '✅ My checklist', '✅ Orodha yangu'],
  quiz: ['🎯 Petit quiz', '🎯 Short quiz', '🎯 Maswali mafupi'],
  sources: ['📚 Sources', '📚 Sources', '📚 Vyanzo'],
  local: ['🏔️ Au Sud-Kivu', '🏔️ In South Kivu', '🏔️ Kivu Kusini'],
  warn: ['⚠️ Attention', '⚠️ Careful', '⚠️ Tahadhari'],
  score: ['Votre score : {a} / {b}', 'Your score: {a} / {b}', 'Alama zako: {a} / {b}'],
  great: ['Bravo ! Leçon terminée ✓', 'Well done! Lesson complete ✓', 'Hongera! Somo limekamilika ✓'],
  retry: ['Relisez la leçon puis réessayez.', 'Read the lesson again and try again.', 'Soma somo tena kisha ujaribu tena.'],
  retry_btn: ['Recommencer le quiz', 'Retake the quiz', 'Rudia maswali'],
  correct: ['✓ Bonne réponse', '✓ Correct', '✓ Sahihi'],
  wrong: ['✗ Pas tout à fait', '✗ Not quite', '✗ Si sahihi'],
  next_mod: ['Module suivant', 'Next module', 'Somo linalofuata'],
  sw_note: ['', '', 'Hii ni tafsiri ya kwanza ya Kiswahili. Ikiwa sentensi haieleweki, badilisha lugha kwenda Kifaransa (🌍 juu).'],
  first_hour: ['🚨 Dans la première heure', '🚨 In the first hour', '🚨 Ndani ya saa ya kwanza'],
  then: ['Ensuite', 'Then', 'Kisha'],
  call_vet: ['📞 Appelez le vétérinaire si…', '📞 Call the vet if…', '📞 Mwite daktari wa mifugo ikiwa…'],
  causes: ['Causes possibles', 'Possible causes', 'Sababu zinazowezekana'],
  search: ['Chercher un mot…', 'Search a word…', 'Tafuta neno…'],
  open_tool: ['Ouvrir l’outil', 'Open the tool', 'Fungua zana']
};
function lt(k, vars) { var s = bi(LT[k]); if (vars) for (var v in vars) s = s.split('{' + v + '}').join(vars[v]); return s; }

/* text with glossary terms and **bold** */
function rich(x) {
  var s = esc(bi(x));
  s = s.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
  s = s.replace(/\{\{([a-z_]+)(?:\|([^}]+))?\}\}/g, function (_, k, shown, off, all) {
    var g = GLOSSARY[k]; var label = shown || (g ? bi(g.t) : k);
    // mid-sentence: "the pullet", not "the Pullet"
    if (!shown && /[a-zà-ÿ,;'’]\s*$/i.test(all.slice(0, off).replace(/<[^>]*>/g, ''))) label = label.charAt(0).toLowerCase() + label.slice(1);
    return '<button class="term" data-act="term" data-k="' + k + '">' + label + '</button>';
  });
  return s;
}

function block(b) {
  switch (b.t) {
    case 'h': return '<h2>' + rich(b.x) + '</h2>';
    case 'p': return '<p>' + rich(b.x) + '</p>';
    case 'ul': return '<ul class="ls">' + b.x.map(function (i) { return '<li>' + rich(i) + '</li>'; }).join('') + '</ul>';
    case 'ol': return '<ol class="ls">' + b.x.map(function (i) { return '<li>' + rich(i) + '</li>'; }).join('') + '</ol>';
    case 'tip': return '<div class="box tip"><b>' + lt('tip') + '</b><p>' + rich(b.x) + '</p></div>';
    case 'warn': return '<div class="box warn"><b>' + lt('warn') + '</b><p>' + rich(b.x) + '</p></div>';
    case 'local': return '<div class="box local"><b>' + lt('local') + '</b><p>' + rich(b.x) + '</p></div>';
    case 'anim': return '<figure class="anim">' + (ANIM[b.k] ? ANIM[b.k](b) : '') + (b.cap ? '<figcaption>' + rich(b.cap) + '</figcaption>' : '') + '</figure>';
    case 'table': return '<div class="tbl"><table><thead><tr>' + b.head.map(function (c) { return '<th>' + rich(c) + '</th>'; }).join('') + '</tr></thead><tbody>' +
      b.rows.map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + rich(c) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>' + (b.note ? '<p class="hint">' + rich(b.note) + '</p>' : '');
    case 'calc': return CALC[b.k] ? CALC[b.k].html() : '';
    case 'tool': return '<a class="btn green big tool-link" href="' + b.href + '">' + rich(b.x) + ' →</a>';
    default: return '';
  }
}

function progress() { return DB.settings.progress || {}; }
function setProgress(id, p) { var all = Object.assign({}, progress()); all[id] = Object.assign({}, all[id] || {}, p); DB.setSetting('progress', all); }

function renderLesson(id) {
  var L = LESSONS[id], m = REF.modules.find(function (x) { return x.id === id; });
  var h = UI.header(m.icon + ' ' + id + '. ' + tr(m.title), '#/course');
  if (I18N.lang === 'sw') h += '<div class="note">' + lt('sw_note') + '</div>';
  h += '<p class="muted">⏱ ' + lt('minutes', { n: L.min || 8 }) + (progress()[id] && progress()[id].done ? ' · <span class="g">✓ ' + bi(['Terminé', 'Completed', 'Imekamilika']) + '</span>' : '') + '</p>';
  if (L.goals) h += '<div class="card"><h3>' + lt('in_lesson') + '</h3><ul class="ls">' + L.goals.map(function (g) { return '<li>' + rich(g) + '</li>'; }).join('') + '</ul></div>';
  h += '<article class="lesson">' + L.body.map(block).join('') + '</article>';
  if (L.tips) h += '<div class="box tip"><b>' + lt('tip') + '</b><ul class="ls">' + L.tips.map(function (x) { return '<li>' + rich(x) + '</li>'; }).join('') + '</ul></div>';
  if (L.mistakes) h += '<div class="box bad"><b>' + lt('mistakes') + '</b><ul class="ls">' + L.mistakes.map(function (x) { return '<li>' + rich(x) + '</li>'; }).join('') + '</ul></div>';
  if (L.checklist) h += '<div class="card"><h3>' + lt('checklist') + '</h3>' + L.checklist.map(function (x, i) {
    var on = (progress()[id] || {}).cl && progress()[id].cl.indexOf(i) >= 0;
    return '<label class="check"><input type="checkbox" data-act="lessonCheck" data-id="' + id + '" data-i="' + i + '"' + (on ? ' checked' : '') + '><span>' + rich(x) + '</span></label>';
  }).join('') + '</div>';
  if (L.quiz) h += '<div class="card quiz" id="quiz"><h3>' + lt('quiz') + '</h3>' + L.quiz.map(function (q, qi) {
    return '<div class="q" data-q="' + qi + '"><p><b>' + (qi + 1) + '. ' + rich(q.q) + '</b></p>' + q.a.map(function (a, ai) {
      return '<button class="qa" data-act="quizAns" data-id="' + id + '" data-q="' + qi + '" data-a="' + ai + '">' + rich(a) + '</button>';
    }).join('') + '<div class="why"></div></div>';
  }).join('') + '<div id="quiz-score"></div></div>';
  if (L.sources) h += '<div class="sources"><b>' + lt('sources') + '</b><ul>' + L.sources.map(function (s) { return '<li>' + rich(s) + '</li>'; }).join('') + '</ul></div>';
  var next = REF.modules.find(function (x) { return x.id === id + 1; });
  if (next) h += '<a class="btn ghost big" href="#/course/' + next.id + '">' + lt('next_mod') + ': ' + next.icon + ' ' + esc(tr(next.title)) + ' →</a>';
  APP.quiz = { id: id, answers: {} };
  APP.afterRender = function (root) { UI.$$('[data-calc]', root).forEach(runCalc); };
  return h;
}

function renderHelp(id) {
  var H = HELP[id], meta = REF.help.find(function (x) { return x.id === id; }) || {};
  if (!H) return UI.header(meta.icon + ' ' + tr(meta.title), '#/help') + '<div class="card center"><p>' + t('coming_soon') + '</p>' + UI.lessonLink(meta.module) + '</div>';
  var h = UI.header(meta.icon + ' ' + tr(meta.title), '#/help');
  if (H.anim) h += '<figure class="anim">' + ANIM[H.anim]({}) + '</figure>';
  h += '<div class="box red-box"><b>' + lt('first_hour') + '</b><ol class="ls">' + H.now.map(function (x) { return '<li>' + rich(x) + '</li>'; }).join('') + '</ol></div>';
  if (H.causes) h += '<div class="card"><h3>' + lt('causes') + '</h3><ul class="ls">' + H.causes.map(function (x) { return '<li>' + rich(x) + '</li>'; }).join('') + '</ul></div>';
  if (H.then) h += '<div class="card"><h3>' + lt('then') + '</h3><ul class="ls">' + H.then.map(function (x) { return '<li>' + rich(x) + '</li>'; }).join('') + '</ul></div>';
  if (H.vet) h += '<div class="box warn"><b>' + lt('call_vet') + '</b><ul class="ls">' + H.vet.map(function (x) { return '<li>' + rich(x) + '</li>'; }).join('') + '</ul></div>';
  var vets = DB.all('contacts').filter(function (c) { return /v[ée]t|daktari|dr/i.test(c.name + ' ' + (c.notes || '')) && c.phone; });
  vets.forEach(function (c) { h += '<a class="btn red big" href="tel:' + esc(c.phone.replace(/[^\d+]/g, '')) + '">📞 ' + esc(c.name) + '</a>'; });
  h += UI.lessonLink(meta.module);
  if (H.sources) h += '<div class="sources"><b>' + lt('sources') + '</b><ul>' + H.sources.map(function (s) { return '<li>' + rich(s) + '</li>'; }).join('') + '</ul></div>';
  return h;
}

function renderGlossary() {
  var keys = Object.keys(GLOSSARY).sort(function (a, b) { return bi(GLOSSARY[a].t).localeCompare(bi(GLOSSARY[b].t)); });
  var h = UI.header('📖 ' + t('glossary'), '#/course') + '<input class="sel-big" id="gl-search" placeholder="🔍 ' + esc(lt('search')) + '">';
  h += '<div class="card list" id="gl-list">' + keys.map(function (k) {
    var g = GLOSSARY[k];
    return '<div class="row gl" data-s="' + esc((g.t.join(' ') + ' ' + bi(g.d)).toLowerCase()) + '"><div class="row-main"><div><b>' + esc(bi(g.t)) + '</b> <small class="muted">· ' + esc(I18N.lang === 'fr' ? g.t[1] : g.t[0]) + '</small></div><small>' + rich(g.d) + '</small></div></div>';
  }).join('') + '</div>';
  APP.afterRender = function (root) {
    var inp = root.querySelector('#gl-search');
    inp.addEventListener('input', function () {
      var q = inp.value.toLowerCase().trim();
      UI.$$('.gl', root).forEach(function (r) { r.style.display = !q || r.getAttribute('data-s').indexOf(q) >= 0 ? '' : 'none'; });
    });
  };
  return h;
}

/* actions used by lessons */
ACT.term = function (el) {
  var g = GLOSSARY[el.getAttribute('data-k')]; if (!g) return;
  UI.sheet('<h3>📖 ' + esc(bi(g.t)) + ' <small class="muted">· ' + esc(I18N.lang === 'fr' ? g.t[1] : g.t[0]) + '</small></h3><p>' + rich(g.d) + '</p><button class="btn green big" data-act="closeSheet">' + t('close') + '</button>');
};
ACT.lessonCheck = function (el) {
  var id = +el.getAttribute('data-id'), i = +el.getAttribute('data-i'), cl = ((progress()[id] || {}).cl || []).slice();
  if (el.checked) { if (cl.indexOf(i) < 0) cl.push(i); } else cl = cl.filter(function (x) { return x !== i; });
  setProgress(id, { cl: cl });
};
ACT.quizAns = function (el) {
  var id = +el.getAttribute('data-id'), qi = +el.getAttribute('data-q'), ai = +el.getAttribute('data-a'), Q = LESSONS[id].quiz[qi];
  if (APP.quiz.answers[qi] != null) return;
  APP.quiz.answers[qi] = ai === Q.c;
  var box = el.closest('.q');
  UI.$$('.qa', box).forEach(function (b, i) { b.disabled = true; if (i === Q.c) b.classList.add('ok'); else if (i === ai) b.classList.add('no'); });
  box.querySelector('.why').innerHTML = '<p class="' + (ai === Q.c ? 'g' : 'r') + '"><b>' + lt(ai === Q.c ? 'correct' : 'wrong') + '</b> ' + rich(Q.why) + '</p>';
  var n = Object.keys(APP.quiz.answers).length, total = LESSONS[id].quiz.length;
  if (n === total) {
    var score = Object.keys(APP.quiz.answers).filter(function (k) { return APP.quiz.answers[k]; }).length, pass = score >= Math.ceil(total * 0.75);
    var best = Math.max(score, (progress()[id] || {}).score || 0);
    setProgress(id, { score: best, done: (progress()[id] || {}).done || pass });
    document.getElementById('quiz-score').innerHTML = '<div class="live ' + (pass ? 'st-green' : 'st-orange') + '"><b>' + lt('score', { a: score, b: total }) + '</b><br>' + (pass ? lt('great') : lt('retry')) +
      '</div><button class="btn ghost" data-act="quizRetry">' + lt('retry_btn') + '</button>';
    if (pass && 'vibrate' in navigator) navigator.vibrate([40, 60, 40]);
  }
};
ACT.quizRetry = function () { var y = document.getElementById('quiz').offsetTop; APP.route(); window.scrollTo(0, y - 60); };
ACT.animVariant = function (el) {
  var box = el.closest('.anim-in'), k = el.getAttribute('data-k'), v = el.getAttribute('data-v');
  box.outerHTML = ANIM[k]({ v: v });
};
