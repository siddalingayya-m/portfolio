(function () {
  var root = document.documentElement;
  var btn = document.getElementById('theme');
  btn.addEventListener('click', function () {
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch (e) {}
  });

  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!('IntersectionObserver' in window) || reduce) {
    document.querySelectorAll('.fade').forEach(function (el) { el.classList.add('in'); });
    return;
  }

  // Fade in once
  var fo = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('in'); fo.unobserve(e.target); }
    });
  }, { rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.fade').forEach(function (el) { fo.observe(el); });

  // Count up once (final values are already in the HTML)
  function run(el) {
    var to = +el.dataset.to, pre = el.dataset.pre || '', suf = el.dataset.suf || '';
    var t0 = null, dur = 1200;
    function step(t) {
      if (!t0) t0 = t;
      var p = Math.min((t - t0) / dur, 1), eased = 1 - Math.pow(1 - p, 3);
      el.textContent = pre + Math.round(to * eased) + suf;
      if (p < 1) requestAnimationFrame(step);
    }
    el.textContent = pre + '0' + suf;
    requestAnimationFrame(step);
  }
  var co = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { run(e.target); co.unobserve(e.target); }
    });
  }, { threshold: 0.6 });
  document.querySelectorAll('.num[data-to]').forEach(function (el) { co.observe(el); });
})();
