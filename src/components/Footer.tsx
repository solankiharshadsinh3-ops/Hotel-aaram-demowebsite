import { ExternalLink, Instagram, Mail, MapPin, MessageCircle, PhoneCall } from 'lucide-react';
import { buildWhatsAppUrl, hotelConfig } from '../config/hotelConfig';
import { useLanguage } from '../context/LanguageContext';

export function Footer() {
  const { t } = useLanguage();

  const quickLinks = [
    { label: t.nav.home, href: '#home' },
    { label: t.about.kicker, href: '#about' },
    { label: t.nav.rooms, href: '#rooms' },
    { label: t.nav.amenities, href: '#amenities' },
    { label: t.nav.gallery, href: '#gallery' },
    { label: t.nav.location, href: '#location' },
    { label: t.faq.quickNavLabel, href: '#faq' },
    { label: t.nav.contact, href: '#contact' },
  ];

  const whatsappUrl = buildWhatsAppUrl(t.hero.defaultWhatsAppMsg);

  return (
    <footer className="bg-[#0B1628] dark:bg-[#050B16] text-[#FAF8F4] border-t border-[#C6A464]/20 transition-colors duration-300">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#FAF8F4]/10">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a
              href="#home"
              className="inline-flex items-center gap-4 group"
              aria-label={hotelConfig.hotelName}
            >
              <span className="w-24 h-24 sm:w-28 sm:h-28 rounded-xl bg-white p-2.5 flex items-center justify-center border border-[#C6A464]/35 shadow-md shrink-0 overflow-hidden">
                <img
                  src={hotelConfig.logoImage}
                  alt={`${hotelConfig.hotelName} official logo`}
                  className="w-full h-full object-contain"
                />
              </span>
              <div>
                <span className="block font-serif text-2xl sm:text-3xl font-semibold tracking-[0.16em] text-[#FAF8F4] group-hover:text-[#D6BA82] transition-colors">
                  {hotelConfig.brandShort}
                </span>
                <span className="mt-1 block text-sm font-medium text-[#D6BA82]">
                  {hotelConfig.hotelName}
                </span>
              </div>
            </a>
            <p className="mt-4 text-sm text-[#E5DDD0]/80 leading-relaxed max-w-sm">
              {t.footer.tagline}
            </p>
            <div className="mt-4 space-y-2 text-xs text-[#E5DDD0]/75">
              <p>{t.footer.address}</p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-1">
                <a
                  href={hotelConfig.callPhoneHref}
                  className="inline-flex items-center gap-1.5 hover:text-[#D6BA82] transition-colors tabular-nums"
                >
                  <PhoneCall className="w-3.5 h-3.5 text-[#D6BA82]" />
                  <span>{hotelConfig.displayPhone}</span>
                </a>
                <a
                  href={hotelConfig.emailHref}
                  className="inline-flex items-center gap-1.5 hover:text-[#D6BA82] transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-[#D6BA82]" />
                  <span>{hotelConfig.email}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-3">
            <h3 className="font-sans text-xs font-semibold tracking-[0.16em] uppercase text-[#D6BA82] mb-4">
              {t.footer.quickLinksTitle}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#E5DDD0]/85">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="hover:text-[#D6BA82] transition-colors inline-block"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect & Directions */}
          <div className="md:col-span-4">
            <h3 className="font-sans text-xs font-semibold tracking-[0.16em] uppercase text-[#D6BA82] mb-4">
              {t.footer.connectTitle}
            </h3>
            <div className="flex flex-col gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md bg-[#C6A464] hover:bg-[#FAF8F4] text-[#0B1628] text-sm font-semibold transition-colors duration-200"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>{t.footer.whatsappContact}</span>
              </a>

              <a
                href={hotelConfig.callPhoneHref}
                className="group min-h-[42px] inline-flex items-center justify-between px-4 py-2.5 rounded-md border border-[#FAF8F4]/15 hover:bg-[#C6A464] hover:border-[#C6A464] text-sm text-[#E5DDD0] hover:text-[#0B1628] transition-colors duration-200"
              >
                <span className="inline-flex items-center gap-2 tabular-nums">
                  <PhoneCall className="w-4 h-4 text-[#D6BA82] group-hover:text-[#0B1628] transition-colors shrink-0" />
                  <span>{hotelConfig.displayPhone}</span>
                </span>
                <span className="text-xs text-[#D6BA82] group-hover:text-[#0B1628] font-medium transition-colors shrink-0">
                  {t.footer.callAction}
                </span>
              </a>

              <a
                href={hotelConfig.emailHref}
                className="group min-h-[42px] inline-flex items-center justify-between px-4 py-2.5 rounded-md border border-[#FAF8F4]/15 hover:bg-[#C6A464] hover:border-[#C6A464] text-sm text-[#E5DDD0] hover:text-[#0B1628] transition-colors duration-200"
              >
                <span className="inline-flex items-center gap-2 truncate">
                  <Mail className="w-4 h-4 text-[#D6BA82] group-hover:text-[#0B1628] transition-colors shrink-0" />
                  <span className="truncate">{hotelConfig.email}</span>
                </span>
                <span className="text-xs text-[#D6BA82] group-hover:text-[#0B1628] font-medium transition-colors shrink-0">
                  {t.footer.emailAction}
                </span>
              </a>

              <a
                href={hotelConfig.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group min-h-[42px] inline-flex items-center justify-between px-4 py-2.5 rounded-md border border-[#FAF8F4]/15 hover:bg-[#C6A464] hover:border-[#C6A464] text-sm text-[#E5DDD0] hover:text-[#0B1628] transition-colors duration-200"
              >
                <span className="inline-flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#D6BA82] group-hover:text-[#0B1628] transition-colors shrink-0" />
                  <span>{t.footer.googleMapsLocation}</span>
                </span>
                <ExternalLink className="w-3.5 h-3.5 text-[#D6BA82] group-hover:text-[#0B1628] transition-colors shrink-0" />
              </a>

              <a
                href={hotelConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group min-h-[42px] inline-flex items-center justify-between px-4 py-2.5 rounded-md border border-[#FAF8F4]/15 hover:bg-[#C6A464] hover:border-[#C6A464] text-sm text-[#E5DDD0] hover:text-[#0B1628] transition-colors duration-200"
              >
                <span className="inline-flex items-center gap-2">
                  <Instagram className="w-4 h-4 text-[#D6BA82] group-hover:text-[#0B1628] transition-colors shrink-0" />
                  <span>
                    {t.footer.instagramLabel} ({hotelConfig.instagramHandle})
                  </span>
                </span>
                <ExternalLink className="w-3.5 h-3.5 text-[#D6BA82] group-hover:text-[#0B1628] transition-colors shrink-0" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#E5DDD0]/60">
          <p>
            © {new Date().getFullYear()} {hotelConfig.hotelName}. {t.footer.rightsReserved}
          </p>
          <p>{t.footer.countryLine}</p>
        </div>
      </div>
    </footer>
  );
}
