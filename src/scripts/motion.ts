import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

let lenisInstance: Lenis | null = null;
let tickerCallback: ((time: number) => void) | null = null;
let scrollHandler: (() => void) | null = null;
let cleanupFns: Array<() => void> = [];

function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function isTouchDevice(): boolean {
  return window.matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window;
}

function markRevealed(el: Element): void {
  el.classList.add('is-revealed');
}

export function cleanupMotion(): void {
  cleanupFns.forEach((fn) => fn());
  cleanupFns = [];

  if (scrollHandler) {
    window.removeEventListener('scroll', scrollHandler);
    scrollHandler = null;
  }

  if (tickerCallback) {
    gsap.ticker.remove(tickerCallback);
    tickerCallback = null;
  }

  if (lenisInstance) {
    lenisInstance.destroy();
    lenisInstance = null;
  }

  ScrollTrigger.getAll().forEach((st) => st.kill());
  gsap.killTweensOf('*');
}

export function initMotion(): void {
  cleanupMotion();
  const reduced = prefersReducedMotion();

  // 1. Lenis smooth scroll (disabled on touch devices & reduced motion)
  if (!reduced && !isTouchDevice()) {
    lenisInstance = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
    });
    lenisInstance.on('scroll', ScrollTrigger.update);
    tickerCallback = (time: number) => {
      lenisInstance?.raf(time * 1000);
    };
    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);
  }

  // 2. Header scroll state (transparent on hero -> paper after 80px; hide on scroll down, show on scroll up)
  const header = document.querySelector<HTMLElement>('[data-site-header]');
  if (header) {
    let lastY = window.scrollY;
    const isOverHero = header.dataset.overHero === 'true';

    const updateHeader = () => {
      const y = window.scrollY;
      if (isOverHero) {
        header.classList.toggle('is-scrolled', y > 80);
      } else {
        header.classList.add('is-scrolled');
      }

      if (y > 140 && y > lastY + 4 && !document.body.classList.contains('menu-open')) {
        header.classList.add('is-hidden');
      } else if (y < lastY - 4 || y <= 80) {
        header.classList.remove('is-hidden');
      }
      lastY = y;
    };

    updateHeader();
    scrollHandler = updateHeader;
    window.addEventListener('scroll', scrollHandler, { passive: true });
  }

  // 3. Sticky enquiry banner stays position: fixed and smoothly fades/slides out when footer enters (zero layout jump)
  const stickyBanner = document.querySelector<HTMLElement>('[data-sticky-banner]');
  const footer = document.querySelector<HTMLElement>('[data-site-footer]');
  if (stickyBanner && footer) {
    ScrollTrigger.create({
      trigger: footer,
      start: 'top bottom',
      toggleClass: { targets: stickyBanner, className: 'is-hidden-at-footer' },
    });
  }

  // 4. Collection-highlight hover swap (works in both normal & reduced motion)
  initCollectionHighlights(reduced);

  if (reduced) {
    document.querySelectorAll('[data-reveal], [data-clip-reveal], [data-hero-enter]').forEach((el) => {
      markRevealed(el);
    });
    gsap.set('[data-reveal], [data-hero-enter]', { opacity: 1, y: 0, clearProps: 'transform,opacity' });
    gsap.set('[data-clip-reveal]', { clipPath: 'none', clearProps: 'clipPath' });
    gsap.set('[data-clip-reveal] img', { scale: 1, clearProps: 'transform' });
    window.dispatchEvent(new CustomEvent('concorde:hero-landed'));
    return;
  }

  // 5. Page load header + hero entrance
  if (header) {
    gsap.fromTo(header, { opacity: 0 }, { opacity: 1, duration: 0.6, ease: 'power2.out', clearProps: 'opacity' });
  }

  const heroItems = document.querySelectorAll<HTMLElement>('[data-hero-enter]');
  if (heroItems.length) {
    gsap.fromTo(
      heroItems,
      { opacity: 0, y: 24 },
      {
        opacity: 1,
        y: 0,
        duration: 0.85,
        stagger: 0.08,
        ease: 'power3.out',
        onComplete: () => {
          heroItems.forEach(markRevealed);
          gsap.set(heroItems, { clearProps: 'transform,opacity' });
          window.dispatchEvent(new CustomEvent('concorde:hero-landed'));
        },
      }
    );
  } else {
    window.dispatchEvent(new CustomEvent('concorde:hero-landed'));
  }

  // 6. Scroll reveals — heading -> text -> image, rising 24px, stagger 0.08s
  // Always mark .is-revealed BEFORE clearing inline GSAP props so CSS never re-hides them.
  document.querySelectorAll<HTMLElement>('[data-reveal-group]').forEach((group) => {
    const targets = Array.from(group.querySelectorAll<HTMLElement>('[data-reveal]'));
    if (!targets.length) return;

    const finish = () => {
      targets.forEach(markRevealed);
      gsap.set(targets, { clearProps: 'transform,opacity' });
    };

    gsap.to(targets, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      stagger: 0.08,
      ease: 'power3.out',
      onComplete: finish,
      scrollTrigger: {
        trigger: group,
        start: 'top 88%',
        once: true,
      },
    });
  });

  // Standalone reveals outside groups
  document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
    if (el.closest('[data-reveal-group]')) return;
    gsap.to(el, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: 'power3.out',
      onComplete: () => {
        markRevealed(el);
        gsap.set(el, { clearProps: 'transform,opacity' });
      },
      scrollTrigger: {
        trigger: el,
        start: 'top 88%',
        once: true,
      },
    });
  });

  // 7. Clip-path image reveals (1.1s expo.out + inner img scale 1.08 -> 1)
  document.querySelectorAll<HTMLElement>('[data-clip-reveal]').forEach((frame) => {
    const img = frame.querySelector('img');
    const finish = () => {
      markRevealed(frame);
      gsap.set(frame, { clearProps: 'clipPath' });
      if (img && !frame.hasAttribute('data-parallax')) {
        gsap.set(img, { clearProps: 'transform' });
      }
    };

    const tl = gsap.timeline({
      onComplete: finish,
      scrollTrigger: {
        trigger: frame,
        start: 'top 90%',
        once: true,
      },
    });
    tl.to(frame, {
      clipPath: 'inset(0% 0% 0% 0%)',
      duration: 1.05,
      ease: 'expo.out',
    });
    if (img) {
      tl.to(
        img,
        {
          scale: frame.hasAttribute('data-parallax') ? 1.12 : 1,
          duration: 1.05,
          ease: 'expo.out',
        },
        0
      );
    }
  });

  // 8. Parallax on split-screen photos (oversized by scale 1.12 so y ±6% never exposes empty bands)
  document.querySelectorAll<HTMLElement>('[data-parallax]').forEach((el) => {
    const target = el.querySelector('img');
    if (!target) return;
    gsap.fromTo(
      target,
      { yPercent: -6, scale: 1.12 },
      {
        yPercent: 6,
        scale: 1.12,
        ease: 'none',
        scrollTrigger: {
          trigger: el,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      }
    );
  });

  // 9. Refresh ScrollTrigger whenever late-loading images finish decoding
  let refreshTimer: number | null = null;
  const scheduleRefresh = () => {
    if (refreshTimer) window.clearTimeout(refreshTimer);
    refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 120);
  };

  document.querySelectorAll<HTMLImageElement>('img').forEach((img) => {
    if (!img.complete) {
      img.addEventListener('load', scheduleRefresh, { once: true });
      cleanupFns.push(() => img.removeEventListener('load', scheduleRefresh));
    }
  });

  const onWindowLoad = () => ScrollTrigger.refresh();
  window.addEventListener('load', onWindowLoad, { once: true });
  cleanupFns.push(() => {
    window.removeEventListener('load', onWindowLoad);
    if (refreshTimer) window.clearTimeout(refreshTimer);
  });

  ScrollTrigger.refresh();
}

