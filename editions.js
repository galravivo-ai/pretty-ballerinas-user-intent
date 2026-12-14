/* רשימת המהדורות של הדוח. מהדורה חדשה (ב-1 וב-15 לחודש):
   1. יוצרים תיקייה בשם התאריך, למשל 2027-01-01, ובתוכה index.html של הדוח.
   2. מוסיפים לפני </body> בקובץ: <script src="../editions.js"></script>
   3. מוסיפים את התאריך לרשימה כאן. */
var PB_EDITIONS = [
  '2026-12-15'
];

(function () {
  var list = PB_EDITIONS.slice().sort().reverse();
  var latest = list[0];
  function label(d) { var p = d.split('-'); return p[2] + '.' + p[1] + '.' + p[0]; }

  // עמוד השורש: מעבר למהדורה העדכנית
  if (document.documentElement.hasAttribute('data-pb-root')) {
    location.replace(latest + '/');
    return;
  }

  var m = location.pathname.match(/(\d{4}-\d{2}-\d{2})\/(?:index\.html)?$/);
  var current = m ? m[1] : latest;
  var host = document.querySelector('.pbx') || document.body;

  var css = document.createElement('style');
  css.textContent =
    '.pb-ed{border-bottom:1px solid var(--line,#eedcdb);background:var(--surface,#fff);font-size:14px}' +
    '.pb-ed .wrap{display:flex;align-items:center;gap:10px;flex-wrap:wrap;padding-block:10px}' +
    '.pb-ed label{color:var(--muted,#6f6264)}' +
    '.pb-ed select{font:inherit;color:var(--ink,#141414);background:var(--bg,#fffaf9);border:1px solid var(--nude,#e1c2bf);border-radius:6px;padding:6px 10px;min-height:36px}' +
    '.pb-ed .pb-ed-note{color:var(--muted,#6f6264)}' +
    '.pb-ed a{color:var(--rose-deep,#7f5f62);font-weight:600}';
  document.head.appendChild(css);

  var bar = document.createElement('nav');
  bar.className = 'pb-ed';
  bar.setAttribute('aria-label', 'מהדורות הדוח');
  var wrap = document.createElement('div'); wrap.className = 'wrap';
  var lab = document.createElement('label'); lab.htmlFor = 'pb-ed-select'; lab.textContent = 'מהדורה';
  var sel = document.createElement('select'); sel.id = 'pb-ed-select';
  list.forEach(function (d) {
    sel.appendChild(new Option(label(d) + (d === latest ? ' · העדכנית' : ''), d));
  });
  if (list.indexOf(current) < 0) sel.appendChild(new Option(label(current), current));
  sel.value = current;
  sel.onchange = function () { location.href = '../' + sel.value + '/'; };
  wrap.appendChild(lab); wrap.appendChild(sel);

  var note = document.createElement('span'); note.className = 'pb-ed-note';
  if (current !== latest) {
    note.textContent = 'זו מהדורה קודמת. ';
    var a = document.createElement('a'); a.href = '../' + latest + '/'; a.textContent = 'למהדורה העדכנית';
    note.appendChild(a);
  } else {
    note.textContent = 'הדוח מתעדכן ב-1 וב-15 בכל חודש';
  }
  wrap.appendChild(note);
  bar.appendChild(wrap);
  host.insertBefore(bar, host.firstChild);
})();
