/**
 * KHAFAYEF AL YASMEEN: private customer reviews + lucky draw
 *
 * Runs inside YOUR Google Sheet. Reviews go to the "Reviews" tab, bill photos
 * go to a private Drive folder. Nothing is posted to Google reviews.
 *
 * SET UP (once)
 *  1. Create a blank Google Sheet (sheets.new) in the restaurant's Google account.
 *  2. Extensions > Apps Script. Delete what is there, paste this whole file, save.
 *  3. Choose the function "setup" at the top, press Run, and allow access.
 *  4. Deploy > New deployment > Web app.
 *       Execute as: Me        Who has access: Anyone
 *     Press Deploy and copy the Web app URL (ends in /exec).
 *  5. Put that URL in review/config.js on the website (endpoint).
 *
 * If you edit this file later: Deploy > Manage deployments > Edit > New version.
 */

// Date of the first draw (UAE time) and days between draws. Entries close at midnight before each draw date.
// Keep these the same as in review/config.js.
var FIRST_DRAW = '2027-01-15';
var DRAW_DAYS = 10;
var VOUCHER_AED = 100;
var VOUCHER_DAYS = 10; // counted from the day the winner is drawn and confirmed

var SHEET = 'Reviews';
var DASH = 'Dashboard';
var FOLDER = 'Khafayef Yasmeen - Bill photos';
var TZ = 'Asia/Dubai';
var MAX_PER_DAY = 3; // entries per phone number per day
var HEAD = ['Time', 'Draw', 'Entry no.', 'Name', 'Phone', 'Email', 'Order type', 'Food', 'Service',
  'Place / delivery', 'Average', 'Review', 'What to improve', 'Bill photo', 'Status', 'Language', 'Photo hash', 'Submission id',
  'Voucher code', 'Voucher valid until', 'On website', 'Voucher used'];
var COL = { time: 0, draw: 1, entry: 2, name: 3, phone: 4, email: 5, type: 6, food: 7, service: 8, place: 9,
  avg: 10, review: 11, improve: 12, bill: 13, status: 14, lang: 15, hash: 16, sid: 17, code: 18, until: 19, web: 20, used: 21 };

/* ---------- receiving a review ---------- */

/** Public: only winners that staff chose to show. First name, initial and entry number, nothing else. */
function doGet() {
  try {
    var cache = CacheService.getScriptCache(), hit = cache.get('winners');
    if (hit) return json_({ ok: true, winners: JSON.parse(hit) });
    var list = rows_(book_().getSheetByName(SHEET))
      .filter(function (r) { return r[COL.status] === 'Winner' && r[COL.web] === 'Yes'; })
      .map(function (r) { return { draw: Number(r[COL.draw]), name: publicName_(r[COL.name]), entry: r[COL.entry] }; })
      .sort(function (a, b) { return b.draw - a.draw; });
    cache.put('winners', JSON.stringify(list), 300);
    return json_({ ok: true, winners: list });
  } catch (err) {
    console.error(err);
    return json_({ ok: false, error: 'server' });
  }
}

function doPost(e) {
  try {
    return json_(saveReview_(JSON.parse(e.postData.contents)));
  } catch (err) {
    console.error(err);
    return json_({ ok: false, error: 'server' });
  }
}

