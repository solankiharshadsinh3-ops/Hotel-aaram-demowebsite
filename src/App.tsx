import { lazy, Suspense, useCallback, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { About } from './components/About';
import { Amenities } from './components/Amenities';
import { ContactBooking } from './components/ContactBooking';
import { DiningSection } from './components/DiningSection';
import { EventsSection } from './components/EventsSection';
import { FaqSection } from './components/FaqSection';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { Gallery } from './components/Gallery';
import { Hero } from './components/Hero';
import { Location } from './components/Location';
import { Navbar } from './components/Navbar';
import { Rooms } from './components/Rooms';
import { SafeBoundary } from './components/SafeBoundary';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { LanguageProvider } from './context/LanguageContext';
import { ThemeProvider } from './context/ThemeContext';

const ThreeBackground = lazy(() => import('./components/ThreeBackground'));

export default function App() {
  const [preselectedRoomId, setPreselectedRoomId] = useState<string>('ac-room');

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
            <SafeBoundary>
              <Suspense fallback={null}>
                <ThreeBackground />
              </Suspense>
            </SafeBoundary>
            <ScrollProgressBar />
            <Navbar />
            <main className="flex-1">
              <Hero />
              <About />
              <Rooms onSelectRoomInquiry={handleSelectInquiry} />
              <DiningSection onSelectDiningInquiry={handleSelectInquiry} />
              <EventsSection onSelectEventInquiry={handleSelectInquiry} />
              <Amenities />
              <Gallery />
              <Location />
              <FaqSection />
              <ContactBooking preselectedRoomId={preselectedRoomId} />
            </main>
            <Footer />
            <FloatingWhatsApp />
          </div>
        </MotionConfig>
      </LanguageProvider>
    </ThemeProvider>
  );
}
