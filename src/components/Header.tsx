import { useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { BRAND, NAV_LINKS } from '../data/siteData';

interface HeaderProps {
  pastHero: boolean;
}

export function Header({ pastHero }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-[background-color,box-shadow] duration-200 ${
        mobileOpen
          ? 'bg-[#0B0B0D]/96 md:backdrop-blur-md'
          : isScrolled
            ? 'bg-[#0B0B0D]/90 md:bg-[#0B0B0D]/60 md:backdrop-blur-md shadow-[0_1px_0_rgba(255,255,255,0.08)]'
            : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-4 sm:gap-8">
        <a
          href="#top"
          onClick={() => setMobileOpen(false)}
          aria-label="Precision Junk Removal Home"
          aria-hidden={!pastHero && !mobileOpen}
          tabIndex={pastHero || mobileOpen ? 0 : -1}
          className={`shrink-0 flex items-center transition-all duration-200 ${
            pastHero || mobileOpen
              ? 'opacity-100 translate-y-0 pointer-events-auto'
              : 'opacity-0 -translate-y-1 pointer-events-none'
          }`}
        >
          <img
            src={BRAND.logoUrl}
            alt={BRAND.name}
            loading="eager"
            decoding="async"
            fetchPriority="high"
            referrerPolicy="no-referrer"
            className="h-8 sm:h-9 w-auto object-contain"
          />
        </a>

        <nav className="hidden lg:flex items-center gap-6" aria-label="Main navigation">
          {NAV_LINKS.map((link, index) => (
            <a
              key={link.href}
              href={link.href}
              className={`nav-link-underline font-body text-[12px] font-semibold uppercase tracking-[0.1em] whitespace-nowrap shrink-0 transition-colors duration-150 ${
                index === 0
                  ? 'text-[#FAFAFA] hover:text-white'
                  : 'text-[#FAFAFA]/80 hover:text-[#FAFAFA]'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          {/* Desktop / tablet Call CTA: hidden on homepage hero, appears once scrolled past hero */}
          <a
            href={BRAND.phoneHref}
            aria-label={`Call ${BRAND.phoneDisplay}`}
            aria-hidden={!pastHero}
            tabIndex={pastHero ? 0 : -1}
            className={`hidden md:inline-flex btn-primary-sm transition-all duration-200 ${
              pastHero
                ? 'opacity-100 translate-y-0 pointer-events-auto'
                : 'opacity-0 -translate-y-1 pointer-events-none'
            }`}
          >
            <Phone className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Call</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-[6px] border border-white/20 bg-white/10 text-[#FAFAFA] hover:bg-white/15 hover:border-white/35 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#0B0B0D]/98 border-t border-white/10 px-5 pb-5 pt-1 shadow-lg">
          <nav className="flex flex-col divide-y divide-white/10" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-3 font-headline text-[16px] font-semibold uppercase tracking-[0.08em] text-[#FAFAFA] hover:text-[#DC2626] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
