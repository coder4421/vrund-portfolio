const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const source = fs.readFileSync('assets/key-points-deck.js', 'utf8');

// The deck no longer generates slides: it enhances the static sections in
// artifacts/key-concepts.html. Use those when the HTML agent has landed all
// 11; until then fall back to a contract-shaped fixture with the same titles,
// images and step-lists.
const html = fs.readFileSync('artifacts/key-concepts.html', 'utf8');
const staticSlides = [...html.matchAll(/<section[^>]*class="[^"]*\bkpd-slide\b[^"]*"[^>]*>([\s\S]*?)<\/section>/g)].map((m) => m[1]);
const FALLBACK = [
  '<h4>Key Concepts</h4><p>Neural networks \u00b7 Learning with AI \u00b7 Leading change \u00b7 Showing the work</p>',
  '<h4>Artificial Neural Networks \u2014 how they learn</h4><img src="key-points-ann.png" alt="Three-layer neural network">',
  '<h4>Convolutional Networks \u2014 built for images</h4><ol class="kpd-diagram-steps"><li>Image</li></ol>',
  '<h4>Recurrent Networks \u2014 memory for sequences</h4><img src="key-points-rnn.png" alt="Unrolled recurrent network">',
  '<h4>Generative Adversarial Networks \u2014 two nets, one game</h4><img src="key-points-gan.png" alt="GAN">',
  '<h4>Activation functions \u2014 the non-linearity</h4><img src="key-points-activations.png" alt="Activation curves"><figcaption>Horizontal axis: weighted sum plus bias.</figcaption>',
  '<h4>Synthetic data &amp; deepfakes \u2014 same tech, two edges</h4><img src="key-points-ethics.png" alt="Synthetic data uses">',
  '<h4>Learning with AI \u2014 plausible is not verified</h4><img src="key-points-fit_danger.png" alt="Good Fit vs Danger Zone">',
  '<h4>Leading change \u2014 communication first</h4><img src="key-points-overlap.png" alt="Venn diagram">',
  '<h4>Artifacts \u2014 chosen and customized per audience</h4><ol class="kpd-diagram-steps"><li>Recruiters</li></ol>',
  '<h4>Build the models. Learn with AI. Lead the change. Show the work.</h4><p>Four portfolio entries, each presented with its evidence and context.</p>',
];
const slideHTML = staticSlides.length === 11 ? staticSlides : FALLBACK;
console.log(`Deck fixture: ${staticSlides.length === 11 ? 'static HTML' : 'fallback (static HTML not yet landed)'}, 11 slides.`);
assert.equal(slideHTML.length, 11);

// The rewrite removed the SLIDES array, the "Key Points" title and esc().
assert.doesNotMatch(source, /SLIDES/);
assert.doesNotMatch(source, /Key Points/);
assert.doesNotMatch(source, /function esc/);
assert.match(source, /kpd-enhanced/);

