'use strict';

for (const screenshotControls of document.querySelectorAll('[data-screenshot-controls]')) {
  const id = screenshotControls.querySelector('[data-screenshot-prev]')?.getAttribute('aria-controls');
  const screenshotTrack = id && document.getElementById(id);
  if (!screenshotTrack) continue;
  const previous = screenshotControls.querySelector('[data-screenshot-prev]');
  const next = screenshotControls.querySelector('[data-screenshot-next]');
  const cards = Array.from(screenshotTrack.children);
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const tolerance = 2;
  let requested = null;
  let settled;

  const end = () => Math.max(0, screenshotTrack.scrollWidth - screenshotTrack.clientWidth);

  function update() {
    const right = end();
    screenshotControls.hidden = right <= tolerance;
    previous.setAttribute('aria-disabled', String(screenshotTrack.scrollLeft <= tolerance));
    next.setAttribute('aria-disabled', String(screenshotTrack.scrollLeft >= right - tolerance));
  }

  function go(where) {
    const right = end();
    if (right <= tolerance || !cards.length) return false;
    const left = screenshotTrack.scrollLeft;
    const now = requested ?? left;
    const origin = cards[0].getBoundingClientRect().left;
    const points = cards.map(card => Math.min(right, card.getBoundingClientRect().left - origin));
    const target = where === 'first' ? 0
      : where === 'last' ? right
      : where === 'next' ? points.find(point => point > now + tolerance) ?? right
      : points.slice().reverse().find(point => point < now - tolerance) ?? 0;
    requested = target;
    clearTimeout(settled);
    settled = setTimeout(() => { requested = null; }, 450);
    screenshotTrack.scrollTo({left: target, behavior: reducedMotion.matches ? 'instant' : 'smooth'});
    return true;
  }

  previous.addEventListener('click', () => go('previous'));
  next.addEventListener('click', () => go('next'));
  screenshotTrack.addEventListener('keydown', event => {
    if (event.target !== screenshotTrack || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const target = { ArrowLeft: 'previous', ArrowRight: 'next', Home: 'first', End: 'last' }[event.key];
    if (target && go(target)) event.preventDefault();
  });
  screenshotTrack.addEventListener('scroll', () => {
    if (requested !== null && Math.abs(screenshotTrack.scrollLeft - requested) <= tolerance) requested = null;
    update();
  }, {passive: true});
  for (const type of ['pointerdown', 'wheel']) {
    screenshotTrack.addEventListener(type, () => { requested = null; }, {passive: true});
  }
  if ('ResizeObserver' in window) new ResizeObserver(update).observe(screenshotTrack);
  else window.addEventListener('resize', update, {passive: true});
  update();
}

