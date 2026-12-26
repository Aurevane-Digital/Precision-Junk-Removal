import { ArrowRight } from 'lucide-react';
import { SERVICES, ServiceItem } from '../data/siteData';
import { ResilientImage } from './ResilientImage';
import { Magnetic } from './Magnetic';

interface ServicesSectionProps {
  onSelectService: (service: ServiceItem) => void;
  onJumpToQuote: () => void;
}

export function ServicesSection({ onSelectService, onJumpToQuote }: ServicesSectionProps) {
  return (
    <section
      id="services"
      className="bg-[#FFFFFF] text-[#111113] py-16 sm:py-24 border-b border-[#E4E4E7] scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div className="flex flex-col gap-2 max-w-xl">
            <h2
              data-motion="split-words"
              className="font-headline text-[36px] leading-[40px] sm:text-[46px] sm:leading-[50px] font-bold uppercase text-[#111113]"
            >
              Services
            </h2>
            <p
              data-motion="fade-up"
              className="font-body text-[15px] leading-[23px] text-[#52525B] text-pretty"
            >
              From single-item pickups to full cleanouts, construction debris, trailer rentals, and
              equipment work across Northwest Arkansas.
            </p>
          </div>
          <div data-motion="fade-up" className="self-start md:self-auto">
            <Magnetic>
              <button
                type="button"
                onClick={onJumpToQuote}
                className="group btn-dark"
              >
                <span>Request a quote</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>
            </Magnetic>
          </div>
        </div>

        <div
          data-motion="stagger-group"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch"
        >
          {SERVICES.map((service) => (
            <button
              key={service.id}
              data-motion="stagger-item"
              type="button"
              onClick={() => onSelectService(service)}
              className="group text-left bg-[#FFFFFF] border border-[#E4E4E7] hover:border-[#D4D4D8] hover:-translate-y-1.5 hover:scale-[1.008] hover:shadow-[0_18px_36px_rgba(0,0,0,0.08)] rounded-[10px] overflow-hidden flex flex-col h-full transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer"
            >
              <div
                data-motion="clip-image"
                className="aspect-[4/3] w-full overflow-hidden bg-[#1C1C20]"
              >
                <div data-motion="clip-inner" className="w-full h-full">
                  <div data-motion="scrub-img" className="w-full h-full">
                    <ResilientImage
                      src={service.imageUrl}
                      alt={service.imageAlt}
                      fallbackLabel={service.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-[1.06] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                    />
                  </div>
                </div>
              </div>
              <div className="p-5 sm:p-6 flex flex-col gap-3 flex-1 justify-between">
                <div className="flex flex-col gap-1.5">
                  <h3 className="font-body text-[18px] leading-[24px] font-semibold tracking-[-0.015em] text-[#111113] group-hover:text-[#DC2626] transition-colors duration-200">
                    {service.title}
                  </h3>
                  <p className="font-body text-[14px] leading-[21px] text-[#52525B] text-pretty">
                    {service.shortDescription}
                  </p>
                </div>
                <div className="pt-2.5 border-t border-[#F4F4F5] flex items-center justify-between text-[13.5px] font-medium text-[#27272A] group-hover:text-[#DC2626] transition-colors duration-200">
                  <span>See what&apos;s included</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1.5"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
