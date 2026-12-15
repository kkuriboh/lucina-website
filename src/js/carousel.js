// Turns the screenshot strip into a carousel. Without this script it stays a plain scrollable strip.
for (const root of document.querySelectorAll('[data-carousel]')) {
  const track = root.querySelector('.shots');
  const items = [...track.children];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const arrow = (text, label) => Object.assign(document.createElement('button'), { type: 'button', className: 'nav', textContent: text, ariaLabel: label });
  const prev = arrow('‹', root.dataset.prev);
  const next = arrow('›', root.dataset.next);
  const dots = document.createElement('div');
  dots.className = 'dots';
  root.append(prev, next, dots);

  const step = () => items.length > 1 ? items[1].offsetLeft - items[0].offsetLeft : track.clientWidth;
  const max = () => track.scrollWidth - track.clientWidth;
  const positions = () => Math.max(1, Math.ceil((max() - 1) / step()) + 1);
  const atEnd = () => track.scrollLeft >= max() - 1;
  const current = () => atEnd() ? positions() - 1 : Math.round(track.scrollLeft / step());
  const go = (i) => track.scrollTo({ left: Math.min(i * step(), max()), behavior: reduced.matches ? 'auto' : 'smooth' });

  function sync() {
    const index = current();
    [...dots.children].forEach((dot, i) => i === index ? dot.setAttribute('aria-current', 'true') : dot.removeAttribute('aria-current'));
    prev.disabled = track.scrollLeft <= 1;
    next.disabled = atEnd();
  }
  function build() {
    dots.replaceChildren(...Array.from({ length: positions() }, (_, i) => {
      const dot = Object.assign(document.createElement('button'), { type: 'button', ariaLabel: root.dataset.dot.replace('{n}', i + 1) });
      dot.onclick = () => go(i);
      return dot;
    }));
    sync();
  }
  prev.onclick = () => go(current() - 1);
  next.onclick = () => go(current() + 1);
  track.addEventListener('scroll', sync, { passive: true });
  addEventListener('resize', build);
  build();
}