function saveReview_(d) {
  if (d.website) return { ok: true, entry: '-' }; // hidden field only bots fill in

  var name = clean_(d.name, 80), email = clean_(d.email, 120).toLowerCase(), phone = phone_(d.phone);
  var review = clean_(d.review, 1500), improve = clean_(d.improve, 1500), sid = clean_(d.sid, 60);
  var type = ['Dine-in', 'Takeaway', 'Delivery'].indexOf(d.type) >= 0 ? d.type : '';
  var food = star_(d.food), service = star_(d.service), place = star_(d.place);

  if (name.length < 2) return bad_('name');
  if (!phone) return bad_('phone');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return bad_('email');
  if (!type) return bad_('type');
  if (!food || !service || !place) return bad_('ratings');
  if (d.consent !== true) return bad_('consent');
  if (!sid) return bad_('sid');

  var b64 = String(d.photo || '');
  if (!b64 || b64.length > 9000000) return bad_('photo');
  var bytes = Utilities.base64Decode(b64);
  if ((bytes[0] & 255) !== 255 || (bytes[1] & 255) !== 216) return bad_('photo'); // JPEG only
  var hash = Utilities.computeDigest(Utilities.DigestAlgorithm.MD5, bytes)
    .map(function (b) { return ('0' + (b & 255).toString(16)).slice(-2); }).join('');

  var lock = LockService.getScriptLock();
  lock.waitLock(25000);
  try {
    var sh = book_().getSheetByName(SHEET), rows = rows_(sh), now = new Date(), today = day_(now), count = 0;
    for (var i = 0; i < rows.length; i++) {
      var r = rows[i];
      if (r[COL.sid] === sid) return { ok: true, entry: r[COL.entry], draw: r[COL.draw] }; // retry of the same send
      // Everyone at a table may use the same bill, but each person only once.
      if (r[COL.hash] === hash && (r[COL.phone] === phone || r[COL.email] === email)) return { ok: false, error: 'duplicate' };
      if (r[COL.phone] === phone && day_(new Date(r[COL.time])) === today) count++;
    }
    if (count >= MAX_PER_DAY) return { ok: false, error: 'limit' };

    var draw = drawNo_(now), entry = 'KY' + draw + '-' + code_();
    var file = folder_().createFile(Utilities.newBlob(bytes, 'image/jpeg', entry + '.jpg'));
    var avg = Math.round((food + service + place) / 3 * 10) / 10;
    // The leading apostrophe stores typed text as text, so it can never run as a formula.
    var row = [now, draw, entry, t_(name), t_(phone), t_(email), type, food, service, place, avg,
      t_(review), t_(improve), file.getUrl(), '', d.lang === 'ar' ? 'Arabic' : 'English', t_(hash), t_(sid), '', '', '', ''];
    sh.getRange(sh.getLastRow() + 1, 1, 1, row.length).setValues([row]);
    SpreadsheetApp.flush();
    return { ok: true, entry: entry, draw: draw };
  } finally {
    lock.releaseLock();
  }
}

/* ---------- set up and menu ---------- */

function onOpen() {
  SpreadsheetApp.getUi().createMenu('Khafayef')
    .addItem('Pick lucky draw winner', 'openDraw')
    .addItem('Check or use a voucher', 'openVoucher')
    .addItem('Rebuild dashboard', 'setup')
    .addToUi();
}

/** Safe to run again: it never deletes reviews. */
function setup() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  PropertiesService.getScriptProperties().setProperty('BOOK', ss.getId());
  ss.setSpreadsheetTimeZone(TZ);

  var sh = ss.getSheetByName(SHEET) || ss.insertSheet(SHEET);
  sh.getRange(1, 1, 1, HEAD.length).setValues([HEAD]).setBackground('#0b0b0b').setFontColor('#ffffff').setFontWeight('bold');
  sh.setFrozenRows(1);
  sh.getRange('A2:A').setNumberFormat('d mmm yyyy, h:mm am/pm');
  sh.getRange('T2:T').setNumberFormat('d mmm yyyy');
  sh.getRange('V2:V').setNumberFormat('d mmm yyyy, h:mm am/pm');
  sh.getRange('L2:M').setWrap(true);
  sh.setColumnWidth(1, 160).setColumnWidth(6, 200).setColumnWidth(12, 320).setColumnWidth(13, 280).setColumnWidth(14, 200);
  sh.hideColumns(COL.hash + 1, 2);
  sh.setConditionalFormatRules([
    SpreadsheetApp.newConditionalFormatRule().whenNumberBetween(1, 2).setBackground('#f8d0c8').setRanges([sh.getRange('H2:K')]).build(),
    SpreadsheetApp.newConditionalFormatRule().whenTextEqualTo('Winner').setBackground('#f9c023').setRanges([sh.getRange('O2:O')]).build()
  ]);

  dashboard_(ss);
  folder_();
}

