document.documentElement.classList.add('js');
var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function toggleTheme() {
  var cur = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', cur);
  localStorage.setItem('theme', cur);
}
function togglePanel(btn, id) {
  var el = document.getElementById(id);
  if (!el) return;
  el.classList.toggle('open');
  btn.classList.toggle('on');
}
function copyBib(btn) {
  var code = btn.parentNode.querySelector('code').innerText;
  navigator.clipboard.writeText(code).then(function () {
    var old = btn.innerHTML; btn.innerHTML = '<i class="fa-solid fa-check"></i> Copied';
    setTimeout(function () { btn.innerHTML = old; }, 1500);
  });
}

/* header shadow + back-to-top */
(function () {
  var header = document.querySelector('.site-header'), top = document.querySelector('.to-top');
  function onScroll() {
    var y = window.scrollY;
    header && header.classList.toggle('scrolled', y > 10);
    top && top.classList.toggle('show', y > 500);
  }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
})();

/* reveal on scroll */
(function () {
  var els = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window) || reduceMotion) { els.forEach(function (e) { e.classList.add('in'); }); return; }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
  }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
  els.forEach(function (e, i) { e.style.transitionDelay = Math.min(i % 6, 5) * 60 + 'ms'; io.observe(e); });
})();

/* count-up stats */
(function () {
  var nums = document.querySelectorAll('.stat .num[data-count]');
  if (!nums.length || reduceMotion) return;
  nums.forEach(function (n) {
    var target = parseInt(n.getAttribute('data-count'), 10) || 0, start = null;
    n.textContent = '0';
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / 1400, 1);
      n.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    }
    setTimeout(function () { requestAnimationFrame(step); }, 400);
  });
})();

/* typewriter */
(function () {
  var el = document.getElementById('typed');
  if (!el) return;
  var words = (el.getAttribute('data-words') || '').split('|').filter(Boolean);
  if (words.length < 2 || reduceMotion) return;
  var wi = 0, ci = words[0].length, del = true;
  function tick() {
    var w = words[wi];
    if (del) { ci--; if (ci <= 0) { del = false; wi = (wi + 1) % words.length; } }
    else { ci++; if (ci >= words[wi].length) { del = true; el.textContent = words[wi]; return setTimeout(tick, 1800); } }
    el.textContent = words[wi].slice(0, Math.max(ci, 0));
    setTimeout(tick, del ? 35 : 70);
  }
  setTimeout(tick, 2200);
})();

/* hero network canvas: nodes + edges, a nod to graphs and language models */
(function () {
  var c = document.getElementById('hero-net');
  if (!c || reduceMotion) return;
  var ctx = c.getContext('2d'), pts = [], W, H, dpr = Math.min(window.devicePixelRatio || 1, 2), mouse = { x: -999, y: -999 };
  function size() {
    W = c.offsetWidth; H = c.offsetHeight; c.width = W * dpr; c.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var n = Math.min(70, Math.floor(W * H / 14000));
    pts = []; for (var i = 0; i < n; i++) pts.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35, r: Math.random() * 2 + 1 });
  }
  function color(a) { return document.documentElement.getAttribute('data-theme') === 'dark' ? 'rgba(165,180,252,' + a + ')' : 'rgba(99,102,241,' + a + ')'; }
  function draw() {
    ctx.clearRect(0, 0, W, H);
    for (var i = 0; i < pts.length; i++) {
      var p = pts[i]; p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > W) p.vx *= -1; if (p.y < 0 || p.y > H) p.vy *= -1;
      for (var j = i + 1; j < pts.length; j++) {
        var q = pts[j], dx = p.x - q.x, dy = p.y - q.y, d = dx * dx + dy * dy;
        if (d < 15000) { ctx.strokeStyle = color(.22 * (1 - d / 15000)); ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke(); }
      }
      var md = (p.x - mouse.x) * (p.x - mouse.x) + (p.y - mouse.y) * (p.y - mouse.y);
      if (md < 22000) { ctx.strokeStyle = 'rgba(236,72,153,' + .35 * (1 - md / 22000) + ')'; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke(); }
      ctx.fillStyle = color(.6); ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill();
    }
    requestAnimationFrame(draw);
  }
  c.parentNode.addEventListener('mousemove', function (e) { var r = c.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; });
  c.parentNode.addEventListener('mouseleave', function () { mouse.x = mouse.y = -999; });
  window.addEventListener('resize', size); size(); draw();
})();

/* publication filter + search */
(function () {
  var chips = document.querySelectorAll('.filter .chip'), search = document.getElementById('pub-search');
  if (!chips.length) return;
  var type = 'all';
  function apply() {
    var q = (search && search.value || '').toLowerCase().trim(), any = false;
    document.querySelectorAll('.pub[data-type]').forEach(function (p) {
      var ok = (type === 'all' || p.getAttribute('data-type') === type) && (!q || p.getAttribute('data-search').indexOf(q) > -1);
      p.style.display = ok ? '' : 'none'; if (ok) any = true;
    });
    document.querySelectorAll('.year-group').forEach(function (g) {
      var vis = Array.prototype.some.call(g.querySelectorAll('.pub'), function (p) { return p.style.display !== 'none'; });
      g.style.display = vis ? '' : 'none';
    });
    var em = document.querySelector('.empty-msg'); if (em) em.hidden = any;
  }
  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      chips.forEach(function (c) { c.classList.remove('active'); }); chip.classList.add('active');
      type = chip.getAttribute('data-filter'); apply();
    });
  });
  search && search.addEventListener('input', apply);
})();
