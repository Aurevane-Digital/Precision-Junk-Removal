import { useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { BRAND, NAV_LINKS } from '../data/siteData';

interface HeaderProps {
  pastHero: boolean;
  showLogo: boolean;
}

export function Header({ pastHero, showLogo }: HeaderProps) {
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
          aria-hidden={!showLogo && !mobileOpen}
          tabIndex={showLogo || mobileOpen ? 0 : -1}
          className={`shrink-0 flex items-center transition-[opacity,transform] duration-200 ${
            showLogo || mobileOpen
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

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {/* Desktop / tablet Call CTA: hidden on homepage hero, appears once scrolled past hero */}
          <a
            href={BRAND.phoneHref}
            aria-label={`Call ${BRAND.phoneDisplay}`}
            aria-hidden={!pastHero}
            tabIndex={pastHero ? 0 : -1}
            className={`hidden md:inline-flex mr-1 btn-primary-sm transition-[opacity,transform] duration-200 ${
              pastHero
                ? 'opacity-100 translate-y-0 pointer-events-auto'
                : 'opacity-0 -translate-y-1 pointer-events-none'
            }`}
          >
            <Phone className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Call</span>
          </a>

          <a
            href={BRAND.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Precision Junk Removal on Facebook"
            className="inline-flex items-center justify-center w-8 h-8 rounded-[6px] text-[#FAFAFA]/85 hover:text-[#FFFFFF] hover:bg-white/10 transition-colors duration-150"
          >
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M22.675 0H1.325C.593 0 0 .593 0 1.325v21.351C0 23.407.593 24 1.325 24H12.82v-9.294H9.692v-3.622h3.128V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116c.73 0 1.323-.593 1.323-1.325V1.325C24 .593 23.407 0 22.675 0z" />
            </svg>
          </a>

          <a
            href={BRAND.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Precision Junk Removal on Instagram"
            className="inline-flex items-center justify-center w-8 h-8 rounded-[6px] text-[#FAFAFA]/85 hover:text-[#FFFFFF] hover:bg-white/10 transition-colors duration-150"
          >
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
            </svg>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden ml-0.5 inline-flex items-center justify-center w-9 h-9 rounded-[6px] border border-white/20 bg-white/10 text-[#FAFAFA] hover:bg-white/15 hover:border-white/35 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileOpen && (
        <div className="animate-drawer-in lg:hidden bg-[#0B0B0D]/98 border-t border-white/10 px-5 pb-5 pt-1 shadow-lg">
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

      {/* Subtle architectural scroll-progress hairline */}
      <div
        aria-hidden="true"
        data-motion="scroll-progress"
        className={`absolute bottom-0 inset-x-0 h-[1.5px] bg-[#DC2626] origin-left scale-x-0 pointer-events-none transition-opacity duration-200 ${
          isScrolled ? 'opacity-90' : 'opacity-0'
        }`}
      />
    </header>
  );
}
