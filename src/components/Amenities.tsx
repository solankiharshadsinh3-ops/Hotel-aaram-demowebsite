import {
  BedDouble,
  Fan,
  Home,
  Phone,
  Sparkles,
  Tv,
  Wind,
} from 'lucide-react';
import { motion } from 'motion/react';
import { AmenityItem, hotelConfig } from '../config/hotelConfig';
import { useLanguage } from '../context/LanguageContext';

const amenityIconMap: Record<AmenityItem['iconKey'], typeof Wind> = {
  ac: Wind,
  nonAc: Fan,
  tv: Tv,
  phone: Phone,
  bedding: BedDouble,
  towels: Sparkles,
  accommodation: Home,
};

export function Amenities() {
  const { t } = useLanguage();

  return (
    <section
      id="amenities"
      className="py-20 lg:py-28 bg-[#0B1628] dark:bg-[#0E1C33] text-[#FAF8F4] transition-colors duration-300"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <p className="text-xs font-semibold tracking-[0.2em] text-[#D6BA82] uppercase mb-3">
            {t.amenities.kicker}
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[44px] font-semibold leading-tight text-[#FAF8F4] [text-wrap:balance]">
            {t.amenities.heading}
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#E5DDD0]/80 leading-relaxed">
            {t.amenities.subtitle}
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {hotelConfig.amenities.map((amenity, idx) => {
            const Icon = amenityIconMap[amenity.iconKey];
            const localized = t.amenities.items[amenity.id];
            const isLastOdd =
              hotelConfig.amenities.length === 7 && idx === hotelConfig.amenities.length - 1;
            return (
              <motion.div
                key={amenity.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -4 }}
                className={`group p-6 rounded-xl bg-[#13233C]/70 border border-[#C6A464]/20 hover:border-[#C6A464]/55 hover:bg-[#13233C] transition-all duration-200 shadow-sm hover:shadow-xl hover:shadow-black/25 ${
                  isLastOdd ? 'sm:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <div className="flex items-center justify-between mb-5">
                  <div className="w-11 h-11 rounded-lg bg-[#0B1628] border border-[#C6A464]/30 flex items-center justify-center text-[#D6BA82] group-hover:bg-[#C6A464] group-hover:text-[#0B1628] transition-colors duration-200">
                    <Icon className="w-5 h-5" strokeWidth={1.75} />
                  </div>
                  <span className="text-xs font-medium tracking-wider text-[#C6A464]/75 tabular-nums">
                    {amenity.index}
                  </span>
                </div>

                <h3 className="font-serif text-xl font-semibold text-[#FAF8F4]">
                  {localized?.title ?? amenity.title}
                </h3>
                <p className="mt-2 text-xs sm:text-[13px] text-[#E5DDD0]/75 leading-relaxed">
                  {localized?.description ?? amenity.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
