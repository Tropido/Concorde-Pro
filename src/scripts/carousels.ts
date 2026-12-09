import Splide from '@splidejs/splide';
import { AutoScroll } from '@splidejs/splide-extension-auto-scroll';
import GLightbox from 'glightbox';

const activeSplides: Splide[] = [];
const activeLightboxes: Array<{ destroy: () => void }> = [];
let heroLandedListener: (() => void) | null = null;
let dragCleanups: Array<() => void> = [];

function getDirection(): 'ltr' | 'rtl' {
  return document.documentElement.dir === 'rtl' ? 'rtl' : 'ltr';
}

function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function cleanupCarousels(): void {
  if (heroLandedListener) {
    window.removeEventListener('concorde:hero-landed', heroLandedListener);
    heroLandedListener = null;
  }

  activeSplides.forEach((s) => {
    try {
      s.destroy(true);
    } catch {
      // ignore already destroyed
    }
  });
  activeSplides.length = 0;

  activeLightboxes.forEach((lb) => {
    try {
      lb.destroy();
    } catch {
      // ignore
    }
  });
  activeLightboxes.length = 0;

  dragCleanups.forEach((fn) => fn());
  dragCleanups = [];
}

export function initCarousels(): void {
  cleanupCarousels();
  const dir = getDirection();
  const reduced = prefersReducedMotion();

  // 1. Hero Strip Splide — full height seamless loop with enough clones for ultra-wide screens
  const heroEl = document.querySelector<HTMLElement>('[data-hero-splide]');
  if (heroEl) {
    const heroSplide = new Splide(heroEl, {
      type: 'loop',
      autoWidth: true,
      clones: 6,
      gap: '24px',
      arrows: false,
      pagination: false,
      drag: 'free',
      direction: dir,
      autoScroll: reduced
        ? false
        : {
            speed: dir === 'rtl' ? -0.35 : 0.35,
            pauseOnHover: true,
            pauseOnFocus: true,
            autoStart: false,
          },
    });

    heroSplide.on('mounted', () => {
      heroEl.classList.add('is-ready');
    });

    heroSplide.mount(reduced ? undefined : { AutoScroll });
    activeSplides.push(heroSplide);

    if (!reduced) {
      let started = false;
      const startAutoScroll = () => {
        if (started) return;
        started = true;
        const autoScrollExt = (heroSplide.Components as Record<string, { play?: () => void }>).AutoScroll;
        autoScrollExt?.play?.();
      };
      heroLandedListener = startAutoScroll;
      window.addEventListener('concorde:hero-landed', startAutoScroll, { once: true });
      window.setTimeout(startAutoScroll, 1100);
    }
  }

  // 2. Portfolio / Lookbook Horizontal Drag Carousel
  document.querySelectorAll<HTMLElement>('[data-projects-splide]').forEach((el) => {
    const splide = new Splide(el, {
      type: 'slide',
      autoWidth: true,
      gap: '24px',
      drag: 'free',
      arrows: true,
      pagination: false,
      direction: dir,
      omitEnd: true,
    });
    splide.mount();
    activeSplides.push(splide);
  });

  // 3. Process Slider (Splide below 980px, 4-column grid >= 980px)
  document.querySelectorAll<HTMLElement>('[data-process-splide]').forEach((el) => {
    const splide = new Splide(el, {
      type: 'slide',
      perPage: 1,
      gap: '20px',
      padding: { right: '15%' },
      arrows: false,
      pagination: false,
      direction: dir,
      mediaQuery: 'min',
      breakpoints: {
        640: {
          perPage: 2,
          padding: { right: '8%' },
        },
        980: {
          destroy: true,
        },
      },
    });
    splide.mount();
    activeSplides.push(splide);
  });

  // 4. Product Page Fade Gallery + Synced Thumbnails + GLightbox
  const productMainEl = document.querySelector<HTMLElement>('[data-product-main-splide]');
  const productThumbEl = document.querySelector<HTMLElement>('[data-product-thumb-splide]');
  if (productMainEl && productThumbEl) {
    const main = new Splide(productMainEl, {
      type: 'fade',
      rewind: true,
      pagination: false,
      arrows: true,
      direction: dir,
    });

    const thumbs = new Splide(productThumbEl, {
      fixedWidth: 160,
      fixedHeight: 160,
      gap: '12px',
      rewind: true,
      pagination: false,
      arrows: false,
      isNavigation: true,
      direction: dir,
      breakpoints: {
        980: {
          fixedWidth: 100,
          fixedHeight: 100,
        },
      },
    });

    main.sync(thumbs);
    main.mount();
    thumbs.mount();
    activeSplides.push(main, thumbs);

    const lightbox = GLightbox({
      selector: '[data-product-lightbox]',
      openEffect: 'fade',
      closeEffect: 'fade',
      loop: true,
      touchNavigation: true,
    });

    lightbox.on('slide_changed', ({ current }: { current: { index: number } }) => {
      if (typeof current?.index === 'number') {
        main.go(current.index);
      }
    });

    activeLightboxes.push(lightbox);
  }

  // 5. Case study / generic GLightbox galleries
  if (document.querySelector('[data-gallery-lightbox]')) {
    const lb = GLightbox({
      selector: '[data-gallery-lightbox]',
      openEffect: 'fade',
      closeEffect: 'fade',
      loop: true,
    });
    activeLightboxes.push(lb);
  }

  // 6. Drag-to-scroll horizontal chip rows
  document.querySelectorAll<HTMLElement>('[data-drag-scroll]').forEach((row) => {
    let isDown = false;
    let startX = 0;
    let scrollLeft = 0;

    const onMouseDown = (e: MouseEvent) => {
      isDown = true;
      row.classList.add('is-dragging');
      startX = e.pageX - row.offsetLeft;
      scrollLeft = row.scrollLeft;
    };
    const onMouseLeave = () => {
      isDown = false;
      row.classList.remove('is-dragging');
    };
    const onMouseUp = () => {
      isDown = false;
      row.classList.remove('is-dragging');
    };
    const onMouseMove = (e: MouseEvent) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - row.offsetLeft;
      const walk = (x - startX) * 1.4;
      row.scrollLeft = scrollLeft - walk;
    };

    row.addEventListener('mousedown', onMouseDown);
    row.addEventListener('mouseleave', onMouseLeave);
    row.addEventListener('mouseup', onMouseUp);
    row.addEventListener('mousemove', onMouseMove);
    dragCleanups.push(() => {
      row.removeEventListener('mousedown', onMouseDown);
      row.removeEventListener('mouseleave', onMouseLeave);
      row.removeEventListener('mouseup', onMouseUp);
      row.removeEventListener('mousemove', onMouseMove);
    });
  });
}
