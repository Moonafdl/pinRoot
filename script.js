(function () {
  // Header: solid background after scrolling, hides on scroll down, returns on scroll up
  var nav = document.querySelector('.nav');
  var lastY = window.scrollY;
  var ticking = false;

  function update() {
    var y = window.scrollY;
    var dy = y - lastY;
    nav.classList.toggle('solid', y > 8);
    if (y < 120) { nav.classList.remove('hide'); lastY = y; }
    else if (dy > 6) { nav.classList.add('hide'); lastY = y; }
    else if (dy < -6) { nav.classList.remove('hide'); lastY = y; }
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }, { passive: true });
  update();

  // "How it works" cards: hover flips on desktop (CSS), tap or Enter flips on touch and keyboard
  document.querySelectorAll('.flip').forEach(function (card) {
    card.addEventListener('click', function () {
      var on = card.classList.toggle('on');
      card.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  });
})();
