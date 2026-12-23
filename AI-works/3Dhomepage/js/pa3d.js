/* 3D homepage "Out of Lab" photos tab: camera albums (Nikon first), year-grouped square grid, detail view.
   Loaded before js/app.js. app.js calls PA.html(lang) when it builds the window and PA.wire(win, lightbox, lang) afterwards.
   DATA is written by build_p6.py from the photos manifest (nothing typed by hand). */
(function () {
  var D = {"albums":[{"k":"nikon","cam":{"ko":"니콘 COOLPIX S610","en":"Nikon COOLPIX S610"},"label":{"ko":"니콘 COOLPIX S610","en":"Nikon COOLPIX S610"},"intro":{"ko":"니콘 COOLPIX S610으로 찍은 사진 20장입니다. 사진을 누르면 크게 볼 수 있습니다.","en":"20 photos taken with a Nikon COOLPIX S610. Select a photo to view it larger."},"n":20},{"k":"galaxy","cam":{"ko":"갤럭시 S23+","en":"Galaxy S23+"},"label":{"ko":"갤럭시 S23+","en":"Galaxy S23+"},"intro":{"ko":"갤럭시 S23+로 찍은 사진 46장입니다. 사진을 누르면 크게 볼 수 있습니다.","en":"46 photos taken with a Galaxy S23+. Select a photo to view it larger."},"n":46}],"photos":[{"id":"p11","date":"2026-12-10","a":0,"w":2048,"h":1536,"gw":427,"gh":320,"alt":{"ko":"촬영일 2026.12.10의 사진","en":"Photo taken 2026.12.10"}},{"id":"d20261030","date":"2026-10-30","a":0,"w":1600,"h":1200,"gw":427,"gh":320,"alt":{"ko":"밤길을 따라 켜진 종이 등불","en":"Paper lanterns lit along a night path"}},{"id":"d20261027","date":"2026-10-27","a":0,"w":1600,"h":1200,"gw":427,"gh":320,"alt":{"ko":"맑은 하늘 아래 숲이 우거진 언덕과 아파트 단지","en":"Forest hills and apartment blocks under a clear sky"}},{"id":"p10","date":"2026-10-20","a":0,"w":2048,"h":1536,"gw":427,"gh":320,"alt":{"ko":"촬영일 2026.10.20의 사진","en":"Photo taken 2026.10.20"}},{"id":"p09","date":"2026-10-15","a":0,"w":2048,"h":1536,"gw":427,"gh":320,"alt":{"ko":"촬영일 2026.10.15의 사진","en":"Photo taken 2026.10.15"}},{"id":"p08","date":"2026-09-12","a":0,"w":2048,"h":1536,"gw":427,"gh":320,"alt":{"ko":"촬영일 2026.09.12의 사진","en":"Photo taken 2026.09.12"}},{"id":"d20260910","date":"2026-09-10","a":0,"w":1600,"h":913,"gw":561,"gh":320,"alt":{"ko":"하얀 접시 위 초콜릿 케이크 한 조각","en":"A slice of chocolate cake on a white plate"}},{"id":"p07","date":"2026-09-04","a":0,"w":1536,"h":2048,"gw":320,"gh":427,"alt":{"ko":"촬영일 2026.09.04의 사진","en":"Photo taken 2026.09.04"}},{"id":"d20260904","date":"2026-09-04","a":0,"w":1600,"h":1200,"gw":427,"gh":320,"alt":{"ko":"한글이 적힌 노란 네온 간판","en":"A yellow neon sign with Korean text"}},{"id":"d20260710","date":"2026-07-10","a":0,"w":1600,"h":1200,"gw":427,"gh":320,"alt":{"ko":"비에 젖은 초록 잎","en":"Wet green leaves"}},{"id":"d20260709","date":"2026-07-09","a":0,"w":1600,"h":1200,"gw":427,"gh":320,"alt":{"ko":"노란 꽃","en":"Yellow flowers"}},{"id":"d20260708","date":"2026-07-08","a":0,"w":1600,"h":1200,"gw":427,"gh":320,"alt":{"ko":"풀밭의 분홍 꽃","en":"A pink flower in grass"}},{"id":"p06","date":"2026-07-07","a":0,"w":2048,"h":1536,"gw":427,"gh":320,"alt":{"ko":"촬영일 2026.07.07의 사진","en":"Photo taken 2026.07.07"}},{"id":"d20260707","date":"2026-07-07","a":0,"w":1600,"h":1200,"gw":427,"gh":320,"alt":{"ko":"나무 뒤의 큰 건물","en":"A large building behind trees"}},{"id":"q20260515a","date":"2026-05-15","a":0,"w":2048,"h":1536,"gw":427,"gh":320,"alt":{"ko":"촬영일 2026.05.15의 사진","en":"Photo taken 2026.05.15"}},{"id":"q20260406a","date":"2026-04-06","a":1,"w":1536,"h":2048,"gw":320,"gh":427,"alt":{"ko":"촬영일 2026.04.06의 사진","en":"Photo taken 2026.04.06"}},{"id":"q20260320a","date":"2026-03-20","a":1,"w":2048,"h":1536,"gw":427,"gh":320,"alt":{"ko":"촬영일 2026.03.20의 사진","en":"Photo taken 2026.03.20"}},{"id":"p05","date":"2026-03-20","a":0,"w":1536,"h":2048,"gw":320,"gh":427,"alt":{"ko":"촬영일 2026.03.20의 사진","en":"Photo taken 2026.03.20"}},{"id":"p04","date":"2026-03-20","a":0,"w":2048,"h":1536,"gw":427,"gh":320,"alt":{"ko":"촬영일 2026.03.20의 사진","en":"Photo taken 2026.03.20"}},{"id":"p02","date":"2026-03-20","a":0,"w":1536,"h":2048,"gw":320,"gh":427,"alt":{"ko":"촬영일 2026.03.20의 사진","en":"Photo taken 2026.03.20"}},{"id":"p03","date":"2026-03-20","a":0,"w":2048,"h":1536,"gw":427,"gh":320,"alt":{"ko":"촬영일 2026.03.20의 사진","en":"Photo taken 2026.03.20"}},{"id":"p01","date":"2026-03-20","a":0,"w":1536,"h":2048,"gw":320,"gh":427,"alt":{"ko":"촬영일 2026.03.20의 사진","en":"Photo taken 2026.03.20"}},{"id":"q20260318c","date":"2026-03-18","a":1,"w":1536,"h":2048,"gw":320,"gh":427,"alt":{"ko":"촬영일 2026.03.18의 사진","en":"Photo taken 2026.03.18"}},{"id":"q20260318b","date":"2026-03-18","a":1,"w":1536,"h":2048,"gw":320,"gh":427,"alt":{"ko":"촬영일 2026.03.18의 사진","en":"Photo taken 2026.03.18"}},{"id":"q20260318a","date":"2026-03-18","a":1,"w":1536,"h":2048,"gw":320,"gh":427,"alt":{"ko":"촬영일 2026.03.18의 사진","en":"Photo taken 2026.03.18"}},{"id":"q20251106a","date":"2025-11-06","a":1,"w":2048,"h":2048,"gw":320,"gh":320,"alt":{"ko":"촬영일 2025.11.06의 사진","en":"Photo taken 2025.11.06"}},{"id":"q20250823a","date":"2025-08-23","a":1,"w":1536,"h":2048,"gw":320,"gh":427,"alt":{"ko":"촬영일 2025.08.23의 사진","en":"Photo taken 2025.08.23"}},{"id":"q20250816a","date":"2025-08-16","a":1,"w":1535,"h":2048,"gw":320,"gh":427,"alt":{"ko":"촬영일 2025.08.16의 사진","en":"Photo taken 2025.08.16"}},{"id":"q20250809a","date":"2025-08-09","a":1,"w":1152,"h":2048,"gw":320,"gh":569,"alt":{"ko":"촬영일 2025.08.09의 사진","en":"Photo taken 2025.08.09"}},{"id":"q20250803a","date":"2025-08-03","a":1,"w":1536,"h":2048,"gw":320,"gh":427,"alt":{"ko":"촬영일 2025.08.03의 사진","en":"Photo taken 2025.08.03"}},{"id":"q20250503a","date":"2025-05-03","a":1,"w":2048,"h":2048,"gw":320,"gh":320,"alt":{"ko":"촬영일 2025.05.03의 사진","en":"Photo taken 2025.05.03"}},{"id":"q20250424a","date":"2025-04-24","a":1,"w":2048,"h":2048,"gw":320,"gh":320,"alt":{"ko":"촬영일 2025.04.24의 사진","en":"Photo taken 2025.04.24"}},{"id":"q20250115a","date":"2025-01-15","a":1,"w":1284,"h":963,"gw":427,"gh":320,"alt":{"ko":"촬영일 2025.01.15의 사진","en":"Photo taken 2025.01.15"}},{"id":"q20250101a","date":"2025-01-01","a":1,"w":1536,"h":2048,"gw":320,"gh":427,"alt":{"ko":"촬영일 2025.01.01의 사진","en":"Photo taken 2025.01.01"}},{"id":"q20241219a","date":"2024-12-19","a":1,"w":1536,"h":2048,"gw":320,"gh":427,"alt":{"ko":"촬영일 2024.12.19의 사진","en":"Photo taken 2024.12.19"}},{"id":"q20241114a","date":"2024-11-14","a":1,"w":1536,"h":2048,"gw":320,"gh":427,"alt":{"ko":"촬영일 2024.11.14의 사진","en":"Photo taken 2024.11.14"}},{"id":"q20241101a","date":"2024-11-01","a":1,"w":1536,"h":2048,"gw":320,"gh":427,"alt":{"ko":"촬영일 2024.11.01의 사진","en":"Photo taken 2024.11.01"}},{"id":"q20241001a","date":"2024-10-01","a":1,"w":1419,"h":2048,"gw":320,"gh":462,"alt":{"ko":"촬영일 2024.10.01의 사진","en":"Photo taken 2024.10.01"}},{"id":"q20240920a","date":"2024-09-20","a":1,"w":2048,"h":2048,"gw":320,"gh":320,"alt":{"ko":"촬영일 2024.09.20의 사진","en":"Photo taken 2024.09.20"}},{"id":"q20240817a","date":"2024-08-17","a":1,"w":1520,"h":2048,"gw":320,"gh":431,"alt":{"ko":"촬영일 2024.08.17의 사진","en":"Photo taken 2024.08.17"}},{"id":"q20240816a","date":"2024-08-16","a":1,"w":1565,"h":2048,"gw":320,"gh":419,"alt":{"ko":"촬영일 2024.08.16의 사진","en":"Photo taken 2024.08.16"}},{"id":"q20240801a","date":"2024-08-01","a":1,"w":1536,"h":2048,"gw":320,"gh":427,"alt":{"ko":"촬영일 2024.08.01의 사진","en":"Photo taken 2024.08.01"}},{"id":"q20240731b","date":"2024-07-31","a":1,"w":1536,"h":2048,"gw":320,"gh":427,"alt":{"ko":"촬영일 2024.07.31의 사진","en":"Photo taken 2024.07.31"}},{"id":"q20240731a","date":"2024-07-31","a":1,"w":1536,"h":2048,"gw":320,"gh":427,"alt":{"ko":"촬영일 2024.07.31의 사진","en":"Photo taken 2024.07.31"}},{"id":"q20240720a","date":"2024-07-20","a":1,"w":1536,"h":2048,"gw":320,"gh":427,"alt":{"ko":"촬영일 2024.07.20의 사진","en":"Photo taken 2024.07.20"}},{"id":"q20240616a","date":"2024-06-16","a":1,"w":1675,"h":2048,"gw":320,"gh":391,"alt":{"ko":"촬영일 2024.06.16의 사진","en":"Photo taken 2024.06.16"}},{"id":"q20240606a","date":"2024-06-06","a":1,"w":1799,"h":2048,"gw":320,"gh":364,"alt":{"ko":"촬영일 2024.06.06의 사진","en":"Photo taken 2024.06.06"}},{"id":"q20240603a","date":"2024-06-03","a":1,"w":2047,"h":2048,"gw":320,"gh":320,"alt":{"ko":"촬영일 2024.06.03의 사진","en":"Photo taken 2024.06.03"}},{"id":"q20240530a","date":"2024-05-30","a":1,"w":1536,"h":2048,"gw":320,"gh":427,"alt":{"ko":"촬영일 2024.05.30의 사진","en":"Photo taken 2024.05.30"}},{"id":"q20240523a","date":"2024-05-23","a":1,"w":1537,"h":2048,"gw":320,"gh":426,"alt":{"ko":"촬영일 2024.05.23의 사진","en":"Photo taken 2024.05.23"}},{"id":"q20240521a","date":"2024-05-21","a":1,"w":1537,"h":2048,"gw":320,"gh":426,"alt":{"ko":"촬영일 2024.05.21의 사진","en":"Photo taken 2024.05.21"}},{"id":"q20240320a","date":"2024-03-20","a":1,"w":1536,"h":2048,"gw":320,"gh":427,"alt":{"ko":"촬영일 2024.03.20의 사진","en":"Photo taken 2024.03.20"}},{"id":"q20240209a","date":"2024-02-09","a":1,"w":1574,"h":2048,"gw":320,"gh":416,"alt":{"ko":"촬영일 2024.02.09의 사진","en":"Photo taken 2024.02.09"}},{"id":"q20231225a","date":"2023-12-25","a":1,"w":1093,"h":1418,"gw":320,"gh":415,"alt":{"ko":"촬영일 2023.12.25의 사진","en":"Photo taken 2023.12.25"}},{"id":"q20231220a","date":"2023-12-20","a":1,"w":1536,"h":2048,"gw":320,"gh":427,"alt":{"ko":"촬영일 2023.12.20의 사진","en":"Photo taken 2023.12.20"}},{"id":"q20231219a","date":"2023-12-19","a":1,"w":1606,"h":2048,"gw":320,"gh":408,"alt":{"ko":"촬영일 2023.12.19의 사진","en":"Photo taken 2023.12.19"}},{"id":"q20231102a","date":"2023-11-02","a":1,"w":1536,"h":2048,"gw":320,"gh":427,"alt":{"ko":"촬영일 2023.11.02의 사진","en":"Photo taken 2023.11.02"}},{"id":"q20231028a","date":"2023-10-28","a":1,"w":2048,"h":1536,"gw":427,"gh":320,"alt":{"ko":"촬영일 2023.10.28의 사진","en":"Photo taken 2023.10.28"}},{"id":"q20231020a","date":"2023-10-20","a":1,"w":1875,"h":2048,"gw":320,"gh":350,"alt":{"ko":"촬영일 2023.10.20의 사진","en":"Photo taken 2023.10.20"}},{"id":"q20230819a","date":"2023-08-19","a":1,"w":1621,"h":2048,"gw":320,"gh":404,"alt":{"ko":"촬영일 2023.08.19의 사진","en":"Photo taken 2023.08.19"}},{"id":"q20230721a","date":"2023-07-21","a":1,"w":1536,"h":2048,"gw":320,"gh":427,"alt":{"ko":"촬영일 2023.07.21의 사진","en":"Photo taken 2023.07.21"}},{"id":"q20230707a","date":"2023-07-07","a":1,"w":1583,"h":2048,"gw":320,"gh":414,"alt":{"ko":"촬영일 2023.07.07의 사진","en":"Photo taken 2023.07.07"}},{"id":"q20230601a","date":"2023-06-01","a":1,"w":1613,"h":2048,"gw":320,"gh":406,"alt":{"ko":"촬영일 2023.06.01의 사진","en":"Photo taken 2023.06.01"}},{"id":"q20230531b","date":"2023-05-31","a":1,"w":1586,"h":2048,"gw":320,"gh":413,"alt":{"ko":"촬영일 2023.05.31의 사진","en":"Photo taken 2023.05.31"}},{"id":"q20230531a","date":"2023-05-31","a":1,"w":1536,"h":2048,"gw":320,"gh":427,"alt":{"ko":"촬영일 2023.05.31의 사진","en":"Photo taken 2023.05.31"}},{"id":"q20230530a","date":"2023-05-30","a":1,"w":1536,"h":2048,"gw":320,"gh":427,"alt":{"ko":"촬영일 2023.05.30의 사진","en":"Photo taken 2023.05.30"}}],"t":{"ko":{"albumsAria":"사진첩 선택 (카메라별)","yearsAria":"연도로 이동"},"en":{"albumsAria":"Choose a photo album (by camera)","yearsAria":"Jump to year"}}};
  var cur = 0;                       /* chosen album survives language switches (the window is rebuilt) */
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function dot(d) { return d.split('-').join('.'); }
  function cam(a, L) { return D.albums[a].cam[L]; }
  function byAlbum(a) { return D.photos.filter(function (p) { return p.a === a; }); }
  function years(list) { var o = [], seen = {}; list.forEach(function (p) { var y = p.date.slice(0, 4); if (!seen[y]) { seen[y] = 1; o.push(y); } }); return o; }
  function tileName(L, n, N, p) { return L === 'ko' ? '사진 ' + n + ' / ' + N + ', ' + dot(p.date) : 'Photo ' + n + ' of ' + N + ', ' + dot(p.date); }

  function html(L) {
    var h = '<div class="pa" data-a="' + cur + '"><div class="pa-tabs" role="group" aria-label="' + esc(D.t[L].albumsAria) + '">';
    D.albums.forEach(function (al, a) {
      h += '<button type="button" class="pa-tab" data-a="' + a + '" aria-pressed="' + (a === cur) + '">' + esc(al.label[L]) + '</button>';
    });
    h += '</div>';
    D.albums.forEach(function (al, a) {
      var list = byAlbum(a), ys = years(list), k = 0;
      h += '<div class="pa-panel" data-a="' + a + '"' + (a === cur ? '' : ' hidden') + '><p class="pa-intro">' + esc(al.intro[L]) + '</p>';
      if (ys.length > 1) h += '<p class="pa-yj" role="group" aria-label="' + esc(D.t[L].yearsAria) + '">' + ys.map(function (y) { return '<button type="button" class="pa-y" data-y="' + y + '">' + y + '</button>'; }).join('') + '</p>';
      ys.forEach(function (y) {
        h += '<section class="pa-yr" data-y="' + y + '"><h3 class="pa-yh" tabindex="-1">' + y + '</h3><ul class="pa-g">';
        list.filter(function (p) { return p.date.slice(0, 4) === y; }).forEach(function (p) {
          h += '<li><button type="button" class="pa-t" data-a="' + a + '" data-k="' + k + '" aria-label="' + esc(tileName(L, k + 1, list.length, p)) + '"><img src="img/' + p.id + '_g.webp" width="' + p.gw + '" height="' + p.gh + '" loading="lazy" decoding="async" alt=""></button></li>';
          k++;
        });
        h += '</ul></section>';
      });
      h += '</div>';
    });
    return h + '</div>';
  }

  function wire(win, lb, L) {
    var root = win.querySelector('.pa'); if (!root) return;
    var tabs = [].slice.call(root.querySelectorAll('.pa-tab')), panels = [].slice.call(root.querySelectorAll('.pa-panel'));
    var body = win.querySelector('.body'), img = lb.querySelector('img'), capEl = lb.querySelector('figcaption');
    var items = [], at = 0, opener = null, topSaved = 0, pushed = false, reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    function setAlbum(a) {
      cur = a; root.setAttribute('data-a', a);
      tabs.forEach(function (b, k) { b.setAttribute('aria-pressed', k === a ? 'true' : 'false'); });
      panels.forEach(function (p, k) { p.hidden = k !== a; });
    }
    tabs.forEach(function (b, k) { b.onclick = function () { setAlbum(k); }; });
    [].forEach.call(root.querySelectorAll('.pa-y'), function (b) {
      b.onclick = function () {
        var y = b.closest('.pa-panel').querySelector('.pa-yr[data-y="' + b.getAttribute('data-y') + '"]'); if (!y) return;
        y.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
        y.querySelector('.pa-yh').focus({ preventScroll: true });
      };
    });
    function show(k) {
      at = (k + items.length) % items.length;
      var p = items[at].p;
      img.src = 'img/' + p.id + '.webp'; img.alt = p.alt[L];
      capEl.textContent = cam(p.a, L) + ' \u00B7 ' + dot(p.date) + ' \u00B7 ' + (at + 1) + ' / ' + items.length;
      [at - 1, at + 1].forEach(function (j) { var n = items[(j + items.length) % items.length]; if (n && n.p !== p) (new Image()).src = 'img/' + n.p.id + '.webp'; });
    }
    function inertBehind(on) {
      [].forEach.call(win.querySelectorAll('.bar, .body > *'), function (n) { if (n !== lb) n.inert = on; });
    }
    function open(b) {
      var a = +b.getAttribute('data-a'), list = byAlbum(a);
      items = list.map(function (p) { return { p: p }; }); opener = b; topSaved = body ? body.scrollTop : 0;
      show(+b.getAttribute('data-k'));
      lb.hidden = false; inertBehind(true); document.addEventListener('keydown', onKey, true);
      lb.querySelector('.lb-close').focus();
      try { history.pushState({ pa: 1 }, ''); pushed = true; } catch (e) { pushed = false; }
      PA._lb = close;
    }
    function close(fromPop) {
      if (lb.hidden) return;
      lb.hidden = true; inertBehind(false); PA._lb = null; document.removeEventListener('keydown', onKey, true);
      if (opener && opener.isConnected) opener.focus({ preventScroll: true });
      if (body) body.scrollTo({ top: topSaved, left: 0, behavior: 'instant' });
      if (pushed) { pushed = false; if (fromPop !== true) { PA._skip = true; history.back(); } }
    }
    [].forEach.call(root.querySelectorAll('.pa-t'), function (b) { b.onclick = function () { open(b); }; });
    lb.querySelector('.lb-close').onclick = function () { close(); };
    lb.querySelector('.lb-prev').onclick = function () { show(at - 1); };
    lb.querySelector('.lb-next').onclick = function () { show(at + 1); };
    /* Esc / arrows / Tab act on the top layer wherever focus is (clicking the photo itself moves focus out of the viewer) */
    function onKey(e) {
      if (lb.hidden) return;
      if (e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); close(); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); e.stopImmediatePropagation(); show(at - 1); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); e.stopImmediatePropagation(); show(at + 1); }
      else if (e.key === 'Tab') {
        var f = [].slice.call(lb.querySelectorAll('button')), i = f.indexOf(document.activeElement);
        e.preventDefault(); e.stopImmediatePropagation();
        f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
      }
    }
    lb._onKey = onKey;
    win.addEventListener('cancel', function (e) { if (!lb.hidden) { e.preventDefault(); close(); } });
    /* the window closes by any path (Esc, its X, Back, another window opens): the viewer goes with it, the pushed step is dropped */
    win.addEventListener('close', function () {
      if (lb.hidden) return;
      lb.hidden = true; inertBehind(false); document.removeEventListener('keydown', onKey, true); PA._lb = null;
      if (pushed) { pushed = false; PA._skip = true; PA._swallow = true; setTimeout(function () { PA._swallow = false; }, 800); history.back(); }
    });
    var sx = null, sy = 0;
    lb.onpointerdown = function (e) { sx = (e.pointerType === 'mouse' || e.target.closest('button')) ? null : e.clientX; sy = e.clientY; };
    lb.onpointerup = function (e) {
      if (sx === null) return;
      var dx = e.clientX - sx, dy = e.clientY - sy; sx = null;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) show(dx < 0 ? at + 1 : at - 1);
    };
    lb.style.touchAction = 'pan-y';
    if (!PA._pop) {
      PA._pop = 1;
      addEventListener('popstate', function () {
        if (PA._skip) { PA._skip = false; setTimeout(fixUrl, 0); return; }
        if (PA._lb) PA._lb(true);
      });
    }
  }
  /* A2: a history step we drop ourselves must not be read by the app as "go to #photos" */
  addEventListener('hashchange', function (e) { if (PA._swallow) { PA._swallow = false; e.stopImmediatePropagation(); } });
  var NAMES = { en: { close: 'Close photo', prev: 'Previous photo', next: 'Next photo' }, ko: { close: '\uC0AC\uC9C4 \uB2EB\uAE30', prev: '\uC774\uC804 \uC0AC\uC9C4', next: '\uB2E4\uC74C \uC0AC\uC9C4' } };
  function lbName(L, k) { return (NAMES[L] || NAMES.en)[k]; }
  /* after a step we dropped, the address must name the window that is really open (or none) */
  function fixUrl() {
    var d = document.querySelector('dialog[data-route][open]'), h = d ? '#' + d.getAttribute('data-route') : '';
    if (location.hash !== h) { try { history.replaceState(null, '', location.pathname + location.search + h); } catch (e) { } }
  }
  var PA = window.PA = { lbName: lbName, _swallow: false, data: D, html: html, wire: wire, list: D.photos, _lb: null, _skip: false, _pop: 0 };
})();
/* P8: the P7 rule below is kept for BODY text. HEADINGS (h1-h6) get no break: the last word before '(' and the whole
   parenthetical are wrapped in one nowrap span (class nw), so '(4)' / '(출원 1)' can never sit alone on a line.
   ---- P7 text: P7: a line break right before '(' in the text of the 3D page, so a parenthetical starts on its own line (KO and EN, every width).
   The page text is rendered by app.js (not edited), so this walks the DOM: text nodes outside buttons/inputs/script/style get one
   <br class="pb"> before each top-level '(' that has text before it in the same block. Idempotent; runs again when app.js re-renders. */
