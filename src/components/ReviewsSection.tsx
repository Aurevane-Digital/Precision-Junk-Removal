import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Star } from 'lucide-react';
import { REVIEWS, ReviewItem } from '../data/siteData';
import { Magnetic } from './Magnetic';

interface ReviewsSectionProps {
  onOpenAllReviews: () => void;
}

function ReviewCard({ review }: { review: ReviewItem }) {
  return (
    <article className="w-[320px] sm:w-[370px] shrink-0 bg-[#FFFFFF] border border-[#E4E4E7] hover:border-[#D4D4D8] hover:-translate-y-1 hover:shadow-[0_12px_28px_rgba(0,0,0,0.06)] rounded-[10px] p-6 flex flex-col justify-between gap-5 transition-[transform,border-color,box-shadow] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] [contain:layout_paint_style]">
      <div className="flex flex-col gap-3">
        <div
          className="flex items-center gap-0.5 text-[#F59E0B]"
          aria-label={`${review.rating} out of 5 stars`}
        >
          {Array.from({ length: review.rating }).map((_, idx) => (
            <Star key={idx} className="w-4 h-4 fill-current" aria-hidden="true" />
          ))}
        </div>
        <p className="font-body text-[14px] leading-[22px] text-[#27272A] text-pretty">
          &ldquo;{review.text}&rdquo;
        </p>
      </div>

      <footer className="flex items-center gap-3 pt-3 border-t border-[#F4F4F5]">
        <div
          className="w-8 h-8 rounded-full bg-[#F4F4F5] border border-[#E4E4E7] text-[#27272A] font-body text-[13px] font-semibold flex items-center justify-center shrink-0"
          aria-hidden="true"
        >
          {review.initial}
        </div>
        <span className="font-body text-[14px] font-semibold text-[#111113]">{review.name}</span>
      </footer>
    </article>
  );
}

export function ReviewsSection({ onOpenAllReviews }: ReviewsSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: '200px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="reviews"
      className="bg-[#FFFFFF] text-[#111113] py-16 sm:py-24 border-b border-[#E4E4E7] overflow-hidden scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 mb-10 sm:mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="flex flex-col gap-2 max-w-xl">
          <h2
            data-motion="split-words"
            className="font-headline text-[36px] leading-[40px] sm:text-[46px] sm:leading-[50px] font-bold uppercase text-[#111113]"
          >
            Customer reviews
          </h2>
          <p data-motion="fade-up" className="font-body text-[15px] leading-[23px] text-[#52525B]">
            Rated 5 stars across{' '}
            <span
              data-motion="counter"
              data-target={REVIEWS.length}
              className="font-semibold text-[#111113] tabular-nums"
            >
              {REVIEWS.length}
            </span>{' '}
            reviews from homeowners, property managers, and builders in Northwest Arkansas.
          </p>
        </div>
        <div data-motion="fade-up" className="self-start md:self-auto">
          <Magnetic>
            <button
              type="button"
              onClick={onOpenAllReviews}
              className="group btn-outline-light"
            >
              <span>Browse all {REVIEWS.length} reviews</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </Magnetic>
        </div>
      </div>

      <div data-motion="fade-up" className="reviews-marquee-wrap relative w-full overflow-hidden [contain:layout_paint_style]">
        <div
          aria-hidden="true"
          className="pointer-events-none hidden sm:block absolute inset-y-0 left-0 w-20 z-10 bg-gradient-to-r from-[#FFFFFF] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none hidden sm:block absolute inset-y-0 right-0 w-20 z-10 bg-gradient-to-l from-[#FFFFFF] to-transparent"
        />

        <div
          className="flex w-max animate-reviews-marquee py-2"
          style={inView ? undefined : { animationPlayState: 'paused' }}
        >
          {[0, 1].map((loopIdx) => (
            <div
              key={loopIdx}
              aria-hidden={loopIdx === 1}
              className="flex items-stretch gap-5 pr-5"
            >
              {REVIEWS.map((review) => (
                <ReviewCard key={`${loopIdx}-${review.id}`} review={review} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
