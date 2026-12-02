import { lazy, Suspense, useState } from 'react';
import {
  ArrowUpRight,
  BedDouble,
  Car,
  Clock,
  Shirt,
  Sparkles,
  Users,
  Wifi,
  Wind,
} from 'lucide-react';
import { motion } from 'motion/react';
import { hotelConfig, RoomCategory } from '../config/hotelConfig';
import { useLanguage } from '../context/LanguageContext';
import { ResilientImage } from './ResilientImage';

const RoomModal = lazy(() =>
  import('./RoomModal').then((m) => ({ default: m.RoomModal }))
);

interface RoomsProps {
  onSelectRoomInquiry: (roomId: string) => void;
}

const iconComponentMap: Record<RoomCategory['iconKeys'][number], typeof BedDouble> = {
  bed: BedDouble,
  ac: Wind,
  wifi: Wifi,
  housekeeping: Sparkles,
  family: Users,
  reception: Clock,
  laundry: Shirt,
  parking: Car,
};

export function Rooms({ onSelectRoomInquiry }: RoomsProps) {
  const [selectedRoom, setSelectedRoom] = useState<RoomCategory | null>(null);
  const { t } = useLanguage();

  return (
    <section
      id="rooms"
      className="py-20 lg:py-28 bg-[#F1ECE2] dark:bg-[#0B1628] text-[#0B1628] dark:text-[#FAF8F4] transition-colors duration-300"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#D4C8B6] dark:border-[#C6A464]/20"
        >
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-[#A88647] dark:text-[#D6BA82] uppercase mb-3">
              {t.rooms.kicker}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[44px] font-semibold leading-tight text-[#0B1628] dark:text-[#FAF8F4] [text-wrap:balance]">
              {t.rooms.heading}
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#13233C]/80 dark:text-[#E5DDD0]/80 max-w-md leading-relaxed">
            {t.rooms.intro}
          </p>
        </motion.div>

        {/* Room Cards Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-7 lg:gap-9">
          {hotelConfig.rooms.map((room, index) => {
            const localizedRoom = t.rooms.items[room.id];
            const roomName = localizedRoom?.name ?? room.name;
            const roomSubtitle = localizedRoom?.subtitle ?? room.subtitle;
            const roomShortDesc = localizedRoom?.shortDescription ?? room.shortDescription;
            const isFeaturedLast =
              hotelConfig.rooms.length % 2 === 1 && index === hotelConfig.rooms.length - 1;

            return (
              <motion.article
                key={room.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: (index % 2) * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className={`group bg-[#FAF8F4] dark:bg-[#13233C] rounded-xl overflow-hidden border border-[#E5DDD0] dark:border-[#C6A464]/25 shadow-sm hover:shadow-lg transition-all duration-300 ${
                  isFeaturedLast ? 'md:col-span-2 grid grid-cols-1 md:grid-cols-12' : 'flex flex-col'
                }`}
              >
                {/* Clickable Room Photo */}
                <button
                  type="button"
                  onClick={() => setSelectedRoom(room)}
                  className={`relative overflow-hidden bg-[#13233C] text-left focus-visible:outline-none ${
                    isFeaturedLast
                      ? 'md:col-span-6 aspect-[4/3] md:aspect-auto md:h-full md:min-h-[340px] w-full'
                      : 'aspect-[4/3] w-full'
                  }`}
                  aria-label={`${t.rooms.viewDetailsAria} ${roomName}`}
                >
                  <ResilientImage
                    src={room.image}
                    alt={`${roomName} — ${hotelConfig.hotelName}`}
                    title={roomName}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0B1628]/45 via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity"
                  />
                </button>

                {/* Card Body */}
                <div
                  className={`p-6 sm:p-7 flex-1 flex flex-col justify-center ${
                    isFeaturedLast ? 'md:col-span-6 lg:p-9' : ''
                  }`}
                >
                  <div className="flex items-center gap-2 text-xs text-[#A88647] dark:text-[#D6BA82] font-medium">
                    <span>0{index + 1}</span>
                    <span aria-hidden="true">·</span>
                    <span>{roomSubtitle}</span>
                  </div>

                  <h3 className="mt-1.5 font-serif text-2xl sm:text-[28px] font-semibold text-[#0B1628] dark:text-[#FAF8F4]">
                    <button
                      type="button"
                      onClick={() => setSelectedRoom(room)}
                      className="text-left hover:text-[#A88647] dark:hover:text-[#D6BA82] transition-colors"
                    >
                      {roomName}
                    </button>
                  </h3>

                  <p className="mt-2.5 text-sm sm:text-[15px] text-[#13233C]/80 dark:text-[#E5DDD0]/80 leading-relaxed flex-1">
                    {roomShortDesc}
                  </p>

                  {/* Amenity Icons Row */}
                  <div className="mt-5 pt-4 border-t border-[#E5DDD0] dark:border-[#C6A464]/20 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#13233C]/80 dark:text-[#E5DDD0]/85">
                    {room.iconKeys.map((key) => {
                      const Icon = iconComponentMap[key];
                      const label = t.rooms.iconLabels[key];
                      return (
                        <span
                          key={key}
                          className="inline-flex items-center gap-1.5"
                          title={label}
                        >
                          <Icon className="w-4 h-4 text-[#A88647] dark:text-[#D6BA82] shrink-0" strokeWidth={1.75} />
                          <span>{label}</span>
                        </span>
                      );
                    })}
                  </div>

                  {/* Card Actions */}
                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedRoom(room)}
                      className="flex-1 min-w-[140px] min-h-[42px] inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-md border border-[#0B1628]/25 dark:border-[#C6A464]/45 bg-transparent hover:bg-[#0B1628] dark:hover:bg-[#C6A464] hover:text-[#FAF8F4] dark:hover:text-[#0B1628] text-[#0B1628] dark:text-[#FAF8F4] text-xs sm:text-sm font-semibold transition-colors duration-200 whitespace-nowrap"
                    >
                      <span>{t.rooms.viewRoom}</span>
                      <ArrowUpRight className="w-4 h-4 shrink-0" />
                    </button>

                    <button
                      type="button"
                      onClick={() => onSelectRoomInquiry(room.id)}
                      className="flex-1 min-w-[160px] min-h-[42px] inline-flex items-center justify-center px-4 py-2.5 rounded-md bg-[#C6A464] hover:bg-[#0B1628] dark:hover:bg-[#FAF8F4] hover:text-[#FAF8F4] dark:hover:text-[#0B1628] text-[#0B1628] text-xs sm:text-sm font-semibold transition-colors duration-200 whitespace-nowrap"
                    >
                      {t.rooms.contactForPrice}
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {selectedRoom && (
        <Suspense fallback={null}>
          <RoomModal
            room={selectedRoom}
            onClose={() => setSelectedRoom(null)}
            onContactForRoom={onSelectRoomInquiry}
          />
        </Suspense>
      )}
    </section>
  );
}
