import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  MOTION_EASE,
  isFinePointer as checkFinePointer,
  prefersReducedMotion,
  splitWordsIntoSpans,
} from '../lib/motion';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

export function SiteMotionController() {
  useEffect(() => {
    if (prefersReducedMotion()) return;

    const revertCallbacks: Array<() => void> = [];
    const finePointer = checkFinePointer();

    const ctx = gsap.context(() => {
      // 1. Scroll-linked hairline reading progress bar in the navbar
      const progressEl = document.querySelector<HTMLElement>('[data-motion="scroll-progress"]');
      if (progressEl) {
        gsap.fromTo(
          progressEl,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: MOTION_EASE.none,
            transformOrigin: 'left center',
            force3D: true,
            scrollTrigger: {
              trigger: document.body,
              start: 'top top',
              end: 'bottom bottom',
              scrub: 0.15,
            },
          }
        );
      }

      // 2. Masked word-by-word editorial headline reveals (desktop) / crisp fade-up (mobile)
      gsap.utils.toArray<HTMLElement>('[data-motion="split-words"]').forEach((el) => {
        if (!finePointer) {
          gsap.from(el, {
            y: 12,
            opacity: 0,
            duration: 0.36,
            ease: MOTION_EASE.quartOut,
            force3D: true,
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 96%',
              once: true,
              fastScrollEnd: true,
            },
          });
          return;
        }

        const split = splitWordsIntoSpans(el);
        revertCallbacks.push(split.revert);
        if (!split.words.length) return;

        gsap.from(split.words, {
          yPercent: 108,
          opacity: 0,
          duration: 0.62,
          stagger: 0.032,
          ease: MOTION_EASE.expoOut,
          force3D: true,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 94%',
            once: true,
            fastScrollEnd: true,
          },
          onComplete: () => {
            split.revert();
          },
        });
      });

      // 3. Architectural clip-path image reveals + subtle inner scale settle (desktop)
      if (finePointer) {
        gsap.utils.toArray<HTMLElement>('[data-motion="clip-image"]').forEach((frame, idx) => {
          const inner = frame.querySelector<HTMLElement>('[data-motion="clip-inner"]');
          const groupParent = frame.closest('[data-motion="stagger-group"]');
          const siblingIndex = groupParent
            ? Array.from(groupParent.querySelectorAll('[data-motion="clip-image"]')).indexOf(frame)
            : idx;
          const delay = Math.min(Math.max(siblingIndex, 0) * 0.06, 0.28);

          gsap.fromTo(
            frame,
            { clipPath: 'inset(100% 0% 0% 0%)' },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              duration: 0.78,
              delay,
              ease: MOTION_EASE.expoOut,
              clearProps: 'clipPath',
              scrollTrigger: {
                trigger: frame,
                start: 'top 94%',
                once: true,
                fastScrollEnd: true,
              },
            }
          );

          if (inner) {
            gsap.fromTo(
              inner,
              { scale: 1.12, force3D: true },
              {
                scale: 1,
                duration: 0.92,
                delay,
                ease: MOTION_EASE.expoOut,
                force3D: true,
                clearProps: 'transform',
                scrollTrigger: {
                  trigger: frame,
                  start: 'top 94%',
                  once: true,
                  fastScrollEnd: true,
                },
              }
            );
          }
        });
      }

      // 4. Subtle scroll-linked vertical parallax inside card image frames (desktop only)
      if (finePointer) {
        gsap.utils.toArray<HTMLElement>('[data-motion="scrub-img"]').forEach((el) => {
          gsap.fromTo(
            el,
            { yPercent: -4, scale: 1.09, force3D: true },
            {
              yPercent: 4,
              scale: 1.09,
              ease: MOTION_EASE.none,
              force3D: true,
              scrollTrigger: {
                trigger: el.closest('[data-motion="clip-image"]') || el.parentElement || el,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.25,
              },
            }
          );
        });
      }

      // 5. Snappy GPU-composited fade-up reveals
      gsap.utils.toArray<HTMLElement>('[data-motion="fade-up"]').forEach((el) => {
        gsap.from(el, {
          y: finePointer ? 20 : 12,
          opacity: 0,
          duration: finePointer ? 0.55 : 0.34,
          ease: MOTION_EASE.quartOut,
          force3D: true,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 96%',
            once: true,
            fastScrollEnd: true,
          },
        });
      });

      // 6. Subtle architectural horizontal slide-ins (desktop) / crisp vertical fades (mobile)
      gsap.utils.toArray<HTMLElement>('[data-motion="slide-left"]').forEach((el) => {
        gsap.from(el, {
          x: finePointer ? -20 : 0,
          y: finePointer ? 10 : 12,
          opacity: 0,
          duration: finePointer ? 0.6 : 0.36,
          ease: MOTION_EASE.expoOut,
          force3D: true,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 95%',
            once: true,
            fastScrollEnd: true,
          },
        });
      });

      gsap.utils.toArray<HTMLElement>('[data-motion="slide-right"]').forEach((el) => {
        gsap.from(el, {
          x: finePointer ? 20 : 0,
          y: finePointer ? 10 : 12,
          opacity: 0,
          duration: finePointer ? 0.6 : 0.36,
          ease: MOTION_EASE.expoOut,
          force3D: true,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 95%',
            once: true,
            fastScrollEnd: true,
          },
        });
      });

      // 7. Single-pass GPU staggered card & item groups
      gsap.utils.toArray<HTMLElement>('[data-motion="stagger-group"]').forEach((group) => {
        const items = group.querySelectorAll<HTMLElement>('[data-motion="stagger-item"]');
        if (!items.length) return;
        gsap.from(items, {
          y: finePointer ? 18 : 12,
          opacity: 0,
          ...(finePointer ? { scale: 0.985 } : {}),
          duration: finePointer ? 0.48 : 0.34,
          stagger: finePointer ? 0.045 : 0.025,
          ease: MOTION_EASE.quartOut,
          force3D: true,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: group,
            start: 'top 96%',
            once: true,
            fastScrollEnd: true,
          },
        });
      });

      // 8. Lightweight continuous section background parallax (desktop only)
      if (finePointer) {
        gsap.utils.toArray<HTMLElement>('[data-motion="parallax-media"]').forEach((el) => {
          const section = el.closest('section');
          if (!section) return;
          gsap.fromTo(
            el,
            { yPercent: -5, scale: 1.1, force3D: true },
            {
              yPercent: 5,
              scale: 1.1,
              ease: MOTION_EASE.none,
              force3D: true,
              scrollTrigger: {
                trigger: section,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.25,
              },
            }
          );
        });
      }

      // 9. Scroll-scrubbed architectural hairline & process progress indicator
      gsap.utils.toArray<HTMLElement>('[data-motion="process-line"]').forEach((line) => {
        const container = line.closest('section');
        if (!container) return;
        gsap.fromTo(
          line,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: MOTION_EASE.none,
            transformOrigin: 'left center',
            force3D: true,
            scrollTrigger: {
              trigger: container,
              start: 'top 90%',
              end: 'center 56%',
              scrub: 0.2,
            },
          }
        );
      });

      // 10. Animated number counters
      gsap.utils.toArray<HTMLElement>('[data-motion="counter"]').forEach((el) => {
        const target = Number(el.dataset.target || '0');
        const prefix = el.dataset.prefix || '';
        const suffix = el.dataset.suffix || '';
        const padZero = el.dataset.pad === 'true';
        const state = { val: 0 };

        gsap.to(state, {
          val: target,
          duration: 0.72,
          ease: MOTION_EASE.expoOut,
          scrollTrigger: {
            trigger: el,
            start: 'top 96%',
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
      revertCallbacks.forEach((fn) => fn());
    };
  }, []);

  return null;
}
