import type { CSSProperties } from 'react';
import { ArrowDown, ArrowRight, PhoneCall, Star } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { hotelConfig } from '../config/hotelConfig';
import { useLanguage } from '../context/LanguageContext';
import { ResilientImage } from './ResilientImage';

export function Hero() {
  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 700], ['0%', '14%']);
  const { t } = useLanguage();

  return (
    <section
      id="home"
      className="relative min-h-[100svh] flex items-center justify-center overflow-hidden bg-[#0B1628] text-[#FAF8F4]"
    >
      {/* Parallax Background Photograph with Smooth Subtle Zoom */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 -top-8 -bottom-8 will-change-transform"
      >
        <ResilientImage
          src={hotelConfig.heroImage}
          alt={t.hero.imageAlt}
          title={hotelConfig.hotelName}
          loading="eager"
          decoding="async"
          fetchPriority="high"
          className="w-full h-full object-cover object-[50%_24%] animate-hero-zoom"
        />
      </motion.div>

      {/* Measured Dark Navy Contrast Scrim */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#0B1628]/80 via-[#0B1628]/68 to-[#0B1628]/92"
      />

      {/* Subtle Architectural Corner Framing */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden sm:block absolute inset-6 lg:inset-10 border border-[#C6A464]/20"
      />

      {/* Floating Subtle Decorative Accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute right-16 top-28 animate-float"
        style={
          {
            '--float-distance': '-14px',
            '--float-duration': '3.9s',
            '--float-delay': '0.7s',
          } as CSSProperties
        }
      >
        <div className="w-24 h-24 border border-[#C6A464]/25 rotate-45" />
      </div>

      {/* Hero Foreground Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8 pt-24 pb-20 text-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-xs sm:text-sm tracking-[0.22em] text-[#D6BA82] font-medium mb-4"
        >
          {t.hero.cityLine}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="font-serif text-4xl sm:text-5xl lg:text-[64px] font-semibold tracking-tight leading-[1.08] text-[#FAF8F4] [text-wrap:balance]"
        >
          {hotelConfig.hotelName}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
          className="mt-5 font-serif italic text-xl sm:text-2xl lg:text-[28px] text-[#E5D2A7] leading-snug [text-wrap:balance]"
        >
          “{t.hero.tagline}”
        </motion.p>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.7, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
          className="w-20 h-px bg-[#C6A464]/80 mx-auto my-6"
        />

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-xl mx-auto text-sm sm:text-base text-[#FAF8F4]/90 leading-relaxed"
        >
          {t.hero.subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
          className="mt-5 flex justify-center"
        >
          <a
            href={hotelConfig.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-md bg-[#0B1628]/80 border border-[#C6A464]/40 hover:border-[#C6A464] text-xs sm:text-[13px] font-medium text-[#E5D2A7] hover:text-[#FAF8F4] transition-colors"
          >
            <Star className="w-3.5 h-3.5 text-[#D6BA82] fill-[#D6BA82] shrink-0" />
            <span className="tabular-nums">{t.hero.ratingBadge}</span>
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.36, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#rooms"
            className="w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center gap-2.5 px-7 py-3 rounded-md bg-[#C6A464] hover:bg-[#FAF8F4] text-[#0B1628] text-sm font-semibold transition-colors duration-200 whitespace-nowrap shrink-0 shadow-lg shadow-black/25"
          >
            <span>{t.hero.exploreRooms}</span>
            <ArrowRight className="w-4 h-4" />
          </a>
          <a
            href={hotelConfig.callMobileHref}
            className="w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center gap-2.5 px-7 py-3 rounded-md border border-[#FAF8F4]/45 bg-[#0B1628]/75 hover:bg-[#C6A464] hover:text-[#0B1628] hover:border-[#C6A464] text-[#FAF8F4] text-sm font-medium transition-colors duration-200 whitespace-nowrap shrink-0 tabular-nums"
          >
            <PhoneCall className="w-4 h-4 shrink-0" />
            <span>{t.hero.callNowBtn}</span>
          </a>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <a
        href="#about"
        aria-label={t.hero.scrollAria}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1.5 text-[#E5DDD0]/75 hover:text-[#D6BA82] transition-colors"
      >
        <span className="text-[11px] tracking-[0.2em]">{t.hero.scroll}</span>
        <motion.span
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown className="w-4 h-4" />
        </motion.span>
      </a>
    </section>
  );
}
