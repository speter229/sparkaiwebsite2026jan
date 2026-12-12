(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // reveal on scroll, with a small stagger for siblings
  var els = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var sib = Array.prototype.indexOf.call(e.target.parentNode.children, e.target);
        e.target.style.transitionDelay = Math.min(sib, 5) * 70 + 'ms';
        e.target.classList.add('in');
        io.unobserve(e.target);
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    els.forEach(function (el) { io.observe(el); });
  } else {
    els.forEach(function (el) { el.classList.add('in'); });
  }

  if (reduce) return;

  // gentle parallax on the hero scene (mouse on desktop, scroll everywhere)
  var scene = document.getElementById('scene');
  var mx = 0, my = 0, sy = 0, ticking = false;
  function paint() {
    ticking = false;
    if (scene) scene.style.transform = 'translate3d(' + (mx * -10) + 'px,' + (my * -6 + sy * 0.18) + 'px,0)';
  }
  function req() { if (!ticking) { ticking = true; requestAnimationFrame(paint); } }
  window.addEventListener('mousemove', function (e) {
    mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; req();
  }, { passive: true });
  window.addEventListener('scroll', function () {
    sy = Math.min(window.scrollY, innerHeight); req();
  }, { passive: true });

  // Pep's speech bubble types out his lines
  var lines = [
    "Hi, I'm Pep, Peter's AI colleague. He's got the looks, I've got the brains.",
    "Your library is gold. Right now it's a library. A mentor turns it into a conversation.",
    "You're not paying for the hours. You're paying for the path.",
    "He also says I talk too much, so he gave me a button."
  ];
  var el = document.getElementById('pep-line');
  if (!el) return;
  var caret = document.createElement('span'); caret.className = 'caret';
  var i = 0, started = false;
  function type(text, n) {
    el.textContent = text.slice(0, n); el.appendChild(caret);
    if (n < text.length) setTimeout(function () { type(text, n + 1); }, 28 + Math.random() * 30);
    else setTimeout(function () { i = (i + 1) % lines.length; type(lines[i], 0); }, 3600);
  }
  var po = new IntersectionObserver(function (es) {
    if (es[0].isIntersecting && !started) { started = true; type(lines[0], 0); po.disconnect(); }
  });
  po.observe(el);
})();