function dashboard_(ss) {
  var d = ss.getSheetByName(DASH) || ss.insertSheet(DASH, 0);
  d.clear();
  d.setHiddenGridlines(true);
  var head = function (a1) { d.getRange(a1).setBackground('#0b0b0b').setFontColor('#ffffff').setFontWeight('bold'); };

  d.getRange('A1').setValue('Khafayef Al Yasmeen: customer reviews').setFontSize(16).setFontWeight('bold');
  d.getRange('A3:E3').setValues([['Reviews', 'Food', 'Service', 'Place / delivery', 'Need attention (3.0 or less)']]);
  head('A3:E3');
  d.getRange('A4:E4').setFormulas([[
    '=COUNTA(Reviews!C2:C)',
    '=IFERROR(AVERAGE(Reviews!H2:H),"-")',
    '=IFERROR(AVERAGE(Reviews!I2:I),"-")',
    '=IFERROR(AVERAGE(Reviews!J2:J),"-")',
    '=COUNTIF(Reviews!K2:K,"<=3")'
  ]]).setFontSize(20).setFontWeight('bold').setHorizontalAlignment('left');
  d.getRange('B4:D4').setNumberFormat('0.0');

  d.getRange('A6:E6').setValues([['Order type', 'Reviews', 'Food', 'Service', 'Place / delivery']]);
  head('A6:E6');
  ['Dine-in', 'Takeaway', 'Delivery'].forEach(function (type, i) {
    var r = 7 + i;
    d.getRange(r, 1).setValue(type);
    d.getRange(r, 2, 1, 4).setFormulas([[
      '=COUNTIF(Reviews!G2:G,A' + r + ')',
      '=IFERROR(AVERAGEIF(Reviews!G2:G,A' + r + ',Reviews!H2:H),"-")',
      '=IFERROR(AVERAGEIF(Reviews!G2:G,A' + r + ',Reviews!I2:I),"-")',
      '=IFERROR(AVERAGEIF(Reviews!G2:G,A' + r + ',Reviews!J2:J),"-")'
    ]]);
  });
  d.getRange('C7:E9').setNumberFormat('0.0');

  // One row per draw, a year ahead
  d.getRange('A11:H11').setValues([['Draw', 'Draw date', 'Entries close', 'Entries', 'Food', 'Service', 'Place / delivery', 'Winner']]);
  head('A11:H11');
  var n = 36, vals = [], f = [];
  for (var i = 1; i <= n; i++) {
    var r = 11 + i;
    vals.push([i, new Date(date_(i).getTime() + 12 * 3600000), new Date(date_(i).getTime() - 12 * 3600000)]);
    f.push(['=COUNTIF(Reviews!B2:B,A' + r + ')',
      '=IFERROR(AVERAGEIF(Reviews!B2:B,A' + r + ',Reviews!H2:H),"")',
      '=IFERROR(AVERAGEIF(Reviews!B2:B,A' + r + ',Reviews!I2:I),"")',
      '=IFERROR(AVERAGEIF(Reviews!B2:B,A' + r + ',Reviews!J2:J),"")',
      '=IFERROR(INDEX(FILTER(Reviews!D2:D,Reviews!B2:B=A' + r + ',Reviews!O2:O="Winner"),1),"")']);
  }
  d.getRange(12, 1, n, 3).setValues(vals).setHorizontalAlignment('left');
  d.getRange(12, 2, n, 2).setNumberFormat('d mmm yyyy');
  d.getRange(12, 4, n, 5).setFormulas(f);
  d.getRange(12, 5, n, 3).setNumberFormat('0.0');

  d.getRange('J3').setValue('Unhappy customers to call back (latest 40)');
  d.getRange('J4:O4').setValues([['Time', 'Name', 'Phone', 'Average', 'Review', 'What to improve']]);
  head('J3:O4');
  d.getRange('J5').setFormula('=IFERROR(QUERY(Reviews!A2:M,"select A,D,E,K,L,M where K<=3 order by A desc limit 40",0),"None yet")');
  d.getRange('J5:J44').setNumberFormat('d mmm, h:mm am/pm').setHorizontalAlignment('left');
  d.getRange('N5:O44').setWrap(true);
  d.setColumnWidths(1, 8, 130).setColumnWidth(5, 190).setColumnWidth(9, 30).setColumnWidths(10, 4, 130).setColumnWidths(14, 2, 280);
}

