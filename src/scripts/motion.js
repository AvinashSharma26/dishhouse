import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;

// split headings into masked words
document.querySelectorAll('[data-split]').forEach((el) => {
  const walk = (node) => {
    [...node.childNodes].forEach((n) => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) return frag.append(part);
          const w = document.createElement('span');
          w.className = 'w';
          const i = document.createElement('span');
          i.className = 'wi';
          i.textContent = part;
          w.append(i);
          frag.append(w);
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1 && n.tagName !== 'BR') walk(n);
    });
  };
  walk(el);
});

if (!reduce) {
  const lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 1 });
  window.__lenis = lenis;
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  document.querySelectorAll('a[href^="#"]').forEach((a) =>
    a.addEventListener('click', (e) => {
      const t = document.querySelector(a.getAttribute('href'));
      if (t) { e.preventDefault(); lenis.scrollTo(t, { offset: -90 }); }
    })
  );

  document.querySelectorAll('[data-split]').forEach((el) => {
    gsap.from(el.querySelectorAll('.wi'), {
      yPercent: 115, rotate: 4, duration: 1.15, ease: 'expo.out', stagger: 0.055,
      scrollTrigger: { trigger: el, start: 'top 88%' },
    });
  });

  gsap.utils.toArray('[data-reveal]').forEach((el) => {
    gsap.from(el, {
      y: 46, opacity: 0, duration: 1.2, ease: 'expo.out', delay: +el.dataset.reveal || 0,
      scrollTrigger: { trigger: el, start: 'top 90%' },
    });
  });

  gsap.utils.toArray('[data-stagger]').forEach((el) => {
    gsap.from(el.children, {
      y: 60, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: 0.08,
      scrollTrigger: { trigger: el, start: 'top 88%' },
    });
  });

  gsap.utils.toArray('[data-parallax]').forEach((el) => {
    gsap.to(el, {
      yPercent: +el.dataset.parallax || -15, ease: 'none',
      scrollTrigger: { trigger: el.closest('section') || el, start: 'top bottom', end: 'bottom top', scrub: true },
    });
  });

  gsap.utils.toArray('[data-spin]').forEach((el) => {
    gsap.to(el, {
      rotate: +el.dataset.spin || 90, ease: 'none',
      scrollTrigger: { trigger: el.closest('section') || el, start: 'top bottom', end: 'bottom top', scrub: true },
    });
  });

  // clip-reveal for images
  gsap.utils.toArray('[data-clip]').forEach((el) => {
    gsap.fromTo(el, { clipPath: 'inset(18% 12% 18% 12% round 28px)' }, {
      clipPath: 'inset(0% 0% 0% 0% round 28px)', ease: 'none',
      scrollTrigger: { trigger: el, start: 'top 95%', end: 'top 35%', scrub: true },
    });
  });

  // horizontal pinned track
  const mm = gsap.matchMedia();
  mm.add('(min-width: 901px)', () => {
    document.querySelectorAll('[data-hscroll]').forEach((sec) => {
      const track = sec.querySelector('[data-track]');
      const dist = () => track.scrollWidth - innerWidth + 80;
      gsap.to(track, {
        x: () => -dist(), ease: 'none',
        scrollTrigger: { trigger: sec, start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 0.6, invalidateOnRefresh: true },
      });
    });
  });

  // marquee speed reacts to scroll velocity
  document.querySelectorAll('[data-marquee]').forEach((m) => {
    const inner = m.firstElementChild;
    let x = 0, speed = 0.6;
    lenis.on('scroll', ({ velocity }) => { speed = 0.6 + Math.min(Math.abs(velocity) * 0.25, 6); });
    gsap.ticker.add(() => {
      x -= speed; speed += (0.6 - speed) * 0.05;
      const w = inner.scrollWidth / 2;
      if (-x > w) x += w;
      inner.style.transform = `translate3d(${x}px,0,0)`;
    });
  });
}

// counters
document.querySelectorAll('[data-count]').forEach((el) => {
  const end = +el.dataset.count;
  if (reduce) return (el.textContent = end);
  const o = { v: 0 };
  ScrollTrigger.create({
    trigger: el, start: 'top 92%', once: true,
    onEnter: () => gsap.to(o, { v: end, duration: 1.8, ease: 'power3.out', onUpdate: () => (el.textContent = Math.round(o.v)) }),
  });
});

// 3D tilt + glare on cards
if (fine && !reduce) {
  document.querySelectorAll('.tilt').forEach((c) => {
    c.addEventListener('pointermove', (e) => {
      const r = c.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
      c.style.transform = `perspective(900px) rotateX(${-py * 7}deg) rotateY(${px * 9}deg) translateZ(0)`;
      c.style.setProperty('--gx', `${(px + 0.5) * 100}%`);
      c.style.setProperty('--gy', `${(py + 0.5) * 100}%`);
    });
    c.addEventListener('pointerleave', () => (c.style.transform = ''));
  });
  document.querySelectorAll('.btn, .mag').forEach((b) => {
    b.addEventListener('pointermove', (e) => {
      const r = b.getBoundingClientRect();
      b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.18}px, ${(e.clientY - r.top - r.height / 2) * 0.28}px)`;
    });
    b.addEventListener('pointerleave', () => (b.style.transform = ''));
  });
}

addEventListener('load', () => ScrollTrigger.refresh());
document.documentElement.classList.add('ready');
