// Menu toggle + sticky call bar that appears once the hero call button has left the screen
(function () {
  var btn = document.querySelector('.menu-btn');
  var nav = document.getElementById('menu');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!open));
      btn.setAttribute('aria-label', open ? 'Open menu' : 'Close menu');
      document.documentElement.classList.toggle('menu-open', !open);
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        btn.setAttribute('aria-expanded', 'false');
        btn.setAttribute('aria-label', 'Open menu');
        document.documentElement.classList.remove('menu-open');
      }
    });
  }
  var heroCall = document.querySelector('.hero .call');
  var bar = document.querySelector('.callbar');
  if (heroCall && bar && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      var e = entries[0];
      var past = !e.isIntersecting && e.boundingClientRect.top < 0;
      bar.classList.toggle('show', past);
      bar.setAttribute('aria-hidden', String(!past));
    }).observe(heroCall);
  }
})();
