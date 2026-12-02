import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { About } from './components/About';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { SafeBoundary } from './components/SafeBoundary';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { LanguageProvider } from './context/LanguageContext';
import { ThemeProvider } from './context/ThemeContext';

const ThreeBackground = lazy(() => import('./components/ThreeBackground'));
const Rooms = lazy(() => import('./components/Rooms').then((m) => ({ default: m.Rooms })));
const DiningSection = lazy(() =>
  import('./components/DiningSection').then((m) => ({ default: m.DiningSection }))
);
const EventsSection = lazy(() =>
  import('./components/EventsSection').then((m) => ({ default: m.EventsSection }))
);
const Amenities = lazy(() =>
  import('./components/Amenities').then((m) => ({ default: m.Amenities }))
);
const Gallery = lazy(() =>
  import('./components/Gallery').then((m) => ({ default: m.Gallery }))
);
const Location = lazy(() =>
  import('./components/Location').then((m) => ({ default: m.Location }))
);
const FaqSection = lazy(() =>
  import('./components/FaqSection').then((m) => ({ default: m.FaqSection }))
);
const ContactBooking = lazy(() =>
  import('./components/ContactBooking').then((m) => ({ default: m.ContactBooking }))
);
const Footer = lazy(() =>
  import('./components/Footer').then((m) => ({ default: m.Footer }))
);

function SectionFallback() {
  return <div className="min-h-[320px]" aria-hidden="true" />;
}

export default function App() {
  const [preselectedRoomId, setPreselectedRoomId] = useState<string>('ac-room');
  const [showBg, setShowBg] = useState(false);

  // Defer 3D WebGL initialization until after initial Hero paint, and warm-preload section chunks on idle
  useEffect(() => {
    const preloadSections = () => {
      void import('./components/Rooms');
      void import('./components/DiningSection');
      void import('./components/EventsSection');
      void import('./components/Amenities');
      void import('./components/Gallery');
      void import('./components/Location');
      void import('./components/FaqSection');
      void import('./components/ContactBooking');
      void import('./components/Footer');
      setShowBg(true);
    };

    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (typeof win.requestIdleCallback === 'function') {
      const idleId = win.requestIdleCallback(preloadSections, { timeout: 600 });
      return () => win.cancelIdleCallback?.(idleId);
    }

    const timer = window.setTimeout(preloadSections, 120);
    return () => window.clearTimeout(timer);
  }, []);

  const handleSelectInquiry = useCallback((preferenceId: string) => {
    setPreselectedRoomId(preferenceId);
    const target = document.getElementById('contact');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <ThemeProvider>
      <LanguageProvider>
        <MotionConfig reducedMotion="user">
          <div className="min-h-screen flex flex-col bg-[#FAF8F4] dark:bg-[#070F1D] text-[#0B1628] dark:text-[#FAF8F4] overflow-x-clip transition-colors duration-300">
            {showBg && (
              <SafeBoundary>
                <Suspense fallback={null}>
                  <ThreeBackground />
                </Suspense>
              </SafeBoundary>
            )}
            <ScrollProgressBar />
            <Navbar />
            <main className="flex-1">
              <Hero />
              <About />
              <Suspense fallback={<SectionFallback />}>
                <Rooms onSelectRoomInquiry={handleSelectInquiry} />
              </Suspense>
              <Suspense fallback={<SectionFallback />}>
                <DiningSection onSelectDiningInquiry={handleSelectInquiry} />
              </Suspense>
              <Suspense fallback={<SectionFallback />}>
                <EventsSection onSelectEventInquiry={handleSelectInquiry} />
              </Suspense>
              <Suspense fallback={<SectionFallback />}>
                <Amenities />
              </Suspense>
              <Suspense fallback={<SectionFallback />}>
                <Gallery />
              </Suspense>
              <Suspense fallback={<SectionFallback />}>
                <Location />
              </Suspense>
              <Suspense fallback={<SectionFallback />}>
                <FaqSection />
              </Suspense>
              <Suspense fallback={<SectionFallback />}>
                <ContactBooking preselectedRoomId={preselectedRoomId} />
              </Suspense>
            </main>
            <Suspense fallback={null}>
              <Footer />
            </Suspense>
            <FloatingWhatsApp />
          </div>
        </MotionConfig>
      </LanguageProvider>
    </ThemeProvider>
  );
}
