import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
document.documentElement.classList.add('js');

/* ---------- size the wordmark to a share of the column width (--fit) ---------- */
function fitWordmark() {
  const el = document.querySelector('[data-wordmark]');
  if (!el) return;
  const avail = el.parentElement.clientWidth -
    parseFloat(getComputedStyle(el.parentElement).paddingLeft) * 2;
  el.style.fontSize = '100px';
  el.style.width = 'max-content';
  const textW = el.getBoundingClientRect().width;
  el.style.width = '';
  const fit = parseFloat(getComputedStyle(el).getPropertyValue('--fit')) || 0.98;
  el.style.fontSize = `${(100 * avail) / textW * fit}px`;
}
fitWordmark();
document.fonts?.ready.then(fitWordmark);
window.addEventListener('resize', fitWordmark);

/* ---------- smooth scroll ---------- */
let lenis = null;
if (!reduced) {
  lenis = new Lenis({ duration: 1.15, smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
}

document.querySelectorAll('[data-to-top]').forEach((b) =>
  b.addEventListener('click', () => (lenis ? lenis.scrollTo(0, { duration: 1.6 }) : window.scrollTo({ top: 0, behavior: 'smooth' })))
);

/* ---------- wordmark: split into letters that rise in ---------- */
function wordmarkIn() {
  const mark = document.querySelector('[data-wordmark]');
  if (!mark) return null;
  mark.setAttribute('aria-label', mark.textContent);
  mark.innerHTML = [...mark.textContent]
    .map((c) => `<span style="display:inline-block" aria-hidden="true">${c}</span>`)
    .join('');
  return gsap.fromTo(mark.children,
    { yPercent: reduced ? 0 : 40, opacity: 0 },
    { yPercent: 0, opacity: 1, duration: 1.1, ease: 'power3.out', stagger: 0.035 });
}

/* ---------- scroll animations ---------- */
function scrollAnimations() {
  if (reduced) {
    gsap.to('[data-reveal]', { opacity: 1, duration: 0.9, ease: 'power2.out' });
    return;
  }

  // text + images fade up from 45px, staggered per group
  ScrollTrigger.batch('[data-reveal]', {
    start: 'top 92%',
    once: true,
    onEnter: (els) =>
      gsap.fromTo(els, { y: 45, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out', stagger: 0.09 }),
  });

  // divider lines draw left → right
  gsap.utils.toArray('[data-line]').forEach((line) =>
    gsap.fromTo(line, { scaleX: 0 }, {
      scaleX: 1, duration: 1.3, ease: 'power3.inOut',
      scrollTrigger: { trigger: line, start: 'top 95%', once: true },
    })
  );

  // eye emblem: slow parallax + slight rotation while scrolling
  document.querySelectorAll('[data-parallax]').forEach((img) =>
    gsap.fromTo(img, { yPercent: 12, rotate: -4 }, {
      yPercent: -12, rotate: 4, ease: 'none',
      scrollTrigger: { trigger: img, start: 'top bottom', end: 'bottom top', scrub: true },
    })
  );
}

/* ---------- intro (every home page load): logo in, logo out, wordmark, rest of site ----------
   With reduced motion it still plays, as fades only (no scaling or sliding). */
const loader = document.querySelector('.loader');

// Lag smoothing stays on during the intro so a slow phone can't skip it; Lenis needs it off after.
function startScroll() {
  if (!lenis) return;
  gsap.ticker.lagSmoothing(0);
  lenis.start();
}

async function intro() {
  const logo = loader.querySelector('.loader-mark');
  const rest = ['.glyph-bg', '.site-header', '.eye-section'];
  lenis?.stop();
  gsap.set(rest, { opacity: 0 });
  // wait for the logo so it never pops in half-loaded, but don't hold the site up for it
  await Promise.race([logo.decode().catch(() => {}), new Promise((r) => setTimeout(r, 1500))]);

  // opened in a background tab: hold the intro until someone is looking
  if (document.hidden) {
    await new Promise((r) => document.addEventListener('visibilitychange', r, { once: true }));
  }

  gsap.timeline({ id: 'intro' })
    .fromTo(logo, { opacity: 0, scale: reduced ? 1 : 0.94 }, { opacity: 1, scale: 1, duration: 0.9, ease: 'power2.out' }, 0.15)
    .to(logo, { opacity: 0, duration: 0.6, ease: 'power2.inOut' }, '+=0.35')
    .set(loader, { display: 'none' })
    .add(wordmarkIn())
    .add('rest', '-=0.75')
    .add(() => { scrollAnimations(); startScroll(); }, 'rest')
    .to(rest, { opacity: 1, duration: 1.1, ease: 'power2.out', clearProps: 'opacity' }, 'rest');
}

if (loader) {
  intro();
} else {
  scrollAnimations();
  startScroll();
}
