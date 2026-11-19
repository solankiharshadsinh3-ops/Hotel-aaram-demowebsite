import { useMemo, useState } from 'react';
import { Expand } from 'lucide-react';
import { motion } from 'motion/react';
import { GalleryItem, hotelConfig } from '../config/hotelConfig';
import { Lightbox } from './Lightbox';
import { ResilientImage } from './ResilientImage';

type GalleryFilter = 'All' | GalleryItem['category'];

const filters: GalleryFilter[] = ['All', 'Rooms', 'Interiors', 'Terrace & Bath'];

export function Gallery() {
  const [activeFilter, setActiveFilter] = useState<GalleryFilter>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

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
    <section id="gallery" className="py-20 lg:py-28 bg-[#FAF8F4] text-[#0B1628]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Filter Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#E5DDD0]"
        >
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-[#A88647] uppercase mb-3">
              Photo Gallery
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[44px] font-semibold leading-tight text-[#0B1628] [text-wrap:balance]">
              Inside Hotel Aaram Kalupur
            </h2>
          </div>

          {/* Interactive Category Filter Segmented Controls */}
          <div
            role="tablist"
            aria-label="Filter photo gallery"
            className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-lg bg-[#F1ECE2] border border-[#E5DDD0] self-start lg:self-auto"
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
                  className={`px-3.5 py-2 min-h-[38px] rounded-md text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#0B1628] text-[#FAF8F4] shadow-sm'
                      : 'text-[#13233C]/80 hover:text-[#0B1628]'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Responsive Editorial Masonry / Bento Grid */}
        <div className="mt-10 columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {visibleItems.map((item, idx) => (
            <motion.figure
              key={item.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.5, delay: (idx % 3) * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="break-inside-avoid group relative rounded-xl overflow-hidden border border-[#E5DDD0] bg-[#13233C] shadow-sm"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="relative block w-full text-left focus-visible:outline-none"
                aria-label={`Open ${item.title} in fullscreen gallery`}
              >
                <div
                  className={
                    item.aspect === 'portrait' ? 'aspect-[3/4] w-full' : 'aspect-[4/3] w-full'
                  }
                >
                  <ResilientImage
                    src={item.image}
                    alt={item.title}
                    title={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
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
                    {item.category}
                  </span>
                  <span className="font-serif text-lg sm:text-xl font-medium block mt-0.5">
                    {item.title}
                  </span>
                </figcaption>
              </button>
            </motion.figure>
          ))}
        </div>
      </div>

      <Lightbox
        items={visibleItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </section>
  );
}
