(function () {
  var B = window.BRAND, P = window.PRICES, T = window.TEXTS;
  var $ = function (s) { return document.querySelector(s); };
  var $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }

  var query = new URLSearchParams(location.search);
  var lang = query.get('lang') || store('lang') || 'lv';
  if (!T[lang]) lang = 'lv';
  var t = T[lang];
  var state = { group: P.groups[0].id, picked: [], chips: [], day: '', review: 0 };
  var main = !!$('#rows');

  function fill(s) { return String(s).replace(/\{name\}/g, B.name).replace(/\{city\}/g, B.city[lang]).replace(/\{phone\}/g, B.phone).replace(/\{address\}/g, B.address).replace(/\{open\}/g, clock(B.hours.open)).replace(/\{close\}/g, clock(B.hours.close)); }
  function item(id) { for (var i = 0; i < P.groups.length; i++) for (var j = 0; j < P.groups[i].items.length; j++) if (P.groups[i].items[j].id === id) return P.groups[i].items[j]; }
  function label(id) { return t.s[id][0]; }
  function price(it) { return t.from + ' ' + it.from + ' €' + (it.hour ? '/' + t.perHour : ''); }
  function total() { return state.picked.reduce(function (a, id) { return a + item(id).from; }, 0); }
  function countWord(n) {
    var a = n % 10, b = n % 100, w = t.works;
    if (w.length === 2) return n + ' ' + (a === 1 && b !== 11 ? w[0] : w[1]);
    return n + ' ' + (a === 1 && b !== 11 ? w[0] : a >= 2 && a <= 4 && (b < 12 || b > 14) ? w[1] : w[2]);
  }
  function waLink(text) { return 'https://wa.me/' + B.whatsapp + (text ? '?text=' + encodeURIComponent(text) : ''); }
  function clock(m) { return Math.floor(m / 60) + (lang === 'ru' ? ':' : '.') + ('0' + m % 60).slice(-2); }

  // Current moment in Riga. Holidays are known only from brand.hours.closedDates.
  function riga() {
    var p = {};
    new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Riga', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
      .formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; });
    var date = new Date(Date.UTC(+p.year, p.month - 1, +p.day));
    return { date: date, day: date.getUTCDay(), min: +p.hour * 60 + +p.minute };
  }
  function isoDay(date, add) { return new Date(date.getTime() + add * 864e5).toISOString().slice(0, 10); }
  function worksOn(date, add) {
    var d = new Date(date.getTime() + add * 864e5);
    return B.hours.days.indexOf(d.getUTCDay()) > -1 && (B.hours.closedDates || []).indexOf(isoDay(date, add)) < 0;
  }
  function status() {
    var n = riga(), h = B.hours;
    if (worksOn(n.date, 0) && n.min >= h.open && n.min < h.close) return { open: true, text: t.openNow.replace('{t}', clock(h.close)) };
    var add = worksOn(n.date, 0) && n.min < h.open ? 0 : 1;
    while (add < 60 && !worksOn(n.date, add)) add++;
    var when = add === 0 ? t.today : add === 1 ? t.tomorrow : add < 7 ? t.onDay[(n.day + add) % 7] : dayLabel(isoDay(n.date, add));
    return { open: false, text: t.closedNow.replace('{when}', when).replace('{t}', clock(h.open)) };
  }
  function drawStatus() {
    var s = status();
    ['#open', '#open2'].forEach(function (q) { var e = $(q); if (e) { e.textContent = s.text; e.classList.toggle('off', !s.open); } });
  }

  function message(withForm) {
    var out = [t.msgHi];
    if (withForm) {
      var car = $('#car').value.trim(), what = state.chips.map(function (i) { return t.chips[i]; });
      if ($('#what').value.trim()) what.push($('#what').value.trim());
      if (car) out.push(t.msgCar + ': ' + car);
      if (what.length) out.push(t.msgWhat + ': ' + what.join('. '));
      if (state.day) out.push(t.msgDay + ': ' + dayLabel(state.day));
    }
    if (state.picked.length) {
      out.push(t.msgWorks + ':');
      state.picked.forEach(function (id) { out.push('• ' + label(id) + ' (' + price(item(id)) + ')'); });
      out.push(t.msgTotal + ': ' + t.from + ' ' + total() + ' € (' + t.msgExample + ')');
    }
    return out.join('\n');
  }
  function dayLabel(iso) { var d = new Date(iso + 'T00:00:00Z'); return t.dayShort[d.getUTCDay()] + ' ' + d.getUTCDate() + '.' + ('0' + (d.getUTCMonth() + 1)).slice(-2) + '.'; }

  function toggle(id, on) {
    var i = state.picked.indexOf(id);
    if (on && i < 0) state.picked.push(id);
    if (!on && i > -1) state.picked.splice(i, 1);
    drawRows(); drawSheet(); drawBubble();
  }

  function drawTabs() {
    var box = $('#tabs'); box.textContent = '';
    P.groups.forEach(function (g) {
      var b = el('button', 'tab tab-' + g.id); b.type = 'button'; b.setAttribute('role', 'tab');
      b.setAttribute('aria-selected', g.id === state.group); b.setAttribute('aria-controls', 'rows');
      b.tabIndex = g.id === state.group ? 0 : -1;
      b.onkeydown = function (e) {
        var step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (!step) return;
        e.preventDefault(); var all = box.children, i = (Array.prototype.indexOf.call(all, b) + step + all.length) % all.length; all[i].click();
      };
      if (g.id === 'engine') { var im = el('img'); im.src = B.photos.engine; im.alt = ''; im.width = 769; im.height = 884; b.appendChild(im); }
      var inner = el('span', 'in');
      inner.insertAdjacentHTML('beforeend', '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="' + g.icon + '"/></svg>');
      inner.appendChild(el('strong', '', t.groups[g.id]));
      var min = Math.min.apply(null, g.items.map(function (x) { return x.from; }));
      inner.appendChild(el('small', '', t.from + ' ' + min + ' €'));
      b.appendChild(inner);
      b.onclick = function () { state.group = g.id; drawTabs(); drawRows(); box.querySelector('[aria-selected="true"]').focus({ preventScroll: true }); };
      box.appendChild(b);
    });
  }
  function drawRows() {
    var box = $('#rows'), g = P.groups.filter(function (x) { return x.id === state.group; })[0];
    var focused = document.activeElement && document.activeElement.value;
    box.textContent = '';
    g.items.forEach(function (it) {
      var row = el('label', 'row'), c = el('input'); c.type = 'checkbox'; c.value = it.id; c.checked = state.picked.indexOf(it.id) > -1;
      c.onchange = function () { toggle(it.id, c.checked); };
      row.appendChild(c); row.appendChild(el('span', 'nm', label(it.id))); row.appendChild(el('span', 'pr', price(it)));
      box.appendChild(row);
      if (focused === it.id) c.focus({ preventScroll: true });
    });
    $('#groupNote').textContent = t.groupNote[g.id];
  }
  function drawSheet() {
    var ul = $('#picked'), n = state.picked.length; ul.textContent = '';
    state.picked.forEach(function (id) {
      var li = el('li'), x = el('button', '', '×'); x.type = 'button'; x.setAttribute('aria-label', t.remove + ': ' + label(id));
      x.onclick = function () { toggle(id, false); };
      li.appendChild(el('span', '', label(id))); li.appendChild(el('b', '', item(id).from + ' €')); li.appendChild(x); ul.appendChild(li);
    });
    $('.sheet').classList.toggle('has', n > 0);
    $('#sum').textContent = n ? t.from + ' ' + total() + ' €' : '0 €';
    $('#hourNote').hidden = !state.picked.some(function (id) { return item(id).hour; });
    $('#clear').hidden = !n;
    var send = $('#sendList');
    if (n) send.href = waLink(message(false)); else send.removeAttribute('href');
    send.setAttribute('aria-disabled', !n);
    $('#barsum').hidden = !n; $('#barmain').hidden = !!n;
    document.body.classList.toggle('picked', n > 0);
    if (n) { $('#barcount').textContent = countWord(n) + ' · ' + t.from + ' ' + total() + ' €'; $('#barSend').href = waLink(message(false)); }
  }
  function drawBubble() { var m = message(true); $('#bubble').textContent = m; $('#sendBook').href = waLink(m); }

  function drawForm() {
    var chips = $('#chips'); chips.textContent = '';
    t.chips.forEach(function (c, i) {
      var b = el('button', 'chip', c); b.type = 'button'; b.setAttribute('aria-pressed', state.chips.indexOf(i) > -1);
      b.onclick = function () {
        var k = state.chips.indexOf(i); if (k < 0) state.chips.push(i); else state.chips.splice(k, 1);
        b.setAttribute('aria-pressed', k < 0); drawBubble();
      };
      chips.appendChild(b);
    });
    var box = $('#days'), n = riga(), add = n.min < B.hours.open ? 0 : 1, list = [''];
    while (list.length < 7 && add < 60) {
      if (worksOn(n.date, add)) list.push(isoDay(n.date, add));
      add++;
    }
    box.textContent = '';
    list.forEach(function (iso) {
      var l = el('label'), r = el('input'); r.type = 'radio'; r.name = 'day'; r.checked = state.day === iso;
      r.onchange = function () { state.day = iso; drawBubble(); };
      l.appendChild(r); l.appendChild(el('span', '', iso ? dayLabel(iso) : t.anyDay)); box.appendChild(l);
    });
  }

  function drawWorks() {
    var box = $('#mosaic'); box.textContent = '';
    B.photos.works.forEach(function (p, i) {
      var b = el('button', 'm' + i); b.type = 'button'; b.setAttribute('aria-label', t.zoom + ': ' + p.alt[lang]);
      var im = el('img'); im.src = p.src; im.width = p.w; im.height = p.h; im.loading = 'lazy'; im.alt = p.alt[lang];
      b.appendChild(im); b.appendChild(el('span', '', p.alt[lang]));
      b.onclick = function () { var z = $('#zoom'), zi = z.querySelector('img'); zi.src = p.src; zi.alt = p.alt[lang]; z.showModal(); };
      box.appendChild(b);
    });
  }
  function drawReview() {
    var r = B.reviews[state.review];
    $('#quote').textContent = (lang === 'ru' ? '«' + r.ru + '»' : '«' + r.lv + '»');
    $('#who').textContent = r.who + ', ' + t.revSource + (t.translated ? '. ' + t.translated : '');
    var box = $('#names'); box.textContent = '';
    B.reviews.forEach(function (x, i) {
      var b = el('button', '', x.who); b.type = 'button'; b.setAttribute('aria-pressed', i === state.review);
      b.onclick = function () { state.review = i; drawReview(); box.children[i].focus({ preventScroll: true }); };
      box.appendChild(b);
    });
  }
  function drawFaq() {
    var box = $('#faq'); box.textContent = '';
    t.faq.forEach(function (q) { var d = el('details'); d.appendChild(el('summary', '', q[0])); d.appendChild(el('p', '', fill(q[1]))); box.appendChild(d); });
  }
  function reqList(dl) {
    var r = B.requisites; dl.textContent = '';
    [[t.reqName, r.legalName], [t.reqNo, r.regNo], [t.reqAddr, r.legalAddress], [t.reqMail, r.email]].forEach(function (x) {
      dl.appendChild(el('dt', '', x[0])); dl.appendChild(el('dd', x[1] ? '' : 'tbd', x[1] || t.tbd));
    });
  }

  /* Ready-made answers: keyword match only, no AI */
  function say(text, mine, link) {
    var m = el('div', 'msg' + (mine ? ' me' : ''), text);
    if (link) { var a = el('a', '', link[0]); a.href = link[1]; if (/^http/.test(link[1])) { a.target = '_blank'; a.rel = 'noopener'; } else if (link[1][0] === '#') a.onclick = function () { openBot(false); }; m.appendChild(a); }
    var log = $('#log'); log.appendChild(m); log.scrollTop = m.offsetTop - log.offsetTop - 8;
  }
  var callLink = function () { return [t.call + ' ' + B.phone, 'tel:' + B.tel]; };
  function answer(key) {
    if (key === 'price') say(t.botPrice, false, [t.navServices, '#pakalpojumi']);
    else if (key === 'hours') say(fill(t.botHours).replace('{status}', status().text), false, callLink());
    else if (key === 'addr') say(fill(t.botAddr), false, [t.route, routeUrl()]);
    else if (key === 'book') say(t.botBook, false, [t.navBook, '#pieraksts']);
    else say(fill(t.botNone), false, callLink());
  }
  function understand(q) {
    var s = ' ' + q.toLowerCase() + ' ', hit = function (list) { return list.some(function (k) { return s.indexOf(k) > -1; }); };
    // Topics nobody has confirmed: never answer them with something nearby
    if (hit(t.botKw.unknown)) return answer('none');
    // Longer keyword wins, so "pacēlāja" is not read as the generic suspension item
    var best = null, len = 0;
    Object.keys(t.s).forEach(function (id) { t.s[id].slice(1).forEach(function (k) { if (k.length > len && s.indexOf(k) > -1) { best = id; len = k.length; } }); });
    if (hit(t.botKw.hours) && !best) return answer('hours');
    if (hit(t.botKw.addr) && !best) return answer('addr');
    if (hit(t.botKw.book)) return answer('book');
    if (best && (hit(t.botKw.price) || s.trim().split(/\s+/).length <= 3))
      return say(t.botOne.replace('{s}', label(best)).replace('{p}', price(item(best))), false, callLink());
    if (hit(t.botKw.price) && s.trim().split(/\s+/).length <= 3) return answer('price');
    answer('none');
  }
  function openBot(on) {
    $('#bot').hidden = !on; $('#botbtn').setAttribute('aria-expanded', on); document.body.classList.toggle('botopen', on);
    if (on) { if (!$('#log').children.length) say(t.botHello); $('#botx').focus({ preventScroll: true }); }
  }
  function drawBot() {
    $('#log').textContent = ''; var box = $('#quick'); box.textContent = '';
    Object.keys(t.botQ).forEach(function (k) { var b = el('button', 'chip', t.botQ[k]); b.type = 'button'; b.onclick = function () { say(t.botQ[k], true); answer(k); }; box.appendChild(b); });
    if (!$('#bot').hidden) say(t.botHello);
  }

  function routeUrl() { return 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(B.mapQuery); }

  function draw() {
    t = T[lang]; document.documentElement.lang = lang;
    document.title = fill(main ? t.title : t.pTitle + ' · {name}');
    var md = $('meta[name="description"]'); if (md) md.content = fill(t.desc);
    $('[data-brand-icon]').href = B.favicon;
    $$('[data-t]').forEach(function (e) { e.textContent = fill(t[e.getAttribute('data-t')]); });
    $$('[data-b]').forEach(function (e) { e.textContent = B[e.getAttribute('data-b')]; });
    $$('[data-ph]').forEach(function (e) { e.placeholder = t[e.getAttribute('data-ph')]; });
    $$('[data-al]').forEach(function (e) { e.setAttribute('aria-label', t[e.getAttribute('data-al')]); });
    $$('[data-b-img]').forEach(function (e) { e.src = B.logo; e.alt = B.name; });
    $$('[data-tel]').forEach(function (e) { e.href = 'tel:' + B.tel; });
    $$('[data-lang]').forEach(function (e) { e.setAttribute('aria-pressed', e.getAttribute('data-lang') === lang); });
    $$('a[href^="privacy.html"], a[data-home]').forEach(function (e) { e.href = (e.hasAttribute('data-home') ? './' : 'privacy.html') + '?lang=' + lang; });
    if (!main) {
      var box = $('#policy'); box.textContent = '';
      t.p.forEach(function (s) {
        box.appendChild(el('h2', '', s[0]));
        if (s[1] === 'req') { var dl = el('dl'); reqList(dl); box.appendChild(dl); box.appendChild(el('p', '', B.name + ', ' + B.address + ', ' + B.phone)); }
        else box.appendChild(el('p', s[1] === 'tbd' ? 'tbd' : '', s[1] === 'tbd' ? t.tbd : s[1]));
      });
      return;
    }
    $$('[data-wa]').forEach(function (e) { e.href = waLink(t.msgHi + ' ' + t.msgCar + ': '); });
    $$('[data-photo]').forEach(function (e) { var s = B.photos[e.getAttribute('data-photo')]; if (e.getAttribute('src') !== s) e.setAttribute('src', s); e.alt = B.name; });
    $('[data-reviews]').href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(B.mapQuery);
    $('[data-route]').href = routeUrl();
    $('[data-waze]').href = 'https://waze.com/ul?q=' + encodeURIComponent(B.address) + '&navigate=yes';
    $('#lead').textContent = B.slogan[lang];
    $$('[data-hours]').forEach(function (e) { e.textContent = clock(B.hours.open) + '–' + clock(B.hours.close); });
    $('#rating').textContent = t.rating.replace('{v}', String(B.rating.value).replace('.', ',')).replace('{n}', B.rating.count);
    drawStatus(); drawTabs(); drawRows(); drawSheet(); drawForm(); drawBubble(); drawWorks(); drawReview(); drawFaq(); reqList($('#req')); drawBot();
  }

  $$('[data-lang]').forEach(function (b) {
    b.onclick = function () {
      lang = b.getAttribute('data-lang'); store('lang', lang);
      if (query.has('lang')) { query.set('lang', lang); history.replaceState(null, '', '?' + query + location.hash); }
      draw();
    };
  });
  if (main) {
    $('#clear').onclick = function () { state.picked = []; drawRows(); drawSheet(); drawBubble(); };
    $('#car').oninput = $('#what').oninput = drawBubble;
    $('#form').onsubmit = function (e) { e.preventDefault(); };
    $('#showMap').onclick = function () {
      var f = el('iframe'); f.title = B.name; f.src = 'https://www.google.com/maps?q=' + encodeURIComponent(B.mapQuery) + '&hl=' + lang + '&output=embed';
      f.referrerPolicy = 'no-referrer-when-downgrade'; $('#place').textContent = ''; $('#place').appendChild(f);
    };
    $('#botbtn').onclick = function () { openBot($('#bot').hidden); };
    $('#botx').onclick = function () { openBot(false); $('#botbtn').focus({ preventScroll: true }); };
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !$('#bot').hidden) openBot(false); });
    $('#ask').onsubmit = function (e) { e.preventDefault(); var q = $('#q').value.trim(); if (!q) return; say(q, true); $('#q').value = ''; understand(q); };
    $('#zoom').onclick = function (e) { if (e.target === this) this.close(); };
    setInterval(drawStatus, 60000);
  }
  draw();
  // Glide only when a link on the page is pressed; reload and first opening never animate
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="#"]:not(.skip)'), to = a && a.hash && $(a.hash);
    if (!to || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    to.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  });
  // The page is built by script, so an anchor in the address has to be applied afterwards (not on reload: the browser keeps the place)
  var nav = performance.getEntriesByType('navigation')[0];
  if (location.hash && !(nav && nav.type === 'reload')) { var target = $(location.hash); if (target) target.scrollIntoView(); }
})();