(function () {
  var SKIP = { SCRIPT: 1, STYLE: 1, BUTTON: 1, TEXTAREA: 1, INPUT: 1, SELECT: 1, OPTION: 1, CANVAS: 1, svg: 1, TITLE: 1, NOSCRIPT: 1 };
  var BLOCK = { P: 1, LI: 1, DIV: 1, H1: 1, H2: 1, H3: 1, H4: 1, H5: 1, H6: 1, SECTION: 1, ARTICLE: 1, UL: 1, OL: 1, HEADER: 1, FOOTER: 1, MAIN: 1, NAV: 1, FIGURE: 1, FIGCAPTION: 1, DT: 1, DD: 1, TR: 1, TD: 1, TH: 1, BLOCKQUOTE: 1, DIALOG: 1 };
  function blockOf(n) { var e = n.parentNode; while (e && e.nodeType === 1 && !BLOCK[e.tagName]) e = e.parentNode; return e || document.body; }
  function skipped(n) { for (var e = n.parentNode; e && e.nodeType === 1; e = e.parentNode) if (SKIP[e.tagName] || e.classList.contains('pa-sr')) return true; return false; }
  function isPb(x) { return x && x.nodeName === 'BR' && x.className === 'pb'; }
  function before(blk, node) { var r = document.createRange(); r.setStart(blk, 0); r.setEnd(node, 0); return r.toString(); }
  function firstBreak(node) {            // index of the first '(' to break before, or -1
    var s = node.nodeValue, d = 0, pre = null;
    for (var j = 0; j < s.length; j++) {
      var ch = s.charAt(j);
      if (ch === '(') {
        if (d === 0) {
          if (pre === null) pre = before(blockOf(node), node);
          var text = pre + s.slice(0, j);
          var done = !/\S/.test(s.slice(0, j)) && isPb(node.previousSibling);   // already broken here
          if (/\S/.test(text) && !done) return j;
        }
        d++;
      } else if (ch === ')' && d > 0) d--;
    }
    return -1;
  }
  // P8: heading text '<word> (...)' -> '<span class="nw"><word> (...)</span>' (nowrap). Idempotent: nodes inside .nw are skipped.
  function joinInHeading(node) {
    if (node.parentNode.className === 'nw') return;
    var s = node.nodeValue, d = 0, j = -1, e = -1;
    for (var q = 0; q < s.length; q++) {
      var ch = s.charAt(q);
      if (ch === '(') { if (d === 0 && j < 0) j = q; d++; }
      else if (ch === ')' && d > 0 && --d === 0 && j >= 0) { e = q + 1; break; }
    }
    if (j < 0) return;
    if (e < 0) e = s.length;
    var head = s.slice(0, j).replace(/\s+$/, '');
    if (!/\S/.test(before(blockOf(node), node) + head)) return;       // '(' is the first text of the heading: nothing to join to
    var ws = head.search(/\S+$/); if (ws < 0) ws = head.length;       // start of the last word before '(' (if it is in an earlier node: just the parenthetical)
    var span = document.createElement('span'); span.className = 'nw';
    span.appendChild(document.createTextNode(s.slice(ws, e)));
    var pre = document.createTextNode(s.slice(0, ws)), post = document.createTextNode(s.slice(e)), par = node.parentNode;
    par.insertBefore(pre, node); par.insertBefore(span, node); par.insertBefore(post, node); par.removeChild(node);
    if (post.nodeValue.indexOf('(') >= 0) joinInHeading(post);
  }
  function pass() {
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null), list = [], n;
    while ((n = w.nextNode())) if (n.nodeValue.indexOf('(') >= 0 && !skipped(n)) list.push(n);
    list.forEach(function (node) {
      if (/^H[1-6]$/.test(blockOf(node).tagName)) { joinInHeading(node); return; }
      var k = firstBreak(node);
      while (k >= 0) {
        var s = node.nodeValue, br = document.createElement('br'); br.className = 'pb';
        var rest = document.createTextNode(s.slice(k)); node.nodeValue = s.slice(0, k).replace(/ +$/, '');
        node.parentNode.insertBefore(br, node.nextSibling); br.parentNode.insertBefore(rest, br.nextSibling);
        // continue after the closed parenthetical in the new node, if another one follows
        var t = rest.nodeValue, d = 0, q = 0;
        for (; q < t.length; q++) { var c = t.charAt(q); if (c === '(') d++; else if (c === ')' && d > 0 && --d === 0) break; }
        if (q >= t.length - 1 || t.slice(q + 1).indexOf('(') < 0) break;
        var tail = document.createTextNode(t.slice(q + 1)); rest.nodeValue = t.slice(0, q + 1); rest.parentNode.insertBefore(tail, rest.nextSibling);
        node = tail; k = firstBreak(node);
      }
    });
  }
  var busy = false, mo = null;
  function run() { busy = true; try { pass(); } catch (e) { } busy = false; }
  function init() {
    run();
    // FIX1: the observer callback is a microtask, so it runs before the next paint: after a re-render (language switch) the
    // breaks are put in before the browser lays the new text out for display - no intermediate layout is shown.
    mo = new MutationObserver(function (ms) {
      if (busy) return;
      for (var i = 0; i < ms.length; i++) if (ms[i].addedNodes.length || ms[i].type === 'characterData') { run(); mo.takeRecords(); return; }
    });
    mo.observe(document.body, { childList: true, subtree: true, characterData: true });
  }
  if (document.body) init(); else document.addEventListener('DOMContentLoaded', init);
})();
