/* The farm data file: one small .json file that holds every record (a small database you can move around).
   She saves it to a private shared folder (e.g. Google Drive shared only with one trusted person);
   opening it shows what is inside and warns before newer records on this phone are replaced. */

(function (W) { Object.keys(W).forEach(function (k) { STR.fr[k] = W[k][0]; STR.en[k] = W[k][1]; STR.sw[k] = W[k][2]; }); })({
  df_title: ['Dossier partagé privé', 'Private shared folder', 'Folda ya pamoja ya siri'],
  df_intro: ['Le fichier de sauvegarde est une **petite base de données** : il contient toute la ferme (lots, œufs, ventes, clients…). Gardez-le dans un dossier que **seules vous et une personne de confiance** pouvez ouvrir.', 'The backup file is a **small database**: it holds the whole farm (flocks, eggs, sales, customers…). Keep it in a folder that **only you and one trusted person** can open.', 'Faili ya nakala ni **hifadhidata ndogo**: ina shamba lote (makundi, mayai, mauzo, wateja…). Iweke kwenye folda ambayo **wewe na mtu mmoja unayemwamini tu** mnaweza kufungua.'],
  df_step1: ['Une seule fois : dans **Google Drive**, créez un dossier (ex. « Ferme – données »). Touchez **Partager**, ajoutez **l’adresse e-mail** de la personne de confiance. Laissez « Accès général » sur **Limité** (jamais « Tous les utilisateurs disposant du lien »).', 'Once: in **Google Drive**, create a folder (e.g. “Farm – data”). Tap **Share**, add the trusted person’s **email address**. Leave “General access” on **Restricted** (never “Anyone with the link”).', 'Mara moja tu: katika **Google Drive**, tengeneza folda (mfano “Shamba – data”). Gusa **Shiriki**, ongeza **barua pepe** ya mtu unayemwamini. Acha “Ufikiaji wa jumla” kwenye **Imezuiliwa** (kamwe si “Yeyote mwenye kiungo”).'],
  df_step2: ['Chaque semaine : touchez **Envoyer la sauvegarde** ci-dessus, choisissez **Drive**, puis ce dossier.', 'Every week: tap **Send the backup** above, choose **Drive**, then that folder.', 'Kila wiki: gusa **Tuma nakala** hapo juu, chagua **Drive**, kisha folda hiyo.'],
  df_step3: ['Pour ouvrir les données sur un autre téléphone : **Restaurer une sauvegarde**, puis choisissez le fichier dans Drive. L’application montre la date du fichier avant de remplacer quoi que ce soit.', 'To open the data on another phone: **Restore a backup**, then pick the file in Drive. The app shows the file’s date before replacing anything.', 'Kufungua data kwenye simu nyingine: **Rejesha nakala**, kisha chagua faili ndani ya Drive. Programu inaonyesha tarehe ya faili kabla ya kubadilisha chochote.'],
  df_note: ['Une seule personne doit **saisir** les données (elle). L’autre peut ouvrir le fichier pour **regarder** : ce que l’on note sur le deuxième téléphone n’est pas renvoyé automatiquement.', 'Only one person should **enter** records (her). The other can open the file to **look**: what is entered on the second phone is not sent back automatically.', 'Mtu mmoja tu ndiye **aandike** data (yeye). Mwingine anaweza kufungua faili ili **kuangalia**: kinachoandikwa kwenye simu ya pili hakirudishwi chenyewe.'],
  df_preview: ['Ouvrir ce fichier de données ?', 'Open this data file?', 'Kufungua faili hii ya data?'],
  df_file_from: ['Fichier du', 'File from', 'Faili ya tarehe'],
  df_phone_from: ['Dernière saisie sur ce téléphone', 'Last change on this phone', 'Mabadiliko ya mwisho kwenye simu hii'],
  df_contents: ['Contenu', 'Contents', 'Yaliyomo'],
  df_newer: ['⚠ Ce téléphone a des données **plus récentes** que le fichier. Si vous continuez, elles seront perdues. Faites d’abord une sauvegarde de ce téléphone.', '⚠ This phone has **newer** records than the file. If you continue, they will be lost. Back up this phone first.', '⚠ Simu hii ina data **mpya zaidi** kuliko faili. Ukiendelea, zitapotea. Kwanza hifadhi nakala ya simu hii.'],
  df_replace: ['Remplacer les données de ce téléphone', 'Replace this phone’s data', 'Badilisha data ya simu hii'],
  df_backup_first: ['Sauvegarder ce téléphone d’abord', 'Back up this phone first', 'Hifadhi nakala ya simu hii kwanza'],
  df_flocks: ['lots / bandes', 'flocks / batches', 'makundi'],
  df_records: ['enregistrements', 'records', 'kumbukumbu'],
  df_unknown: ['date inconnue', 'unknown date', 'tarehe haijulikani']
});

