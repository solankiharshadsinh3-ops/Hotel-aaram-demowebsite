import { lazy, Suspense, useMemo, useState } from 'react';
import { Expand } from 'lucide-react';
import { motion } from 'motion/react';
import { GalleryItem, hotelConfig } from '../config/hotelConfig';
import { useLanguage } from '../context/LanguageContext';
import { ResilientImage } from './ResilientImage';

const Lightbox = lazy(() =>
  import('./Lightbox').then((m) => ({ default: m.Lightbox }))
);

type GalleryFilter = 'All' | GalleryItem['category'];

const filters: GalleryFilter[] = ['All', 'Rooms', 'Interiors & Exterior'];

export function Gallery() {
  const [activeFilter, setActiveFilter] = useState<GalleryFilter>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const { t } = useLanguage();

  const visibleItems = useMemo(() => {
    if (activeFilter === 'All') return hotelConfig.gallery;
    return hotelConfig.gallery.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  const handlePrev = () => {
    setLightboxIndex((prev) => {
      if (prev === null) return null;
      return (prev - 1 + visibleItems.length) % visibleItems.length;
    });
  };

  const handleNext = () => {
    setLightboxIndex((prev) => {
      if (prev === null) return null;
      return (prev + 1) % visibleItems.length;
    });
  };

  return (
    <section
      id="gallery"
      className="py-20 lg:py-28 bg-[#FAF8F4] dark:bg-[#070F1D] text-[#0B1628] dark:text-[#FAF8F4] transition-colors duration-300"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Filter Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#E5DDD0] dark:border-[#C6A464]/20"
        >
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-[#A88647] dark:text-[#D6BA82] uppercase mb-3">
              {t.gallery.kicker}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[44px] font-semibold leading-tight text-[#0B1628] dark:text-[#FAF8F4] [text-wrap:balance]">
              {t.gallery.heading}
            </h2>
          </div>

          {/* Interactive Category Filter Segmented Controls */}
          <div
            role="tablist"
            aria-label={t.gallery.filterAria}
            className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-lg bg-[#F1ECE2] dark:bg-[#13233C] border border-[#E5DDD0] dark:border-[#C6A464]/25 self-start lg:self-auto"
          >
            {filters.map((filter) => {
              const active = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setActiveFilter(filter);
                    setLightboxIndex(null);
                  }}
                  className={`px-3.5 py-2 min-h-[38px] rounded-md text-xs sm:text-sm font-medium transition-colors duration-200 whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#0B1628] dark:bg-[#C6A464] hover:bg-[#C6A464] dark:hover:bg-[#FAF8F4] text-[#FAF8F4] dark:text-[#0B1628] hover:text-[#0B1628] shadow-sm'
                      : 'text-[#13233C]/80 dark:text-[#E5DDD0]/85 hover:bg-[#E5DDD0] dark:hover:bg-[#1D3354] hover:text-[#0B1628] dark:hover:text-[#FAF8F4]'
                  }`}
                >
                  {t.gallery.filters[filter]}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Responsive Editorial Masonry / Bento Grid */}
        <div className="mt-10 columns-2 sm:columns-3 lg:columns-4 gap-4 sm:gap-5 space-y-4 sm:space-y-5">
          {visibleItems.map((item, idx) => {
            const localized = t.gallery.items[item.id];
            const itemTitle = localized?.title ?? item.title;
            const itemCategory = t.gallery.filters[item.category];

            return (
              <motion.figure
                key={item.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.5, delay: (idx % 4) * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="break-inside-avoid group relative rounded-xl overflow-hidden border border-[#E5DDD0] dark:border-[#C6A464]/25 bg-[#13233C] shadow-sm"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="relative block w-full text-left focus-visible:outline-none"
                  aria-label={`${t.gallery.openPhotoAria} ${itemTitle}`}
                >
                  <div
                    className={
                      item.aspect === 'portrait'
                        ? 'aspect-[3/4] w-full'
                        : item.aspect === 'square'
                        ? 'aspect-square w-full'
                        : 'aspect-[4/3] w-full'
                    }
                  >
                    <ResilientImage
                      src={item.image}
                      alt={itemTitle}
                      title={itemTitle}
                      className={`w-full h-full object-cover ${item.objectPosition ?? 'object-center'} transition-transform duration-500 group-hover:scale-105`}
                    />
                  </div>

                  {/* Hover Scrim & Caption */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0B1628]/85 via-[#0B1628]/20 to-transparent opacity-75 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300"
                  />

                  <div className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-[#0B1628]/75 text-[#FAF8F4] flex items-center justify-center opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-200 border border-[#FAF8F4]/20">
                    <Expand className="w-4 h-4" />
                  </div>

                  <figcaption className="absolute bottom-0 inset-x-0 p-4 sm:p-5 text-[#FAF8F4] sm:translate-y-2 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100 transition-all duration-300">
                    <span className="text-[11px] tracking-[0.14em] text-[#D6BA82] font-medium block">
                      {itemCategory}
                    </span>
                    <span className="font-serif text-lg sm:text-xl font-medium block mt-0.5">
                      {itemTitle}
                    </span>
                  </figcaption>
                </button>
              </motion.figure>
            );
          })}
        </div>
      </div>

      {lightboxIndex !== null && (
        <Suspense fallback={null}>
          <Lightbox
            items={visibleItems}
            activeIndex={lightboxIndex}
            onClose={() => setLightboxIndex(null)}
            onPrev={handlePrev}
            onNext={handleNext}
          />
        </Suspense>
      )}
    </section>
  );
}
