import { ArrowRight } from 'lucide-react';
import { RECENT_JOBS } from '../data/siteData';
import { ResilientImage } from './ResilientImage';
import { Magnetic } from './Magnetic';

interface GallerySectionProps {
  onOpenLightbox: (index: number) => void;
}

export function GallerySection({ onOpenLightbox }: GallerySectionProps) {
  return (
    <section
      id="gallery"
      className="bg-[#F4F4F5] text-[#111113] py-16 sm:py-24 border-b border-[#E4E4E7] scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div className="flex flex-col gap-2 max-w-xl">
            <h2
              data-motion="split-words"
              className="font-headline text-[36px] leading-[40px] sm:text-[46px] sm:leading-[50px] font-bold uppercase text-[#111113]"
            >
              Recent jobs
            </h2>
            <p
              data-motion="fade-up"
              className="font-body text-[15px] leading-[23px] text-[#52525B] text-pretty"
            >
              Real cleanouts, trailer loads, and property clears across Bentonville, Rogers, Bella
              Vista, and Fayetteville.
            </p>
          </div>
          <div data-motion="fade-up" className="self-start md:self-auto">
            <Magnetic>
              <button
                type="button"
                onClick={() => onOpenLightbox(0)}
                className="group btn-outline-light"
              >
                <span>Open gallery</span>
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
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {RECENT_JOBS.map((job, index) => (
            <button
              key={job.id}
              data-motion="stagger-item"
              type="button"
              onClick={() => onOpenLightbox(index)}
              className="group text-left cursor-pointer flex flex-col gap-3"
            >
              <div
                data-motion="clip-image"
                className="aspect-[4/3] w-full overflow-hidden rounded-[10px] bg-[#1C1C20] border border-[#E4E4E7] transition-shadow duration-300 group-hover:shadow-[0_14px_30px_rgba(0,0,0,0.1)]"
              >
                <div data-motion="clip-inner" className="w-full h-full">
                  <div data-motion="scrub-img" className="w-full h-full">
                    <ResilientImage
                      src={job.imageUrl}
                      alt={job.imageAlt}
                      fallbackLabel={job.city}
                      loading="lazy"
                      className={`w-full h-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        job.scaleClass || 'group-hover:scale-[1.06]'
                      }`}
                    />
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-0.5 px-0.5">
                <span className="font-body text-[15px] font-semibold tracking-[-0.01em] text-[#111113] group-hover:text-[#DC2626] transition-colors duration-200">
                  {job.title}
                </span>
                <span className="font-body text-[13px] text-[#71717A]">{job.city}, AR</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
