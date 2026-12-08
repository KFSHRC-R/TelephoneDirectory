/* Text size buttons: changes only the text (--ts), not the page zoom. The choice is remembered on this phone. */
(function () {
  var SIZES = [0.85, 1, 1.15, 1.3, 1.5], i = 1, buttons = [];
  function load() {
    try { var n = SIZES.indexOf(Number(localStorage.getItem('textSize'))); i = n < 0 ? 1 : n; } catch (e) {}
    apply();
  }
  function apply() {
    document.documentElement.style.setProperty('--ts', SIZES[i]);
    document.documentElement.classList.toggle('bigtext', i > 1);
    if (buttons.length) { buttons[0].disabled = i === 0; buttons[1].disabled = i === SIZES.length - 1; }
  }
  function step(d) {
    i = Math.min(SIZES.length - 1, Math.max(0, i + d));
    apply();
    try { localStorage.setItem('textSize', SIZES[i]); } catch (e) {}
  }
  load();
  window.addEventListener('pageshow', load);
  document.addEventListener('DOMContentLoaded', function () {
    var header = document.querySelector('header'); if (!header) return;
    var box = document.createElement('div'); box.className = 'textsize';
    [['A−', 'Smaller text', -1], ['A+', 'Bigger text', 1]].forEach(function (b) {
      var el = document.createElement('button');
      el.type = 'button'; el.textContent = b[0]; el.setAttribute('aria-label', b[1]);
      el.onclick = function () { step(b[2]); };
      box.appendChild(el); buttons.push(el);
    });
    var search = document.querySelector('.search-wrap'), main = document.querySelector('main');
    if (search) search.appendChild(box);
    else if (main) { box.className += ' onglass'; main.insertBefore(box, main.firstChild); }
    else header.appendChild(box);
    apply();
    // Make the left and right sides the same width so the page name is exactly in the middle (only when there is room for it)
    function centre() {
      var b = header.querySelector('.hbtn'), r = header.querySelector('.hright'); if (!b || !r) return;
      header.style.removeProperty('--side');
      var w = Math.max(b.offsetWidth, r.offsetWidth), cs = getComputedStyle(header);
      var room = header.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight) - 2 * parseFloat(cs.columnGap) - 2 * w;
      if (room >= 90) header.style.setProperty('--side', w + 'px');
      // the search row sticks right under the green bar, whatever height the bar has
      document.documentElement.style.setProperty('--hh', header.offsetHeight + 'px');
    }
    centre();
    window.addEventListener('resize', centre);
    window.addEventListener('load', centre);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(centre);
  });
})();
