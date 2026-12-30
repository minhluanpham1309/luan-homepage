/* language toggle EN/VI */
function applyLang(l) {
  document.documentElement.setAttribute('data-lang', l); document.documentElement.lang = l;
  document.querySelectorAll('[data-ph-en]').forEach(function (e) { e.placeholder = e.getAttribute('data-ph-' + l) || e.placeholder; });
  document.dispatchEvent(new Event('langchange'));
}
function toggleLang() {
  var l = document.documentElement.getAttribute('data-lang') === 'vi' ? 'en' : 'vi';
  localStorage.setItem('lang', l); applyLang(l);
}
document.addEventListener('DOMContentLoaded', function () { applyLang(document.documentElement.getAttribute('data-lang') || 'en'); });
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
  function getWords() { var v = document.documentElement.getAttribute('data-lang') === 'vi' && el.getAttribute('data-words-vi'); return ((v || el.getAttribute('data-words')) || '').split('|').filter(Boolean); }
  var words = getWords();
  document.addEventListener('langchange', function () { words = getWords(); wi = 0; ci = (words[0] || '').length; del = true; el.textContent = words[0] || ''; });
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

/* hero canvas: floating NLP tokens in an "embedding space" */
(function () {
  var c = document.getElementById('hero-net');
  if (!c || reduceMotion) return;
  var words = ['[CLS]','[SEP]','[MASK]','attention','embedding','tokenize','transformer','PhoBERT','XLM-R','BERT','softmax','F1','κ','##ing','câu','ngữ_nghĩa','cảm_xúc','khía_cạnh','mỉa_mai','RAG','retrieval','knowledge graph','LLM','fine-tune','sentiment','aspect','sarcasm','corpus','annotation','tiếng_Việt','NER','QA','top-k','logits','<s>','</s>','vector','cosine','Q·Kᵀ/√d'];
  var ctx = c.getContext('2d'), pts = [], W, H, dpr = Math.min(window.devicePixelRatio || 1, 2), mouse = { x: -999, y: -999 };
  function size() {
    W = c.offsetWidth; H = c.offsetHeight; c.width = W * dpr; c.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var n = Math.min(16, Math.floor(W * H / 50000));
    pts = []; for (var i = 0; i < n; i++) pts.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .15, vy: (Math.random() - .5) * .15, w: words[Math.floor(Math.random() * words.length)], s: 11 + Math.random() * 2, a: .1 + Math.random() * .12 });
  }
  function dark() { return document.documentElement.getAttribute('data-theme') === 'dark'; }
  function draw() {
    ctx.clearRect(0, 0, W, H);
    var base = dark() ? '125,211,252' : '29,78,216';
    for (var i = 0; i < pts.length; i++) {
      var p = pts[i]; p.x += p.vx; p.y += p.vy;
      if (p.x < -40 || p.x > W + 40) p.vx *= -1; if (p.y < -20 || p.y > H + 20) p.vy *= -1;
      for (var j = i + 1; j < pts.length; j++) {
        var q = pts[j], dx = p.x - q.x, dy = p.y - q.y, d = dx * dx + dy * dy;
        if (d < 26000) { ctx.strokeStyle = 'rgba(' + base + ',' + (.06 * (1 - d / 26000)) + ')'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke(); }
      }
      var md = (p.x - mouse.x) * (p.x - mouse.x) + (p.y - mouse.y) * (p.y - mouse.y), near = md < 30000;
      if (near) { ctx.strokeStyle = 'rgba(20,184,166,' + .4 * (1 - md / 30000) + ')'; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke(); }
      ctx.font = '500 ' + p.s + 'px "JetBrains Mono", monospace';
      ctx.fillStyle = near ? 'rgba(94,234,212,.6)' : 'rgba(' + base + ',' + p.a + ')';
      ctx.fillText(p.w, p.x, p.y);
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

/* NLP inference demo */
(function () {
  var data = document.getElementById('nlp-data');
  if (!data) return;
  var ex = []; try { ex = JSON.parse(data.textContent) || []; } catch (e) { return; }
  if (!ex.length) return;
  var $t = document.getElementById('nlp-text'), $tok = document.getElementById('nlp-tokens'), $out = document.getElementById('nlp-out'),
      $task = document.getElementById('nlp-task'), $al = document.getElementById('nlp-attn-label');
  var idx = 0, wait = function (ms) { return new Promise(function (r) { setTimeout(r, reduceMotion ? 0 : ms); }); };
  function esc(s) { var d = document.createElement('div'); d.textContent = s; return d.innerHTML; }
  async function run() {
    var e = ex[idx % ex.length]; idx++;
    $task.textContent = e.task || 'nlp';
    $t.textContent = ''; $tok.innerHTML = ''; $out.innerHTML = ''; $al.textContent = '# self-attention';
    for (var i = 0; i <= e.text.length; i++) { $t.textContent = e.text.slice(0, i); await wait(32); }
    await wait(300);
    var toks = (e.tokens || []).map(function (s) {
      var el = document.createElement('span'); el.className = 'tok' + (/^\[.*\]$/.test(s) ? ' special' : ''); el.textContent = s; $tok.appendChild(el); return el;
    });
    for (var j = 0; j < toks.length; j++) { toks[j].classList.add('in'); await wait(90); }
    await wait(350);
    var f = e.focus || 0, attn = e.attn || [];
    if (toks[f]) { toks[f].classList.add('focus'); $al.textContent = '# self-attention from "' + toks[f].textContent + '"'; }
    toks.forEach(function (t, k) { if (k !== f) t.style.setProperty('--a', attn[k] || 0); });
    await wait(900);
    for (var m = 0; m < (e.output || []).length; m++) {
      var o = e.output[m], row = document.createElement('div'); row.className = 'out-row';
      row.innerHTML = '<span class="out-key">' + esc(o.label) + '</span><span class="out-val ' + esc(o.value) + '">' + esc(o.value) + '</span><span class="out-bar"><span></span></span><span class="out-score">' + Number(o.score).toFixed(2) + '</span>';
      $out.appendChild(row); await wait(40); row.classList.add('in');
      (function (r, s) { setTimeout(function () { r.querySelector('.out-bar span').style.width = (s * 100) + '%'; }, 80); })(row, o.score);
      await wait(380);
    }
    await wait(3800);
    if (!reduceMotion) run();
  }
  run();
})();

/* các hàm được gọi từ thuộc tính onclick trong HTML */
Object.assign(window, { toggleLang, toggleTheme, togglePanel, copyBib });
