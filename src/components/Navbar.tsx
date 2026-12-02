import { useEffect, useState } from 'react';
import { MapPin, Menu, MessageCircle, Phone, PhoneCall, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { buildWhatsAppUrl, hotelConfig } from '../config/hotelConfig';
import { useLanguage } from '../context/LanguageContext';
import { LanguageSelector } from './LanguageSelector';
import { ThemeToggle } from './ThemeToggle';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { t } = useLanguage();

  const navLinks = [
    { label: t.nav.home, href: '#home' },
    { label: t.nav.rooms, href: '#rooms' },
    { label: t.nav.dining, href: '#dining' },
    { label: t.nav.events, href: '#events' },
    { label: t.nav.gallery, href: '#gallery' },
    { label: t.nav.contact, href: '#contact' },
  ];

  const mobileLinks = [
    { label: t.nav.home, href: '#home' },
    { label: t.nav.rooms, href: '#rooms' },
    { label: t.nav.dining, href: '#dining' },
    { label: t.nav.events, href: '#events' },
    { label: t.nav.amenities, href: '#amenities' },
    { label: t.nav.gallery, href: '#gallery' },
    { label: t.nav.location, href: '#location' },
    { label: t.nav.contact, href: '#contact' },
  ];

  useEffect(() => {
    let prevScrolled = window.scrollY > 36;
    setIsScrolled(prevScrolled);
    const onScroll = () => {
      const next = window.scrollY > 36;
      if (next !== prevScrolled) {
        prevScrolled = next;
        setIsScrolled(next);
      }
    };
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

  const handleMobileLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    setMobileOpen(false);
    document.body.style.overflow = '';
    if (href.startsWith('#')) {
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        window.requestAnimationFrame(() => {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      }
    }
  };

  const whatsappHref = buildWhatsAppUrl(t.hero.defaultWhatsAppMsg);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
        isScrolled || mobileOpen
          ? 'bg-[#0B1628]/96 border-b border-[#C6A464]/25 shadow-sm'
          : 'bg-gradient-to-b from-[#0B1628]/85 via-[#0B1628]/50 to-transparent'
      }`}
    >
      <div className="relative z-40 max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 lg:h-[72px] flex items-center justify-between gap-2 sm:gap-4 lg:gap-6">
        {/* Zone 1: Brand logo & wordmark */}
        <a
          href="#home"
          onClick={() => setMobileOpen(false)}
          className="inline-flex items-center gap-2 sm:gap-3 text-[#FAF8F4] hover:text-[#D6BA82] transition-colors min-w-0 md:shrink-0"
        >
          <span className="h-9 w-9 sm:h-11 sm:w-11 rounded-full bg-[#0B1628] flex items-center justify-center border border-[#C6A464]/60 shadow-sm shrink-0 overflow-hidden">
            <img
              src={hotelConfig.logoImage}
              alt={`${hotelConfig.hotelName} logo`}
              width={44}
              height={44}
              decoding="async"
              className="w-full h-full object-cover scale-[1.08]"
            />
          </span>
          <span className="flex flex-col leading-none min-w-0">
            <span className="font-serif text-[12px] min-[375px]:text-[13.5px] sm:text-base lg:text-lg font-semibold tracking-[0.1em] sm:tracking-[0.12em] leading-tight whitespace-nowrap truncate">
              AMRIT HOTEL
            </span>
            <span className="font-sans text-[8.5px] min-[375px]:text-[9.5px] sm:text-[10px] lg:text-[11px] font-medium tracking-[0.04em] sm:tracking-[0.05em] text-[#D6BA82] leading-tight mt-0.5 whitespace-nowrap truncate">
              {t.nav.brandSubline}
            </span>
          </span>
        </a>

        {/* Zone 2: Clean single-line desktop navigation links */}
        <nav
          aria-label={t.nav.primaryNavAria}
          className="hidden md:flex items-center gap-3 lg:gap-5 xl:gap-6 text-xs lg:text-sm font-medium text-[#FAF8F4]/90"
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

        {/* Zone 3: Theme Toggle + Language Selector + Desktop/Tablet WhatsApp Action + Mobile Hamburger */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0 ml-auto md:ml-0">
          <ThemeToggle />
          <LanguageSelector />

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.nav.whatsappShort}
            className="hidden sm:inline-flex items-center justify-center gap-2 px-3.5 py-2 min-h-[40px] rounded-md bg-[#C6A464] hover:bg-[#FAF8F4] text-[#0B1628] text-xs sm:text-sm font-semibold transition-colors duration-200 whitespace-nowrap shrink-0"
          >
            <MessageCircle className="w-4 h-4 shrink-0" strokeWidth={2} />
            <span>{t.nav.whatsappShort}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            className={`md:hidden inline-flex items-center justify-center w-10 h-10 rounded-md border transition-colors duration-200 shrink-0 shadow-[0_2px_10px_rgba(0,0,0,0.35)] ${
              mobileOpen
                ? 'bg-[#C6A464] text-[#0B1628] border-[#C6A464]'
                : 'bg-[#0B1628]/90 text-[#FAF8F4] border-[#C6A464]/65 hover:bg-[#C6A464] hover:text-[#0B1628] hover:border-[#C6A464]'
            }`}
          >
            {mobileOpen ? (
              <X className="w-5 h-5" strokeWidth={2.25} />
            ) : (
              <Menu className="w-5 h-5" strokeWidth={2.25} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer & Outside Backdrop */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              key="mobile-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileOpen(false)}
              aria-hidden="true"
              className="md:hidden fixed inset-0 top-16 bg-[#070F1D]/70 z-30"
            />
            <motion.div
              key="mobile-drawer"
              id="mobile-navigation-drawer"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="md:hidden relative z-40 bg-[#0B1628] border-t border-[#C6A464]/25 px-5 pt-4 pb-7 shadow-2xl max-h-[calc(100svh-64px)] overflow-y-auto"
            >
              <nav aria-label={t.nav.mobileNavAria} className="flex flex-col divide-y divide-[#FAF8F4]/10">
                {mobileLinks.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => handleMobileLinkClick(e, item.href)}
                    className="py-3 text-base font-medium text-[#FAF8F4] hover:text-[#D6BA82] transition-colors flex items-center justify-between"
                  >
                    <span>{item.label}</span>
                    <span className="text-[#C6A464] text-sm" aria-hidden="true">
                      →
                    </span>
                  </a>
                ))}
              </nav>
              <div className="mt-5 pt-4 border-t border-[#FAF8F4]/15 flex flex-col gap-3">
                <ThemeToggle showLabel className="w-full" />

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-[#C6A464] hover:bg-[#FAF8F4] text-[#0B1628] text-sm font-semibold transition-colors duration-200"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{t.nav.whatsappBooking}</span>
                </a>

                <div className="grid grid-cols-1 gap-2.5">
                  <div className="grid grid-cols-2 gap-2.5">
                    <a
                      href={hotelConfig.callMobileHref}
                      onClick={() => setMobileOpen(false)}
                      className="group min-h-[42px] inline-flex items-center justify-center gap-2 px-3 py-2.5 rounded-md border border-[#FAF8F4]/20 text-[#FAF8F4] hover:bg-[#C6A464] hover:text-[#0B1628] hover:border-[#C6A464] text-xs font-medium transition-colors duration-200"
                    >
                      <PhoneCall className="w-3.5 h-3.5 text-[#D6BA82] group-hover:text-[#0B1628] transition-colors shrink-0" />
                      <span className="truncate">{t.nav.callMobile}</span>
                    </a>
                    <a
                      href={hotelConfig.callLandlineHref}
                      onClick={() => setMobileOpen(false)}
                      className="group min-h-[42px] inline-flex items-center justify-center gap-2 px-3 py-2.5 rounded-md border border-[#FAF8F4]/20 text-[#FAF8F4] hover:bg-[#C6A464] hover:text-[#0B1628] hover:border-[#C6A464] text-xs font-medium transition-colors duration-200"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#D6BA82] group-hover:text-[#0B1628] transition-colors shrink-0" />
                      <span className="truncate">{t.nav.callLandline}</span>
                    </a>
                  </div>
                  <a
                    href={hotelConfig.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMobileOpen(false)}
                    className="group min-h-[42px] inline-flex items-center justify-center gap-2 px-3 py-2.5 rounded-md border border-[#FAF8F4]/20 text-[#FAF8F4] hover:bg-[#C6A464] hover:text-[#0B1628] hover:border-[#C6A464] text-xs font-medium transition-colors duration-200"
                  >
                    <MapPin className="w-3.5 h-3.5 text-[#D6BA82] group-hover:text-[#0B1628] transition-colors shrink-0" />
                    <span className="truncate">{t.nav.directions}</span>
                  </a>
                </div>

                <p className="text-xs text-center text-[#E5DDD0]/75">
                  {t.footer.address}
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
