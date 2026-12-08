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
    header.appendChild(box);
    apply();
  });
})();
