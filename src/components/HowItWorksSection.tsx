const CLEAN_STEPS = [
  {
    number: '01',
    target: 1,
    title: 'Send a photo or call',
    description:
      'Upload a picture in our quote form or call (479) 348-0926 to tell us what needs to go.',
  },
  {
    number: '02',
    target: 2,
    title: 'Get an upfront price',
    description:
      'We give you a clear, straightforward price before we touch a single item. No surprises.',
  },
  {
    number: '03',
    target: 3,
    title: 'We haul it away',
    description:
      'We show up on time, load everything up, sweep the area clean, and haul it all away.',
  },
];

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="bg-[#0B0B0D] text-[#FAFAFA] py-16 sm:py-24 border-b border-[#27272A] scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="mb-10 sm:mb-12 max-w-xl">
          <h2
            data-motion="split-words"
            className="font-headline text-[36px] leading-[40px] sm:text-[46px] sm:leading-[50px] font-bold uppercase text-[#FAFAFA]"
          >
            How it works
          </h2>
          <p
            data-motion="fade-up"
            className="font-body text-[15px] leading-[23px] text-[#A1A1AA] mt-2"
          >
            No guessing or hidden dump fees — just three quick steps from photo to cleared space.
          </p>
        </div>

        {/* Scroll-scrubbed progress line connecting the 3 steps */}
        <div className="relative border-t border-[#27272A]">
          <div
            data-motion="process-line"
            aria-hidden="true"
            className="hidden md:block absolute top-[-1px] left-0 right-0 h-[2px] bg-gradient-to-r from-[#DC2626] via-[#EF4444] to-[#DC2626] origin-left will-change-transform"
          />

          <div
            data-motion="stagger-group"
            className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#27272A]"
          >
            {CLEAN_STEPS.map((step, index) => (
              <div
                key={step.number}
                data-motion="stagger-item"
                className={`py-8 md:py-10 flex flex-col items-start gap-3 ${
                  index === 0 ? 'md:pr-8' : index === 1 ? 'md:px-8' : 'md:pl-8'
                }`}
              >
                <span
                  data-motion="counter"
                  data-target={step.target}
                  data-pad="true"
                  className="font-headline text-[30px] leading-none font-bold text-[#DC2626] tabular-nums"
                >
                  {step.number}
                </span>
                <h3 className="font-body text-[20px] leading-[26px] font-semibold tracking-[-0.015em] text-[#FAFAFA]">
                  {step.title}
                </h3>
                <p className="font-body text-[14.5px] leading-[22px] text-[#A1A1AA] max-w-sm text-pretty">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
