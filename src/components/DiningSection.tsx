import { lazy, Suspense, useMemo, useState } from 'react';
import {
  ArrowRight,
  Expand,
  Leaf,
  MessageCircle,
  Sparkles,
  Trees,
  UtensilsCrossed,
} from 'lucide-react';
import { motion } from 'motion/react';
import { buildWhatsAppUrl, hotelConfig } from '../config/hotelConfig';
import { useLanguage } from '../context/LanguageContext';
import { ResilientImage } from './ResilientImage';

const Lightbox = lazy(() =>
  import('./Lightbox').then((m) => ({ default: m.Lightbox }))
);

interface DiningSectionProps {
  onSelectDiningInquiry: (preference: string) => void;
}

export function DiningSection({ onSelectDiningInquiry }: DiningSectionProps) {
  const { t } = useLanguage();
  const [dishLightboxIdx, setDishLightboxIdx] = useState<number | null>(null);
  const diningWhatsAppUrl = buildWhatsAppUrl(t.dining.whatsappMsg);

  const dishItems = useMemo(
    () => hotelConfig.gallery.filter((item) => item.id.startsWith('gal-food-')),
    []
  );

  return (
    <section
      id="dining"
      className="py-20 lg:py-28 bg-[#FAF8F4] dark:bg-[#070F1D] text-[#0B1628] dark:text-[#FAF8F4] transition-colors duration-300"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#E5DDD0] dark:border-[#C6A464]/20"
        >
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-[#A88647] dark:text-[#D6BA82] uppercase mb-3">
              {t.dining.kicker}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[44px] font-semibold leading-tight text-[#0B1628] dark:text-[#FAF8F4] [text-wrap:balance]">
              {t.dining.heading}
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#13233C]/80 dark:text-[#E5DDD0]/80 max-w-lg leading-relaxed">
            {t.dining.intro}
          </p>
        </motion.div>

        {/* Two Showcase Cards: Indoor Restaurant & Garden Dining */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Indoor Restaurant */}
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="group bg-[#F1ECE2] dark:bg-[#13233C] rounded-xl overflow-hidden border border-[#E5DDD0] dark:border-[#C6A464]/25 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#13233C]">
              <ResilientImage
                src={hotelConfig.restaurantImage}
                alt={t.dining.indoorTitle}
                title={t.dining.indoorTitle}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0B1628]/60 via-transparent to-transparent"
              />
              <span className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#0B1628]/90 border border-[#C6A464]/45 text-[#E5D2A7] text-xs font-medium">
                <UtensilsCrossed className="w-3.5 h-3.5 text-[#D6BA82]" />
                <span>{t.dining.indoorBadge}</span>
              </span>
            </div>

            <div className="p-6 sm:p-8 flex-1 flex flex-col">
              <h3 className="font-serif text-2xl sm:text-[28px] font-semibold text-[#0B1628] dark:text-[#FAF8F4]">
                {t.dining.indoorTitle}
              </h3>
              <p className="mt-2.5 text-sm sm:text-[15px] text-[#13233C]/85 dark:text-[#E5DDD0]/85 leading-relaxed flex-1">
                {t.dining.indoorDescription}
              </p>

              <div className="mt-5 pt-4 border-t border-[#D4C8B6]/70 dark:border-[#C6A464]/20 flex items-center justify-between gap-3 text-xs text-[#A88647] dark:text-[#D6BA82] font-semibold">
                <span className="inline-flex items-center gap-1.5">
                  <Leaf className="w-4 h-4 shrink-0" />
                  <span>{t.dining.pureVegLabel}</span>
                </span>
                <span className="tabular-nums text-[#13233C]/75 dark:text-[#E5DDD0]/75">
                  {hotelConfig.businessHours}
                </span>
              </div>
            </div>
          </motion.article>

          {/* Garden Dining */}
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="group bg-[#F1ECE2] dark:bg-[#13233C] rounded-xl overflow-hidden border border-[#E5DDD0] dark:border-[#C6A464]/25 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#13233C]">
              <ResilientImage
                src={hotelConfig.gardenDiningImage}
                alt={t.dining.gardenTitle}
                title={t.dining.gardenTitle}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0B1628]/60 via-transparent to-transparent"
              />
              <span className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#0B1628]/90 border border-[#C6A464]/45 text-[#E5D2A7] text-xs font-medium">
                <Trees className="w-3.5 h-3.5 text-[#D6BA82]" />
                <span>{t.dining.gardenBadge}</span>
              </span>
            </div>

            <div className="p-6 sm:p-8 flex-1 flex flex-col">
              <h3 className="font-serif text-2xl sm:text-[28px] font-semibold text-[#0B1628] dark:text-[#FAF8F4]">
                {t.dining.gardenTitle}
              </h3>
              <p className="mt-2.5 text-sm sm:text-[15px] text-[#13233C]/85 dark:text-[#E5DDD0]/85 leading-relaxed flex-1">
                {t.dining.gardenDescription}
              </p>

              <div className="mt-5 pt-4 border-t border-[#D4C8B6]/70 dark:border-[#C6A464]/20 flex items-center justify-between gap-3 text-xs text-[#A88647] dark:text-[#D6BA82] font-semibold">
                <span className="inline-flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 shrink-0" />
                  <span>{t.dining.familyFriendlyLabel}</span>
                </span>
                <span className="tabular-nums text-[#13233C]/75 dark:text-[#E5DDD0]/75">
                  {hotelConfig.businessHours}
                </span>
              </div>
            </div>
          </motion.article>
        </div>

        {/* Five Signature Vegetarian Cuisines */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 p-6 sm:p-8 rounded-xl bg-[#0B1628] dark:bg-[#0E1C33] text-[#FAF8F4] border border-[#C6A464]/25 shadow-md"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-[#FAF8F4]/12">
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] text-[#D6BA82] uppercase">
                {t.dining.cuisineKicker}
              </p>
              <h3 className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-[#FAF8F4]">
                {t.dining.cuisineHeading}
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={diningWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[42px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md bg-[#C6A464] hover:bg-[#FAF8F4] text-[#0B1628] text-xs sm:text-sm font-semibold transition-colors duration-200 whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>{t.dining.reserveWhatsApp}</span>
              </a>
              <button
                type="button"
                onClick={() => onSelectDiningInquiry('dining-reservation')}
                className="min-h-[42px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md border border-[#FAF8F4]/30 hover:bg-[#FAF8F4] hover:text-[#0B1628] text-[#FAF8F4] text-xs sm:text-sm font-semibold transition-colors duration-200 whitespace-nowrap"
              >
                <span>{t.dining.tableInquiryBtn}</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {hotelConfig.cuisines.map((cuisine, idx) => {
              const localized = t.dining.cuisines[cuisine.id];
              return (
                <div
                  key={cuisine.id}
                  className="p-4 rounded-lg bg-[#13233C]/85 border border-[#C6A464]/20 hover:border-[#C6A464]/55 transition-colors duration-200"
                >
                  <span className="text-[11px] font-semibold text-[#D6BA82] tabular-nums">
                    0{idx + 1}
                  </span>
                  <h4 className="mt-1 font-serif text-xl font-semibold text-[#FAF8F4]">
                    {localized?.name ?? cuisine.name}
                  </h4>
                  <p className="mt-1.5 text-xs text-[#E5DDD0]/80 leading-relaxed">
                    {localized?.description ?? cuisine.description}
                  </p>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Culinary Showcase: 10 Real Signature Dishes & Beverages */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-[#A88647] dark:text-[#D6BA82] uppercase mb-1.5">
                {t.dining.kitchenShowcaseKicker}
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0B1628] dark:text-[#FAF8F4]">
                {t.dining.kitchenShowcaseHeading}
              </h3>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {dishItems.map((dish, idx) => {
              const localizedDish = t.gallery.items[dish.id];
              const dishTitle = localizedDish?.title ?? dish.title;

              return (
                <button
                  key={dish.id}
                  type="button"
                  onClick={() => setDishLightboxIdx(idx)}
                  aria-label={`${t.gallery.openPhotoAria} ${dishTitle}`}
                  className="group relative aspect-square rounded-xl overflow-hidden border border-[#E5DDD0] dark:border-[#C6A464]/25 bg-[#13233C] text-left shadow-sm hover:shadow-md transition-all duration-300 focus-visible:outline-none"
                >
                  <ResilientImage
                    src={dish.image}
                    alt={dishTitle}
                    title={dishTitle}
                    className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0B1628]/88 via-[#0B1628]/20 to-transparent"
                  />
                  <span className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-[#0B1628]/70 border border-[#FAF8F4]/20 text-[#FAF8F4] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    <Expand className="w-3.5 h-3.5" />
                  </span>
                  <span className="absolute bottom-3 inset-x-3 font-serif text-sm sm:text-base font-semibold text-[#FAF8F4] leading-snug">
                    {dishTitle}
                  </span>
                </button>
              );
            })}
          </div>
        </motion.div>
      </div>

      {dishLightboxIdx !== null && (
        <Suspense fallback={null}>
          <Lightbox
            items={dishItems}
            activeIndex={dishLightboxIdx}
            onClose={() => setDishLightboxIdx(null)}
            onPrev={() =>
              setDishLightboxIdx((prev) =>
                prev === null ? null : (prev - 1 + dishItems.length) % dishItems.length
              )
            }
            onNext={() =>
              setDishLightboxIdx((prev) => (prev === null ? null : (prev + 1) % dishItems.length))
            }
          />
        </Suspense>
      )}
    </section>
  );
}
