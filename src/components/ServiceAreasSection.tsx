import { useState } from 'react';
import { ArrowRight, MapPin, Phone } from 'lucide-react';
import { BRAND, SERVICE_CITIES } from '../data/siteData';
import { Magnetic } from './Magnetic';
import { ServiceAreasMap } from './ServiceAreasMap';

interface ServiceAreasSectionProps {
  onSelectCity: (cityName: string) => void;
  onJumpToQuote: () => void;
}

export function ServiceAreasSection({
  onSelectCity,
  onJumpToQuote,
}: ServiceAreasSectionProps) {
  const [selectedMapCity, setSelectedMapCity] = useState<string | null>(null);

  return (
    <section
      id="service-areas"
      className="bg-[#F4F4F5] text-[#111113] py-16 sm:py-24 border-b border-[#E4E4E7] scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="mb-10 sm:mb-12 max-w-xl">
          <h2
            data-motion="split-words"
            className="font-headline text-[36px] leading-[40px] sm:text-[46px] sm:leading-[50px] font-bold uppercase text-[#111113] text-balance"
          >
            Serving all of Northwest Arkansas
          </h2>
          <p data-motion="fade-up" className="font-body text-[15px] leading-[23px] text-[#52525B] mt-2">
            Explore our{' '}
            <span
              data-motion="counter"
              data-target={SERVICE_CITIES.length}
              className="font-semibold text-[#111113] tabular-nums"
            >
              {SERVICE_CITIES.length}
            </span>{' '}
            primary cities on the map, click a town to zoom in, or start a quote right away.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Interactive Google Map */}
          <div data-motion="slide-left" className="lg:col-span-7">
            <ServiceAreasMap
              selectedCityName={selectedMapCity}
              onSelectCityPin={setSelectedMapCity}
              onRequestQuoteForCity={onSelectCity}
            />
          </div>

          {/* Charcoal Summary + City Directory */}
          <div
            data-motion="slide-right"
            className="lg:col-span-5 flex flex-col gap-6"
          >
            <div className="bg-[#141416] text-[#FAFAFA] rounded-[10px] p-6 sm:p-7 flex flex-col justify-between gap-5">
              <div className="flex flex-col gap-2">
                <h3 className="font-body text-[20px] leading-[26px] font-semibold tracking-[-0.015em] text-[#FAFAFA]">
                  Benton &amp; Washington Counties
                </h3>
                <p className="font-body text-[14px] leading-[22px] text-[#A1A1AA] text-pretty">
                  Based locally in Northwest Arkansas, our trucks and dump trailers run daily routes
                  across the entire I-49 corridor with straightforward scheduling.
                </p>
              </div>
              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                <span className="font-body text-[13px] text-[#A1A1AA]">Dispatch</span>
                <a
                  href={BRAND.phoneHref}
                  className="inline-flex items-center gap-2 font-body text-[16px] font-semibold text-[#FAFAFA] hover:text-[#DC2626] transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#DC2626]" aria-hidden="true" />
                  {BRAND.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="bg-[#FFFFFF] border border-[#E4E4E7] rounded-[10px] p-6 sm:p-7 flex flex-col justify-between gap-5 flex-1">
              <div>
                <h3 className="font-body text-[17px] leading-[23px] font-semibold tracking-[-0.01em] text-[#111113] mb-4">
                  Cities we cover
                </h3>
                <div className="grid grid-cols-2 gap-2.5">
                  {SERVICE_CITIES.map((city) => {
                    const isActive = selectedMapCity === city.name;
                    return (
                      <button
                        key={city.name}
                        type="button"
                        onClick={() => setSelectedMapCity(city.name)}
                        title={`Highlight ${city.name} on the map`}
                        className={`group rounded-[8px] border px-3 py-2.5 flex items-center gap-2 text-left transition-all duration-200 cursor-pointer ${
                          isActive
                            ? 'border-[#DC2626] bg-[#FEF2F2] text-[#111113]'
                            : 'border-[#E4E4E7] bg-[#FAFAFA] hover:bg-white hover:border-[#DC2626]/50 hover:-translate-y-0.5 hover:shadow-[0_6px_16px_rgba(0,0,0,0.05)]'
                        }`}
                      >
                        <MapPin
                          className={`w-3.5 h-3.5 shrink-0 transition-all duration-200 ${
                            isActive
                              ? 'text-[#DC2626]'
                              : 'text-[#A1A1AA] group-hover:text-[#DC2626] group-hover:-translate-y-0.5'
                          }`}
                          aria-hidden="true"
                        />
                        <span className="font-body text-[13.5px] font-medium text-[#111113] truncate">
                          {city.name}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#F4F4F5]">
                <p className="font-body text-[13px] text-[#71717A]">
                  Outside the circle? Call us — we likely cover it.
                </p>
                <Magnetic>
                  <button
                    type="button"
                    onClick={() =>
                      selectedMapCity ? onSelectCity(selectedMapCity) : onJumpToQuote()
                    }
                    className="group btn-primary"
                  >
                    <span>
                      {selectedMapCity ? `Quote in ${selectedMapCity}` : 'Check my area'}
                    </span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </button>
                </Magnetic>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

