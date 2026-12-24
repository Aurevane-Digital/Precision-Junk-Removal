import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

export function SiteMotionController() {
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // 1. Snappy GPU-composited fade-up reveals firing immediately on viewport entry
      gsap.utils.toArray<HTMLElement>('[data-motion="fade-up"]').forEach((el) => {
        gsap.from(el, {
          y: 18,
          opacity: 0,
          duration: 0.45,
          ease: 'power3.out',
          force3D: true,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 98%',
            once: true,
          },
        });
      });

      // 2. Single-pass GPU staggered card & item groups (zero clip-path repaint lag)
      gsap.utils.toArray<HTMLElement>('[data-motion="stagger-group"]').forEach((group) => {
        const items = group.querySelectorAll<HTMLElement>('[data-motion="stagger-item"]');
        if (!items.length) return;
        gsap.from(items, {
          y: 16,
          opacity: 0,
          scale: 0.985,
          duration: 0.42,
          stagger: 0.04,
          ease: 'power3.out',
          force3D: true,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: group,
            start: 'top 98%',
            once: true,
          },
        });
      });

      // 3. Lightweight continuous parallax strictly on desktop (skips touch/mobile for zero lag)
      const isFinePointer = window.matchMedia('(pointer: fine)').matches;
      if (isFinePointer) {
        gsap.utils.toArray<HTMLElement>('[data-motion="parallax-media"]').forEach((el) => {
          const section = el.closest('section');
          if (!section) return;
          gsap.fromTo(
            el,
            { yPercent: -4, scale: 1.08, force3D: true },
            {
              yPercent: 4,
              scale: 1.08,
              ease: 'none',
              force3D: true,
              scrollTrigger: {
                trigger: section,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.2,
              },
            }
          );
        });
      }

      // 4. Scroll-scrubbed process progress line
      gsap.utils.toArray<HTMLElement>('[data-motion="process-line"]').forEach((line) => {
        const container = line.closest('section');
        if (!container) return;
        gsap.fromTo(
          line,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            transformOrigin: 'left center',
            force3D: true,
            scrollTrigger: {
              trigger: container,
              start: 'top 92%',
              end: 'center 58%',
              scrub: 0.2,
            },
          }
        );
      });

      // 5. Snappy animated number counters
      gsap.utils.toArray<HTMLElement>('[data-motion="counter"]').forEach((el) => {
        const target = Number(el.dataset.target || '0');
        const prefix = el.dataset.prefix || '';
        const suffix = el.dataset.suffix || '';
        const padZero = el.dataset.pad === 'true';
        const state = { val: 0 };

        gsap.to(state, {
          val: target,
          duration: 0.6,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 98%',
            once: true,
          },
          onUpdate: () => {
            const rounded = Math.round(state.val);
            const display = padZero && rounded < 10 ? `0${rounded}` : String(rounded);
            el.textContent = `${prefix}${display}${suffix}`;
          },
        });
      });

      requestAnimationFrame(() => ScrollTrigger.refresh());
    });

    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', onLoad, { once: true });

    return () => {
      window.removeEventListener('load', onLoad);
      ctx.revert();
    };
  }, []);

  return null;
}