/* ---------- the draw (opens inside the Sheet, only for people the Sheet is shared with) ---------- */

function openDraw() {
  SpreadsheetApp.getUi().showModalDialog(
    HtmlService.createHtmlOutput(DRAW_HTML).setWidth(540).setHeight(640), 'Khafayef lucky draw');
}

function drawList() {
  var rows = rows_(book_().getSheetByName(SHEET)), cur = drawNo_(new Date()), out = [];
  for (var n = cur; n >= 1; n--) {
    var mine = rows.filter(function (r) { return Number(r[COL.draw]) === n; });
    out.push({
      n: n, open: n === cur,
      on: Utilities.formatDate(date_(n), TZ, 'd MMM yyyy'),
      to: Utilities.formatDate(new Date(date_(n).getTime() - 1), TZ, 'd MMM yyyy'),
      entries: mine.filter(function (r) { return r[COL.status] !== 'Invalid bill' && r[COL.status] !== 'Not claimed'; }).length,
      picked: pick_(mine, rows)
    });
  }
  return out;
}

/** Picks at random. Every valid bill has the same chance, whatever the rating. */
function drawPick(n) {
  return withLock_(function (sh, rows) {
    var mine = rows.filter(function (r) { return Number(r[COL.draw]) === Number(n); });
    var already = pick_(mine, rows);
    if (already) return already;
    var pool = mine.filter(function (r) { return !r[COL.status]; });
    if (!pool.length) return null;
    var win = pool[Math.floor(Math.random() * pool.length)];
    set_(sh, rows, find_(rows, win[COL.entry]), COL.status, 'Picked');
    return person_(win, rows);
  });
}

/** action: valid (confirm and issue the voucher), invalid (bad bill), noreply (winner never answered) */
function drawDecide(entry, action) {
  return withLock_(function (sh, rows) {
    var i = find_(rows, entry), r = rows[i];
    if (action === 'valid') {
      if (r[COL.status] !== 'Winner') {
        var end = new Date(new Date(day_(new Date()) + 'T23:59:59+04:00').getTime() + VOUCHER_DAYS * 86400000);
        set_(sh, rows, i, COL.status, 'Winner');
        set_(sh, rows, i, COL.code, 'KV-' + code_() + code_());
        set_(sh, rows, i, COL.until, end);
      }
      return person_(r, rows);
    }
    if (r[COL.used]) throw new Error('This voucher has already been used.');
    set_(sh, rows, i, COL.status, action === 'noreply' ? 'Not claimed' : 'Invalid bill');
    set_(sh, rows, i, COL.code, ''); set_(sh, rows, i, COL.until, ''); set_(sh, rows, i, COL.web, '');
    CacheService.getScriptCache().remove('winners');
    return null;
  });
}

/** Shows or hides a confirmed winner on khafayefcafeteria.ae */
function drawAnnounce(entry, on) {
  return withLock_(function (sh, rows) {
    var i = find_(rows, entry);
    if (rows[i][COL.status] !== 'Winner') throw new Error('Confirm the winner first.');
    set_(sh, rows, i, COL.web, on ? 'Yes' : '');
    CacheService.getScriptCache().remove('winners');
    return person_(rows[i], rows);
  });
}

/* ---------- vouchers ---------- */

function openVoucher() {
  var ui = SpreadsheetApp.getUi();
  var ask = ui.prompt('Voucher', 'Type the voucher code, for example KV-ABCDE12345', ui.ButtonSet.OK_CANCEL);
  if (ask.getSelectedButton() !== ui.Button.OK) return;
  var v = voucher_(ask.getResponseText(), false);
  if (!v.ok) return ui.alert('Do not accept', v.text, ui.ButtonSet.OK);
  if (ui.alert('Voucher is valid', v.text + '\n\nMark it as used now?', ui.ButtonSet.YES_NO) !== ui.Button.YES) return;
  v = voucher_(ask.getResponseText(), true);
  ui.alert(v.ok ? 'Marked as used' : 'Do not accept', v.text, ui.ButtonSet.OK);
}

