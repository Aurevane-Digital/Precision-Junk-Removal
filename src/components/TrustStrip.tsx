import { useEffect, useRef, useState } from 'react';
import { TRUST_ITEMS } from '../data/siteData';

export function TrustStrip() {
  const repeatedSet = [...TRUST_ITEMS, ...TRUST_ITEMS, ...TRUST_ITEMS];
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: '120px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Service highlights"
      data-motion="fade-up"
      className="bg-[#FFFFFF] text-[#111113] border-b border-[#E4E4E7] overflow-hidden"
    >
      <div className="trust-marquee-wrap relative w-full overflow-hidden py-4 sm:py-5 [contain:layout_paint_style]">
        <div
          className="flex w-max animate-trust-marquee"
          style={inView ? undefined : { animationPlayState: 'paused' }}
        >
          {[0, 1].map((loopIndex) => (
            <ul
              key={loopIndex}
              aria-hidden={loopIndex === 1}
              className="flex items-center shrink-0"
            >
              {repeatedSet.map((item, idx) => (
                <li
                  key={`${loopIndex}-${idx}`}
                  className="flex items-center gap-8 sm:gap-10 pr-8 sm:pr-10 whitespace-nowrap"
                >
                  <span className="font-body text-[14px] sm:text-[15px] font-medium tracking-[-0.01em] text-[#27272A]">
                    {item}
                  </span>
                  <span aria-hidden="true" className="text-[#D4D4D8] text-xs select-none">
                    •
                  </span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
