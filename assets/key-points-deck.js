(() => {
const deck = document.getElementById('deck');
if (!deck) return;
const slideEl = deck.querySelector('#slide');
const dotsEl = deck.querySelector('#dots');
const counterEl = deck.querySelector('#counter');
const progressEl = deck.querySelector('#progress');
const prevBtn = deck.querySelector('#prev');
const nextBtn = deck.querySelector('#next');
if (!slideEl || !dotsEl || !counterEl || !progressEl || !prevBtn || !nextBtn) return;
// Slides are static HTML now; the script only enhances them.
const slides = Array.from(slideEl.querySelectorAll('.kpd-slide'));
if (!slides.length) return;
const total = slides.length;
let index = 0;
deck.classList.add('kpd-enhanced');
slideEl.setAttribute('aria-live', 'polite');
function titleOf(slide) {
  const heading = slide.querySelector('h4');
  return heading ? heading.textContent.trim() : '';
}
dotsEl.innerHTML = slides.map(function(_, i) {
  return '<button type="button" class="kpd-dot' + (i === index ? ' active' : '') + '" data-i="' + i + '" aria-label="Go to slide ' + (i + 1) + '"></button>';
}).join('');
function render() {
  slides.forEach(function(slide, i) {
    slide.classList.toggle('kpd-active', i === index);
    slide.hidden = i !== index;
  });
  progressEl.style.width = ((index + 1) / total * 100) + '%';
  counterEl.textContent = (index + 1) + ' / ' + total;
  prevBtn.disabled = index === 0;
  nextBtn.disabled = index === total - 1;
  dotsEl.querySelectorAll('button').forEach(function(button, i) {
    button.classList.toggle('active', i === index);
    if (i === index) button.setAttribute('aria-current', 'true');
    else button.removeAttribute('aria-current');
  });
  slideEl.setAttribute('aria-label', 'Slide ' + (index + 1) + ': ' + titleOf(slides[index]));
}
function goTo(i) { index = Math.min(Math.max(i, 0), total - 1); render(); }
dotsEl.addEventListener('click', function(e) { const b = e.target.closest('button'); if (b) goTo(Number(b.dataset.i)); });
prevBtn.addEventListener('click', function() { goTo(index - 1); });
nextBtn.addEventListener('click', function() { goTo(index + 1); });
deck.addEventListener('keydown', function(e) {
  if (e.altKey || e.ctrlKey || e.metaKey) return;
  if (e.key === ' ' && e.target.closest('button, a')) return;
  if (['ArrowRight', 'ArrowLeft', ' ', 'Home', 'End'].includes(e.key)) e.preventDefault();
  if (e.key === 'ArrowRight' || e.key === ' ') goTo(index + 1);
  if (e.key === 'ArrowLeft') goTo(index - 1);
  if (e.key === 'Home') goTo(0);
  if (e.key === 'End') goTo(total - 1);
});
render();

const autoplay = deck.querySelector('#autoplay');
if (!autoplay || !('IntersectionObserver' in window)) return;
const navEl = deck.querySelector('#nav');

const motion = matchMedia('(prefers-reduced-motion: reduce)');
let visible = false;
let paused = true;
let timer;
let focusPaused = false;
let pausedBeforeFocus = true;
function syncAutoplay() {
  clearInterval(timer);
  timer = undefined;
  const running = visible && !paused && !motion.matches && !document.hidden;
  autoplay.hidden = motion.matches;
  autoplay.textContent = paused ? 'Play slides' : 'Pause autoplay';
  if (running) timer = setInterval(() => {
    if (index >= total - 1) { paused = true; syncAutoplay(); }
    else goTo(index + 1);
  }, 4000);
}
if (navEl) navEl.addEventListener('click', (event) => {
  if (!event.target.closest('button') || event.target.closest('#autoplay')) return;
  paused = true;
  syncAutoplay();
});
autoplay.addEventListener('click', () => {
  paused = !paused;
  syncAutoplay();
});
deck.addEventListener('focusin', (e) => {
  // Pause only for keyboard focus; :focus-visible on the focused element is
  // enough, no :has() guard (it throws where :has() is unsupported).
  if (e && e.target && e.target.matches && !e.target.matches(':focus-visible')) return;
  if (!focusPaused) { pausedBeforeFocus = paused; focusPaused = true; }
  paused = true;
  syncAutoplay();
});
deck.addEventListener('focusout', (e) => {
  if (!focusPaused) return;
  if (e && e.relatedTarget && deck.contains(e.relatedTarget)) return;
  focusPaused = false;
  paused = pausedBeforeFocus;
  syncAutoplay();
});
document.addEventListener('visibilitychange', syncAutoplay);
motion.addEventListener('change', syncAutoplay);
new IntersectionObserver(([entry]) => {
  visible = entry.intersectionRatio >= 0.5;
  syncAutoplay();
}, { threshold: 0.5 }).observe(deck);
syncAutoplay();
})();
