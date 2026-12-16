(function () {
  var root = document.documentElement; root.classList.add('js');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Pinned scroll scene: scroll progress drives the wipe
  var scene = document.getElementById('scene');
  if (scene && !reduce) {
    var track = scene.querySelector('.scene-track');
    var caps = scene.querySelectorAll('.scene-caption p');
    var stage = scene.querySelector('.scene-stage');
    var ticking = false;
    function update() {
      ticking = false;
      var r = track.getBoundingClientRect();
      var total = r.height - stage.offsetHeight;
      var p = Math.min(1, Math.max(0, (60 - r.top) / total));
      // ease the middle so the wipe lingers on the dirty truck first
      var e = Math.min(1, Math.max(0, (p - 0.08) / 0.84));
      scene.style.setProperty('--p', e.toFixed(4));
      caps[0].classList.toggle('on', e < 0.5);
      caps[1].classList.toggle('on', e >= 0.5);
    }
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    window.addEventListener('orientationchange', update);
    window.addEventListener('resize', function () { /* ignore iOS toolbar height jitter */ });
    update();
  } else if (scene) {
    scene.style.setProperty('--p', 1);
    scene.querySelectorAll('.scene-caption p').forEach(function (p) { p.classList.add('on'); });
  }

  // Before / after sliders
  document.querySelectorAll('.ba-frame').forEach(function (f) {
    var input = f.querySelector('.ba-range');
    function set() { f.style.setProperty('--pos', input.value + '%'); }
    input.addEventListener('input', set); set();
  });

  // Scroll reveals
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    items.forEach(function (el) { io.observe(el); });
  } else { items.forEach(function (el) { el.classList.add('in'); }); }
})();
