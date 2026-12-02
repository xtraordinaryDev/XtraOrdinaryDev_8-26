// Holiday dressing for the home page. Plain DOM and canvas, nothing fetched.
// Snow pauses when off screen or the tab is hidden; under prefers-reduced-motion it draws one still sprinkle.
(function () {
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hero = document.querySelector('.home-hero-video');
  var svgNS = 'http://www.w3.org/2000/svg';
  var el = function (tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; e.setAttribute('aria-hidden', 'true'); return e; };

  /* ---------- snowfall ---------- */
  function snowfall(canvas, host, density, fixed) {
    if (!canvas || !canvas.getContext) return;
    var ctx = canvas.getContext('2d'), flakes = [], W = 0, H = 0, raf = 0, inView = true, last = 0;
    var make = function (anywhere) {
      var depth = Math.random();
      return { x: Math.random() * W, y: anywhere ? Math.random() * H : -12, r: 1 + depth * 3.2, vy: 22 + depth * 60, vx: 6 + depth * 14,
        phase: Math.random() * Math.PI * 2, sway: 8 + Math.random() * 22, a: 0.35 + depth * 0.6 };
    };
    var size = function () {
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = fixed ? window.innerWidth : host.clientWidth; H = fixed ? window.innerHeight : host.clientHeight;
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.round(Math.min(density * 3, Math.max(60, (W * H) / density)));
      flakes.length = 0;
      for (var i = 0; i < n; i++) flakes.push(make(true));
    };
    var draw = function (dt) {
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = '#ffffff';
      for (var i = 0; i < flakes.length; i++) {
        var f = flakes[i];
        f.y += f.vy * dt; f.x += f.vx * dt; f.phase += dt * 1.1;
        if (f.y > H + 12) { flakes[i] = f = make(false); }
        if (f.x > W + 20) f.x = -20;
        ctx.globalAlpha = f.a;
        ctx.beginPath(); ctx.arc(f.x + Math.sin(f.phase) * f.sway, f.y, f.r, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1;
    };
    var frame = function (t) { var dt = last ? Math.min(0.05, (t - last) / 1000) : 0.016; last = t; draw(dt); raf = requestAnimationFrame(frame); };
    var start = function () { if (!raf && inView && !document.hidden) { last = 0; raf = requestAnimationFrame(frame); } };
    var stop = function () { if (raf) { cancelAnimationFrame(raf); raf = 0; } };
    size();
    if (reduced) { draw(0); return; }
    start();
    if (!fixed && 'IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) { inView = entries[0].isIntersecting; if (inView) start(); else stop(); }).observe(host);
    }
    document.addEventListener('visibilitychange', function () { if (document.hidden) stop(); else start(); });
    var timer; window.addEventListener('resize', function () { clearTimeout(timer); timer = setTimeout(size, 150); });
  }

  // heavy snow in the hero, lighter snow over the whole page
  snowfall(document.querySelector('[data-hero-snow]'), hero, 2600, false);
  var page = document.createElement('canvas'); page.className = 'page-snow'; page.setAttribute('aria-hidden', 'true');
  document.body.appendChild(page);
  snowfall(page, document.body, 9000, true);

  /* ---------- string lights ---------- */
  function lights(host, count) {
    if (!host) return;
    var row = el('div', 'xmas-lights', ''), i;
    for (i = 0; i < count; i++) { var b = document.createElement('i'); b.style.animationDelay = (Math.random() * 1.6).toFixed(2) + 's'; row.appendChild(b); }
    host.appendChild(row);
  }
  lights(hero, 60);
  lights(document.querySelector('section.bg-accent-yellow'), 60);
  lights(document.querySelector('footer.bg-muted-grey'), 60);

  /* ---------- Santa hat on the logo ---------- */
  var brand = document.querySelector('.navbar-brand');
  if (brand) {
    brand.insertAdjacentHTML('beforeend', '<svg class="santa-hat" viewBox="0 0 64 54" aria-hidden="true" focusable="false">' +
      '<path d="M10 42 C 14 18, 30 6, 50 8 C 40 14, 36 24, 34 40 Z" fill="#D3442F"/>' +
      '<circle cx="51" cy="8" r="6" fill="#fff"/>' +
      '<rect x="6" y="38" width="34" height="11" rx="5.5" fill="#fff"/></svg>');
  }

  if (!hero) return;

  /* ---------- festive pill above the kicker ---------- */
  var copy = hero.querySelector('.home-hero-copy');
  if (copy) copy.insertBefore(el('span', 'xmas-pill', 'Happy Holidays from X-traordinary Development'), copy.firstChild);

  /* ---------- second tree, gifts, snow bank ---------- */
  var tree = hero.querySelector('.hero-tree');
  if (tree) { var left = tree.cloneNode(true); left.classList.add('hero-tree--left'); hero.appendChild(left); }
  hero.insertAdjacentHTML('beforeend',
    '<svg class="hero-gifts" viewBox="0 0 140 90" aria-hidden="true" focusable="false">' +
    '<rect x="4" y="40" width="52" height="46" rx="4" fill="#D3442F"/><rect x="26" y="40" width="8" height="46" fill="#F2EFE6"/><rect x="4" y="58" width="52" height="8" fill="#F2EFE6"/>' +
    '<path d="M30 40 c-10 -14 -22 -8 -12 0 M30 40 c10 -14 22 -8 12 0" fill="none" stroke="#F2EFE6" stroke-width="4" stroke-linecap="round"/>' +
    '<rect x="62" y="54" width="40" height="32" rx="3" fill="#DB9815"/><rect x="78" y="54" width="8" height="32" fill="#1F5B3D"/><rect x="62" y="66" width="40" height="7" fill="#1F5B3D"/>' +
    '<rect x="96" y="30" width="40" height="56" rx="3" fill="#1F5B3D"/><rect x="112" y="30" width="8" height="56" fill="#DB9815"/><rect x="96" y="52" width="40" height="7" fill="#DB9815"/>' +
    '<path d="M116 30 c-9 -12 -19 -6 -10 0 M116 30 c9 -12 19 -6 10 0" fill="none" stroke="#DB9815" stroke-width="3.5" stroke-linecap="round"/></svg>' +
    '<svg class="hero-drift" viewBox="0 0 1440 70" preserveAspectRatio="none" aria-hidden="true" focusable="false">' +
    '<path class="drift-back" d="M0 34 C 160 8 300 60 480 32 S 760 2 940 34 S 1200 66 1440 26 V70 H0 Z"/>' +
    '<path class="drift-front" d="M0 46 C 120 26 240 66 380 44 S 640 14 800 42 S 1040 70 1200 38 S 1380 28 1440 50 V70 H0 Z"/></svg>');
})();
