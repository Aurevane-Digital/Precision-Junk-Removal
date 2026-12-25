import { Mail, MapPin, Phone } from 'lucide-react';
import { BRAND, NAV_LINKS } from '../data/siteData';

export function Footer() {
  return (
    <footer
      id="contact"
      className="bg-[#0B0B0D] text-[#FAFAFA] pt-14 pb-24 md:py-16 border-t border-[#27272A] scroll-mt-20"
    >
      <div
        data-motion="stagger-group"
        className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#27272A]"
      >
        <div data-motion="stagger-item" className="md:col-span-5 flex flex-col gap-4">
          <a href="#top" className="inline-block w-fit" aria-label={BRAND.name}>
            <img
              src={BRAND.logoUrl}
              alt={BRAND.name}
              referrerPolicy="no-referrer"
              className="h-11 w-auto object-contain"
            />
          </a>
          <p className="font-body text-[14px] leading-[22px] text-[#A1A1AA] max-w-sm text-pretty">
            Full-service junk removal, cleanouts, construction debris hauling, equipment work, and
            dump trailer rentals across Northwest Arkansas.
          </p>
        </div>

        <div data-motion="stagger-item" className="md:col-span-3 flex flex-col gap-3">
          <h3 className="font-body text-[13px] font-semibold text-[#FAFAFA]">Pages</h3>
          <ul className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="font-body text-[13.5px] text-[#A1A1AA] hover:text-[#FAFAFA] transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div data-motion="stagger-item" className="md:col-span-4 flex flex-col gap-3">
          <h3 className="font-body text-[13px] font-semibold text-[#FAFAFA]">Contact</h3>
          <ul className="flex flex-col gap-2.5">
            <li className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-[#DC2626] shrink-0" aria-hidden="true" />
              <a
                href={BRAND.phoneHref}
                className="font-body text-[14px] text-[#FAFAFA] hover:text-[#DC2626] transition-colors tabular-nums"
              >
                {BRAND.phoneDisplay}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-[#DC2626] shrink-0" aria-hidden="true" />
              <a
                href={BRAND.emailHref}
                className="font-body text-[13.5px] text-[#A1A1AA] hover:text-[#FAFAFA] break-all transition-colors"
              >
                {BRAND.email}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <MapPin className="w-4 h-4 text-[#DC2626] shrink-0" aria-hidden="true" />
              <span className="font-body text-[13.5px] text-[#A1A1AA]">{BRAND.region}</span>
            </li>
          </ul>

          <div className="flex items-center gap-2.5 pt-2">
            <a
              href={BRAND.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Precision Junk Removal on Facebook"
              className="w-9 h-9 inline-flex items-center justify-center rounded-[6px] border border-white/15 bg-white/[0.04] hover:border-white/35 hover:bg-white/10 text-[#FAFAFA] transition-colors duration-150"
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
              className="w-9 h-9 inline-flex items-center justify-center rounded-[6px] border border-white/15 bg-white/[0.04] hover:border-white/35 hover:bg-white/10 text-[#FAFAFA] transition-colors duration-150"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="font-body text-[13px] text-[#71717A]">
          © {BRAND.name} · {BRAND.region}
        </p>

        <a
          href={BRAND.developerUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 font-body text-[13px] text-[#A1A1AA] hover:text-[#FAFAFA] transition-colors duration-150"
        >
          <span>Developed by {BRAND.developerName}</span>
          <img
            src={BRAND.developerLogoUrl}
            alt={BRAND.developerName}
            loading="eager"
            decoding="async"
            referrerPolicy="no-referrer"
            className="h-5 w-5 object-contain"
          />
        </a>

        <p className="font-body text-[13px] text-[#71717A]">Licensed &amp; Insured</p>
      </div>
    </footer>
  );
}
