import { ArrowRight } from 'lucide-react';
import { BackgroundVideo } from './BackgroundVideo';
import { Magnetic } from './Magnetic';

interface BiggerJobsBandProps {
  onRequestEquipmentQuote: () => void;
}

export function BiggerJobsBand({ onRequestEquipmentQuote }: BiggerJobsBandProps) {
  return (
    <section className="relative bg-[#0B0B0D] overflow-hidden border-b border-[#27272A]">
      <div data-motion="parallax-media" className="absolute inset-0 z-0 [contain:layout_paint_style]">
        <BackgroundVideo
          className="w-full h-full object-cover object-center"
          pauseWhenOffscreen
          preload="none"
        />
      </div>

      <div
        data-motion="stagger-group"
        className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-28 flex flex-col items-center text-center gap-4"
      >
        <h2
          data-motion="stagger-item"
          className="font-headline text-[34px] leading-[38px] sm:text-[48px] sm:leading-[52px] font-bold uppercase text-[#FFFFFF] max-w-3xl text-balance [text-shadow:0_2px_16px_rgba(0,0,0,0.75)]"
        >
          Cleanouts, demolition
          <br />
          and equipment work
        </h2>
        <p
          data-motion="stagger-item"
          className="font-body text-[15px] leading-[24px] font-medium text-[#FFFFFF]/95 max-w-xl text-pretty [text-shadow:0_2px_12px_rgba(0,0,0,0.8)]"
        >
          Need an old shed torn down, storm brush cleared, or a full property emptied? We bring the
          crew, trailer, and equipment to get it done in one trip.
        </p>
        <div data-motion="stagger-item" className="mt-2">
          <Magnetic>
            <button
              type="button"
              onClick={onRequestEquipmentQuote}
              className="group btn-primary"
            >
              <span>Get a quote</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </Magnetic>
        </div>
      </div>
    </section>
  );
}
