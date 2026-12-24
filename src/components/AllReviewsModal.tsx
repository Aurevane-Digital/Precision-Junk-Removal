import { useEffect, useState } from 'react';
import { Search, Star, X } from 'lucide-react';
import { REVIEWS } from '../data/siteData';

interface AllReviewsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AllReviewsModal({ isOpen, onClose }: AllReviewsModalProps) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const trimmed = query.trim().toLowerCase();
  const filteredReviews = trimmed
    ? REVIEWS.filter(
        (r) => r.name.toLowerCase().includes(trimmed) || r.text.toLowerCase().includes(trimmed)
      )
    : REVIEWS;

  return (
    <div
      className="animate-modal-backdrop fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B0B0D]/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="all-reviews-title"
      onClick={onClose}
    >
      <div
        className="animate-modal-surface relative w-full max-w-4xl bg-[#FFFFFF] text-[#111113] rounded-[12px] overflow-hidden border border-[#E4E4E7] shadow-2xl flex flex-col max-h-[88vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-5 sm:p-6 border-b border-[#E4E4E7] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-col gap-0.5">
            <h2
              id="all-reviews-title"
              className="font-body text-[22px] font-semibold tracking-[-0.02em] text-[#111113]"
            >
              Customer reviews
            </h2>
            <p className="font-body text-[13.5px] text-[#71717A] tabular-nums">
              {REVIEWS.length} five-star reviews from Northwest Arkansas customers
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative flex-1 sm:w-56">
              <Search
                className="w-4 h-4 text-[#71717A] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search reviews..."
                className="w-full rounded-[6px] bg-[#FAFAFA] border border-[#D4D4D8] pl-9 pr-3 py-2 font-body text-[13.5px] text-[#111113] placeholder:text-[#71717A] focus:bg-white focus:outline-none focus:border-[#DC2626] focus:ring-2 focus:ring-[#DC2626]/20"
              />
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close reviews"
              className="w-9 h-9 rounded-full border border-[#E4E4E7] hover:bg-[#F4F4F5] flex items-center justify-center text-[#111113] transition-colors shrink-0 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="p-5 sm:p-6 overflow-y-auto bg-[#F4F4F5]">
          {filteredReviews.length === 0 ? (
            <p className="text-center font-body text-[14px] text-[#52525B] py-12">
              No reviews match &ldquo;{query}&rdquo;.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredReviews.map((review) => (
                <article
                  key={review.id}
                  className="bg-[#FFFFFF] border border-[#E4E4E7] rounded-[10px] p-5 flex flex-col justify-between gap-4"
                >
                  <div className="flex flex-col gap-2.5">
                    <div
                      className="flex items-center gap-0.5 text-[#F59E0B]"
                      aria-label={`${review.rating} out of 5 stars`}
                    >
                      {Array.from({ length: review.rating }).map((_, idx) => (
                        <Star key={idx} className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                      ))}
                    </div>
                    <p className="font-body text-[13.5px] leading-[21px] text-[#27272A]">
                      &ldquo;{review.text}&rdquo;
                    </p>
                  </div>
                  <footer className="flex items-center gap-2.5 pt-3 border-t border-[#F4F4F5]">
                    <div
                      className="w-8 h-8 rounded-full bg-[#F4F4F5] border border-[#E4E4E7] text-[#27272A] font-body text-[12.5px] font-semibold flex items-center justify-center shrink-0"
                      aria-hidden="true"
                    >
                      {review.initial}
                    </div>
                    <span className="font-body text-[13.5px] font-semibold text-[#111113]">
                      {review.name}
                    </span>
                  </footer>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
