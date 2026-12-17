// Site-wide motion: word reveals, scroll reveals, parallax, scrubbed text,
// growing images, counters and the services slider. All of it is skipped
// when the visitor prefers reduced motion (the `motion` class is not set).

const root = document.documentElement;
const motion = root.classList.contains('motion');
root.classList.add('motion-ready');

// 1. Reveal on enter (headings split into words, and [data-reveal] blocks).
const revealTargets = document.querySelectorAll<HTMLElement>('[data-split], [data-reveal]');
if (motion && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add('is-in');
          io.unobserve(e.target);
        }
      }
    },
    { rootMargin: '0px 0px -12% 0px', threshold: 0.12 },
  );
  revealTargets.forEach((el) => io.observe(el));
} else {
  revealTargets.forEach((el) => el.classList.add('is-in'));
}

// 2. Counters: count up from 0 the first time they are seen.
const counters = document.querySelectorAll<HTMLElement>('[data-count]');
const runCounter = (el: HTMLElement) => {
  const target = Number(el.dataset.count);
  if (!motion || !Number.isFinite(target)) return;
  const start = performance.now();
  const dur = 1600;
  const tick = (t: number) => {
    const p = Math.min(1, (t - start) / dur);
    const eased = 1 - Math.pow(1 - p, 4);
    el.textContent = String(Math.round(target * eased));
    if (p < 1) requestAnimationFrame(tick);
  };
  el.textContent = '0';
  requestAnimationFrame(tick);
};
if (counters.length && 'IntersectionObserver' in window) {
  const cio = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          runCounter(e.target as HTMLElement);
          cio.unobserve(e.target);
        }
      }
    },
    { threshold: 0.6 },
  );
  counters.forEach((c) => cio.observe(c));
}

// 3. Scroll-linked effects, batched in one rAF per frame.
const parallax = [...document.querySelectorAll<HTMLElement>('[data-parallax]')];
const scrubs = [...document.querySelectorAll<HTMLElement>('[data-scrub]')].map((el) => ({ el, words: [...el.querySelectorAll<HTMLElement>('.w')] }));
const growers = [...document.querySelectorAll<HTMLElement>('[data-grow]')];
const header = document.querySelector<HTMLElement>('.site-header');

const progress = (el: Element, start = 1, end = 0) => {
  // 0 when the element's top hits `start` * viewport height, 1 when it hits `end` * viewport height.
  const r = el.getBoundingClientRect();
  const vh = window.innerHeight;
  const p = (start * vh - r.top) / ((start - end) * vh);
  return Math.min(1, Math.max(0, p));
};

let ticking = false;
const update = () => {
  ticking = false;
  header?.classList.toggle('is-scrolled', window.scrollY > 8);
  if (!motion) return;
  for (const el of parallax) {
    const speed = Number(el.dataset.parallax) || 0.1;
    const r = el.getBoundingClientRect();
    const vh = window.innerHeight;
    // Distance of the element's centre from the viewport centre, clamped to one screen.
    const center = Math.max(-vh, Math.min(vh, r.top + r.height / 2 - vh / 2));
    const max = Number(el.dataset.max) || 48;
    const y = Math.max(-max, Math.min(max, -center * speed));
    el.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
  }
  for (const { el, words } of scrubs) {
    const p = progress(el, 0.85, 0.35);
    const lit = Math.round(p * words.length);
    words.forEach((w, i) => w.classList.toggle('on', i < lit));
  }
  for (const el of growers) {
    const p = progress(el, 1, 0.3);
    el.style.setProperty('--grow', p.toFixed(3));
  }
};
const onScroll = () => {
  if (!ticking) {
    ticking = true;
    requestAnimationFrame(update);
  }
};
window.addEventListener('scroll', onScroll, { passive: true });
window.addEventListener('resize', onScroll, { passive: true });
update();

// 4. Sliders: previous / next buttons scroll the track by one card.
document.querySelectorAll<HTMLElement>('[data-slider]').forEach((slider) => {
  const track = slider.querySelector<HTMLElement>('[data-track]');
  const prev = slider.querySelector<HTMLButtonElement>('[data-prev]');
  const next = slider.querySelector<HTMLButtonElement>('[data-next]');
  if (!track) return;
  const step = () => (track.firstElementChild as HTMLElement | null)?.getBoundingClientRect().width ?? 320;
  const sync = () => {
    if (prev) prev.disabled = track.scrollLeft <= 4;
    if (next) next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
  };
  prev?.addEventListener('click', () => track.scrollBy({ left: -step() - 16, behavior: motion ? 'smooth' : 'auto' }));
  next?.addEventListener('click', () => track.scrollBy({ left: step() + 16, behavior: motion ? 'smooth' : 'auto' }));
  track.addEventListener('scroll', sync, { passive: true });
  sync();
});
