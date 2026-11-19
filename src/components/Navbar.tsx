import { useEffect, useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { buildWhatsAppUrl, hotelConfig } from '../config/hotelConfig';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Rooms', href: '#rooms' },
  { label: 'Amenities', href: '#amenities' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Location', href: '#location' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const whatsappHref = buildWhatsAppUrl(
    'Hello Hotel Aaram Kalupur, I would like to inquire about room availability and booking.'
  );

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
        isScrolled || mobileOpen
          ? 'bg-[#0B1628]/95 backdrop-blur-md border-b border-[#C6A464]/20 shadow-sm'
          : 'bg-gradient-to-b from-[#0B1628]/80 via-[#0B1628]/45 to-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 lg:h-[72px] flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Single-element brand wordmark */}
        <a
          href="#home"
          onClick={() => setMobileOpen(false)}
          className="font-serif text-2xl sm:text-[26px] font-semibold tracking-[0.18em] text-[#FAF8F4] hover:text-[#D6BA82] transition-colors whitespace-nowrap shrink-0"
        >
          {hotelConfig.brandShort}
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-5 lg:gap-7 text-[13px] lg:text-sm font-medium text-[#FAF8F4]/90"
        >
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 hover:text-[#D6BA82] transition-colors whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-px after:bg-[#C6A464] hover:after:w-full after:transition-all after:duration-200"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Toggle */}
        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-3.5 sm:px-4 py-2 min-h-[40px] rounded-md bg-[#C6A464] hover:bg-[#D6BA82] text-[#0B1628] text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
          >
            <MessageCircle className="w-4 h-4 shrink-0" strokeWidth={2} />
            <span>WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-[#FAF8F4]/25 text-[#FAF8F4] hover:bg-[#FAF8F4]/10 transition-colors shrink-0"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden bg-[#0B1628] border-t border-[#C6A464]/20 px-5 pt-4 pb-7 shadow-xl"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col divide-y divide-[#FAF8F4]/10">
              {navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-3.5 text-base font-medium text-[#FAF8F4] hover:text-[#D6BA82] transition-colors flex items-center justify-between"
                >
                  <span>{item.label}</span>
                  <span className="text-[#C6A464] text-sm" aria-hidden="true">
                    →
                  </span>
                </a>
              ))}
            </nav>
            <div className="mt-5 pt-4 border-t border-[#FAF8F4]/15 flex flex-col gap-3">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-[#C6A464] hover:bg-[#D6BA82] text-[#0B1628] text-sm font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp for Booking</span>
              </a>
              <p className="text-xs text-center text-[#E5DDD0]/75">
                {hotelConfig.addressLine1}, {hotelConfig.addressLine2}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
