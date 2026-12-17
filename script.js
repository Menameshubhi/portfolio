// Scale the 593px hero collage to the width it has.
const wrap = document.querySelector('.art-wrap');
function fit() {
  const narrow = window.innerWidth <= 1100;
  const k = Math.min(1, wrap.clientWidth / (narrow ? 660 : 593.5));
  wrap.style.setProperty('--k', k);
}
new ResizeObserver(fit).observe(wrap);
fit();

// Show an inner scrollbar only while it is being scrolled.
const fade = new WeakMap();
document.addEventListener('scroll', (e) => {
  const el = e.target;
  if (!el.classList) return;
  el.classList.add('scrolling');
  clearTimeout(fade.get(el));
  fade.set(el, setTimeout(() => el.classList.remove('scrolling'), 800));
}, true);