function voucher_(code, use) {
  code = String(code || '').toUpperCase().replace(/[^A-Z0-9]/g, '').replace(/^KV/, '');
  return withLock_(function (sh, rows) {
    for (var i = 0; i < rows.length; i++) {
      var r = rows[i];
      if (!code || String(r[COL.code]).replace('KV-', '') !== code) continue;
      if (r[COL.used]) return { ok: false, text: 'Already used on ' + Utilities.formatDate(new Date(r[COL.used]), TZ, 'd MMM yyyy, h:mm a') + '.' };
      if (new Date(r[COL.until]) < new Date()) return { ok: false, text: 'Expired on ' + Utilities.formatDate(new Date(r[COL.until]), TZ, 'd MMM yyyy') + '.' };
      if (use) set_(sh, rows, i, COL.used, new Date());
      return { ok: true, text: 'AED ' + VOUCHER_AED + ' for ' + r[COL.name] + ', ' + r[COL.phone] + '. Check that the phone number matches. One use only: any unused amount is cancelled.' };
    }
    return { ok: false, text: 'No voucher has this code. Check the spelling.' };
  });
}

function pick_(mine, rows) {
  var hit = mine.filter(function (r) { return r[COL.status] === 'Winner' || r[COL.status] === 'Picked'; })[0];
  return hit ? person_(hit, rows) : null;
}

function person_(r, rows) {
  return {
    entry: r[COL.entry], name: String(r[COL.name]), phone: String(r[COL.phone]), email: String(r[COL.email]),
    bill: r[COL.bill], when: Utilities.formatDate(new Date(r[COL.time]), TZ, 'd MMM, h:mm a'),
    status: r[COL.status], code: r[COL.code], web: r[COL.web] === 'Yes', used: !!r[COL.used],
    until: r[COL.until] ? Utilities.formatDate(new Date(r[COL.until]), TZ, 'd MMM yyyy') : '', site: publicName_(r[COL.name]), arabic: r[COL.lang] === 'Arabic',
    table: rows.filter(function (o) { return o[COL.hash] === r[COL.hash] && o[COL.entry] !== r[COL.entry]; })
      .map(function (o) { return o[COL.name] + ' (' + o[COL.phone] + ')'; }),
    others: rows.filter(function (o) {
      return o[COL.phone] === r[COL.phone] && o[COL.draw] === r[COL.draw] && o[COL.entry] !== r[COL.entry];
    }).map(function (o) { return { entry: o[COL.entry], bill: o[COL.bill] }; })
  };
}

function find_(rows, entry) {
  for (var i = 0; i < rows.length; i++) if (rows[i][COL.entry] === entry) return i;
  throw new Error('Entry not found: ' + entry);
}
function set_(sh, rows, i, col, value) {
  sh.getRange(i + 2, col + 1).setValue(value);
  rows[i][col] = value;
}
function publicName_(name) {
  var p = String(name).trim().split(/\s+/);
  return p[0] + (p.length > 1 ? ' ' + Array.from(p[p.length - 1])[0] + '.' : '');
}

function withLock_(fn) {
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var sh = book_().getSheetByName(SHEET), out = fn(sh, rows_(sh));
    SpreadsheetApp.flush();
    return out;
  } finally { lock.releaseLock(); }
}

/* ---------- helpers ---------- */

