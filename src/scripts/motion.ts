import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

let lenisInstance: Lenis | null = null;
let tickerCallback: ((time: number) => void) | null = null;
let scrollHandler: (() => void) | null = null;
let cleanupFns: Array<() => void> = [];

const THEME_HEX: Record<string, string> = {
  ivory: '#F7F3EC',
  cream: '#FBF8F3',
  sand: '#ECE5D8',
  umber: '#2E2923',
};

function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function isTouchDevice(): boolean {
  return window.matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window;
}

function markRevealed(el: Element): void {
  el.classList.add('is-revealed');
}

export function setScrollLocked(locked: boolean): void {
  if (locked) {
    lenisInstance?.stop();
    document.body.style.overflow = 'hidden';
  } else {
    document.body.style.overflow = '';
    lenisInstance?.start();
  }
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
  document.body.style.backgroundColor = '';
  document.body.style.color = '';
}

export function initMotion(): void {
  cleanupMotion();
  const reduced = prefersReducedMotion();

  // 1. Lenis smooth scroll (lerp 0.08, disabled on touch & reduced motion)
  if (!reduced && !isTouchDevice()) {
    lenisInstance = new Lenis({
      lerp: 0.08,
      smoothWheel: true,
    });
    lenisInstance.on('scroll', ScrollTrigger.update);
    tickerCallback = (time: number) => {
      lenisInstance?.raf(time * 1000);
    };
    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);
  }

  // 2. Header scroll state (transparent over hero -> cream & compact after 80px; hide on scroll down, show on scroll up)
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

      if (y > 160 && y > lastY + 5 && !document.body.classList.contains('menu-open')) {
        header.classList.add('is-hidden');
      } else if (y < lastY - 5 || y <= 80) {
        header.classList.remove('is-hidden');
      }
      lastY = y;
    };

    updateHeader();
    scrollHandler = updateHeader;
    window.addEventListener('scroll', scrollHandler, { passive: true });
  }

  // 3. Sticky selection bar smoothly fades out when footer enters (never shifts layout)
  const stickyBanner = document.querySelector<HTMLElement>('[data-sticky-banner]');
  const footer = document.querySelector<HTMLElement>('[data-site-footer]');
  if (stickyBanner && footer) {
    ScrollTrigger.create({
      trigger: footer,
      start: 'top bottom',
      toggleClass: { targets: stickyBanner, className: 'is-hidden-at-footer' },
    });
  }

  // 4. Collection-highlight hover/tap swap
  initCollectionHighlights(reduced);

  // 5. Light <-> Dark background colour tweening across [data-theme-bg] sections
  initBackgroundTweening(reduced);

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

  // 6. Hero entrance
  const heroItems = document.querySelectorAll<HTMLElement>('[data-hero-enter]');
  if (heroItems.length) {
    gsap.fromTo(
      heroItems,
      { opacity: 0, y: 24 },
      {
        opacity: 1,
        y: 0,
        duration: 0.9,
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

  // 7. Scroll reveals — rising 24px with opacity, stagger 0.08s
  // Avoid `once: true` inside tween scrollTrigger (prevents GSAP 3.13 self-kill inside refresh())
  const revealImmediatelyIfVisible = (el: HTMLElement, thresholdRatio = 0.92) => {
    const r = el.getBoundingClientRect();
    return r.height > 0 && r.top <= window.innerHeight * thresholdRatio;
  };

  document.querySelectorAll<HTMLElement>('[data-reveal-group]').forEach((group) => {
    const targets = Array.from(group.querySelectorAll<HTMLElement>('[data-reveal]'));
    if (!targets.length) return;

    let played = false;
    const play = () => {
      if (played) return;
      played = true;
      gsap.to(targets, {
        opacity: 1,
        y: 0,
        duration: 0.85,
        stagger: 0.08,
        ease: 'power3.out',
        onComplete: () => {
          targets.forEach(markRevealed);
          gsap.set(targets, { clearProps: 'transform,opacity' });
        },
      });
    };

    if (revealImmediatelyIfVisible(group)) {
      play();
      return;
    }

    ScrollTrigger.create({
      trigger: group,
      start: 'top 88%',
      onEnter: play,
      onEnterBack: play,
    });
  });

  document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
    if (el.closest('[data-reveal-group]')) return;
    let played = false;
    const play = () => {
      if (played) return;
      played = true;
      gsap.to(el, {
        opacity: 1,
        y: 0,
        duration: 0.85,
        ease: 'power3.out',
        onComplete: () => {
          markRevealed(el);
          gsap.set(el, { clearProps: 'transform,opacity' });
        },
      });
    };

    if (revealImmediatelyIfVisible(el)) {
      play();
      return;
    }

    ScrollTrigger.create({
      trigger: el,
      start: 'top 88%',
      onEnter: play,
      onEnterBack: play,
    });
  });

  // 8. Image clip-path reveal + subtle scale(1.04 -> 1) settle
  document.querySelectorAll<HTMLElement>('[data-clip-reveal]').forEach((frame) => {
    const img = frame.querySelector('img');
    let played = false;
    const play = () => {
      if (played) return;
      played = true;
      const finish = () => {
        markRevealed(frame);
        gsap.set(frame, { clearProps: 'clipPath' });
        if (img) gsap.set(img, { clearProps: 'transform' });
      };
      const tl = gsap.timeline({ onComplete: finish });
      tl.to(frame, {
        clipPath: 'inset(0% 0% 0% 0%)',
        duration: 1.0,
        ease: 'expo.out',
      });
      if (img) {
        tl.to(img, { scale: 1, duration: 1.0, ease: 'expo.out' }, 0);
      }
    };

    if (revealImmediatelyIfVisible(frame, 0.94)) {
      play();
      return;
    }

    ScrollTrigger.create({
      trigger: frame,
      start: 'top 90%',
      onEnter: play,
      onEnterBack: play,
    });
  });

  // 9. Footer wordmark subtle rise-in on scroll
  const footerWordmark = document.querySelector<HTMLElement>('[data-footer-wordmark]');
  if (footerWordmark) {
    let played = false;
    gsap.set(footerWordmark, { opacity: 0.25, y: 24 });
    const play = () => {
      if (played) return;
      played = true;
      gsap.to(footerWordmark, {
        opacity: 1,
        y: 0,
        duration: 0.9,
        ease: 'power3.out',
        onComplete: () => {
          gsap.set(footerWordmark, { clearProps: 'transform,opacity' });
        },
      });
    };
    ScrollTrigger.create({
      trigger: footerWordmark,
      start: 'top 96%',
      onEnter: play,
      onEnterBack: play,
    });
  }

  // 10. Refresh ScrollTrigger when images finish loading
  let refreshTimer: number | null = null;
  const scheduleRefresh = () => {
    if (refreshTimer) window.clearTimeout(refreshTimer);
    refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 140);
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

function initBackgroundTweening(reduced: boolean): void {
  const sections = Array.from(document.querySelectorAll<HTMLElement>('[data-theme-bg]'));
  if (!sections.length) return;

  const applyTheme = (bgKey: string, tone: string, instant: boolean) => {
    const bg = THEME_HEX[bgKey] || THEME_HEX.ivory;
    const fg = tone === 'dark' ? '#F7F3EC' : '#1C1A17';
    if (instant) {
      document.body.style.backgroundColor = bg;
      document.body.style.color = fg;
    } else {
      gsap.to(document.body, {
        backgroundColor: bg,
        color: fg,
        duration: 0.65,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    }
  };

  sections.forEach((sec) => {
    const bgKey = sec.dataset.themeBg || 'ivory';
    const tone = sec.dataset.themeTone || (bgKey === 'umber' ? 'dark' : 'light');

    if (reduced) {
      sec.style.backgroundColor = THEME_HEX[bgKey] || THEME_HEX.ivory;
      sec.style.color = tone === 'dark' ? '#F7F3EC' : '#1C1A17';
      return;
    }

    ScrollTrigger.create({
      trigger: sec,
      start: 'top 75%',
      end: 'bottom 25%',
      onEnter: () => applyTheme(bgKey, tone, false),
      onEnterBack: () => applyTheme(bgKey, tone, false),
    });
  });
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
        .to(overlay, { opacity: 0.72, duration: 0.2, ease: 'power2.in' }, 0)
        .to(caption, { opacity: 0, y: 20, duration: 0.2, ease: 'power2.in' }, 0)
        .add(() => {
          if (nextSrc) {
            mainImg.src = nextSrc;
            mainImg.removeAttribute('srcset');
          }
          mainImg.alt = nextAlt;
          titleEl.textContent = nextTitle;
          linkEl.href = nextHref;
        })
        .to(overlay, { opacity: 0, duration: 0.22, ease: 'power2.out' })
        .fromTo(
          caption,
          { opacity: 0, y: 20 },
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
      const onClick = (e: Event) => {
        // On touch devices, first tap selects preview, second tap navigates
        if (window.matchMedia('(pointer: coarse)').matches && idx !== activeIndex) {
          e.preventDefault();
          preloadAll();
          swapTo(thumb, idx);
        }
      };
      thumb.addEventListener('mouseenter', onEnter);
      thumb.addEventListener('focus', onFocus);
      thumb.addEventListener('click', onClick);
      cleanupFns.push(() => {
        thumb.removeEventListener('mouseenter', onEnter);
        thumb.removeEventListener('focus', onFocus);
        thumb.removeEventListener('click', onClick);
      });
    });
  });
}
