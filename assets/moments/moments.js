/*
  taste-skill moments.js — the scroll-in layer. Takes every direct child of each
  section's .wrap (except the intro hero) and tags it [data-reveal]; each block rises
  once as it enters the viewport, and blocks arriving together cascade in reading
  order (70ms apart, capped at 4). Adds .m-reveal to <html> only when the layer will
  actually animate: without the script, under reduced motion or without
  IntersectionObserver no tags are set and the page stands as written.
*/
const root = document.documentElement;
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const blocks = Array.from(document.querySelectorAll('main > section:not([data-enter]) .wrap > *'));

if (!reduced && 'IntersectionObserver' in window && blocks.length) {
  root.classList.add('m-reveal');
  const last = new Map();
  const io = new IntersectionObserver(entries => {
    const now = performance.now();
    entries.filter(e => e.isIntersecting).forEach(entry => {
      const el = entry.target;
      const group = el.closest('section') || el.parentElement;
      let st = last.get(group);
      if (!st || now - st.at > 120) st = { at: now, i: 0 };
      el.style.setProperty('--m-delay', `${Math.min(st.i, 4) * 70}ms`);
      el.classList.add('is-in');
      st.at = now;
      st.i += 1;
      last.set(group, st);
      io.unobserve(el);
    });
  }, { threshold: 0, rootMargin: '0px 0px -10% 0px' });
  blocks.forEach(b => { b.dataset.reveal = ''; io.observe(b); });
}