function book_() {
  var id = PropertiesService.getScriptProperties().getProperty('BOOK');
  if (!id) throw new Error('Run setup first');
  return SpreadsheetApp.openById(id);
}
function folder_() {
  var p = PropertiesService.getScriptProperties(), id = p.getProperty('FOLDER');
  if (id) return DriveApp.getFolderById(id);
  var f = DriveApp.createFolder(FOLDER);
  p.setProperty('FOLDER', f.getId());
  return f;
}
function rows_(sh) {
  var n = sh.getLastRow() - 1;
  return n > 0 ? sh.getRange(2, 1, n, HEAD.length).getValues() : [];
}
function date_(n) { return new Date(new Date(FIRST_DRAW + 'T00:00:00+04:00').getTime() + (n - 1) * DRAW_DAYS * 86400000); }
function drawNo_(date) { return Math.max(1, Math.floor((date.getTime() - date_(1).getTime()) / (DRAW_DAYS * 86400000)) + 2); }
function day_(date) { return Utilities.formatDate(date, TZ, 'yyyy-MM-dd'); }
function clean_(v, max) { return String(v == null ? '' : v).replace(/[\u0000-\u0008\u000b-\u001f]/g, '').trim().slice(0, max); }
function t_(v) { return v ? "'" + v : ''; }
function star_(v) { v = Number(v); return v >= 1 && v <= 5 && v % 1 === 0 ? v : 0; }
function bad_(field) { return { ok: false, error: 'invalid', field: field }; }
function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function code_() {
  var a = 'ACDEFGHJKLMNPQRTUVWXY34679', s = '';
  for (var i = 0; i < 5; i++) s += a.charAt(Math.floor(Math.random() * a.length));
  return s;
}
function phone_(v) {
  var s = String(v || '').replace(/[٠-٩]/g, function (c) { return c.charCodeAt(0) - 1632; }).replace(/[^\d+]/g, '');
  if (s.indexOf('00') === 0) s = '+' + s.slice(2);
  if (/^05\d{8}$/.test(s)) s = '+971' + s.slice(1);
  else if (/^5\d{8}$/.test(s)) s = '+971' + s;
  else if (/^971\d{8,9}$/.test(s)) s = '+' + s;
  if (s.indexOf('+971') === 0) return /^\+9715\d{8}$/.test(s) ? s : '';
  return /^\+[1-9]\d{7,14}$/.test(s) ? s : '';
}

