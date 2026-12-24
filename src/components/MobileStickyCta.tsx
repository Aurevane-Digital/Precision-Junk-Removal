import { Phone } from 'lucide-react';
import { BRAND } from '../data/siteData';

interface MobileStickyCtaProps {
  visible: boolean;
  onJumpToQuote: () => void;
}

export function MobileStickyCta({ visible, onJumpToQuote }: MobileStickyCtaProps) {
  return (
    <div
      aria-hidden={!visible}
      className={`md:hidden fixed bottom-0 inset-x-0 z-40 px-3 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] bg-[#0B0B0D]/80 backdrop-blur-md shadow-[0_-1px_0_rgba(255,255,255,0.08)] transition-all duration-200 ease-out ${
        visible
          ? 'translate-y-0 opacity-100 pointer-events-auto'
          : 'translate-y-full opacity-0 pointer-events-none'
      }`}
    >
      <div className="flex items-center gap-2.5 max-w-lg mx-auto">
        <a
          href={BRAND.phoneHref}
          aria-label={`Call ${BRAND.phoneDisplay}`}
          tabIndex={visible ? 0 : -1}
          className="btn-dark flex-1 py-3 text-[13.5px] border border-white/15"
        >
          <Phone className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Call</span>
        </a>
        <button
          type="button"
          onClick={onJumpToQuote}
          tabIndex={visible ? 0 : -1}
          className="btn-primary flex-[1.5] py-3 text-[13.5px]"
        >
          <span>Get a free quote</span>
        </button>
      </div>
    </div>
  );
}