function dfDate(iso) {
  if (!iso) return t('df_unknown');
  var d = new Date(iso), p = function (n) { return (n < 10 ? '0' : '') + n; };   // shown in the phone's own time
  return C.fmtDate(C.iso(d), { day: 'numeric', month: 'short', year: 'numeric' }) + ' ' + p(d.getHours()) + ':' + p(d.getMinutes());
}
function dfBold(s) { return esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>'); }

/* file name: the farm's name and the date, e.g. ferme-amani-donnees-2026-11-28.json */
APP.backupName = function () {
  var slug = (DB.settings.farmName || 'ferme').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'ferme';
  return slug + '-' + ({ fr: 'donnees', en: 'data', sw: 'data' }[I18N.lang] || 'data') + '-' + C.today() + '.json';
};

APP.restorePreview = function (txt) {
  var d;
  try { d = JSON.parse(txt); if (!d || d.app !== 'layerfarm' || !d.settings) throw new Error('bad'); } catch (e) { UI.toast('⚠ ' + t('restore_bad')); return; }
  APP._restoreTxt = txt;
  var n = function (c) { return Array.isArray(d[c]) ? d[c].length : 0; };
  var recs = DB.COLS.reduce(function (s, c) { return s + n(c); }, 0);
  var fileAt = d.savedAt || d.exported, phoneAt = DB.savedAt(), newer = phoneAt && fileAt && phoneAt > fileAt && DB.COLS.some(function (c) { return DB.all(c).length; });
  UI.sheet('<h3>📂 ' + t('df_preview') + '</h3>' +
    '<p><b>' + esc(d.settings.farmName || t('app_name')) + '</b></p>' +
    '<div class="res"><span>' + t('df_file_from') + '</span><b>' + dfDate(fileAt) + '</b></div>' +
    '<div class="res"><span>' + t('df_phone_from') + '</span><b>' + dfDate(phoneAt) + '</b></div>' +
    '<div class="res"><span>' + t('df_contents') + '</span><b>' + n('flocks') + ' ' + t('df_flocks') + ' · ' + C.num(recs) + ' ' + t('df_records') + '</b></div>' +
    (newer ? '<div class="note st-orange">' + dfBold(t('df_newer')) + '</div><button class="btn green big" data-act="backupShare">📤 ' + t('df_backup_first') + '</button>' : '') +
    '<button class="btn ' + (newer ? 'ghost red-t' : 'green') + ' big" data-act="restoreDo">' + t('df_replace') + '</button><button class="btn ghost big" data-act="closeSheet">' + t('cancel') + '</button>');
};
ACT.restoreDo = function () {
  try { DB.importJSON(APP._restoreTxt); APP._restoreTxt = null; UI.closeSheet(); UI.toast(t('restore_ok')); location.hash = '#/home'; APP.route(); }
  catch (e) { UI.toast('⚠ ' + t('restore_bad')); }
};

/* settings: how to keep the file in a private shared folder */
(function () {
  var settings = S.settings;
  S.settings = function () {
    var h = settings(), mark = '<div class="stack"><button class="btn ghost" data-act="replayTour">';
    var card = '<div class="card"><h3>📁 ' + t('df_title') + '</h3><p>' + dfBold(t('df_intro')) + '</p><ol class="ls">' +
      ['df_step1', 'df_step2', 'df_step3'].map(function (k) { return '<li>' + dfBold(t(k)) + '</li>'; }).join('') + '</ol><p class="hint">ℹ️ ' + dfBold(t('df_note')) + '</p></div>';
    return h.indexOf(mark) >= 0 ? h.replace(mark, card + mark) : h + card;
  };
})();
