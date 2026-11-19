import { ExternalLink, Instagram, MapPin, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, hotelConfig } from '../config/hotelConfig';

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Rooms', href: '#rooms' },
  { label: 'Amenities', href: '#amenities' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Location', href: '#location' },
  { label: 'Contact', href: '#contact' },
];

export function Footer() {
  const whatsappUrl = buildWhatsAppUrl(
    `Hello ${hotelConfig.hotelName}, I would like to inquire about a room stay.`
  );

  return (
    <footer className="bg-[#0B1628] text-[#FAF8F4] border-t border-[#C6A464]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#FAF8F4]/10">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a
              href="#home"
              className="font-serif text-3xl font-semibold tracking-[0.18em] text-[#FAF8F4]"
            >
              {hotelConfig.brandShort}
            </a>
            <p className="mt-2 text-sm font-medium text-[#D6BA82]">{hotelConfig.hotelName}</p>
            <p className="mt-3 text-sm text-[#E5DDD0]/80 leading-relaxed max-w-sm">
              Comfortable Stays. Warm Hospitality. A Place to Relax in the heart of Kalupur,
              Ahmedabad.
            </p>
            <p className="mt-4 text-xs text-[#E5DDD0]/65">
              {hotelConfig.addressLine1} · {hotelConfig.addressLine2}
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-3">
            <h3 className="font-sans text-xs font-semibold tracking-[0.16em] uppercase text-[#D6BA82] mb-4">
              Quick Links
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
              Connect &amp; Visit
            </h3>
            <div className="flex flex-col gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md bg-[#C6A464] hover:bg-[#D6BA82] text-[#0B1628] text-sm font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Contact</span>
              </a>

              <a
                href={hotelConfig.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[42px] inline-flex items-center justify-between px-4 py-2.5 rounded-md border border-[#FAF8F4]/15 hover:border-[#C6A464]/50 text-sm text-[#E5DDD0] hover:text-[#FAF8F4] transition-colors"
              >
                <span className="inline-flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#D6BA82]" />
                  <span>Google Maps Location</span>
                </span>
                <ExternalLink className="w-3.5 h-3.5 text-[#D6BA82]" />
              </a>

              <a
                href={hotelConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[42px] inline-flex items-center justify-between px-4 py-2.5 rounded-md border border-[#FAF8F4]/15 hover:border-[#C6A464]/50 text-sm text-[#E5DDD0] hover:text-[#FAF8F4] transition-colors"
              >
                <span className="inline-flex items-center gap-2">
                  <Instagram className="w-4 h-4 text-[#D6BA82]" />
                  <span>Instagram ({hotelConfig.instagramHandle})</span>
                </span>
                <ExternalLink className="w-3.5 h-3.5 text-[#D6BA82]" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#E5DDD0]/60">
          <p>© {new Date().getFullYear()} {hotelConfig.hotelName}. All rights reserved.</p>
          <p>Ahmedabad, Gujarat, India</p>
        </div>
      </div>
    </footer>
  );
}
