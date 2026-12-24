import { ArrowRight, Phone } from 'lucide-react';
import { BRAND } from '../data/siteData';
import { Magnetic } from './Magnetic';

interface FinalCtaBannerProps {
  onJumpToQuote: () => void;
}

export function FinalCtaBanner({ onJumpToQuote }: FinalCtaBannerProps) {
  return (
    <section className="bg-[#DC2626] text-white py-14 sm:py-16 overflow-hidden">
      <div
        data-motion="fade-up"
        className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col lg:flex-row items-center justify-between gap-6"
      >
        <div className="flex flex-col gap-1.5 text-center lg:text-left">
          <h2 className="font-headline text-[34px] leading-[38px] sm:text-[46px] sm:leading-[50px] font-bold uppercase text-white">
            Send a photo. Get a price.
          </h2>
          <p className="font-body text-[15px] leading-[23px] text-white/90 text-pretty">
            Fast, upfront quotes for junk removal, cleanouts, demolition, and trailer rentals in
            Northwest Arkansas.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
          <Magnetic>
            <button type="button" onClick={onJumpToQuote} className="group btn-light">
              <span>Get my free quote</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </Magnetic>

          <Magnetic>
            <a href={BRAND.phoneHref} className="btn-dark tabular-nums">
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>Call {BRAND.phoneDisplay}</span>
            </a>
          </Magnetic>
        </div>
      </div>
    </section>
  );
}
