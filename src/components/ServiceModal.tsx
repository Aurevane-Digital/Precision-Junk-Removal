import { useEffect } from 'react';
import { Check, Phone, X } from 'lucide-react';
import { BRAND, QuoteServiceOption, ServiceItem } from '../data/siteData';
import { ResilientImage } from './ResilientImage';

interface ServiceModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onRequestQuote: (option: QuoteServiceOption) => void;
}

export function ServiceModal({ service, onClose, onRequestQuote }: ServiceModalProps) {
  useEffect(() => {
    if (!service) return;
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
  }, [service, onClose]);

  if (!service) return null;

  return (
    <div
      className="animate-modal-backdrop fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B0B0D]/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-modal-title"
      onClick={onClose}
    >
      <div
        className="animate-modal-surface relative w-full max-w-2xl bg-[#FFFFFF] text-[#111113] rounded-[12px] overflow-hidden border border-[#E4E4E7] shadow-2xl max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-[16/9] w-full bg-[#1C1C20] shrink-0 overflow-hidden">
          <ResilientImage
            src={service.imageUrl}
            alt={service.imageAlt}
            fallbackLabel={service.title}
            className="w-full h-full object-cover"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close service details"
            className="absolute top-3 right-3 w-9 h-9 rounded-full bg-[#0B0B0D]/75 hover:bg-[#0B0B0D] text-white backdrop-blur-sm flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 sm:p-8 overflow-y-auto flex flex-col gap-5">
          <div className="flex flex-col gap-1.5">
            <span className="font-body text-[13px] font-medium text-[#DC2626]">
              {service.turnaround}
            </span>
            <h2
              id="service-modal-title"
              className="font-body text-[26px] leading-[32px] font-semibold tracking-[-0.02em] text-[#111113]"
            >
              {service.title}
            </h2>
            <p className="font-body text-[14.5px] leading-[23px] text-[#52525B] pt-1">
              {service.fullDescription}
            </p>
          </div>

          <div className="border-t border-[#E4E4E7] pt-5">
            <h3 className="font-body text-[14px] font-semibold text-[#111113] mb-3">
              What&apos;s typically included
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {service.includedItems.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 font-body text-[13.5px] leading-[20px] text-[#27272A]"
                >
                  <Check className="w-4 h-4 text-[#DC2626] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onRequestQuote(service.quoteOption)}
              className="btn-primary flex-1 min-w-[200px]"
            >
              Request quote for this service
            </button>
            <a href={BRAND.phoneHref} className="btn-dark tabular-nums">
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>{BRAND.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
