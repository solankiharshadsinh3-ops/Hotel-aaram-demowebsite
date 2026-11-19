import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { GalleryItem } from '../config/hotelConfig';
import { ResilientImage } from './ResilientImage';

interface LightboxProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function Lightbox({ items, activeIndex, onClose, onPrev, onNext }: LightboxProps) {
  const touchStartX = useRef<number | null>(null);
  const currentItem = activeIndex !== null ? items[activeIndex] ?? null : null;

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [activeIndex, onClose, onPrev, onNext]);

  return (
    <AnimatePresence>
      {currentItem && activeIndex !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 bg-[#070F1D]/95 backdrop-blur-md flex flex-col justify-between p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`Photo gallery lightbox: ${currentItem.title}`}
          onTouchStart={(e) => {
            touchStartX.current = e.changedTouches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
            const delta = endX - touchStartX.current;
            if (delta > 48) onPrev();
            if (delta < -48) onNext();
            touchStartX.current = null;
          }}
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between text-[#FAF8F4]">
            <div className="text-xs sm:text-sm text-[#E5DDD0]/85 tabular-nums">
              <span>{activeIndex + 1}</span>
              <span className="mx-1.5 text-[#C6A464]">/</span>
              <span>{items.length}</span>
              <span className="mx-2 text-[#FAF8F4]/30">·</span>
              <span>{currentItem.category}</span>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close photo lightbox"
              className="w-11 h-11 rounded-full bg-[#FAF8F4]/10 hover:bg-[#FAF8F4]/20 text-[#FAF8F4] flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Main Image Stage */}
          <div className="relative flex-1 flex items-center justify-center my-4 min-h-0">
            <button
              type="button"
              onClick={onPrev}
              aria-label="Previous photo"
              className="hidden sm:flex absolute left-2 lg:left-6 z-10 w-12 h-12 rounded-full bg-[#0B1628]/80 hover:bg-[#C6A464] text-[#FAF8F4] hover:text-[#0B1628] border border-[#FAF8F4]/20 items-center justify-center transition-colors"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <motion.div
              key={currentItem.id}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-5xl max-h-[72vh] w-full flex items-center justify-center"
            >
              <ResilientImage
                src={currentItem.image}
                alt={currentItem.title}
                title={currentItem.title}
                loading="eager"
                className="max-h-[72vh] w-auto max-w-full object-contain rounded-lg shadow-2xl border border-[#FAF8F4]/10"
              />
            </motion.div>

            <button
              type="button"
              onClick={onNext}
              aria-label="Next photo"
              className="hidden sm:flex absolute right-2 lg:right-6 z-10 w-12 h-12 rounded-full bg-[#0B1628]/80 hover:bg-[#C6A464] text-[#FAF8F4] hover:text-[#0B1628] border border-[#FAF8F4]/20 items-center justify-center transition-colors"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Caption & Mobile Controls */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 max-w-5xl w-full mx-auto text-center sm:text-left">
            <div>
              <h3 className="font-serif text-xl sm:text-2xl text-[#FAF8F4]">
                {currentItem.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#E5DDD0]/80 mt-0.5">
                {currentItem.caption}
              </p>
            </div>

            <div className="flex sm:hidden items-center gap-3">
              <button
                type="button"
                onClick={onPrev}
                aria-label="Previous photo"
                className="min-h-[44px] px-4 rounded-md bg-[#FAF8F4]/10 text-[#FAF8F4] flex items-center gap-1.5 text-sm"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Prev</span>
              </button>
              <button
                type="button"
                onClick={onNext}
                aria-label="Next photo"
                className="min-h-[44px] px-4 rounded-md bg-[#FAF8F4]/10 text-[#FAF8F4] flex items-center gap-1.5 text-sm"
              >
                <span>Next</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
