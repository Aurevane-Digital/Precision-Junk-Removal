import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { BRAND, FAQ_ITEMS } from '../data/siteData';

export function FaqSection() {
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? '' : id));
  };

  return (
    <section
      id="faq"
      className="bg-[#FFFFFF] text-[#111113] py-16 sm:py-24 border-b border-[#E4E4E7] scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        <div className="lg:col-span-4 flex flex-col gap-3">
          <h2
            data-motion="split-words"
            className="font-headline text-[36px] leading-[40px] sm:text-[44px] sm:leading-[48px] font-bold uppercase text-[#111113]"
          >
            Questions, answered
          </h2>
          <p data-motion="fade-up" className="font-body text-[14.5px] leading-[23px] text-[#52525B]">
            Have something unusual to haul? Text a photo or call{' '}
            <a
              href={BRAND.phoneHref}
              className="font-semibold text-[#111113] underline underline-offset-4 decoration-[#D4D4D8] hover:decoration-[#DC2626] tabular-nums transition-colors"
            >
              {BRAND.phoneDisplay}
            </a>{' '}
            and we&apos;ll give you a quick answer.
          </p>
        </div>

        <div
          data-motion="stagger-group"
          className="lg:col-span-8 divide-y divide-[#E4E4E7] border-t border-b border-[#E4E4E7]"
        >
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} data-motion="stagger-item" className="py-5">
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  className="w-full flex items-center justify-between gap-4 text-left font-body text-[17px] leading-[24px] font-semibold tracking-[-0.01em] text-[#111113] hover:text-[#DC2626] transition-colors cursor-pointer"
                >
                  <span>{item.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#71717A] shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      isOpen ? 'rotate-180 text-[#DC2626]' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                <div
                  id={`faq-panel-${item.id}`}
                  aria-hidden={!isOpen}
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p
                      className={`pt-3 pr-8 font-body text-[14.5px] leading-[23px] text-[#52525B] text-pretty transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        isOpen ? 'translate-y-0' : '-translate-y-1.5'
                      }`}
                    >
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
