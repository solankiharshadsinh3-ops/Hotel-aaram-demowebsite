import { useEffect } from 'react';
import { Check, MessageCircle, PhoneCall, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { buildWhatsAppUrl, hotelConfig, RoomCategory } from '../config/hotelConfig';
import { useLanguage } from '../context/LanguageContext';
import { ResilientImage } from './ResilientImage';

interface RoomModalProps {
  room: RoomCategory | null;
  onClose: () => void;
  onContactForRoom: (roomId: string) => void;
}

export function RoomModal({ room, onClose, onContactForRoom }: RoomModalProps) {
  const { t } = useLanguage();

  useEffect(() => {
    if (!room) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [room, onClose]);

  const localizedRoom = room ? t.rooms.items[room.id] : undefined;
  const roomName = localizedRoom?.name ?? room?.name ?? '';
  const roomSubtitle = localizedRoom?.subtitle ?? room?.subtitle ?? '';
  const roomFullDesc = localizedRoom?.fullDescription ?? room?.fullDescription ?? '';
  const roomHighlights = localizedRoom?.highlights ?? room?.highlights ?? [];

  return (
    <AnimatePresence>
      {room && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="room-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#070F1D]/88"
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[#FAF8F4] dark:bg-[#0B1628] text-[#0B1628] dark:text-[#FAF8F4] rounded-xl border border-[#E5DDD0] dark:border-[#C6A464]/30 shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label={t.rooms.closeModalAria}
              className="absolute top-3.5 right-3.5 z-20 w-10 h-10 rounded-full bg-[#0B1628]/85 hover:bg-[#C6A464] text-[#FAF8F4] hover:text-[#0B1628] flex items-center justify-center transition-colors duration-200"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="aspect-[3/2] w-full overflow-hidden bg-[#13233C]">
              <ResilientImage
                src={room.image}
                alt={`${roomName} — ${hotelConfig.hotelName}`}
                title={roomName}
                loading="eager"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#A88647] dark:text-[#D6BA82] font-medium">
                <span>{hotelConfig.hotelName}</span>
                <span aria-hidden="true">·</span>
                <span>{roomSubtitle}</span>
              </div>

              <h3
                id="room-modal-title"
                className="mt-1.5 font-serif text-2xl sm:text-3xl font-semibold text-[#0B1628] dark:text-[#FAF8F4]"
              >
                {roomName}
              </h3>

              <p className="mt-3 text-sm sm:text-base text-[#13233C]/85 dark:text-[#E5DDD0]/85 leading-relaxed">
                {roomFullDesc}
              </p>

              <div className="mt-6 pt-6 border-t border-[#E5DDD0] dark:border-[#C6A464]/20">
                <h4 className="font-sans text-xs font-semibold tracking-[0.14em] uppercase text-[#0B1628]/70 dark:text-[#D6BA82] mb-3.5">
                  {t.rooms.stayHighlights}
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {roomHighlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#13233C]/85 dark:text-[#E5DDD0]/85"
                    >
                      <Check className="w-4 h-4 text-[#A88647] dark:text-[#D6BA82] mt-0.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 pt-5 border-t border-[#E5DDD0] dark:border-[#C6A464]/20 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
                <a
                  href={buildWhatsAppUrl(
                    `${t.contact.inquiryGreeting} (${roomName}) - ${t.contact.quickWhatsAppMsg}`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-md bg-[#0B1628] dark:bg-[#13233C] dark:border dark:border-[#C6A464]/35 hover:bg-[#C6A464] text-[#FAF8F4] hover:text-[#0B1628] text-sm font-semibold transition-colors duration-200 whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 text-[#D6BA82] group-hover:text-[#0B1628] transition-colors" />
                  <span>{t.rooms.enquireWhatsApp}</span>
                </a>

                <a
                  href={hotelConfig.callMobileHref}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-md border border-[#0B1628]/25 dark:border-[#C6A464]/45 hover:bg-[#0B1628] dark:hover:bg-[#FAF8F4] text-[#0B1628] dark:text-[#FAF8F4] hover:text-[#FAF8F4] dark:hover:text-[#0B1628] text-sm font-semibold transition-colors duration-200 whitespace-nowrap tabular-nums"
                >
                  <PhoneCall className="w-4 h-4 shrink-0" />
                  <span>{t.rooms.callNowBtn}</span>
                </a>

                <button
                  type="button"
                  onClick={() => {
                    const id = room.id;
                    onClose();
                    onContactForRoom(id);
                  }}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-md bg-[#C6A464] hover:bg-[#0B1628] dark:hover:bg-[#FAF8F4] text-[#0B1628] hover:text-[#FAF8F4] dark:hover:text-[#0B1628] text-sm font-semibold transition-colors duration-200 whitespace-nowrap"
                >
                  <span>{t.rooms.fillInquiryForm}</span>
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
