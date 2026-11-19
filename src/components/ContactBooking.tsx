import { FormEvent, useEffect, useState } from 'react';
import {
  CheckCircle2,
  Copy,
  ExternalLink,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  PhoneCall,
} from 'lucide-react';
import { motion } from 'motion/react';
import { buildWhatsAppUrl, hotelConfig } from '../config/hotelConfig';
import { useLanguage } from '../context/LanguageContext';

interface ContactBookingProps {
  preselectedRoomId: string;
}

interface BookingFormState {
  guestName: string;
  phone: string;
  checkIn: string;
  checkOut: string;
  guestIndex: number;
  roomId: string;
  message: string;
}

export function ContactBooking({ preselectedRoomId }: ContactBookingProps) {
  const { t } = useLanguage();

  const [form, setForm] = useState<BookingFormState>({
    guestName: '',
    phone: '',
    checkIn: '',
    checkOut: '',
    guestIndex: 1,
    roomId: preselectedRoomId || hotelConfig.rooms[0].id,
    message: '',
  });
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [generatedInquiry, setGeneratedInquiry] = useState<{
    text: string;
    whatsappUrl: string;
    mailtoUrl: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (preselectedRoomId) {
      setForm((prev) => ({ ...prev, roomId: preselectedRoomId }));
    }
  }, [preselectedRoomId]);

  const selectedRoomObj =
    hotelConfig.rooms.find((r) => r.id === form.roomId) ?? hotelConfig.rooms[0];
  const selectedRoomLabel =
    t.rooms.items[selectedRoomObj.id]?.name ?? selectedRoomObj.name;
  const selectedGuestLabel =
    t.contact.guestOptions[form.guestIndex]?.label ?? t.contact.guestOptions[1].label;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!form.guestName.trim()) {
      setErrorMsg(t.contact.errors.nameRequired);
      return;
    }
    const cleanPhone = form.phone.replace(/[^\d+\-\s]/g, '').trim();
    if (cleanPhone.length < 7) {
      setErrorMsg(t.contact.errors.phoneInvalid);
      return;
    }
    if (!form.checkIn || !form.checkOut) {
      setErrorMsg(t.contact.errors.datesRequired);
      return;
    }
    if (form.checkOut < form.checkIn) {
      setErrorMsg(t.contact.errors.checkOutBeforeCheckIn);
      return;
    }

    const lines = [
      t.contact.inquiryGreeting,
      t.contact.inquiryIntro,
      ``,
      `• ${t.contact.inquiryFields.guestName}: ${form.guestName.trim()}`,
      `• ${t.contact.inquiryFields.phone}: ${cleanPhone}`,
      `• ${t.contact.inquiryFields.checkIn}: ${form.checkIn}`,
      `• ${t.contact.inquiryFields.checkOut}: ${form.checkOut}`,
      `• ${t.contact.inquiryFields.guests}: ${selectedGuestLabel}`,
      `• ${t.contact.inquiryFields.roomPreference}: ${selectedRoomLabel}`,
      form.message.trim()
        ? `• ${t.contact.inquiryFields.message}: ${form.message.trim()}`
        : '',
      ``,
      t.contact.inquiryClosing,
    ].filter(Boolean);

    const formattedText = lines.join('\n');
    const whatsappUrl = buildWhatsAppUrl(formattedText);
    const mailtoUrl = `mailto:${hotelConfig.email}?subject=${encodeURIComponent(
      `${t.contact.emailSubjectPrefix} - ${selectedRoomLabel} (${form.guestName.trim()})`
    )}&body=${encodeURIComponent(formattedText)}`;

    setGeneratedInquiry({ text: formattedText, whatsappUrl, mailtoUrl });
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!generatedInquiry) return;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(generatedInquiry.text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
        return;
      }
    } catch {
      // Fallback to textarea copy below
    }
    try {
      const textarea = document.createElement('textarea');
      textarea.value = generatedInquiry.text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(ok);
      if (ok) {
        setTimeout(() => setCopied(false), 2500);
      }
    } catch {
      setCopied(false);
    }
  };

  const quickWhatsAppUrl = buildWhatsAppUrl(t.contact.quickWhatsAppMsg);

  return (
    <section
      id="contact"
      className="py-20 lg:py-28 bg-[#FAF8F4] dark:bg-[#0B1628] text-[#0B1628] dark:text-[#FAF8F4] transition-colors duration-300"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Direct Booking Channels */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-xs font-semibold tracking-[0.2em] text-[#A88647] dark:text-[#D6BA82] uppercase mb-3">
              {t.contact.kicker}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[44px] font-semibold leading-tight text-[#0B1628] dark:text-[#FAF8F4] [text-wrap:balance]">
              {t.contact.heading}
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#13233C]/80 dark:text-[#E5DDD0]/80 leading-relaxed">
              {t.contact.subtitle}
            </p>

            {/* Primary Direct Action Buttons */}
            <div className="mt-8 space-y-3.5">
              <a
                href={quickWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[48px] inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-md bg-[#C6A464] hover:bg-[#0B1628] dark:hover:bg-[#FAF8F4] text-[#0B1628] hover:text-[#FAF8F4] dark:hover:text-[#0B1628] text-sm font-semibold transition-colors duration-200 shadow-sm"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>{t.contact.whatsappBookingBtn}</span>
              </a>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <a
                  href={hotelConfig.callPhoneHref}
                  className="min-h-[46px] inline-flex items-center justify-center gap-2 px-4 py-3 rounded-md border border-[#0B1628]/25 dark:border-[#C6A464]/35 bg-[#F1ECE2] dark:bg-[#13233C] hover:bg-[#0B1628] dark:hover:bg-[#C6A464] hover:text-[#FAF8F4] dark:hover:text-[#0B1628] text-[#0B1628] dark:text-[#FAF8F4] text-xs sm:text-sm font-semibold transition-colors"
                >
                  <PhoneCall className="w-4 h-4 shrink-0" />
                  <span>{t.contact.callHotelBtn}</span>
                </a>

                <a
                  href={hotelConfig.emailHref}
                  className="min-h-[46px] inline-flex items-center justify-center gap-2 px-4 py-3 rounded-md border border-[#0B1628]/25 dark:border-[#C6A464]/35 bg-[#F1ECE2] dark:bg-[#13233C] hover:bg-[#0B1628] dark:hover:bg-[#C6A464] hover:text-[#FAF8F4] dark:hover:text-[#0B1628] text-[#0B1628] dark:text-[#FAF8F4] text-xs sm:text-sm font-semibold transition-colors"
                >
                  <Mail className="w-4 h-4 shrink-0" />
                  <span>{t.contact.emailHotelBtn}</span>
                </a>

                <a
                  href={hotelConfig.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[46px] inline-flex items-center justify-center gap-2 px-4 py-3 rounded-md border border-[#0B1628]/25 dark:border-[#C6A464]/35 bg-transparent dark:bg-[#13233C]/60 hover:bg-[#0B1628] dark:hover:bg-[#C6A464] hover:text-[#FAF8F4] dark:hover:text-[#0B1628] text-[#0B1628] dark:text-[#FAF8F4] text-xs sm:text-sm font-semibold transition-colors"
                >
                  <MapPin className="w-4 h-4 shrink-0" />
                  <span>{t.contact.getDirectionsBtn}</span>
                </a>

                <a
                  href={hotelConfig.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[46px] inline-flex items-center justify-center gap-2 px-4 py-3 rounded-md border border-[#0B1628]/25 dark:border-[#C6A464]/35 bg-transparent dark:bg-[#13233C]/60 hover:bg-[#0B1628] dark:hover:bg-[#C6A464] hover:text-[#FAF8F4] dark:hover:text-[#0B1628] text-[#0B1628] dark:text-[#FAF8F4] text-xs sm:text-sm font-semibold transition-colors"
                >
                  <Instagram className="w-4 h-4 shrink-0" />
                  <span>{t.contact.instagramBtn}</span>
                </a>
              </div>
            </div>

            {/* Reception Contact Summary */}
            <div className="mt-8 p-5 rounded-xl bg-[#F1ECE2] dark:bg-[#13233C] border border-[#E5DDD0] dark:border-[#C6A464]/25 space-y-2.5 text-sm">
              <div className="flex items-center justify-between gap-4">
                <span className="text-[#13233C]/70 dark:text-[#E5DDD0]/75">
                  {t.contact.phoneWhatsappLabel}
                </span>
                <a
                  href={hotelConfig.callPhoneHref}
                  className="font-medium text-[#0B1628] dark:text-[#FAF8F4] hover:text-[#A88647] dark:hover:text-[#D6BA82] transition-colors tabular-nums"
                >
                  {hotelConfig.displayPhone}
                </a>
              </div>
              <div className="flex items-center justify-between gap-4 pt-2.5 border-t border-[#E5DDD0] dark:border-[#C6A464]/20">
                <span className="text-[#13233C]/70 dark:text-[#E5DDD0]/75">
                  {t.contact.emailLabel}
                </span>
                <a
                  href={hotelConfig.emailHref}
                  className="font-medium text-[#0B1628] dark:text-[#FAF8F4] hover:text-[#A88647] dark:hover:text-[#D6BA82] transition-colors break-all text-right"
                >
                  {hotelConfig.email}
                </a>
              </div>
              <div className="flex items-center justify-between gap-4 pt-2.5 border-t border-[#E5DDD0] dark:border-[#C6A464]/20">
                <span className="text-[#13233C]/70 dark:text-[#E5DDD0]/75">
                  {t.contact.frontDeskHoursLabel}
                </span>
                <span className="font-medium text-[#0B1628] dark:text-[#FAF8F4]">
                  {t.contact.frontDeskHoursValue}
                </span>
              </div>
              <div className="flex items-center justify-between gap-4 pt-2.5 border-t border-[#E5DDD0] dark:border-[#C6A464]/20">
                <span className="text-[#13233C]/70 dark:text-[#E5DDD0]/75">
                  {t.contact.locationLabel}
                </span>
                <a
                  href={hotelConfig.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#0B1628] dark:text-[#FAF8F4] hover:text-[#A88647] dark:hover:text-[#D6BA82] transition-colors text-right"
                >
                  {t.contact.locationValue}
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right: Booking Inquiry Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 bg-[#FFFFFF] dark:bg-[#13233C] rounded-xl border border-[#E5DDD0] dark:border-[#C6A464]/25 p-6 sm:p-8 shadow-sm"
          >
            <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0B1628] dark:text-[#FAF8F4]">
              {t.contact.formHeading}
            </h3>
            <p className="mt-1.5 text-xs sm:text-sm text-[#13233C]/75 dark:text-[#E5DDD0]/80">
              {t.contact.formSubtitle}
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              {errorMsg && (
                <div
                  role="alert"
                  className="p-3.5 rounded-md bg-red-50 dark:bg-red-950/60 border border-red-200 dark:border-red-500/40 text-red-900 dark:text-red-200 text-xs sm:text-sm font-medium"
                >
                  {errorMsg}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="guestName"
                    className="block text-xs font-semibold text-[#0B1628] dark:text-[#FAF8F4] mb-1.5"
                  >
                    {t.contact.guestNameLabel}
                  </label>
                  <input
                    id="guestName"
                    type="text"
                    required
                    value={form.guestName}
                    onChange={(e) => setForm({ ...form, guestName: e.target.value })}
                    placeholder={t.contact.guestNamePlaceholder}
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-md bg-[#FAF8F4] dark:bg-[#0B1628] border border-[#D4C8B6] dark:border-[#C6A464]/30 text-sm text-[#0B1628] dark:text-[#FAF8F4] placeholder:text-[#13233C]/45 dark:placeholder:text-[#E5DDD0]/45 focus:border-[#0B1628] dark:focus:border-[#C6A464] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block text-xs font-semibold text-[#0B1628] dark:text-[#FAF8F4] mb-1.5"
                  >
                    {t.contact.phoneLabel}
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder={t.contact.phonePlaceholder}
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-md bg-[#FAF8F4] dark:bg-[#0B1628] border border-[#D4C8B6] dark:border-[#C6A464]/30 text-sm text-[#0B1628] dark:text-[#FAF8F4] placeholder:text-[#13233C]/45 dark:placeholder:text-[#E5DDD0]/45 focus:border-[#0B1628] dark:focus:border-[#C6A464] focus:outline-none tabular-nums"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="checkIn"
                    className="block text-xs font-semibold text-[#0B1628] dark:text-[#FAF8F4] mb-1.5"
                  >
                    {t.contact.checkInLabel}
                  </label>
                  <input
                    id="checkIn"
                    type="date"
                    required
                    value={form.checkIn}
                    onChange={(e) => setForm({ ...form, checkIn: e.target.value })}
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-md bg-[#FAF8F4] dark:bg-[#0B1628] border border-[#D4C8B6] dark:border-[#C6A464]/30 text-sm text-[#0B1628] dark:text-[#FAF8F4] focus:border-[#0B1628] dark:focus:border-[#C6A464] focus:outline-none tabular-nums"
                  />
                </div>

                <div>
                  <label
                    htmlFor="checkOut"
                    className="block text-xs font-semibold text-[#0B1628] dark:text-[#FAF8F4] mb-1.5"
                  >
                    {t.contact.checkOutLabel}
                  </label>
                  <input
                    id="checkOut"
                    type="date"
                    required
                    value={form.checkOut}
                    onChange={(e) => setForm({ ...form, checkOut: e.target.value })}
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-md bg-[#FAF8F4] dark:bg-[#0B1628] border border-[#D4C8B6] dark:border-[#C6A464]/30 text-sm text-[#0B1628] dark:text-[#FAF8F4] focus:border-[#0B1628] dark:focus:border-[#C6A464] focus:outline-none tabular-nums"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="guests"
                    className="block text-xs font-semibold text-[#0B1628] dark:text-[#FAF8F4] mb-1.5"
                  >
                    {t.contact.guestsLabel}
                  </label>
                  <select
                    id="guests"
                    value={form.guestIndex}
                    onChange={(e) => setForm({ ...form, guestIndex: Number(e.target.value) })}
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-md bg-[#FAF8F4] dark:bg-[#0B1628] border border-[#D4C8B6] dark:border-[#C6A464]/30 text-sm text-[#0B1628] dark:text-[#FAF8F4] focus:border-[#0B1628] dark:focus:border-[#C6A464] focus:outline-none"
                  >
                    {t.contact.guestOptions.map((opt, idx) => (
                      <option key={opt.value} value={idx}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="roomPreference"
                    className="block text-xs font-semibold text-[#0B1628] dark:text-[#FAF8F4] mb-1.5"
                  >
                    {t.contact.roomPreferenceLabel}
                  </label>
                  <select
                    id="roomPreference"
                    value={form.roomId}
                    onChange={(e) => setForm({ ...form, roomId: e.target.value })}
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-md bg-[#FAF8F4] dark:bg-[#0B1628] border border-[#D4C8B6] dark:border-[#C6A464]/30 text-sm text-[#0B1628] dark:text-[#FAF8F4] focus:border-[#0B1628] dark:focus:border-[#C6A464] focus:outline-none"
                  >
                    {hotelConfig.rooms.map((room) => (
                      <option key={room.id} value={room.id}>
                        {t.rooms.items[room.id]?.name ?? room.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-xs font-semibold text-[#0B1628] dark:text-[#FAF8F4] mb-1.5"
                >
                  {t.contact.messageLabel}
                </label>
                <textarea
                  id="message"
                  rows={3}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder={t.contact.messagePlaceholder}
                  className="w-full px-3.5 py-2.5 rounded-md bg-[#FAF8F4] dark:bg-[#0B1628] border border-[#D4C8B6] dark:border-[#C6A464]/30 text-sm text-[#0B1628] dark:text-[#FAF8F4] placeholder:text-[#13233C]/45 dark:placeholder:text-[#E5DDD0]/45 focus:border-[#0B1628] dark:focus:border-[#C6A464] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="group w-full min-h-[46px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-[#0B1628] dark:bg-[#C6A464] hover:bg-[#C6A464] dark:hover:bg-[#FAF8F4] text-[#FAF8F4] dark:text-[#0B1628] hover:text-[#0B1628] text-sm font-semibold transition-colors duration-200"
              >
                <MessageCircle className="w-4 h-4 text-[#D6BA82] dark:text-[#0B1628] group-hover:text-[#0B1628] transition-colors shrink-0" />
                <span>{t.contact.submitBtn}</span>
              </button>
            </form>

            {/* Generated WhatsApp Inquiry Confirmation Card */}
            {generatedInquiry && (
              <div className="mt-6 p-5 rounded-lg bg-[#F1ECE2] dark:bg-[#0B1628] border border-[#C6A464]/60">
                <div className="flex items-center gap-2 text-[#0B1628] dark:text-[#FAF8F4] font-semibold text-sm">
                  <CheckCircle2 className="w-4 h-4 text-[#A88647] dark:text-[#D6BA82] shrink-0" />
                  <span>{t.contact.inquiryReadyTitle}</span>
                </div>

                <pre className="mt-3 p-3.5 rounded-md bg-[#FAF8F4] dark:bg-[#13233C] border border-[#E5DDD0] dark:border-[#C6A464]/25 text-xs text-[#13233C] dark:text-[#E5DDD0] whitespace-pre-wrap font-sans leading-relaxed">
                  {generatedInquiry.text}
                </pre>

                <div className="mt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <a
                    href={generatedInquiry.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md bg-[#C6A464] hover:bg-[#0B1628] dark:hover:bg-[#FAF8F4] text-[#0B1628] hover:text-[#FAF8F4] dark:hover:text-[#0B1628] text-xs sm:text-sm font-semibold transition-colors duration-200"
                  >
                    <span>{t.contact.sendViaWhatsApp}</span>
                    <ExternalLink className="w-4 h-4 shrink-0" />
                  </a>

                  <a
                    href={generatedInquiry.mailtoUrl}
                    className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md border border-[#0B1628]/25 dark:border-[#C6A464]/35 bg-[#FAF8F4] dark:bg-[#13233C] hover:bg-[#0B1628] dark:hover:bg-[#C6A464] hover:text-[#FAF8F4] dark:hover:text-[#0B1628] text-[#0B1628] dark:text-[#FAF8F4] text-xs sm:text-sm font-medium transition-colors"
                  >
                    <Mail className="w-4 h-4 shrink-0" />
                    <span>{t.contact.sendViaEmail}</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopy}
                    className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md border border-[#0B1628]/25 dark:border-[#C6A464]/35 bg-[#FAF8F4] dark:bg-[#13233C] hover:bg-[#0B1628] dark:hover:bg-[#C6A464] hover:text-[#FAF8F4] dark:hover:text-[#0B1628] text-[#0B1628] dark:text-[#FAF8F4] text-xs sm:text-sm font-medium transition-colors"
                  >
                    <Copy className="w-4 h-4 shrink-0" />
                    <span>{copied ? t.contact.copiedText : t.contact.copyText}</span>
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