var DRAW_HTML = `<!DOCTYPE html><html><head><base target="_blank"><style>
body{font:15px/1.5 Arial,sans-serif;color:#141414;margin:0;padding:4px 8px}
select,button,a.b{font:inherit;padding:11px 16px;border-radius:8px;border:1px solid #bbb;background:#fff;color:#141414;text-decoration:none;display:inline-block;cursor:pointer}
select{width:100%}.go,a.go{background:#f9c023;border-color:#f9c023;font-weight:bold}button:disabled{opacity:.5;cursor:default}
#stage{background:#0b0b0b;color:#fff;border-radius:12px;padding:26px 18px;text-align:center;margin:14px 0;min-height:84px}
#big{font-size:27px;font-weight:bold;color:#f9c023;overflow-wrap:anywhere}#sub{margin-top:4px}
.row{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}p{margin:10px 0}
</style></head><body>
<select id="sel" aria-label="Draw"></select>
<div id="stage" aria-live="polite"><div id="big">Loading</div><div id="sub"></div></div>
<div id="act"></div>
<script>
var list=[],$=function(i){return document.getElementById(i)};
function el(t,txt,c,fn){var e=document.createElement(t);e.textContent=txt;if(c)e.className=c;if(fn)e.onclick=fn;return e}
function fail(e){$('big').textContent='Something went wrong';$('sub').textContent=e.message||e}
function call(fn,ok){return function(x,y){google.script.run.withFailureHandler(fail).withSuccessHandler(ok)[fn](x,y)}}
function load(keep){google.script.run.withFailureHandler(fail).withSuccessHandler(function(l){
  list=l;var s=$('sel'),v=keep||(l[1]&&!(l[1].picked&&l[1].picked.status==='Winner')?l[1].n:l[0].n);s.textContent='';
  l.forEach(function(d){var o=el('option','Draw '+d.n+': '+d.on+' ('+d.entries+' entries)');o.value=d.n;s.appendChild(o)});
  s.value=v;show()}).drawList()}
function cur(){return list.filter(function(d){return d.n==$('sel').value})[0]}
function show(){var d=cur(),a=$('act');a.textContent='';
  if(d.picked)return person(d.picked);
  $('big').textContent=d.entries?d.entries+(d.entries===1?' entry':' entries'):'No entries yet';
  $('sub').textContent=d.open?'Entries close at the end of '+d.to+'. Draw date '+d.on:'Closed and ready to draw';
  if(d.entries){var g=el('button',d.open?'Draw before the date':'Pick the winner',d.open?'':'go',function(){
    if(d.open&&!g.dataset.sure){g.dataset.sure=1;g.textContent='People can still enter. Draw now anyway?';return}spin()});a.appendChild(g)}}
function spin(){var d=cur();$('act').textContent='';$('sel').disabled=true;$('sub').textContent='Drawing';
  var t=setInterval(function(){$('big').textContent='KY'+d.n+'-'+Math.random().toString(36).slice(2,7).toUpperCase()},70),t0=Date.now();
  google.script.run.withFailureHandler(function(e){clearInterval(t);$('sel').disabled=false;fail(e)}).withSuccessHandler(function(p){
    setTimeout(function(){clearInterval(t);$('sel').disabled=false;if(p)person(p);else{$('big').textContent='No valid entries left';$('sub').textContent=''}},Math.max(0,2500-(Date.now()-t0)))
  }).drawPick(d.n)}
function link(txt,href,c){var a=el('a',txt,'b '+(c||''));a.href=href;return a}
function person(p){var a=$('act');a.textContent='';$('big').textContent=p.name;
  $('sub').textContent=p.entry+', entered '+p.when;
  a.appendChild(el('p',p.phone+'   '+p.email));
  var r=el('div','','row');a.appendChild(r);r.appendChild(link('Open bill photo',p.bill));
  if(p.table.length)a.appendChild(el('p','Same bill photo also entered by: '+p.table.join(', ')+'. Check the bill fits this many people.'));
  if(p.others.length){a.appendChild(el('p','This number has '+p.others.length+' other '+(p.others.length===1?'entry':'entries')+' in this draw. Check they are different bills:'));
    var o=el('div','','row');p.others.forEach(function(x){o.appendChild(link(x.entry,x.bill))});a.appendChild(o)}
  if(p.status==='Winner'){
    a.appendChild(el('p','Voucher '+p.code+', AED 100, valid until '+p.until+(p.used?'. Already used.':'.')));
    var en='Congratulations '+p.name+'! You won an AED 100 food voucher in the Khafayef Al Yasmeen draw (entry '+p.entry+'). Voucher code: '+p.code+'. Use it for any food or drink on our menu until the end of '+p.until+'. It can be used once, for one bill, and any unused amount is cancelled. Show this message at Khafayef Al Yasmeen. Terms: khafayefcafeteria.ae/review/terms.html';
    var ar='مبروك '+p.name+'! فزت بقسيمة طعام بقيمة 100 درهم في سحب خفايف الياسمين (رقم المشاركة '+p.entry+'). رمز القسيمة: '+p.code+'. استخدمها لأي طعام أو مشروب من قائمتنا حتى نهاية يوم '+p.until+'. تُستخدم مرة واحدة ولفاتورة واحدة، ويُلغى أي مبلغ متبقٍ. أبرز هذه الرسالة في خفايف الياسمين.';
    r.appendChild(link('Send voucher on WhatsApp','https://wa.me/'+p.phone.replace('+','')+'?text='+encodeURIComponent(p.arabic?ar+'\\n\\n'+en:en+'\\n\\n'+ar),'go'));
    a.appendChild(el('p',p.web?'On the website as: '+p.site+' (can take 5 minutes to appear)':'Not on the website yet. It will show as: '+p.site));
    var w=el('div','','row');a.appendChild(w);
    w.appendChild(el('button',p.web?'Remove from website':'Announce on website',p.web?'':'go',function(){lock();call('drawAnnounce',keep)(p.entry,!p.web)}));
    if(!p.used){var no=el('button','No reply in 7 days, draw again','',function(){
      if(no.dataset.sure)return decide(p,'noreply');no.dataset.sure=1;no.textContent='Cancel this voucher and draw again?'});w.appendChild(no)}
  }else{
    a.appendChild(el('p','Check the bill photo: right branch, dated within 10 days before the entry, and readable.'));
    var q=el('div','','row');a.appendChild(q);
    q.appendChild(el('button','Bill is valid, confirm winner','go',function(){decide(p,'valid')}));
    q.appendChild(el('button','Bill not valid, draw again','',function(){decide(p,'invalid')}));}}
function lock(){[].forEach.call(document.querySelectorAll('#act button'),function(b){b.disabled=true})}
function keep(p){cur().picked=p;person(p)}
function decide(p,action){lock();call('drawDecide',function(n){if(n)keep(n);else{cur().picked=null;cur().entries--;spin()}})(p.entry,action)}
$('sel').onchange=show;load();
</script></body></html>`;
