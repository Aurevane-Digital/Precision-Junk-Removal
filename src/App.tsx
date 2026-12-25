import { useCallback, useEffect, useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { TrustStrip } from './components/TrustStrip';
import { QuoteSection } from './components/QuoteSection';
import { ServicesSection } from './components/ServicesSection';
import { BiggerJobsBand } from './components/BiggerJobsBand';
import { GallerySection } from './components/GallerySection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { ReviewsSection } from './components/ReviewsSection';
import { ServiceAreasSection } from './components/ServiceAreasSection';
import { FaqSection } from './components/FaqSection';
import { FinalCtaBanner } from './components/FinalCtaBanner';
import { Footer } from './components/Footer';
import { ServiceModal } from './components/ServiceModal';
import { GalleryLightbox } from './components/GalleryLightbox';
import { AllReviewsModal } from './components/AllReviewsModal';
import { MobileStickyCta } from './components/MobileStickyCta';
import { SiteMotionController } from './components/SiteMotionController';
import { QuoteServiceOption, ServiceItem } from './data/siteData';

export default function App() {
  const [selectedQuoteService, setSelectedQuoteService] =
    useState<QuoteServiceOption>('Single item');
  const [prefillCity, setPrefillCity] = useState('');
  const [activeServiceModal, setActiveServiceModal] = useState<ServiceItem | null>(null);
  const [activeGalleryIndex, setActiveGalleryIndex] = useState<number | null>(null);
  const [reviewsModalOpen, setReviewsModalOpen] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const [halfwayHero, setHalfwayHero] = useState(false);
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  useEffect(() => {
    const handleQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
  }, []);

  useEffect(() => {
    const heroEl = document.getElementById('hero');
    let heroHeight = heroEl ? heroEl.offsetHeight : 600;
    let rafId: number | null = null;

    const updateThresholds = () => {
      rafId = null;
      const y = window.scrollY;
      setHalfwayHero(y >= heroHeight * 0.5);
      setPastHero(y >= heroHeight * 0.92);
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateThresholds);
      }
    };

    const onResize = () => {
      if (heroEl) heroHeight = heroEl.offsetHeight;
      updateThresholds();
    };

    updateThresholds();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  const scrollToQuote = useCallback(() => {
    const el = document.getElementById('quote-form');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleRequestQuoteForService = useCallback(
    (option: QuoteServiceOption) => {
      setSelectedQuoteService(option);
      setActiveServiceModal(null);
      scrollToQuote();
    },
    [scrollToQuote]
  );

  const handleSelectCity = useCallback(
    (cityName: string) => {
      setPrefillCity(cityName);
      scrollToQuote();
    },
    [scrollToQuote]
  );

  const handleLightboxQuote = useCallback(
    (option: QuoteServiceOption, city: string) => {
      setSelectedQuoteService(option);
      setPrefillCity(city);
      setActiveGalleryIndex(null);
      scrollToQuote();
    },
    [scrollToQuote]
  );

  return (
    <div className="min-h-screen bg-[#0B0B0D] text-[#FAFAFA] font-body antialiased">
      {mapsQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}
      <SiteMotionController />
      <Header pastHero={pastHero} showLogo={halfwayHero} />

      <main id="top">
        <Hero onJumpToQuote={scrollToQuote} />
        <TrustStrip />
        <QuoteSection
          selectedService={selectedQuoteService}
          onServiceChange={setSelectedQuoteService}
          prefillCity={prefillCity}
          onClearPrefillCity={() => setPrefillCity('')}
        />
        <ServicesSection
          onSelectService={setActiveServiceModal}
          onJumpToQuote={scrollToQuote}
        />
        <BiggerJobsBand
          onRequestEquipmentQuote={() => handleRequestQuoteForService('Equipment work')}
        />
        <GallerySection onOpenLightbox={setActiveGalleryIndex} />
        <HowItWorksSection />
        <ReviewsSection onOpenAllReviews={() => setReviewsModalOpen(true)} />
        <ServiceAreasSection
          onSelectCity={handleSelectCity}
          onJumpToQuote={scrollToQuote}
        />
        <FaqSection />
        <FinalCtaBanner onJumpToQuote={scrollToQuote} />
      </main>

      <Footer />

      <MobileStickyCta visible={pastHero} onJumpToQuote={scrollToQuote} />

      <ServiceModal
        service={activeServiceModal}
        onClose={() => setActiveServiceModal(null)}
        onRequestQuote={handleRequestQuoteForService}
      />

      <GalleryLightbox
        activeIndex={activeGalleryIndex}
        onClose={() => setActiveGalleryIndex(null)}
        onChangeIndex={setActiveGalleryIndex}
        onRequestQuote={handleLightboxQuote}
      />

      <AllReviewsModal
        isOpen={reviewsModalOpen}
        onClose={() => setReviewsModalOpen(false)}
      />
    </div>
  );
}
