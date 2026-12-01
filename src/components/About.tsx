import type { CSSProperties } from 'react';
import { Building2, HeartHandshake, MapPin, UtensilsCrossed } from 'lucide-react';
import { motion } from 'motion/react';
import { hotelConfig } from '../config/hotelConfig';
import { useLanguage } from '../context/LanguageContext';
import { ResilientImage } from './ResilientImage';

const pillarIcons = [HeartHandshake, MapPin, UtensilsCrossed, Building2];

export function About() {
  const { t } = useLanguage();

  return (
    <section
      id="about"
      className="py-20 lg:py-28 bg-[#FAF8F4] dark:bg-[#070F1D] text-[#0B1628] dark:text-[#FAF8F4] transition-colors duration-300"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left: Building Exterior Image */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative"
          >
            <div
              className="relative aspect-[3/4] sm:aspect-[4/4] lg:aspect-auto lg:h-full lg:min-h-[480px] rounded-xl overflow-hidden border border-[#E5DDD0] dark:border-[#C6A464]/30 shadow-md animate-float"
              style={
                {
                  '--float-distance': '-12px',
                  '--float-duration': '4.4s',
                  '--float-delay': '1.2s',
                } as CSSProperties
              }
            >
              <ResilientImage
                src={hotelConfig.aboutImage}
                alt={t.about.imageAlt}
                title={hotelConfig.hotelName}
                className="w-full h-full lg:h-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0B1628]/65 via-transparent to-transparent"
              />
              <div className="absolute bottom-5 left-5 right-5 flex items-center gap-2.5 text-[#FAF8F4]">
                <MapPin className="w-4 h-4 text-[#D6BA82] shrink-0" />
                <span className="text-xs sm:text-sm font-medium tracking-wide">
                  {t.about.imageCaption}
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right: Editorial Copy & Key Pillars */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-center"
          >
            <p className="text-xs font-semibold tracking-[0.2em] text-[#A88647] dark:text-[#D6BA82] uppercase mb-3">
              {t.about.kicker}
            </p>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[44px] font-semibold leading-[1.18] text-[#0B1628] dark:text-[#FAF8F4] [text-wrap:balance]">
              {t.about.heading}
            </h2>

            <p className="mt-5 text-base text-[#13233C]/85 dark:text-[#E5DDD0]/85 leading-relaxed max-w-xl">
              {t.about.para1}
            </p>

            <p className="mt-3.5 text-base text-[#13233C]/80 dark:text-[#E5DDD0]/80 leading-relaxed max-w-xl">
              {t.about.para2}
            </p>

            <div className="mt-8 pt-8 border-t border-[#E5DDD0] dark:border-[#C6A464]/20 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {t.about.pillars.map((pillar, index) => {
                const Icon = pillarIcons[index % pillarIcons.length];
                return (
                  <div key={pillar.title} className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-lg bg-[#F1ECE2] dark:bg-[#13233C] border border-[#E5DDD0] dark:border-[#C6A464]/30 flex items-center justify-center shrink-0 text-[#0B1628] dark:text-[#FAF8F4]">
                      <Icon className="w-5 h-5 text-[#A88647] dark:text-[#D6BA82]" strokeWidth={1.75} />
                    </div>
                    <div>
                      <h3 className="font-sans text-sm font-semibold text-[#0B1628] dark:text-[#FAF8F4]">
                        {pillar.title}
                      </h3>
                      <p className="mt-1 text-xs sm:text-[13px] text-[#13233C]/75 dark:text-[#E5DDD0]/75 leading-relaxed">
                        {pillar.text}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
