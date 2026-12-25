import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Phone } from 'lucide-react';
import { BRAND } from '../data/siteData';
import { BackgroundVideo } from './BackgroundVideo';
import { Magnetic } from './Magnetic';
import {
  MOTION_EASE,
  isFinePointer as checkFinePointer,
  prefersReducedMotion,
  splitWordsIntoSpans,
} from '../lib/motion';

gsap.registerPlugin(ScrollTrigger);

interface HeroProps {
  onJumpToQuote: () => void;
}

export function Hero({ onJumpToQuote }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current) return;

    const finePointer = checkFinePointer();
    let revertCopySplit: (() => void) | null = null;
    let cleanupMouse: (() => void) | null = null;

    const ctx = gsap.context(() => {
      // Desktop: cinematic expanding mask + slow zoom-out + scroll parallax
      if (bgRef.current && finePointer) {
        gsap.fromTo(
          bgRef.current,
          { scale: 1.09, clipPath: 'inset(3% 2.5% 3% 2.5% round 10px)', force3D: true },
          {
            scale: 1.01,
            clipPath: 'inset(0% 0% 0% 0% round 0px)',
            duration: 1.15,
            ease: MOTION_EASE.expoOut,
            force3D: true,
            clearProps: 'clipPath',
          }
        );

        gsap.to(bgRef.current, {
          yPercent: 12,
          ease: MOTION_EASE.none,
          force3D: true,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.2,
          },
        });
      }

      // Coordinated cinematic entrance timeline
      const tl = gsap.timeline({ defaults: { ease: MOTION_EASE.expoOut, force3D: true } });

      tl.from('[data-hero="logo"]', {
        y: finePointer ? 24 : 14,
        opacity: 0,
        scale: finePointer ? 0.94 : 0.98,
        duration: finePointer ? 0.72 : 0.45,
        clearProps: 'transform,opacity',
      });

      if (copyRef.current && finePointer) {
        const split = splitWordsIntoSpans(copyRef.current);
        revertCopySplit = split.revert;
        if (split.words.length > 0) {
          tl.from(
            split.words,
            {
              yPercent: 110,
              opacity: 0,
              duration: 0.56,
              stagger: 0.028,
              ease: MOTION_EASE.expoOut,
              clearProps: 'transform,opacity',
              onComplete: () => {
                split.revert();
                revertCopySplit = null;
              },
            },
            '-=0.46'
          );
        }
      } else {
        tl.from(
          '[data-hero="copy"]',
          {
            y: 12,
            opacity: 0,
            duration: 0.38,
            clearProps: 'transform,opacity',
          },
          '-=0.32'
        );
      }

      tl.from(
        '[data-hero="cta"]',
        {
          y: finePointer ? 16 : 10,
          opacity: 0,
          duration: finePointer ? 0.5 : 0.35,
          stagger: 0.055,
          ease: MOTION_EASE.quartOut,
          clearProps: 'transform,opacity',
        },
        '-=0.36'
      );

      // Desktop-only scroll exit drift & subtle mouse-responsive layered depth
      if (contentRef.current && finePointer) {
        gsap.to(contentRef.current, {
          y: -38,
          opacity: 0.16,
          ease: MOTION_EASE.none,
          force3D: true,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.2,
          },
        });
      }

      if (finePointer && sectionRef.current && bgRef.current && contentRef.current) {
        const heroEl = sectionRef.current;
        const moveBgX = gsap.quickTo(bgRef.current, 'x', { duration: 0.7, ease: 'power3.out' });
        const moveFgX = gsap.quickTo(contentRef.current, 'x', { duration: 0.6, ease: 'power3.out' });

        const onMouseMove = (event: MouseEvent) => {
          const nx = event.clientX / window.innerWidth - 0.5;
          moveBgX(-nx * 14);
          moveFgX(nx * 8);
        };

        const onMouseLeave = () => {
          moveBgX(0);
          moveFgX(0);
        };

        heroEl.addEventListener('mousemove', onMouseMove, { passive: true });
        heroEl.addEventListener('mouseleave', onMouseLeave);
        cleanupMouse = () => {
          heroEl.removeEventListener('mousemove', onMouseMove);
          heroEl.removeEventListener('mouseleave', onMouseLeave);
        };
      }
    }, sectionRef);

    return () => {
      cleanupMouse?.();
      ctx.revert();
      revertCopySplit?.();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative bg-[#0B0B0D] overflow-hidden min-h-[580px] sm:min-h-[640px] flex items-center justify-center"
    >
      {/* Full-bleed unshaded video backdrop isolated for zero-jank compositing */}
      <div ref={bgRef} className="absolute inset-0 z-0 [contain:layout_paint_style]">
        <BackgroundVideo
          className="w-full h-full object-cover object-center"
          pauseWhenOffscreen
          preload="auto"
        />
      </div>

      <div
        ref={contentRef}
        className="relative z-10 max-w-4xl mx-auto px-6 sm:px-8 pt-28 pb-16 sm:pt-32 sm:pb-20 flex flex-col items-center text-center gap-4"
      >
        <div className="overflow-hidden py-1">
          <img
            data-hero="logo"
            src={BRAND.logoUrl}
            alt={BRAND.name}
            loading="eager"
            decoding="async"
            fetchPriority="high"
            referrerPolicy="no-referrer"
            className="h-20 md:h-24 w-auto object-contain mb-1 drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)]"
          />
        </div>

        <h1 className="sr-only">Precision Junk Removal — Northwest Arkansas</h1>

        <p
          ref={copyRef}
          data-hero="copy"
          className="font-body text-base sm:text-[17px] leading-[1.55] font-medium text-[#FFFFFF] max-w-xl text-balance [text-shadow:0_2px_12px_rgba(0,0,0,0.75)]"
        >
          Junk removal in Bentonville, Rogers, Bella Vista and all of Northwest Arkansas
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <div data-hero="cta">
            <Magnetic>
              <button
                type="button"
                onClick={onJumpToQuote}
                className="group btn-glass"
              >
                <span>Get a free quote</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>
            </Magnetic>
          </div>

          <div data-hero="cta">
            <Magnetic>
              <a href={BRAND.phoneHref} className="btn-primary tabular-nums">
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>Call {BRAND.phoneDisplay}</span>
              </a>
            </Magnetic>
          </div>
        </div>
      </div>
    </section>
  );
}
