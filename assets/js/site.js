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

/* Outside the Lab: lightbox (dialog) + strip arrows. Progressive: without JS the photos still show. */
(function () {
  var btns = [].slice.call(document.querySelectorAll('.phb'));
  var lb = document.getElementById('lb');
  if (!lb || !lb.showModal) return;
  var img = document.getElementById('lbimg'), cap = document.getElementById('lbcap'), cur = -1, last = null;
  function show(i) {
    cur = (i + btns.length) % btns.length;
    var b = btns[cur];
    img.src = b.getAttribute('data-full');
    img.alt = b.querySelector('img').alt;
    cap.textContent = b.getAttribute('data-cap') + '  ·  ' + (cur + 1) + ' / ' + btns.length;
  }
  btns.forEach(function (b, i) {
    b.addEventListener('click', function () { last = b; show(i); lb.showModal(); });
  });
  lb.addEventListener('click', function (e) {
    var a = e.target.getAttribute && e.target.getAttribute('data-act');
    if (a === 'close' || e.target === lb || e.target.classList.contains('lbin')) lb.close();
    else if (a === 'prev') show(cur - 1);
    else if (a === 'next') show(cur + 1);
  });
  lb.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') show(cur - 1);
    else if (e.key === 'ArrowRight') show(cur + 1);
  });
  lb.addEventListener('close', function () { img.removeAttribute('src'); if (last) last.focus(); });
  [].forEach.call(document.querySelectorAll('[data-strip]'), function (b) {
    b.addEventListener('click', function () {
      var s = document.querySelector('.strip');
      s.scrollBy({ left: Number(b.getAttribute('data-strip')) * s.clientWidth * 0.8, behavior: 'smooth' });
    });
  });
})();
