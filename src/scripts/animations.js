import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
document.documentElement.classList.add('js');

/* ---------- fit the giant wordmark to the column width ---------- */
function fitWordmark() {
  const el = document.querySelector('[data-wordmark]');
  if (!el) return;
  const avail = el.parentElement.clientWidth -
    parseFloat(getComputedStyle(el.parentElement).paddingLeft) * 2;
  el.style.fontSize = '100px';
  el.style.width = 'max-content';
  const textW = el.getBoundingClientRect().width;
  el.style.width = '';
  el.style.fontSize = `${(100 * avail) / textW * 0.98}px`;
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
  gsap.ticker.lagSmoothing(0);
}

document.querySelectorAll('[data-to-top]').forEach((b) =>
  b.addEventListener('click', () => (lenis ? lenis.scrollTo(0, { duration: 1.6 }) : window.scrollTo({ top: 0, behavior: 'smooth' })))
);

/* ---------- scroll animations ---------- */
function scrollAnimations() {
  if (reduced) {
    gsap.set('[data-reveal]', { opacity: 1 });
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

  // wordmark: letters rise in when scrolled into view
  const mark = document.querySelector('[data-wordmark]');
  if (mark && !mark.dataset.split) {
    mark.dataset.split = '1';
    mark.setAttribute('aria-label', mark.textContent);
    mark.innerHTML = [...mark.textContent]
      .map((c) => `<span style="display:inline-block" aria-hidden="true">${c}</span>`)
      .join('');
    gsap.from(mark.children, {
      yPercent: 60, opacity: 0, duration: 1, ease: 'power4.out', stagger: 0.035,
      scrollTrigger: { trigger: mark, start: 'top 90%', once: true },
    });
  }

  // eye emblem: slow parallax + slight rotation while scrolling
  document.querySelectorAll('[data-parallax]').forEach((img) =>
    gsap.fromTo(img, { yPercent: 12, rotate: -4 }, {
      yPercent: -12, rotate: 4, ease: 'none',
      scrollTrigger: { trigger: img, start: 'top bottom', end: 'bottom top', scrub: true },
    })
  );
}

/* ---------- intro loader (plays on every home page load) ---------- */
const loader = document.querySelector('.loader');

if (loader && !reduced) {
  lenis?.stop();
  gsap.timeline({
    defaults: { ease: 'power3.inOut' },
    onComplete: () => {
      loader.classList.add('done');
      lenis?.start();
    },
  })
    .to('.loader-line', { scaleX: 1, duration: 0.9 })
    .to('.loader-bar', { x: '100%', duration: 1.1, ease: 'power2.inOut' }, 0.2)
    .fromTo('.loader-mark', { opacity: 0, scale: 0.6, y: 40 }, { opacity: 1, scale: 1, y: 0, duration: 1, ease: 'power3.out' }, 0.7)
    .to('.loader-mark', { y: -60, opacity: 0, duration: 0.6, ease: 'power2.in' }, '+=0.25')
    .to(loader, { clipPath: 'inset(0 0 100% 0)', duration: 0.8, ease: 'power4.inOut' }, '-=0.2')
    .add(scrollAnimations, '-=0.45');
} else {
  loader?.classList.add('done');
  scrollAnimations();
}
