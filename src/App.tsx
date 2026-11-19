import { useCallback, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { About } from './components/About';
import { Amenities } from './components/Amenities';
import { ContactBooking } from './components/ContactBooking';
import { Footer } from './components/Footer';
import { Gallery } from './components/Gallery';
import { Hero } from './components/Hero';
import { Location } from './components/Location';
import { Navbar } from './components/Navbar';
import { Rooms } from './components/Rooms';

export default function App() {
  const [preselectedRoom, setPreselectedRoom] = useState<string>('Standard Room');

  const handleSelectRoomInquiry = useCallback((roomName: string) => {
    setPreselectedRoom(roomName);
    const target = document.getElementById('contact');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#FAF8F4] text-[#0B1628]">
        <Navbar />
        <main className="flex-1">
          <Hero />
          <About />
          <Rooms onSelectRoomInquiry={handleSelectRoomInquiry} />
          <Amenities />
          <Gallery />
          <Location />
          <ContactBooking preselectedRoom={preselectedRoom} />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
