import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Phone } from 'lucide-react';
import { BRAND } from '../data/siteData';
import { BackgroundVideo } from './BackgroundVideo';
import { Magnetic } from './Magnetic';

gsap.registerPlugin(ScrollTrigger);

interface HeroProps {
  onJumpToQuote: () => void;
}

export function Hero({ onJumpToQuote }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Swift cinematic zoom-out on the hero background video
      if (bgRef.current) {
        gsap.fromTo(
          bgRef.current,
          { scale: 1.07, force3D: true },
          {
            scale: 1.01,
            duration: 1.1,
            ease: 'expo.out',
            force3D: true,
          }
        );

        // Smooth scroll parallax strictly on desktop pointers for zero mobile scroll lag
        if (window.matchMedia('(pointer: fine)').matches) {
          gsap.to(bgRef.current, {
            yPercent: 10,
            ease: 'none',
            force3D: true,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: 0.2,
            },
          });
        }
      }

      // Snappy staggered entrance timeline for logo, tagline, and CTAs
      const tl = gsap.timeline({ defaults: { ease: 'expo.out', force3D: true } });
      tl.from('[data-hero="logo"]', {
        y: 18,
        opacity: 0,
        scale: 0.96,
        duration: 0.6,
        clearProps: 'transform,opacity',
      })
        .from(
          '[data-hero="copy"]',
          {
            y: 14,
            opacity: 0,
            duration: 0.48,
            clearProps: 'transform,opacity',
          },
          '-=0.46'
        )
        .from(
          '[data-hero="cta"]',
          {
            y: 12,
            opacity: 0,
            duration: 0.42,
            stagger: 0.04,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          },
          '-=0.36'
        );

      // Desktop-only scroll drift & fade on hero foreground
      if (contentRef.current && window.matchMedia('(pointer: fine)').matches) {
        gsap.to(contentRef.current, {
          y: -32,
          opacity: 0.2,
          ease: 'none',
          force3D: true,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.2,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative bg-[#0B0B0D] overflow-hidden min-h-[580px] sm:min-h-[640px] flex items-center justify-center"
    >
      {/* Full-bleed unshaded video backdrop with cinematic zoom-out & scroll parallax */}
      <div ref={bgRef} className="absolute inset-0 z-0 transform-gpu">
        <BackgroundVideo
          className="w-full h-full object-cover object-center"
          pauseWhenOffscreen
          preload="auto"
        />
      </div>

      <div
        ref={contentRef}
        className="relative z-10 max-w-4xl mx-auto px-6 sm:px-8 pt-28 pb-16 sm:pt-32 sm:pb-20 flex flex-col items-center text-center gap-4 will-change-transform"
      >
        <div className="overflow-hidden py-1">
          <img
            data-hero="logo"
            src={BRAND.logoUrl}
            alt={BRAND.name}
            loading="eager"
            decoding="sync"
            fetchPriority="high"
            referrerPolicy="no-referrer"
            className="h-20 md:h-24 w-auto object-contain mb-1 drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)]"
          />
        </div>

        <h1 className="sr-only">Precision Junk Removal — Northwest Arkansas</h1>

        <div className="overflow-hidden">
          <p
            data-hero="copy"
            className="font-body text-base sm:text-[17px] leading-[1.55] font-medium text-[#FFFFFF] max-w-xl text-balance [text-shadow:0_2px_12px_rgba(0,0,0,0.75)]"
          >
            Junk removal in Bentonville, Rogers, Bella Vista and all of Northwest Arkansas
          </p>
        </div>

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
