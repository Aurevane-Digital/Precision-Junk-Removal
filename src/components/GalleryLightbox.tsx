import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { QuoteServiceOption, RECENT_JOBS } from '../data/siteData';
import { ResilientImage } from './ResilientImage';

interface GalleryLightboxProps {
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
  onRequestQuote: (option: QuoteServiceOption, city: string) => void;
}

export function GalleryLightbox({
  activeIndex,
  onClose,
  onChangeIndex,
  onRequestQuote,
}: GalleryLightboxProps) {
  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % RECENT_JOBS.length);
      }
      if (event.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + RECENT_JOBS.length) % RECENT_JOBS.length);
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex, onClose, onChangeIndex]);

  if (activeIndex === null) return null;
  const job = RECENT_JOBS[activeIndex];

  const handlePrev = () => {
    onChangeIndex((activeIndex - 1 + RECENT_JOBS.length) % RECENT_JOBS.length);
  };

  const handleNext = () => {
    onChangeIndex((activeIndex + 1) % RECENT_JOBS.length);
  };

  return (
    <div
      className="animate-modal-backdrop fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B0B0D]/90 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={`Recent job photo: ${job.title}`}
      onClick={onClose}
    >
      <div
        className="animate-modal-surface relative w-full max-w-4xl bg-[#141416] text-[#FAFAFA] rounded-[12px] overflow-hidden border border-white/10 shadow-2xl flex flex-col max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-white/10">
          <span className="font-body text-[13px] font-medium text-[#A1A1AA] tabular-nums">
            {activeIndex + 1} of {RECENT_JOBS.length} · {job.city}, AR
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close gallery"
            className="w-8 h-8 rounded-full border border-white/15 hover:bg-white/10 flex items-center justify-center text-[#FAFAFA] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="relative flex-1 min-h-0 bg-[#0B0B0D] flex items-center justify-center overflow-hidden">
          <div key={job.id} className="animate-slide-fade w-full flex items-center justify-center">
            <ResilientImage
              src={job.imageUrl}
              alt={job.imageAlt}
              fallbackLabel={job.caption}
              className="w-full max-h-[60vh] object-contain"
            />
          </div>

          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous job photo"
            className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#0B0B0D]/75 hover:bg-[#0B0B0D] backdrop-blur-sm text-white border border-white/15 flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next job photo"
            className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#0B0B0D]/75 hover:bg-[#0B0B0D] backdrop-blur-sm text-white border border-white/15 flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 sm:p-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h3 className="font-body text-[19px] font-semibold tracking-[-0.015em] text-[#FAFAFA]">
              {job.title}
            </h3>
            <p className="font-body text-[13.5px] leading-[20px] text-[#A1A1AA] max-w-xl">
              {job.details}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onRequestQuote(job.serviceType, job.city)}
            className="btn-primary"
          >
            Quote similar job
          </button>
        </div>
      </div>
    </div>
  );
}
