function toggleTheme() {
  var cur = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', cur);
  localStorage.setItem('theme', cur);
}
function togglePanel(id) {
  var el = document.getElementById(id);
  if (el) el.classList.toggle('open');
}
document.querySelectorAll('.filter .chip').forEach(function (chip) {
  chip.addEventListener('click', function () {
    document.querySelectorAll('.filter .chip').forEach(function (c) { c.classList.remove('active'); });
    chip.classList.add('active');
    var f = chip.getAttribute('data-filter');
    document.querySelectorAll('.pub[data-type]').forEach(function (p) {
      p.style.display = (f === 'all' || p.getAttribute('data-type') === f) ? '' : 'none';
    });
    document.querySelectorAll('h2.year').forEach(function (h) {
      var list = h.nextElementSibling, any = false;
      list.querySelectorAll('.pub').forEach(function (p) { if (p.style.display !== 'none') any = true; });
      h.style.display = list.style.display = any ? '' : 'none';
    });
  });
});
