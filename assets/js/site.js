// Kanghyun Lee - researcher homepage: theme + language toggles, active section in nav, one fade-up per section.
(function () {
  var root = document.documentElement;
  root.classList.add('js');
  function store(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function isDark() {
    var t = root.getAttribute('data-theme');
    if (t) return t === 'dark';
    return window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches;
  }
  var themeBtn = document.getElementById('theme-btn');
  var langBtns = document.querySelectorAll('.lsb');
  function labels() {
    var en = root.getAttribute('data-lang') === 'en';
    themeBtn.setAttribute('aria-label', en ? (isDark() ? 'Switch to light theme' : 'Switch to dark theme') : (isDark() ? '밝은 화면으로 바꾸기' : '어두운 화면으로 바꾸기'));
    Array.prototype.forEach.call(langBtns, function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-set') === (en ? 'en' : 'ko'))); });
  }
  themeBtn.addEventListener('click', function () {
    var next = isDark() ? 'light' : 'dark';
    root.setAttribute('data-theme', next); store('kl-theme', next); labels();
  });
  Array.prototype.forEach.call(langBtns, function (b) {
    b.addEventListener('click', function () {
      var next = b.getAttribute('data-set');
      if (next === root.getAttribute('data-lang')) return;       // the active language stays as it is (not a toggle)
      root.setAttribute('data-lang', next); root.lang = next; store('kl-lang', next);
      document.title = next === 'en' ? 'Kanghyun Lee · 이강현' : '이강현 · Kanghyun Lee';
      labels();
    });
  });
  if (root.getAttribute('data-lang') === 'en') document.title = 'Kanghyun Lee · 이강현';
  labels();

  var links = Array.prototype.slice.call(document.querySelectorAll('.nav a'));
  var secs = links.map(function (a) { return document.querySelector(a.getAttribute('href')); });
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!('IntersectionObserver' in window)) {
    document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('in'); });
    return;
  }
  var reveal = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); reveal.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.reveal').forEach(function (el) { if (reduce) el.classList.add('in'); else reveal.observe(el); });

  function mark() {
    var y = window.scrollY + 120, cur = 0;
    secs.forEach(function (s, i) { if (s && s.offsetTop <= y) cur = i; });
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) cur = secs.length - 1;
    links.forEach(function (a, i) { if (i === cur) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
  }
  var ticking = false;
  window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(function () { mark(); ticking = false; }); } }, { passive: true });
  mark();
})();

/* Outside the Lab: two camera albums (Nikon first), year-grouped square grid, detail view (dialog).
   Progressive: without JS both albums are plain grids with every photo; markup is generated from photos manifest by build_p6.py. */