function initCollectionHighlights(reduced: boolean): void {
  document.querySelectorAll<HTMLElement>('[data-collection-highlight]').forEach((section) => {
    const mainImg = section.querySelector<HTMLImageElement>('[data-ch-main-img]');
    const overlay = section.querySelector<HTMLElement>('[data-ch-overlay]');
    const caption = section.querySelector<HTMLElement>('[data-ch-caption]');
    const titleEl = section.querySelector<HTMLElement>('[data-ch-title]');
    const linkEl = section.querySelector<HTMLAnchorElement>('[data-ch-link]');
    const thumbs = section.querySelectorAll<HTMLElement>('[data-ch-thumb]');

    if (!mainImg || !overlay || !caption || !titleEl || !linkEl || !thumbs.length) return;

    let activeIndex = 0;
    let swapTl: gsap.core.Timeline | null = null;

    const preloaded = new Set<string>();
    const preloadAll = () => {
      thumbs.forEach((thumb) => {
        const src = thumb.dataset.bigSrc;
        if (src && !preloaded.has(src)) {
          preloaded.add(src);
          const img = new Image();
          img.src = src;
        }
      });
    };

    const swapTo = (thumb: HTMLElement, idx: number) => {
      if (idx === activeIndex) return;
      activeIndex = idx;

      thumbs.forEach((t, i) => t.classList.toggle('is-active', i === idx));

      const nextSrc = thumb.dataset.bigSrc || '';
      const nextAlt = thumb.dataset.bigAlt || '';
      const nextTitle = thumb.dataset.title || '';
      const nextHref = thumb.dataset.href || '#';

      if (reduced) {
        if (nextSrc) mainImg.src = nextSrc;
        mainImg.alt = nextAlt;
        titleEl.textContent = nextTitle;
        linkEl.href = nextHref;
        return;
      }

      if (swapTl) swapTl.kill();
      swapTl = gsap.timeline();
      swapTl
        .to(overlay, { opacity: 0.8, duration: 0.2, ease: 'power2.in' }, 0)
        .to(caption, { opacity: 0, y: 25, duration: 0.2, ease: 'power2.in' }, 0)
        .add(() => {
          if (nextSrc) {
            mainImg.src = nextSrc;
            mainImg.removeAttribute('srcset');
          }
          mainImg.alt = nextAlt;
          titleEl.textContent = nextTitle;
          linkEl.href = nextHref;
        })
        .to(overlay, { opacity: 0, duration: 0.2, ease: 'power2.out' })
        .fromTo(
          caption,
          { opacity: 0, y: 25 },
          { opacity: 1, y: 0, duration: 0.28, ease: 'power3.out' },
          '-=0.16'
        );
    };

    thumbs.forEach((thumb, idx) => {
      const onEnter = () => {
        preloadAll();
        swapTo(thumb, idx);
      };
      const onFocus = () => {
        preloadAll();
        swapTo(thumb, idx);
      };
      thumb.addEventListener('mouseenter', onEnter);
      thumb.addEventListener('focus', onFocus);
      cleanupFns.push(() => {
        thumb.removeEventListener('mouseenter', onEnter);
        thumb.removeEventListener('focus', onFocus);
      });
    });
  });
}
