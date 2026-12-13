(function () {
  'use strict';

  function mailto(el) {
    var parts = (el.getAttribute('data-email') || '').split('|');
    return parts.length === 2 ? 'mailto:' + parts[0] + '@' + parts[1] : null;
  }

  // Email links are assembled here so the full address never sits in the HTML.
  document.querySelectorAll('a[data-email]').forEach(function (a) {
    var href = mailto(a);
    if (href) a.href = href;
  });

  // ---- Sketchbook filters ----
  var filters = document.querySelectorAll('[data-filter]');
  if (filters.length) {
    var cards = document.querySelectorAll('[data-cat]');
    var empty = document.getElementById('sketch-empty');
    filters.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var cat = btn.getAttribute('data-filter');
        var shown = 0;
        filters.forEach(function (b) { b.setAttribute('aria-pressed', String(b === btn)); });
        cards.forEach(function (c) {
          var match = cat === 'all' || c.getAttribute('data-cat') === cat;
          c.hidden = !match;
          if (match) shown++;
        });
        if (empty) empty.hidden = shown > 0;
      });
    });
  }

  // ---- Ask panel: prepared answers, matched by words (no AI model) ----
  var dlg = document.getElementById('ask');
  var dataEl = document.getElementById('ask-data');
  if (!dlg || !dataEl) return;
  if (typeof dlg.showModal !== 'function') {
    document.querySelectorAll('[data-ask], [data-ask-inline]').forEach(function (el) { el.hidden = true; });
    return;
  }

  var faqs = JSON.parse(dataEl.textContent) || [];
  var log = document.getElementById('ask-log');
  var chips = document.getElementById('ask-chips');
  var form = document.getElementById('ask-form');
  var input = document.getElementById('ask-input');
  var started = false;
  var asked = {};

  var STOP = {};
  ('a an and are as at be but by can could do does did for from has have how i if in into is it its me my ' +
   'of on or so that the their them then there these they this to was were what when where which who why ' +
   'will with would you your yours about tell any some much more most also just like know')
    .split(' ').forEach(function (w) { STOP[w] = true; });

  function stem(w) {
    if (w.length > 5 && /ing$/.test(w)) return w.slice(0, -3);
    if (w.length > 4 && /ed$/.test(w)) return w.slice(0, -2);
    if (w.length > 3 && /s$/.test(w) && !/ss$/.test(w)) return w.slice(0, -1);
    return w;
  }

  function tokenize(text) {
    return String(text || '').toLowerCase()
      .replace(/<[^>]+>/g, ' ')
      .split(/[^a-z0-9]+/)
      .filter(function (t) { return t.length > 1 && !STOP[t]; })
      .map(stem);
  }

  function toSet(list) {
    var s = {};
    list.forEach(function (t) { s[t] = true; });
    return s;
  }

  faqs.forEach(function (f) {
    f._q = toSet(tokenize(f.q));
    f._k = toSet(tokenize(f.keywords));
    f._a = toSet(tokenize(f.a));
    f._all = Object.keys(f._q).concat(Object.keys(f._k), Object.keys(f._a));
  });

  function score(tokens, f) {
    var s = 0;
    var seen = {};
    tokens.forEach(function (t) {
      if (seen[t]) return;
      seen[t] = true;
      if (f._q[t]) s += 3;
      else if (f._k[t]) s += 2;
      else if (f._a[t]) s += 1;
      else if (t.length >= 4 && f._all.some(function (w) { return w.length >= 4 && (w.indexOf(t) === 0 || t.indexOf(w) === 0); })) s += 1;
    });
    return s;
  }

  function bestMatch(text) {
    var tokens = tokenize(text);
    var best = null;
    var bestScore = 0;
    faqs.forEach(function (f) {
      var s = score(tokens, f);
      if (s > bestScore) { best = f; bestScore = s; }
    });
    return bestScore >= 2 ? best : null;
  }

  function say(who, content, isHTML) {
    var div = document.createElement('div');
    div.className = 'msg msg--' + who;
    if (isHTML) div.innerHTML = content; else div.textContent = content;
    log.appendChild(div);
    log.scrollTop = log.scrollHeight;
    return div;
  }

  function setChips(list) {
    chips.innerHTML = '';
    list.forEach(function (f) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'chip';
      b.textContent = f.q;
      b.addEventListener('click', function () { answer(f); });
      chips.appendChild(b);
    });
  }

  function nextSuggestions(current) {
    var rest = faqs.filter(function (f) { return !asked[f.id] && f !== current; });
    if (!rest.length) rest = faqs.filter(function (f) { return f !== current; });
    return rest.slice(0, 4);
  }

  function reply(f, matchedFrom) {
    var div = say('bot', f.a, true);
    if (matchedFrom) {
      var note = document.createElement('p');
      note.className = 'msg__match';
      note.textContent = 'Closest prepared answer: “' + f.q + '”';
      div.insertBefore(note, div.firstChild);
    }
    asked[f.id] = true;
    setChips(nextSuggestions(f));
  }

  function answer(f) {
    say('user', f.q);
    reply(f, false);
  }

  function handle(text) {
    text = (text || '').trim();
    if (!text) return;
    say('user', text);
    var f = bestMatch(text);
    if (f) {
      reply(f, true);
    } else {
      var href = mailto(dlg);
      say('bot', 'I don’t have a prepared answer for that one yet. Try one of the questions below' +
        (href ? ', or <a href="' + href + '">email me</a>.' : '.'), true);
      setChips(faqs.filter(function (x) { return !asked[x.id]; }).slice(0, 6));
    }
  }

  function start() {
    if (started) return;
    started = true;
    say('bot', 'Hi! Pick a question below or type your own. These are prepared answers about my research.');
    setChips(faqs);
  }

  function open(paperId) {
    start();
    if (!dlg.open) dlg.showModal();
    if (paperId) {
      var list = faqs.filter(function (f) { return (f.papers || []).indexOf(paperId) !== -1; });
      if (list.length === 1) answer(list[0]);
      else if (list.length) setChips(list);
    }
  }

  document.addEventListener('click', function (e) {
    var opener = e.target.closest('[data-ask]');
    if (opener) {
      e.preventDefault();
      open(opener.getAttribute('data-ask'));
      return;
    }
    if (e.target.closest('[data-ask-close]')) dlg.close();
  });

  // Click on the dark backdrop closes the panel.
  dlg.addEventListener('click', function (e) {
    if (e.target === dlg) dlg.close();
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    handle(input.value);
    input.value = '';
  });

  document.querySelectorAll('[data-ask-inline]').forEach(function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var field = f.querySelector('input');
      var text = field.value;
      field.value = '';
      open('');
      if (text.trim()) handle(text);
    });
  });

  if (location.hash === '#ask') open('');
})();
