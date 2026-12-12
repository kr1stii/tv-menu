/**
 * Menu dashboard (Google Apps Script, runs free on Google's servers).
 * Paste into the Google Sheet: Extensions > Apps Script > Code.gs
 * The TV page reads the "Menu" tab of this sheet.
 */
var SHEET = 'Menu';
var HEADERS = ['Section', 'Item', 'Description', 'Price', 'Today', 'SoldOut', 'Id'];
var COL = { section: 1, item: 2, description: 3, price: 4, today: 5, soldOut: 6, id: 7 };

function doGet() {
  return HtmlService.createHtmlOutputFromFile('Dashboard')
    .setTitle('FAME · Menuja')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1, maximum-scale=1');
}

function sheet_() {
  var ss = SpreadsheetApp.getActive();
  var sh = ss.getSheetByName(SHEET);
  if (!sh) {
    sh = ss.insertSheet(SHEET, 0);
    sh.appendRow(HEADERS);
    sh.setFrozenRows(1);
  }
  return sh;
}

function getDishes() {
  var sh = sheet_();
  var last = sh.getLastRow();
  if (last < 2) return [];
  var values = sh.getRange(2, 1, last - 1, HEADERS.length).getValues();
  var out = [];
  for (var i = 0; i < values.length; i++) {
    var v = values[i];
    if (!v[COL.item - 1]) continue;
    if (!v[COL.id - 1]) { v[COL.id - 1] = Utilities.getUuid(); sh.getRange(i + 2, COL.id).setValue(v[COL.id - 1]); }
    out.push({
      id: String(v[COL.id - 1]), section: String(v[0]), item: String(v[1]),
      description: String(v[2]), price: String(v[3]),
      today: v[4] === true || String(v[4]).toUpperCase() === 'TRUE',
      soldOut: v[5] === true || String(v[5]).toUpperCase() === 'TRUE'
    });
  }
  return out;
}

function rowOf_(sh, id) {
  var last = sh.getLastRow();
  if (last < 2) return -1;
  var ids = sh.getRange(2, COL.id, last - 1, 1).getValues();
  for (var i = 0; i < ids.length; i++) if (String(ids[i][0]) === String(id)) return i + 2;
  return -1;
}

function withLock_(fn) {
  var lock = LockService.getDocumentLock();
  lock.waitLock(10000);
  try { return fn(); } finally { lock.releaseLock(); }
}

function saveDish(d) {
  return withLock_(function () {
    var sh = sheet_();
    var row = d.id ? rowOf_(sh, d.id) : -1;
    var price = String(d.price || '').replace(',', '.');
    if (row < 0) {
      sh.appendRow([d.section || '', d.item, d.description || '', "'" + price, false, false, Utilities.getUuid()]);
    } else {
      sh.getRange(row, 1, 1, 4).setValues([[d.section || '', d.item, d.description || '', "'" + price]]);
    }
    return getDishes();
  });
}

function deleteDish(id) {
  return withLock_(function () {
    var sh = sheet_();
    var row = rowOf_(sh, id);
    if (row > 0) sh.deleteRow(row);
    return getDishes();
  });
}

function setFlag(id, field, value) {
  return withLock_(function () {
    var sh = sheet_();
    var row = rowOf_(sh, id);
    if (row > 0 && (field === 'today' || field === 'soldOut')) {
      sh.getRange(row, COL[field]).setValue(!!value);
      if (field === 'today' && !value) sh.getRange(row, COL.soldOut).setValue(false);
    }
    return getDishes();
  });
}

/** "Start a new day": everything back in stock. Keeps today's picks unless clearPicks is true. */
function newDay(clearPicks) {
  return withLock_(function () {
    var sh = sheet_();
    var last = sh.getLastRow();
    if (last >= 2) {
      var n = last - 1, f = [], t = [];
      for (var i = 0; i < n; i++) { f.push([false]); }
      sh.getRange(2, COL.soldOut, n, 1).setValues(f);
      if (clearPicks) sh.getRange(2, COL.today, n, 1).setValues(f);
    }
    return getDishes();
  });
}