function makeClassList() {
  const set = new Set();
  return {
    toggle: (name, force) => { if (force) set.add(name); else set.delete(name); },
    contains: (name) => set.has(name),
  };
}
const slides = slideHTML.map((innerHTML) => {
  const title = (innerHTML.match(/<h4>([^<]*)<\/h4>/) || ['', ''])[1];
  return {
    innerHTML,
    hidden: false,
    classList: makeClassList(),
    querySelector: (sel) => (sel === 'h4' ? { textContent: title } : null),
  };
});
const elements = Object.fromEntries(['slide', 'dots', 'counter', 'progress', 'prev', 'next'].map((id) => [id, {
  style: {}, events: {}, attributes: {},
  addEventListener(name, handler) { this.events[name] = handler; },
  setAttribute(name, value) { this.attributes[name] = value; },
}]));
elements.slide.querySelectorAll = () => slides;
const buttons = Array.from({ length: 11 }, (_, i) => ({
  dataset: { i: String(i) }, attributes: {},
  classList: makeClassList(),
  setAttribute(name, value) { this.attributes[name] = value; },
  removeAttribute(name) { delete this.attributes[name]; },
}));
elements.dots.querySelectorAll = () => buttons;
const enhanced = [];
const deck = {
  events: {},
  classList: { add: (name) => enhanced.push(name) },
  querySelector: (selector) => elements[selector.slice(1)],
  addEventListener(name, handler) { this.events[name] = handler; },
  contains: () => false,
};
vm.runInNewContext(source, { document: { getElementById: () => deck } });
assert.deepEqual(enhanced, ['kpd-enhanced']);
assert.equal(elements.slide.attributes['aria-live'], 'polite');
assert.equal(elements.counter.textContent, '1 / 11');
assert.equal(elements.prev.disabled, true);
assert.equal(slides[0].hidden, false);
assert.equal(slides[0].classList.contains('kpd-active'), true);
assert.equal(slides[1].hidden, true);
const images = new Set();
let stepLists = 0;
for (let i = 1; i <= 11; i++) {
  assert.equal(elements.counter.textContent, `${i} / 11`);
  const current = slides[i - 1];
  assert.equal(current.hidden, false);
  assert.equal(current.classList.contains('kpd-active'), true);
  for (const match of current.innerHTML.matchAll(/src="([^"]+)"/g)) {
    assert.ok(fs.existsSync(`assets/${match[1]}`), `Missing diagram: ${match[1]}`);
    images.add(match[1]);
  }
  stepLists += (current.innerHTML.match(/kpd-diagram-steps/g) || []).length;
  if (i < 11) elements.next.events.click();
}
assert.equal(images.size + stepLists, 9, '9 diagrams: raster images + HTML step-lists');
assert.match(slides[10].innerHTML, /Four portfolio entries/);
assert.equal(elements.next.disabled, true);
assert.match(slides[5].innerHTML, /key-points-activations.png/);
assert.match(slides[5].innerHTML, /<figcaption>Horizontal axis:/);
elements.dots.events.click({ target: { closest: () => buttons[5] } });
assert.equal(elements.counter.textContent, '6 / 11');
assert.equal(buttons[5].attributes['aria-current'], 'true');
assert.equal(buttons[4].attributes['aria-current'], undefined);
let prevented = 0;
const key = (value, onButton = false, ctrlKey = false) => deck.events.keydown({
  key: value, ctrlKey, target: { closest: () => (onButton ? buttons[5] : null) },
  preventDefault: () => prevented++,
});
key(' ', true);
key('ArrowRight', false, true);
assert.equal(elements.counter.textContent, '6 / 11');
assert.equal(prevented, 0);
key('ArrowRight');
assert.equal(elements.counter.textContent, '7 / 11');
key('Home');
assert.equal(elements.counter.textContent, '1 / 11');
// Clamped at the ends now: ArrowLeft on slide 1 stays, ArrowRight on 11 stays.
key('ArrowLeft');
assert.equal(elements.counter.textContent, '1 / 11');
key('End');
assert.equal(elements.counter.textContent, '11 / 11');
key('ArrowRight');
assert.equal(elements.counter.textContent, '11 / 11');
assert.equal(prevented, 5);
// Absent deck: no throw.
vm.runInNewContext(source, { document: { getElementById: () => null } });
// Missing sub-element: early return, no throw.
const partialDeck = { ...deck, querySelector: (selector) => (selector === '#counter' ? undefined : elements[selector.slice(1)]) };
vm.runInNewContext(source, { document: { getElementById: () => partialDeck } });
const motion = { matches: false, addEventListener(_, handler) { this.change = handler; } };
let observer, tick;
elements.autoplay = { events: {}, addEventListener: elements.prev.addEventListener };
elements.nav = { events: {}, addEventListener: elements.prev.addEventListener };
vm.runInNewContext(source, {
  document: { getElementById: () => deck, addEventListener() {}, hidden: false },
  window: { IntersectionObserver: true },
  matchMedia: () => motion,
  IntersectionObserver: class {
    constructor(callback) { observer = callback; }
    observe(target) { assert.equal(target, deck); }
  },
  clearInterval() { tick = undefined; },
  setInterval(callback, duration) {
    assert.equal(duration, 4000);
    tick = callback;
    return 1;
  },
});
assert.equal(tick, undefined);
observer([{ intersectionRatio: 1 }]);
assert.equal(tick, undefined);
assert.equal(elements.autoplay.textContent, 'Play slides');
elements.autoplay.events.click();
tick();
assert.equal(elements.counter.textContent, '2 / 11');
elements.autoplay.events.click();
assert.equal(tick, undefined);
elements.autoplay.events.click();
assert.equal(typeof tick, 'function');
elements.nav.events.click({ target: { closest: (selector) => selector === 'button' } });
assert.equal(tick, undefined);
elements.autoplay.events.click();
deck.matches = () => true;
deck.events.focusin();
assert.equal(tick, undefined);
// Focus leaving the deck resumes autoplay if it was playing before focusin.
deck.events.focusout({ relatedTarget: null });
assert.equal(typeof tick, 'function');
observer([{ intersectionRatio: 0 }]);
assert.equal(tick, undefined);
observer([{ intersectionRatio: 1 }]);
motion.matches = true;
motion.change();
assert.equal(tick, undefined);
assert.equal(elements.autoplay.hidden, true);
console.log('All 11 slides, 9 diagrams (raster images + HTML step-lists), navigation, clamped keys, focus-safe keys, focusout resume, and absent-deck/missing-element checks passed.');
