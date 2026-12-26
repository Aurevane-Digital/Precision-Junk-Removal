import { BRAND } from '../data/siteData';

type BrandLogoVariant = 'hero' | 'header' | 'footer';

interface BrandLogoProps {
  variant: BrandLogoVariant;
  className?: string;
  'data-hero'?: string;
}

const VARIANT_CLASSES: Record<BrandLogoVariant, string> = {
  hero: 'h-20 md:h-24 w-auto object-contain mb-1 drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)]',
  header: 'h-8 sm:h-9 w-auto object-contain',
  footer: 'h-11 w-auto object-contain',
};

export function BrandLogo({ variant, className = '', 'data-hero': dataHero }: BrandLogoProps) {
  return (
    <span
      data-hero={dataHero}
      onContextMenu={(e) => e.preventDefault()}
      onDragStart={(e) => e.preventDefault()}
      className={`no-select-media select-none inline-flex items-center shrink-0 ${className}`}
    >
      <img
        src={BRAND.logoUrl}
        alt={BRAND.name}
        loading="eager"
        decoding="sync"
        fetchPriority="high"
        draggable={false}
        onContextMenu={(e) => e.preventDefault()}
        onDragStart={(e) => e.preventDefault()}
        className={`no-select-media select-none pointer-events-none ${VARIANT_CLASSES[variant]}`}
      />
    </span>
  );
}
