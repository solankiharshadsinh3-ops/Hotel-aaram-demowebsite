import { FormEvent, useEffect, useState } from 'react';
import {
  CheckCircle2,
  Copy,
  ExternalLink,
  MapPin,
  MessageCircle,
  PhoneCall,
} from 'lucide-react';
import { motion } from 'motion/react';
import { buildWhatsAppUrl, hotelConfig } from '../config/hotelConfig';

interface ContactBookingProps {
  preselectedRoom: string;
}

interface BookingFormState {
  guestName: string;
  phone: string;
  checkIn: string;
  checkOut: string;
  guests: string;
  roomPreference: string;
  message: string;
}

export function ContactBooking({ preselectedRoom }: ContactBookingProps) {
  const [form, setForm] = useState<BookingFormState>({
    guestName: '',
    phone: '',
    checkIn: '',
    checkOut: '',
    guests: '2',
    roomPreference: preselectedRoom || 'Standard Room',
    message: '',
  });
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [generatedInquiry, setGeneratedInquiry] = useState<{
    text: string;
    whatsappUrl: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (preselectedRoom) {
      setForm((prev) => ({ ...prev, roomPreference: preselectedRoom }));
    }
  }, [preselectedRoom]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!form.guestName.trim()) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    const cleanPhone = form.phone.replace(/[^\d+\-\s]/g, '').trim();
    if (cleanPhone.length < 7) {
      setErrorMsg('Please enter a valid contact phone number.');
      return;
    }
    if (!form.checkIn || !form.checkOut) {
      setErrorMsg('Please select both check-in and check-out dates.');
      return;
    }
    if (form.checkOut < form.checkIn) {
      setErrorMsg('Check-out date cannot be earlier than check-in date.');
      return;
    }

    const lines = [
      `Hello ${hotelConfig.hotelName},`,
      `I would like to make a room booking inquiry:`,
      ``,
      `• Guest Name: ${form.guestName.trim()}`,
      `• Phone Number: ${cleanPhone}`,
      `• Check-in Date: ${form.checkIn}`,
      `• Check-out Date: ${form.checkOut}`,
      `• Number of Guests: ${form.guests}`,
      `• Room Preference: ${form.roomPreference}`,
      form.message.trim() ? `• Message: ${form.message.trim()}` : '',
      ``,
      `Please confirm availability and room tariff. Thank you.`,
    ].filter(Boolean);

    const formattedText = lines.join('\n');
    const whatsappUrl = buildWhatsAppUrl(formattedText);

    setGeneratedInquiry({ text: formattedText, whatsappUrl });
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!generatedInquiry) return;
    try {
      await navigator.clipboard.writeText(generatedInquiry.text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const quickWhatsAppUrl = buildWhatsAppUrl(
    `Hello ${hotelConfig.hotelName}, I would like to inquire about booking a room.`
  );

  return (
    <section id="contact" className="py-20 lg:py-28 bg-[#FAF8F4] text-[#0B1628]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Direct Booking Channels */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-xs font-semibold tracking-[0.2em] text-[#A88647] uppercase mb-3">
              Contact &amp; Direct Booking
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[44px] font-semibold leading-tight text-[#0B1628] [text-wrap:balance]">
              Your Stay Starts Here
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#13233C]/80 leading-relaxed">
              Reach our front desk directly for room availability, family bookings, or travel
              directions. Send your inquiry straight to WhatsApp with no middleman fees.
            </p>

            {/* Primary Direct Action Buttons */}
            <div className="mt-8 space-y-3.5">
              <a
                href={quickWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[48px] inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-md bg-[#C6A464] hover:bg-[#D6BA82] text-[#0B1628] text-sm font-semibold transition-colors shadow-sm"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp for Booking</span>
              </a>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <a
                  href={hotelConfig.callPhoneHref}
                  className="min-h-[46px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md border border-[#0B1628]/25 bg-[#F1ECE2] hover:bg-[#0B1628] hover:text-[#FAF8F4] text-[#0B1628] text-sm font-semibold transition-colors"
                >
                  <PhoneCall className="w-4 h-4" />
                  <span>Call the Hotel</span>
                </a>

                <a
                  href={hotelConfig.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[46px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md border border-[#0B1628]/25 bg-transparent hover:bg-[#0B1628] hover:text-[#FAF8F4] text-[#0B1628] text-sm font-semibold transition-colors"
                >
                  <MapPin className="w-4 h-4" />
                  <span>Get Directions</span>
                </a>
              </div>
            </div>

            {/* Reception Contact Summary */}
            <div className="mt-8 p-5 rounded-xl bg-[#F1ECE2] border border-[#E5DDD0] space-y-2.5 text-sm">
              <div className="flex items-center justify-between gap-4">
                <span className="text-[#13233C]/70">Reception Desk</span>
                <span className="font-medium text-[#0B1628] tabular-nums">
                  {hotelConfig.displayPhone}
                </span>
              </div>
              <div className="flex items-center justify-between gap-4 pt-2.5 border-t border-[#E5DDD0]">
                <span className="text-[#13233C]/70">Front Desk Hours</span>
                <span className="font-medium text-[#0B1628]">24 Hours Open</span>
              </div>
              <div className="flex items-center justify-between gap-4 pt-2.5 border-t border-[#E5DDD0]">
                <span className="text-[#13233C]/70">Location</span>
                <span className="font-medium text-[#0B1628] text-right">
                  Kalupur / Relief Road, Ahmedabad
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right: Booking Inquiry Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 bg-[#FFFFFF] rounded-xl border border-[#E5DDD0] p-6 sm:p-8 shadow-sm"
          >
            <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0B1628]">
              Send a Booking Inquiry
            </h3>
            <p className="mt-1.5 text-xs sm:text-sm text-[#13233C]/75">
              Fill in your stay details below to prepare a formatted WhatsApp booking message.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              {errorMsg && (
                <div
                  role="alert"
                  className="p-3.5 rounded-md bg-red-50 border border-red-200 text-red-900 text-xs sm:text-sm font-medium"
                >
                  {errorMsg}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="guestName"
                    className="block text-xs font-semibold text-[#0B1628] mb-1.5"
                  >
                    Guest Name *
                  </label>
                  <input
                    id="guestName"
                    type="text"
                    required
                    value={form.guestName}
                    onChange={(e) => setForm({ ...form, guestName: e.target.value })}
                    placeholder="Your full name"
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-md bg-[#FAF8F4] border border-[#D4C8B6] text-sm text-[#0B1628] placeholder:text-[#13233C]/45 focus:border-[#0B1628] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block text-xs font-semibold text-[#0B1628] mb-1.5"
                  >
                    Phone Number *
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+91 98XXX XXXXX"
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-md bg-[#FAF8F4] border border-[#D4C8B6] text-sm text-[#0B1628] placeholder:text-[#13233C]/45 focus:border-[#0B1628] focus:outline-none tabular-nums"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="checkIn"
                    className="block text-xs font-semibold text-[#0B1628] mb-1.5"
                  >
                    Check-in Date *
                  </label>
                  <input
                    id="checkIn"
                    type="date"
                    required
                    value={form.checkIn}
                    onChange={(e) => setForm({ ...form, checkIn: e.target.value })}
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-md bg-[#FAF8F4] border border-[#D4C8B6] text-sm text-[#0B1628] focus:border-[#0B1628] focus:outline-none tabular-nums"
                  />
                </div>

                <div>
                  <label
                    htmlFor="checkOut"
                    className="block text-xs font-semibold text-[#0B1628] mb-1.5"
                  >
                    Check-out Date *
                  </label>
                  <input
                    id="checkOut"
                    type="date"
                    required
                    value={form.checkOut}
                    onChange={(e) => setForm({ ...form, checkOut: e.target.value })}
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-md bg-[#FAF8F4] border border-[#D4C8B6] text-sm text-[#0B1628] focus:border-[#0B1628] focus:outline-none tabular-nums"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="guests"
                    className="block text-xs font-semibold text-[#0B1628] mb-1.5"
                  >
                    Number of Guests
                  </label>
                  <select
                    id="guests"
                    value={form.guests}
                    onChange={(e) => setForm({ ...form, guests: e.target.value })}
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-md bg-[#FAF8F4] border border-[#D4C8B6] text-sm text-[#0B1628] focus:border-[#0B1628] focus:outline-none"
                  >
                    <option value="1">1 Guest</option>
                    <option value="2">2 Guests</option>
                    <option value="3">3 Guests</option>
                    <option value="4">4 Guests</option>
                    <option value="5+ (Family / Group)">5+ Guests (Family / Group)</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="roomPreference"
                    className="block text-xs font-semibold text-[#0B1628] mb-1.5"
                  >
                    Room Preference
                  </label>
                  <select
                    id="roomPreference"
                    value={form.roomPreference}
                    onChange={(e) => setForm({ ...form, roomPreference: e.target.value })}
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-md bg-[#FAF8F4] border border-[#D4C8B6] text-sm text-[#0B1628] focus:border-[#0B1628] focus:outline-none"
                  >
                    {hotelConfig.rooms.map((room) => (
                      <option key={room.id} value={room.name}>
                        {room.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-xs font-semibold text-[#0B1628] mb-1.5"
                >
                  Message / Special Requests
                </label>
                <textarea
                  id="message"
                  rows={3}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Arrival timing, extra bed request, or questions..."
                  className="w-full px-3.5 py-2.5 rounded-md bg-[#FAF8F4] border border-[#D4C8B6] text-sm text-[#0B1628] placeholder:text-[#13233C]/45 focus:border-[#0B1628] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-[#0B1628] hover:bg-[#13233C] text-[#FAF8F4] text-sm font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#D6BA82]" />
                <span>Prepare WhatsApp Inquiry</span>
              </button>
            </form>

            {/* Generated WhatsApp Inquiry Confirmation Card */}
            {generatedInquiry && (
              <div className="mt-6 p-5 rounded-lg bg-[#F1ECE2] border border-[#C6A464]/60">
                <div className="flex items-center gap-2 text-[#0B1628] font-semibold text-sm">
                  <CheckCircle2 className="w-4 h-4 text-[#A88647]" />
                  <span>Your WhatsApp Booking Inquiry is Ready</span>
                </div>

                <pre className="mt-3 p-3.5 rounded-md bg-[#FAF8F4] border border-[#E5DDD0] text-xs text-[#13233C] whitespace-pre-wrap font-sans leading-relaxed">
                  {generatedInquiry.text}
                </pre>

                <div className="mt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <a
                    href={generatedInquiry.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md bg-[#C6A464] hover:bg-[#D6BA82] text-[#0B1628] text-xs sm:text-sm font-semibold transition-colors"
                  >
                    <span>Send via WhatsApp</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>

                  <button
                    type="button"
                    onClick={handleCopy}
                    className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md border border-[#0B1628]/25 bg-[#FAF8F4] hover:bg-[#0B1628] hover:text-[#FAF8F4] text-[#0B1628] text-xs sm:text-sm font-medium transition-colors"
                  >
                    <Copy className="w-4 h-4" />
                    <span>{copied ? 'Copied' : 'Copy Text'}</span>
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
