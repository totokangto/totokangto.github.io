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
  var langBtn = document.getElementById('lang-btn');
  function labels() {
    var en = root.getAttribute('data-lang') === 'en';
    themeBtn.setAttribute('aria-label', en ? (isDark() ? 'Switch to light theme' : 'Switch to dark theme') : (isDark() ? '밝은 화면으로 바꾸기' : '어두운 화면으로 바꾸기'));
    langBtn.setAttribute('aria-label', en ? '한국어로 보기' : 'Switch to English');
  }
  themeBtn.addEventListener('click', function () {
    var next = isDark() ? 'light' : 'dark';
    root.setAttribute('data-theme', next); store('kl-theme', next); labels();
  });
  langBtn.addEventListener('click', function () {
    var next = root.getAttribute('data-lang') === 'en' ? 'ko' : 'en';
    root.setAttribute('data-lang', next); root.lang = next; store('kl-lang', next);
    document.title = next === 'en' ? 'Kanghyun Lee · 이강현' : '이강현 · Kanghyun Lee';
    labels();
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

/* Outside the Lab: photo viewer (hero + thumbnail strip grouped by month, "n / N") + lightbox (dialog). Progressive: without JS the first photo and all thumbnails still show. */
(function () {
  var pv = document.getElementById('pv');
  if (!pv) return;
  var ts = [].slice.call(pv.querySelectorAll('.pv-t'));
  var img = document.getElementById('pvimg'), gEl = document.getElementById('pvg'), dEl = document.getElementById('pvd'), nEl = document.getElementById('pvn');
  var strip = document.getElementById('pvstrip');
  var lb = document.getElementById('lb'), lbimg = document.getElementById('lbimg'), lbcap = document.getElementById('lbcap');
  var M = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  var cur = 0, ready = false;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function dateHtml(d) {
    var p = d.split('-'), m = +p[1], dd = +p[2];
    return '<span class="ko">' + p[0] + '.' + p[1] + '.' + p[2] + '</span><span class="en">' + dd + ' ' + M[m - 1] + ' ' + p[0] + '</span>';
  }
  function lang() { return document.documentElement.getAttribute('data-lang') === 'ko' ? 'ko' : 'en'; }
  function plain(html) { var s = document.createElement('span'); s.innerHTML = html; var k = s.querySelector('.' + lang()); return k ? k.textContent : s.textContent; }
  function show(i, scroll) {
    cur = (i + ts.length) % ts.length;
    var b = ts[cur], d = b.getAttribute('data-date'), g = b.parentNode.parentNode.querySelector('.pv-gl').innerHTML;
    img.src = b.getAttribute('data-full'); img.alt = b.getAttribute('data-alt');
    gEl.innerHTML = g; dEl.innerHTML = dateHtml(d); nEl.textContent = (cur + 1) + ' / ' + ts.length;
    ts.forEach(function (x) { if (x === b) x.setAttribute('aria-current', 'true'); else x.removeAttribute('aria-current'); });
    if (scroll) {
      var l = b.offsetLeft - strip.offsetLeft - (strip.clientWidth - b.offsetWidth) / 2;
      strip.scrollTo({ left: Math.max(0, l), behavior: reduce ? 'auto' : 'smooth' });
    }
    if (lb && lb.open) lbShow();
  }
  function lbShow() {
    var b = ts[cur];
    lbimg.src = b.getAttribute('data-full'); lbimg.alt = b.getAttribute('data-alt');
    lbcap.textContent = plain(gEl.innerHTML) + '  ·  ' + plain(dEl.innerHTML) + '  ·  ' + (cur + 1) + ' / ' + ts.length;
  }
  ts.forEach(function (b, i) { b.addEventListener('click', function () { show(i, true); }); });
  pv.querySelector('.pv-prev').addEventListener('click', function () { show(cur - 1, true); });
  pv.querySelector('.pv-next').addEventListener('click', function () { show(cur + 1, true); });
  pv.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') { e.preventDefault(); show(cur - 1, true); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); show(cur + 1, true); }
  });
  var NAMES = {
    en: { reg: 'Photos', prev: 'Previous photo', next: 'Next photo', hero: 'Open photo larger', strip: 'All photos by month', lb: 'Photo viewer', close: 'Close photo', th: function (i, n, d) { return 'Photo ' + i + ' of ' + n + ', ' + d; } },
    ko: { reg: '사진', prev: '이전 사진', next: '다음 사진', hero: '사진 크게 보기', strip: '월별 전체 사진', lb: '사진 보기', close: '사진 닫기', th: function (i, n, d) { return '사진 ' + i + ' / ' + n + ', ' + d; } }
  };
  function names() {
    var t = NAMES[lang()];
    pv.setAttribute('aria-label', t.reg); strip.setAttribute('aria-label', t.strip);
    pv.querySelector('.pv-prev').setAttribute('aria-label', t.prev); pv.querySelector('.pv-next').setAttribute('aria-label', t.next);
    pv.querySelector('.pv-hero').setAttribute('aria-label', t.hero);
    ts.forEach(function (b, i) { b.setAttribute('aria-label', t.th(i + 1, ts.length, b.getAttribute('data-date'))); });
    if (lb) {
      lb.setAttribute('aria-label', t.lb);
      var c = lb.querySelector('[data-act=close]'), p = lb.querySelector('[data-act=prev]'), x = lb.querySelector('[data-act=next]');
      if (c) c.setAttribute('aria-label', t.close); if (p) p.setAttribute('aria-label', t.prev); if (x) x.setAttribute('aria-label', t.next);
    }
  }
  names();
  var lbt = document.getElementById('lang-btn');
  if (lbt) lbt.addEventListener('click', names);
  show(0, false);
  if (!lb || !lb.showModal) return;
  var hero = pv.querySelector('.pv-hero'), last = null;
  hero.addEventListener('click', function () { last = hero; lbShow(); lb.showModal(); });
  lb.addEventListener('click', function (e) {
    var a = e.target.getAttribute && e.target.getAttribute('data-act');
    if (a === 'close' || e.target === lb || e.target.classList.contains('lbin')) lb.close();
    else if (a === 'prev') show(cur - 1, true);
    else if (a === 'next') show(cur + 1, true);
  });
  lb.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') show(cur - 1, true);
    else if (e.key === 'ArrowRight') show(cur + 1, true);
  });
  lb.addEventListener('close', function () { lbimg.removeAttribute('src'); if (last) last.focus(); });
  var lbtn = document.getElementById('lang-btn');
  if (lbtn) lbtn.addEventListener('click', function () { setTimeout(function () { if (lb.open) lbShow(); }, 0); });
})();