(function () {
  var pv = document.getElementById('pv');
  if (!pv) return;
  var html = document.documentElement;
  var lb = document.getElementById('lb'), lbimg = document.getElementById('lbimg'), lbcap = document.getElementById('lbcap');
  var tabs = [].slice.call(pv.querySelectorAll('.pa-tab')), panels = [].slice.call(pv.querySelectorAll('.pa-panel'));
  var more = pv.querySelector('.pa-more');
  var LIMIT = 12, cur = 0, expanded = false, items = [], at = 0, opener = null, pushed = false, skipPop = false;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function lang() { return html.getAttribute('data-lang') === 'ko' ? 'ko' : 'en'; }
  function tilesOf(p) { return [].slice.call(p.querySelectorAll('.pa-t')); }
  pv.classList.add('pa-js');

  function apply() {
    panels.forEach(function (p, k) {
      p.hidden = k !== cur;
      var t = tilesOf(p), cut = !expanded && t.length > LIMIT;
      t.forEach(function (b, j) { b.parentNode.hidden = cut && j >= LIMIT; });
      [].forEach.call(p.querySelectorAll('.pa-yr'), function (y) { y.hidden = !y.querySelector('li:not([hidden])'); });
    });
    tabs.forEach(function (b, k) { b.setAttribute('aria-pressed', k === cur ? 'true' : 'false'); });
    var n = tilesOf(panels[cur]).length;
    more.hidden = n <= LIMIT;
    more.setAttribute('aria-expanded', expanded ? 'true' : 'false');
    more.innerHTML = expanded
      ? '<span class="ko">접기</span><span class="en">Show fewer</span>'
      : '<span class="ko">전체 보기 (' + n + ')</span><span class="en">View all (' + n + ')</span>';
  }
  tabs.forEach(function (b, k) {
    b.addEventListener('click', function () { if (k === cur) return; cur = k; expanded = false; apply(); });
  });
  more.addEventListener('click', function () {
    expanded = !expanded; apply();
    if (!expanded) more.scrollIntoView({ block: 'nearest' });
  });
  pv.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('.pa-yj a');
    if (a) {
      e.preventDefault();
      var y = document.getElementById(a.getAttribute('href').slice(1));
      if (!y) return;
      if (y.hidden) { expanded = true; apply(); }
      y.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
      var h = y.querySelector('.pa-yh'); if (h) h.focus({ preventScroll: true });
      return;
    }
    var b = e.target.closest && e.target.closest('.pa-t');
    if (b && lb && lb.showModal) openAt(b);
  });
  apply();
  if (!lb || !lb.showModal) return;

  var T = {
    en: { lb: 'Photo viewer', close: 'Close photo', prev: 'Previous photo', next: 'Next photo' },
    ko: { lb: '사진 보기', close: '사진 닫기', prev: '이전 사진', next: '다음 사진' }
  };
  function names() {
    var t = T[lang()];
    lb.setAttribute('aria-label', t.lb);
    var c = lb.querySelector('[data-act=close]'), p = lb.querySelector('[data-act=prev]'), x = lb.querySelector('[data-act=next]');
    if (c) c.setAttribute('aria-label', t.close); if (p) p.setAttribute('aria-label', t.prev); if (x) x.setAttribute('aria-label', t.next);
  }
  names();
  function caption(b) {
    var p = panels[cur], d = b.getAttribute('data-date').split('-').join('.');
    return p.getAttribute('data-cam-' + lang()) + '  ·  ' + d + '  ·  ' + (at + 1) + ' / ' + items.length;
  }
  function show(k) {
    at = (k + items.length) % items.length;
    var b = items[at];
    lbimg.src = b.getAttribute('data-full'); lbimg.alt = b.getAttribute('data-alt-' + lang());
    lbcap.textContent = caption(b);
    [at - 1, at + 1].forEach(function (j) { var n = items[(j + items.length) % items.length]; if (n && n !== b) (new Image()).src = n.getAttribute('data-full'); });
  }
  function openAt(b) {
    items = tilesOf(panels[cur]); opener = b; show(items.indexOf(b));
    lb.showModal();
    try {
      history.scrollRestoration = 'manual';
      var st0 = history.state, st1 = {}; if (st0 && typeof st0 === 'object') for (var k0 in st0) st1[k0] = st0[k0];
      st1.paM = Math.round(window.pageYOffset); history.replaceState(st1, '');
      history.pushState({ pa: 1 }, ''); history.scrollRestoration = 'auto'; pushed = true;
    } catch (e) { pushed = false; try { history.scrollRestoration = 'auto'; } catch (e2) { } }
  }
  lb.addEventListener('click', function (e) {
    var a = e.target.getAttribute && e.target.getAttribute('data-act');
    if (a === 'close' || e.target === lb || e.target.classList.contains('lbin')) lb.close();
    else if (a === 'prev') show(at - 1);
    else if (a === 'next') show(at + 1);
  });
  lb.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') { e.preventDefault(); show(at - 1); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); show(at + 1); }
  });
  /* swipe */
  var swx = null, swy = 0;
  lb.addEventListener('pointerdown', function (e) { swx = (e.pointerType === 'mouse' || e.target.closest('button')) ? null : e.clientX; swy = e.clientY; });
  lb.addEventListener('pointerup', function (e) {
    if (swx === null) return;
    var dx = e.clientX - swx, dy = e.clientY - swy; swx = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) show(dx < 0 ? at + 1 : at - 1);
  });
  /* N1b: nothing is undone afterwards. After the viewer's own history step the browser restores the scroll offset it saved for the
     entry we return to (A); it is sensitive to the destination address fragment (codex: #life 4326/7162, #about 0/44, bare address
     stays) and 'manual' on the destination entry suppresses it (measured 12 of 12). So A is 'manual' from just before pushState until
     we are back on it; the new viewer entry (B) is 'auto' at once. History.scrollRestoration changes only the CURRENT entry and the
     browser restores after the popstate handler returns, so A is given back two animation frames after the popstate that lands on it
     (giving it back inside popstate moved the page 859-2788 px in 12 of 12 trials).
     N2: who must give A back lives in A's own history state ({paM: scroll offset at open}), not in memory, so it survives a recreated
     document (reload on the viewer entry, reload on A, leaving the site and coming back). Any popstate that lands on a state with paM
     gives A back, clears the marker and, if the visitor arrived by his own step (the browser skipped its restoration), puts the page at
     paM once. A document that STARTS on such a state (marker left by an earlier document) gives it back at once and lets the browser
     restore. No listener on scroll, no timer that moves the page. */
  function owned() { var st = history.state; return !!st && typeof st === 'object' && typeof st.paM === 'number' && history.scrollRestoration === 'manual'; }   // marker AND still 'manual': ownership ends by flipping the entry itself, no second replaceState
  function giveBack() {
    requestAnimationFrame(function () { requestAnimationFrame(function () { if (owned()) { try { history.scrollRestoration = 'auto'; } catch (e) { } } }); });
  }
  if (owned()) { try { history.scrollRestoration = 'auto'; } catch (e) { } }
  lb.addEventListener('close', function () {
    lbimg.removeAttribute('src');
    if (opener) opener.focus({ preventScroll: true });
    if (pushed) { pushed = false; skipPop = true; history.back(); }
  });
  window.addEventListener('popstate', function () {
    var own = skipPop; skipPop = false;
    if (owned()) {
      var y = history.state.paM; giveBack();
      if (!own && !lb.open) { try { window.scrollTo({ top: y, left: 0, behavior: 'instant' }); } catch (e) { window.scrollTo(0, y); } }
    }
    if (!own && lb.open) { pushed = false; lb.close(); }
  });
  Array.prototype.forEach.call(document.querySelectorAll('.lsb'), function (lbt) { lbt.addEventListener('click', function () { setTimeout(function () { names(); if (lb.open) show(at); }, 0); }); });
})();
