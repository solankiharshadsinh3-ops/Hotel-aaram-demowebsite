import { useState } from 'react';
import {
  ArrowUpRight,
  BedDouble,
  Clock,
  Sparkles,
  Users,
  Wifi,
  Wind,
} from 'lucide-react';
import { motion } from 'motion/react';
import { hotelConfig, RoomCategory } from '../config/hotelConfig';
import { ResilientImage } from './ResilientImage';
import { RoomModal } from './RoomModal';

interface RoomsProps {
  onSelectRoomInquiry: (roomName: string) => void;
}

const iconMap: Record<RoomCategory['iconKeys'][number], { icon: typeof BedDouble; label: string }> = {
  bed: { icon: BedDouble, label: 'Comfortable Bedding' },
  ac: { icon: Wind, label: 'Air Conditioning' },
  wifi: { icon: Wifi, label: 'Free Wi-Fi' },
  housekeeping: { icon: Sparkles, label: 'Daily Housekeeping' },
  family: { icon: Users, label: 'Family Friendly' },
  reception: { icon: Clock, label: '24-Hour Reception' },
};

export function Rooms({ onSelectRoomInquiry }: RoomsProps) {
  const [selectedRoom, setSelectedRoom] = useState<RoomCategory | null>(null);

  return (
    <section id="rooms" className="py-20 lg:py-28 bg-[#F1ECE2] text-[#0B1628]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#D4C8B6]"
        >
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-[#A88647] uppercase mb-3">
              Accommodations
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[44px] font-semibold leading-tight text-[#0B1628] [text-wrap:balance]">
              Thoughtful Rooms for Every Journey
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#13233C]/80 max-w-md leading-relaxed">
            Explore our accommodation categories below. Contact our reception directly for current
            rates, seasonal availability, and preferred bed arrangements.
          </p>
        </motion.div>

        {/* Room Cards Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-7 lg:gap-9">
          {hotelConfig.rooms.map((room, index) => (
            <motion.article
              key={room.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="group bg-[#FAF8F4] rounded-xl overflow-hidden border border-[#E5DDD0] shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col"
            >
              {/* Clickable Room Photo */}
              <button
                type="button"
                onClick={() => setSelectedRoom(room)}
                className="relative aspect-[4/3] w-full overflow-hidden bg-[#13233C] text-left focus-visible:outline-none"
                aria-label={`View details for ${room.name}`}
              >
                <ResilientImage
                  src={room.image}
                  alt={`${room.name} interior at Hotel Aaram Kalupur`}
                  title={room.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0B1628]/45 via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity"
                />
              </button>

              {/* Card Body */}
              <div className="p-6 sm:p-7 flex-1 flex flex-col">
                <div className="flex items-center gap-2 text-xs text-[#A88647] font-medium">
                  <span>0{index + 1}</span>
                  <span aria-hidden="true">·</span>
                  <span>{room.subtitle}</span>
                </div>

                <h3 className="mt-1.5 font-serif text-2xl sm:text-[28px] font-semibold text-[#0B1628]">
                  <button
                    type="button"
                    onClick={() => setSelectedRoom(room)}
                    className="text-left hover:text-[#A88647] transition-colors"
                  >
                    {room.name}
                  </button>
                </h3>

                <p className="mt-2.5 text-sm sm:text-[15px] text-[#13233C]/80 leading-relaxed flex-1">
                  {room.shortDescription}
                </p>

                {/* Amenity Icons Row */}
                <div className="mt-5 pt-4 border-t border-[#E5DDD0] flex flex-wrap items-center gap-4 text-xs text-[#13233C]/80">
                  {room.iconKeys.map((key) => {
                    const entry = iconMap[key];
                    const Icon = entry.icon;
                    return (
                      <span
                        key={key}
                        className="inline-flex items-center gap-1.5"
                        title={entry.label}
                      >
                        <Icon className="w-4 h-4 text-[#A88647]" strokeWidth={1.75} />
                        <span>{entry.label}</span>
                      </span>
                    );
                  })}
                </div>

                {/* Card Actions */}
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedRoom(room)}
                    className="flex-1 min-w-[130px] min-h-[42px] inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-md border border-[#0B1628]/25 bg-transparent hover:bg-[#0B1628] hover:text-[#FAF8F4] text-[#0B1628] text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap"
                  >
                    <span>View Room</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onSelectRoomInquiry(room.name)}
                    className="flex-1 min-w-[150px] min-h-[42px] inline-flex items-center justify-center px-4 py-2.5 rounded-md bg-[#C6A464] hover:bg-[#D6BA82] text-[#0B1628] text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap"
                  >
                    Contact for Price
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <RoomModal
        room={selectedRoom}
        onClose={() => setSelectedRoom(null)}
        onContactForRoom={onSelectRoomInquiry}
      />
    </section>
  );
}
